# Регулярные сделки: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Регулярная сделка создается автоматически по шаблону с заданным периодом и количеством повторений. Шаблон хранит значения полей будущих сделок, а настройки повторения задают, как часто и до какого момента создавать новые сделки в выбранной воронке продаж.

Шаблоны регулярных сделок можно вести и методами REST 3.0 [crm.<тип>.recurring.*](../../rest-v3/recurring/index.md). Для сделок имена методов совпадают, например `crm.deal.recurring.add`, а различается адрес вызова: `/rest/` у методов этого раздела и `/rest/api/` у REST 3.0. В REST 3.0 поля пишутся в camelCase, например `nextExecutionDate` и `createdCount` вместо `NEXT_EXECUTION` и `COUNTER_REPEAT`, расписание задается объектом `schedule`, а те же методы работают со счетами и смарт-процессами. Для новых интеграций с CRM документация рекомендует [REST 3.0](../../../rest-v3.md).

{% note warning "" %}

Регулярные сделки доступны не на всех тарифах Битрикс24. Если инструмент недоступен, методы [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) и [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) возвращают ошибку `Recurring is not allowed`. Методы [crm.deal.recurring.add](./crm-deal-recurring-add.md), [crm.deal.recurring.list](./crm-deal-recurring-list.md) и [crm.deal.recurring.fields](./crm-deal-recurring-fields.md) доступность инструмента не проверяют и эту ошибку не возвращают.

{% endnote %}

> Быстрый переход: [все методы и события](#all-methods)
>
> Пользовательская документация: [Регулярные сделки: что это и как использовать](https://helpdesk.bitrix24.ru/open/18453980/)

## Идентификаторы шаблона регулярной сделки {#identifiers}

Шаблон состоит из двух объектов: сделки-шаблона, которая хранит значения полей, и записи с настройками повторения. У них разные идентификаторы, и в методах они не взаимозаменяемы.

#|
|| **Идентификатор** | **Что обозначает** | **Где используется** ||
|| `ID` | Идентификатор настроек повторения | Параметр `id` методов [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) и [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) ||
|| `DEAL_ID` | Идентификатор сделки-шаблона, из которой копируются значения полей | Параметр `id` методов сделки — [crm.deal.get](../crm-deal-get.md), [crm.deal.update](../crm-deal-update.md) ||
|| `BASED_ID` | Идентификатор исходной сделки, из которой сделали шаблон | Параметр `id` метода [crm.deal.get](../crm-deal-get.md) ||
|#

Пример связки идентификаторов. Приложение берет сделку 7571 «Абонентское обслуживание» и вызывает [crm.deal.recurring.add](./crm-deal-recurring-add.md) с `DEAL_ID = 7571`. Битрикс24 копирует ее в новую сделку 7575 с признаком `IS_RECURRING = Y` и возвращает `15` — идентификатор настроек. В ответе [crm.deal.recurring.get](./crm-deal-recurring-get.md) с `id = 15` будет `ID = 15`, `DEAL_ID = 7575` и `BASED_ID = 7571`. Дальше:

- чтобы изменить расписание, передайте `15` в параметр `id` метода [crm.deal.recurring.update](./crm-deal-recurring-update.md)
- чтобы изменить сумму, ответственного или товары будущих сделок, передайте `7575` в метод [crm.deal.update](../crm-deal-update.md)
- сделка 7571 остается обычной сделкой: ее изменения на будущие сделки не влияют
- каждая сделка, созданная по шаблону, получает новый идентификатор, например 7589, и не связана с `DEAL_ID` и `BASED_ID`
- повторный вызов `crm.deal.recurring.add` с той же сделкой 7571 создаст еще одну копию и еще один шаблон

Если в `DEAL_ID` передать сделку, которая уже помечена как шаблон, `IS_RECURRING = Y`, копия не создается: настройки привязываются к ней напрямую, а `BASED_ID` равен `null`. Особенности такого вызова описаны на странице метода [crm.deal.recurring.add](./crm-deal-recurring-add.md#fields).

Все три идентификатора возвращает метод [crm.deal.recurring.list](./crm-deal-recurring-list.md): пример ответа с полями `ID`, `DEAL_ID`, `BASED_ID` и `PARAMS` приведен на странице метода.

## Как начать работу

1. Создайте сделку методом [crm.deal.add](../crm-deal-add.md) или возьмите существующую — ее поля станут основой шаблона
2. Узнайте идентификатор воронки, в которой нужно создавать сделки, методом [crm.category.list](../../universal/category/crm-category-list.md) с параметром `entityTypeId = 2`
3. Создайте шаблон методом [crm.deal.recurring.add](./crm-deal-recurring-add.md): передайте `DEAL_ID`, воронку в `CATEGORY_ID`, дату, от которой рассчитывается расписание, в `START_DATE` и периодичность в `PARAMS`
4. Ограничьте количество повторений полями `IS_LIMIT`, `LIMIT_REPEAT` и `LIMIT_DATE`, если сделки не должны создаваться бесконечно
5. Проверьте результат методом [crm.deal.recurring.get](./crm-deal-recurring-get.md) — он вернет дату следующего запуска `NEXT_EXECUTION` и счетчик созданных сделок `COUNTER_REPEAT`
6. Создайте сделку по шаблону вне расписания методом [crm.deal.recurring.expose](./crm-deal-recurring-expose.md)
7. Подпишитесь на [события регулярных сделок](./events/index.md), чтобы получать уведомления в приложение
8. Когда шаблон больше не нужен, удалите сделку-шаблон `DEAL_ID` методом [crm.deal.delete](../crm-deal-delete.md): настройки повторения удалятся вместе с ней. Метод [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) в текущей реализации всегда возвращает ошибку

Периодичность в `PARAMS` задается в одном из двух режимов: `MODE = multiple` создает сделки регулярно с интервалом, `MODE = single` — одну сделку за заданный срок до даты `START_DATE`. Поля `PARAMS` описаны на странице метода [crm.deal.recurring.add](./crm-deal-recurring-add.md#params-fields).

## Связь регулярных сделок с другими объектами CRM

**Сделки.** Значения полей будущих сделок хранит сделка-шаблон `DEAL_ID` — как с ней работать, показано в разделе [об идентификаторах](#identifiers). Каждая сделка, созданная по шаблону, — обычная сделка, поэтому она вызывает событие [onCrmDealAdd](../events/on-crm-deal-add.md) наравне с событием [onCrmDealRecurringExpose](./events/on-crm-deal-recurring-expose.md).

**Воронки.** Воронками продаж управляет группа методов [crm.category.*](../../universal/category/index.md) с `entityTypeId = 2`. Чтобы сделки по шаблону создавались в нужной воронке, передайте ее идентификатор в поле `CATEGORY_ID`. Получить список воронок можно методом [crm.category.list](../../universal/category/crm-category-list.md).

**Товары.** Товарные позиции сделки-шаблона копируются в каждую новую сделку. Изменить их можно группой методов [crm.item.productrow.*](../../universal/product-rows/index.md): передайте `ownerType = D` и `DEAL_ID` в параметре `ownerId`.

**Клиенты.** Компания и контакты сделки-шаблона тоже переносятся в новые сделки. Компанию меняет поле `COMPANY_ID` сделки-шаблона, контакты — группа методов [crm.deal.contact.*](../contacts/index.md) с идентификатором `DEAL_ID`.

## Обзор методов и событий {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: в зависимости от метода. `add` — пользователь с правом «изменения» исходной сделки и правом «добавления» сделок, `update` — пользователь с правом «чтения» и правом «изменения» сделки-шаблона, `get` — пользователь с правом «чтения» сделки-шаблона, `list` — пользователь с правом «чтения» сделок, `delete` — пользователь с правом «удаления» сделки-шаблона, `expose` — пользователь с правом «чтения» сделки-шаблона и правом «добавления» сделок в воронке шаблона, `fields` — любой пользователь с доступом к CRM

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [crm.deal.recurring.add](./crm-deal-recurring-add.md) | Создает шаблон регулярной сделки ||
    || [crm.deal.recurring.update](./crm-deal-recurring-update.md) | Изменяет настройки шаблона регулярной сделки ||
    || [crm.deal.recurring.get](./crm-deal-recurring-get.md) | Возвращает настройки шаблона регулярной сделки по идентификатору ||
    || [crm.deal.recurring.list](./crm-deal-recurring-list.md) | Возвращает список настроек шаблонов регулярных сделок ||
    || [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) | Удаляет настройки повторения, в текущей реализации всегда возвращает ошибку ||
    || [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) | Создает сделку по шаблону вне расписания ||
    || [crm.deal.recurring.fields](./crm-deal-recurring-fields.md) | Возвращает описание полей шаблона регулярной сделки ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [onCrmDealRecurringAdd](./events/on-crm-deal-recurring-add.md) | При создании шаблона регулярной сделки ||
    || [onCrmDealRecurringUpdate](./events/on-crm-deal-recurring-update.md) | При изменении настроек повторения, после создания сделки по шаблону и когда сделку по расписанию не удалось создать ||
    || [onCrmDealRecurringDelete](./events/on-crm-deal-recurring-delete.md) | При удалении настроек повторения вместе со сделкой-шаблоном ||
    || [onCrmDealRecurringExpose](./events/on-crm-deal-recurring-expose.md) | При создании сделки по шаблону ||
    |#

{% endlist %}
