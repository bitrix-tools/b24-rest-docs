# Настройки CRM в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note info "" %}

Методы относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Настройки CRM — общие параметры работы CRM на Битрикс24: вид раздела по умолчанию, доступ к новым элементам, корзина, контроль дубликатов, функции BitrixGPT, запись событий в историю и другие. В интерфейсе они находятся в разделе CRM > Еще > Настройки > Настройки CRM. Методы группы возвращают настройки с текущими значениями и описанием допустимых значений и изменяют одну настройку за вызов.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Прочие настройки CRM](https://helpdesk.bitrix24.ru/open/28033006/)

## Как устроена настройка

Каждая настройка — объект из трех полей:

- `id` — строковый идентификатор, например `crm.deal.default_list_view`. Его передают в методы `crm.settings.get` и `crm.settings.set`
- `value` — текущее значение. Тип значения зависит от настройки: логическое значение, число, строка, массив или объект
- `meta` — название `title`, пояснение `description` и схема значения `schema`. Схема описывает, какое значение принимает метод `crm.settings.set`, ее формат приведен на странице метода [crm.settings.list](./crm-settings-list-rest-v3.md#schema)

## Как начать работу

1. Получите настройки, доступные пользователю, методом [crm.settings.list](./crm-settings-list-rest-v3.md). Найдите нужную настройку по `id` или по названию `meta.title`
2. Прочитайте текущее значение `value` и формат значения в `meta.schema`. Одну настройку по `id` возвращает метод [crm.settings.get](./crm-settings-get-rest-v3.md)
3. Измените значение методом [crm.settings.set](./crm-settings-set-rest-v3.md). Передайте значение того типа, который задан в схеме: число, логическое значение, строку, массив или объект. Значение настройки-объекта передавайте целиком, со всеми полями
4. Проверьте ответ: метод `crm.settings.set` возвращает настройку с новым значением

## Группы настроек {#groups}

Состав настроек зависит от Битрикс24 и включенных функций, поэтому не храните список идентификаторов в приложении, а получайте его методом `crm.settings.list`.

#|
|| **Группа** | **Примеры идентификаторов** ||
|| Доступ для всех к новым лидам, контактам, компаниям, сделкам и предложениям | `crm.lead.opened`, `crm.deal.opened`, `crm.quote.opened` ||
|| Вид раздела по умолчанию: список или канбан | `crm.lead.default_list_view`, `crm.deal.default_list_view`, `crm.invoice.default_list_view`, `crm.activity.default_list_view` ||
|| Корзина: перемещать ли удаленные элементы в корзину | `crm.recycle_bin.lead.enabled`, `crm.recycle_bin.deal.enabled`, `crm.recycle_bin.company.enabled` ||
|| Контроль дубликатов при создании лидов, контактов и компаний | `crm.duplicate_control.lead.enabled`, `crm.duplicate_control.contact.enabled`, `crm.duplicate_control.company.enabled` ||
|| BitrixGPT: заполнение полей, обработка и оценка звонков, повторные продажи, помощь с текстами | `crm.copilot.fill_fields.deal.enabled`, `crm.copilot.call_assessment.enabled`, `crm.copilot.repeat_sale.enabled` ||
|| История: запись экспорта, просмотров и удаления элементов | `crm.history.view_event.enabled`, `crm.history.view_event_grouping_interval`, `crm.history.deal_deletion_event.enabled` ||
|| Форматы имени клиента, адреса, дат и ссылок на телефон | `crm.format.person_name`, `crm.format.entity_address`, `crm.format.simple_time.enabled`, `crm.format.callto` ||
|| Дела и календарь, счетчики, письма | `crm.activity.call_creates_calendar_event.enabled`, `crm.counter.activity_responsible.used`, `crm.lead.conversion.completed_activity_provider_codes`, `crm.email.service_code_allocation` ||
|| Сроки: дата завершения сделки, предложения и счета | `crm.deal.days_before_close`, `crm.quote.days_before_close`, `crm.smart_invoice.days_before_close`, `crm.deal.close_date_sync.enabled` ||
|| REST: проверка обязательных пользовательских полей | `crm.rest.required_user_field_check.enabled` ||
|| Прочие: сортировка, товары без каталога, повторные лиды, канал уведомлений клиентам, конвертация лида | `crm.layout.user_name_sorting.enabled`, `crm.product.entity_commodity_item_creation.enabled`, `crm.lead.return_customer_auto_generation.enabled`, `crm.notifications.sender`, `crm.conversion.autocreation.enabled` ||
|#

## Права {#permissions}

- Читать и изменять настройки может администратор CRM: администратор Битрикс24 или пользователь с правом изменять настройки CRM
- Настройку `crm.counter.activity_responsible.used` — режим счетчиков дел — может прочитать и пользователь с правом на чтение элементов CRM или цифровых рабочих мест. Изменить ее может только администратор CRM
- Для части настроек нужны дополнительные права. Например, настройки BitrixGPT для звонков, повторных продаж и текстов читает и изменяет только администратор настроек AI, а `crm.copilot.call_processing.automatic.enabled` изменяет только администратор Битрикс24

Для пользователя без доступа к настройкам метод `crm.settings.list` возвращает пустой список, `crm.settings.get` — ошибку «Настройка CRM не найдена», `crm.settings.set` — ошибку «Доступ запрещен».

## Связь с другими объектами

**Корзина CRM.** Настройки `crm.recycle_bin.<тип>.enabled` определяют, попадут ли удаленные элементы в корзину. Удаленные элементы возвращают и восстанавливают методы [корзины CRM](../recyclebin/index.md).

**Обязательные пользовательские поля.** Настройка `crm.rest.required_user_field_check.enabled` включает проверку обязательных пользовательских полей при создании элементов через REST. Обязательность полей задают методы [управления полями](../fields/index.md).

**Режим лидов.** Классический или простой режим CRM не входит в настройки этой группы. Его проверяют и переключают методы [режима лидов](../lead-mode/index.md). Метод прошлой версии [crm.settings.mode.get](../../crm-settings-mode-get.md) тоже возвращает режим CRM и к группе `crm.settings.*` не относится.

## Ограничения

- Метод `crm.settings.set` изменяет одну настройку за вызов. Чтобы изменить несколько, вызовите метод для каждой
- Создать новую настройку или удалить существующую через REST нельзя

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять методы: администратор CRM. Методы `crm.settings.field.*` — любой пользователь

#|
|| **Метод** | **Описание** ||
|| [crm.settings.list](./crm-settings-list-rest-v3.md) | Возвращает настройки CRM, доступные пользователю, с текущими значениями и схемой значения ||
|| [crm.settings.get](./crm-settings-get-rest-v3.md) | Возвращает настройку CRM по идентификатору ||
|| [crm.settings.set](./crm-settings-set-rest-v3.md) | Изменяет значение настройки CRM ||
|| [crm.settings.field.list](./crm-settings-field-list-rest-v3.md) | Возвращает список полей настройки CRM ||
|| [crm.settings.field.get](./crm-settings-field-get-rest-v3.md) | Возвращает описание поля настройки CRM по имени ||
|#
