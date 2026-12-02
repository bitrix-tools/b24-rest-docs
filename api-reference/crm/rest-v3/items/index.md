# Элементы CRM в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note info "" %}

Методы относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Методы группы создают, изменяют, читают и удаляют элементы CRM: сделки, лиды, контакты, компании, предложения, счета, мои компании и элементы смарт-процессов. Тип объекта входит в имя метода: `crm.deal.add` создает сделку, `crm.lead.add` — лид, `crm.smartprocess1038.add` — элемент смарт-процесса с идентификатором типа `1038`. Отдельные методы возвращают права текущего пользователя на элемент, задают основную компанию контакта и создают сделку из предложения.

> Быстрый переход: [все методы](#all-methods)

## Типы объектов и имена методов

Для каждого действия в документации одна страница на все типы объектов. В начале страницы — таблица с именем метода для каждого типа.

#|
|| **Тип объекта** | **Сегмент в имени метода** | **Пример** | **Поля** ||
|| Сделка | `deal` | `crm.deal.add` | [Поля сделки](./fields-deal.md) ||
|| Лид | `lead` | `crm.lead.add` | [Поля лида](./fields-lead.md) ||
|| Контакт | `contact` | `crm.contact.add` | [Поля контакта](./fields-contact.md) ||
|| Компания | `company` | `crm.company.add` | [Поля компании](./fields-company.md) ||
|| Предложение | `quote` | `crm.quote.add` | [Поля предложения](./fields-quote.md) ||
|| Счет | `smartinvoice` | `crm.smartinvoice.add` | [Поля счета](./fields-smart-invoice.md) ||
|| Моя компания | `mycompany` | `crm.mycompany.add` | [Поля моей компании](./fields-my-company.md) ||
|| Смарт-процесс | `smartprocess<entityTypeId>` | `crm.smartprocess1038.add` | [Поля смарт-процесса](./fields-smart-process.md) ||
|#

Идентификатор типа смарт-процесса `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). Имя метода пишется в нижнем регистре: `crm.smartinvoice.add`, а не `crm.smartInvoice.add`.

Набор методов смарт-процесса зависит от настроек его типа. Например, без привязки клиента у типа нет метода `setprimarycontact`. Какие поля зависят от настроек, описано на странице [полей смарт-процесса](./fields-smart-process.md).

## Как начать работу

1. Узнайте поля типа объекта на его странице полей или методом [crm.<тип>.field.list](../fields/crm-entity-field-list-rest-v3.md). Метод показывает, какие поля можно изменять, фильтровать и сортировать
2. Создайте элемент методом [crm.<тип>.add](./crm-entity-add-rest-v3.md). У лида, компании и моей компании обязательно поле `title`, у контакта — `name` или `lastName`. Чтобы создать элемент по образцу существующего, используйте [crm.<тип>.copy](./crm-entity-copy-rest-v3.md): метод копирует поля и товарные позиции, а в `fields` можно переопределить значения. Дела не копируются, у документов CRM метода нет
3. Получите элемент методом [crm.<тип>.get](./crm-entity-get-rest-v3.md) или список элементов методом [crm.<тип>.list](./crm-entity-list-rest-v3.md). Без параметра `select` методы возвращают только `id`: перечислите нужные поля в `select`
4. Измените элемент методом [crm.<тип>.update](./crm-entity-update-rest-v3.md). Чтобы добавить или удалить одно значение множественного поля, например телефон или контакт, используйте [crm.<тип>.addfieldvalue](./crm-entity-add-field-value-rest-v3.md) и [crm.<тип>.deletefieldvalue](./crm-entity-delete-field-value-rest-v3.md). Проверить заранее, может ли пользователь изменить и удалить элемент и на какие стадии перевести, можно методом [crm.<тип>.permissions.get](./crm-entity-permissions-get-rest-v3.md)
5. Удалите элемент методом [crm.<тип>.delete](./crm-entity-delete-rest-v3.md)

## Моя компания

Моя компания — компания, от имени которой вы работаете с клиентами: ее реквизиты подставляются в счета и документы. Методы `crm.company.*` не возвращают мои компании, а методы `crm.mycompany.*` не возвращают компании клиентов.

Методы `crm.mycompany.*` доступны только администратору CRM. Если нужно прочитать название, контакты и реквизиты моей компании без прав администратора, используйте [crm.mycompany.basic.get](./crm-my-company-basic-get-rest-v3.md) и [crm.mycompany.basic.list](./crm-my-company-basic-list-rest-v3.md): им достаточно права на чтение компаний, счетов или документов.

## Связь с другими объектами

Элемент CRM связан с воронками, пользовательскими полями, контактами и компаниями, другими элементами CRM, товарами, реквизитами, делами, историей изменений, корзиной и видом карточки.

**Воронки и стадии.** Воронка элемента хранится в поле `categoryId`, стадия — в `stageId`. Значения получают методами [crm.<тип>.category.list](../categories/crm-entity-category-list-rest-v3.md) и [crm.<тип>.category.stage.list](../categories/crm-entity-category-stage-list-rest-v3.md). Воронки есть у сделок, контактов, компаний и смарт-процессов, стадии — у сделок и смарт-процессов. Стадии текущей воронки, на которые пользователь может перевести элемент, возвращает метод [crm.<тип>.permissions.get](./crm-entity-permissions-get-rest-v3.md) в поле `allowedStagesId`.

**Пользовательские поля.** Значения передаются в тех же `fields` по имени поля, например `UF_CRM_1687529546`. Создают и меняют сами поля методы группы [crm.<тип>.field.custom.*](../fields/crm-entity-field-custom-list-rest-v3.md).

**Контакты и компании.** Сделка, лид, предложение, счет и элемент смарт-процесса привязываются к контактам через поле `contactsId`, к компании — через `companyId`. Основной контакт задает метод [crm.<тип>.setprimarycontact](./crm-entity-set-primary-contact-rest-v3.md). Контакт привязывается к компаниям через поле `companiesId`, основная компания приходит в `companyId`. Основную компанию контакта задает метод [crm.contact.setprimarycompany](./crm-contact-set-primary-company-rest-v3.md).

**Предложение и сделка.** Сделку на основании предложения создает метод [crm.quote.convert](./crm-quote-convert-rest-v3.md) с `entityTypeId` равным `2`. Метод проверяет обязательные поля сделки и запускает ее роботов и бизнес-процессы. Пользовательские поля предложения должны быть синхронизированы с полями сделки, иначе сделка не создается.

**Товарные позиции.** Товары сделки, лида, предложения, счета и смарт-процесса хранятся отдельно от полей элемента. С ними работают методы группы [crm.<тип>.productrow.*](../product-rows/crm-entity-product-row-list-rest-v3.md).

**Реквизиты и адреса.** Реквизиты и адреса контакта и компании — отдельные объекты, их методы описаны в группах [crm.<тип>.requisite.*](../requisites/crm-entity-requisite-list-rest-v3.md) и [crm.<тип>.address.*](../addresses/crm-entity-address-list-rest-v3.md).

**Дела.** Дела элемента возвращает метод [crm.<тип>.activity.list](../activities/crm-entity-activity-list-rest-v3.md), звонки — [crm.<тип>.activity.call.list](../activities/crm-entity-activity-call-list-rest-v3.md), чаты открытых линий — [crm.<тип>.activity.openline.list](../activities/crm-entity-activity-openline-list-rest-v3.md).

**История и корзина.** Историю изменения полей элемента возвращает метод [crm.<тип>.history.list](../history/crm-entity-history-list-rest-v3.md), историю стадий — [crm.<тип>.stagehistory.list](../history/crm-entity-stage-history-list-rest-v3.md). Если для типа объекта включена корзина, удаленный элемент попадает в нее. Список удаленных элементов возвращает [crm.recyclebin.list](../recyclebin/crm-recyclebin-list-rest-v3.md), восстанавливает элемент [crm.recyclebin.restore](../recyclebin/crm-recyclebin-restore-rest-v3.md). Восстановленный элемент получает новый идентификатор.

**Карточка элемента.** Какие поля и блоки видит пользователь в карточке, задают [виды карточки](../detail-page-layout/index.md).

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами на элементы этого типа объекта CRM. Для моей компании — администратор CRM

### Основные

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.add](./crm-entity-add-rest-v3.md) | Создает элемент ||
|| [crm.<тип>.update](./crm-entity-update-rest-v3.md) | Изменяет элемент ||
|| [crm.<тип>.get](./crm-entity-get-rest-v3.md) | Возвращает элемент по идентификатору ||
|| [crm.<тип>.list](./crm-entity-list-rest-v3.md) | Возвращает список элементов с фильтром, сортировкой и постраничной навигацией ||
|| [crm.<тип>.copy](./crm-entity-copy-rest-v3.md) | Создает копию элемента, в `fields` можно переопределить значения полей ||
|| [crm.<тип>.delete](./crm-entity-delete-rest-v3.md) | Удаляет элемент ||
|| [crm.<тип>.aggregate](./crm-entity-aggregate-rest-v3.md) | Считает элементы по фильтру ||
|| [crm.<тип>.permissions.get](./crm-entity-permissions-get-rest-v3.md) | Возвращает права текущего пользователя на элемент: изменение, удаление и доступные стадии ||
|| [crm.<тип>.permissions.field.list](./crm-entity-permissions-field-list-rest-v3.md) | Возвращает список полей прав на элемент ||
|| [crm.<тип>.permissions.field.get](./crm-entity-permissions-field-get-rest-v3.md) | Возвращает описание поля прав на элемент по имени ||
|| [crm.quote.convert](./crm-quote-convert-rest-v3.md) | Создает сделку из предложения ||
|#

### Множественные поля и контакты

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.addfieldvalue](./crm-entity-add-field-value-rest-v3.md) | Добавляет значение в множественное поле и сохраняет остальные ||
|| [crm.<тип>.deletefieldvalue](./crm-entity-delete-field-value-rest-v3.md) | Удаляет значение из множественного поля и сохраняет остальные ||
|| [crm.<тип>.setprimarycontact](./crm-entity-set-primary-contact-rest-v3.md) | Делает привязанный контакт основным ||
|| [crm.contact.setprimarycompany](./crm-contact-set-primary-company-rest-v3.md) | Делает привязанную компанию основной у контакта ||
|#

### Моя компания

#|
|| **Метод** | **Описание** ||
|| [crm.mycompany.basic.get](./crm-my-company-basic-get-rest-v3.md) | Возвращает название, контакты и реквизиты моей компании ||
|| [crm.mycompany.basic.list](./crm-my-company-basic-list-rest-v3.md) | Возвращает список моих компаний с контактами и реквизитами ||
|#

### Поля объектов

#|
|| **Страница** | **Описание** ||
|| [Поля сделки](./fields-deal.md) | Поля сделки, их типы и признаки ||
|| [Поля лида](./fields-lead.md) | Поля лида, их типы и признаки ||
|| [Поля контакта](./fields-contact.md) | Поля контакта, их типы и признаки ||
|| [Поля компании](./fields-company.md) | Поля компании, их типы и признаки ||
|| [Поля предложения](./fields-quote.md) | Поля предложения, их типы и признаки ||
|| [Поля счета](./fields-smart-invoice.md) | Поля счета, их типы и признаки ||
|| [Поля моей компании](./fields-my-company.md) | Поля моей компании, их типы и признаки ||
|| [Поля смарт-процесса](./fields-smart-process.md) | Поля смарт-процесса и их зависимость от настроек типа ||
|#
