# Элементы CRM в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note info "" %}

Методы относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Методы группы создают, изменяют, читают и удаляют элементы CRM: сделки, лиды, контакты, компании, предложения, счета, мои компании и элементы смарт-процессов. Тип объекта входит в имя метода: `crm.deal.add` создает сделку, `crm.lead.add` — лид, `crm.smartprocess1038.add` — элемент смарт-процесса с идентификатором типа `1038`. Отдельные методы возвращают права текущего пользователя на элемент, задают основную компанию контакта, создают сделку из предложения, счет или предложение из сделки.

> Быстрый переход: [все методы](#all-methods)

## Типы объектов и имена методов

Для каждого действия в документации одна страница на все типы объектов. В начале страницы — таблица с именем метода для каждого типа.

#|
|| **Тип объекта** | **Сегмент в имени метода** | **Пример** | **Поля** ||
|| Сделка | `deal` | `crm.deal.add` | [Поля сделки](./fields-deal.md) ||
|| Лид | `lead` | `crm.lead.add` | [Поля лида](./fields-lead.md) ||
|| Контакт | `contact` | `crm.contact.add` | [Поля контакта](./fields-contact.md) ||
|| Компания | `company` | `crm.company.add` | [Поля компании](./fields-company.md) ||
|| Контакт поставщика | `contractorcontact` | `crm.contractorcontact.add` | [Поля контакта](./fields-contact.md) ||
|| Контакт для подписи | `documentcontact` | `crm.documentcontact.add` | [Поля контакта](./fields-contact.md) ||
|| Компания-поставщик | `contractorcompany` | `crm.contractorcompany.add` | [Поля компании](./fields-company.md) ||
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
6. Если в CRM несколько элементов об одном клиенте или одной сделке, объедините их методом [crm.<тип>.duplicate.merge](./crm-entity-duplicate-merge-rest-v3.md)

## Моя компания

Моя компания — компания, от имени которой вы работаете с клиентами: ее реквизиты подставляются в счета и документы. Методы `crm.company.*` не возвращают мои компании, а методы `crm.mycompany.*` не возвращают компании клиентов.

Методы `crm.mycompany.*`, кроме `getdefault`, доступны только администратору CRM. Если нужно прочитать название, контакты и реквизиты моей компании без прав администратора, используйте [crm.mycompany.basic.get](./crm-my-company-basic-get-rest-v3.md) и [crm.mycompany.basic.list](./crm-my-company-basic-list-rest-v3.md): им достаточно права на чтение компаний, счетов или документов.

Основная моя компания — та, которую CRM подставляет продавцом в счета и документы, если компания не выбрана. Метод [crm.mycompany.getdefault](./crm-my-company-get-default-rest-v3.md) возвращает ее без прав администратора, а назначить ее может только администратор CRM методом [crm.mycompany.setdefault](./crm-my-company-set-default-rest-v3.md).

## Поставщики и контакты для подписи {#system-categories}

Контакты и компании поставщиков и контакты для подписи документов хранятся в системных воронках контактов и компаний. Методы `crm.contact.*` и `crm.company.*` такие записи не возвращают. Для них есть отдельные группы методов:

#|
|| **Группа методов** | **Записи** | **Методы** ||
|| `crm.contractorcontact.*` | Контакты поставщиков, системная воронка контактов с кодом `CATALOG_CONTRACTOR_CONTACT` | Те же, что у `crm.contact.*` ||
|| `crm.documentcontact.*` | Контакты для подписи документов, системная воронка контактов с кодом `SMART_DOCUMENT_CONTACT` | Те же, что у `crm.contact.*` ||
|| `crm.contractorcompany.*` | Компании-поставщики, системная воронка компаний с кодом `CATALOG_CONTRACTOR_COMPANY` | Те же, что у `crm.company.*`, кроме `crm.company.addbyinn` и `crm.company.requisite.addbyinn` ||
|#

Параметры, поля и ответы методов групп совпадают с методами контактов и компаний. Отдельных страниц у них нет: имя метода для каждой группы указано в таблице «Имя метода для типа объекта» на странице метода. Например, контакт поставщика создает метод `crm.contractorcontact.add` по правилам [crm.<тип>.add](./crm-entity-add-rest-v3.md), а поля описаны на странице [полей контакта](./fields-contact.md).

Воронку задает группа методов, передавать ее не нужно. Метод `crm.contractorcontact.add` создает контакт сразу в воронке поставщиков. Методы элементов, реквизитов, адресов, дел, комментариев, истории и видов карточки работают только с записями своей воронки. На идентификатор записи из другой воронки они отвечают ошибкой «Запись с ID = `2185` не найдена».

{% note warning "" %}

Методы настроек действуют на все контакты или все компании, а не только на записи группы: `category.*`, `field.get`, `field.list`, `field.custom.*`, `field.custom.enum.*`, `history.field.*`, `activity.field.*`, `requisite.preset.*`. Например, `crm.contractorcontact.field.custom.add` создает пользовательское поле у всех контактов, а `crm.contractorcontact.category.list` возвращает все воронки контактов.

{% endnote %}

Как завести поставщика для складских документов, описано в статье [Как создать поставщика в CRM](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-contractor.md).

## Связь с другими объектами

Элемент CRM связан с воронками, пользовательскими полями, контактами и компаниями, другими элементами CRM, товарами, реквизитами, делами, историей изменений, корзиной и видом карточки.

**Воронки и стадии.** Воронка элемента хранится в поле `categoryId`, стадия — в `stageId`. Значения получают методами [crm.<тип>.category.list](../categories/crm-entity-category-list-rest-v3.md) и [crm.<тип>.category.stage.list](../categories/crm-entity-category-stage-list-rest-v3.md). Воронки есть у сделок, контактов, компаний и смарт-процессов, стадии — у сделок и смарт-процессов. Стадии текущей воронки, на которые пользователь может перевести элемент, возвращает метод [crm.<тип>.permissions.get](./crm-entity-permissions-get-rest-v3.md) в поле `allowedStagesId`.

**Пользовательские поля.** Значения передаются в тех же `fields` по имени поля, например `UF_CRM_1687529546`. Создают и меняют сами поля методы группы [crm.<тип>.field.custom.*](../fields/crm-entity-field-custom-list-rest-v3.md).

**Контакты и компании.** Сделка, лид, предложение, счет и элемент смарт-процесса привязываются к контактам через поле `contactsId`, к компании — через `companyId`. Основной контакт задает метод [crm.<тип>.setprimarycontact](./crm-entity-set-primary-contact-rest-v3.md). Контакт привязывается к компаниям через поле `companiesId`, основная компания приходит в `companyId`. Основную компанию контакта задает метод [crm.contact.setprimarycompany](./crm-contact-set-primary-company-rest-v3.md).

**Предложение и сделка.** Сделку на основании предложения создает метод [crm.quote.convert](./crm-quote-convert-rest-v3.md) с `entityTypeId` равным `2`. Метод проверяет обязательные поля сделки и запускает ее роботов и бизнес-процессы. Пользовательские поля предложения должны быть синхронизированы с полями сделки, иначе сделка не создается.

**Лид, сделка, контакт и компания.** Сделку, контакт или компанию из лида создает метод [crm.lead.convert](./crm-lead-convert-rest-v3.md): `entityTypeIds` — `[2]` для сделки, `[3]` для контакта, `[4]` для компании. Существующие контакт и компанию метод привязывает по параметрам `contactId` и `companyId`, а лид переводит в стадию `CONVERTED`.

**Сделка, счет и предложение.** Счет или предложение на основании сделки создает метод [crm.deal.convert](./crm-deal-convert-rest-v3.md): `entityTypeIds` — `[31]` для счета или `[7]` для предложения. В документ переходят название, сумма, валюта, клиент и товары сделки. Каждый вызов создает новый документ.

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
|| [crm.<тип>.duplicate.merge](./crm-entity-duplicate-merge-rest-v3.md) | Объединяет дубликаты в основной элемент и удаляет их. Если значения полей расходятся, возвращает список расхождений ||
|| [crm.<тип>.aggregate](./crm-entity-aggregate-rest-v3.md) | Считает элементы по фильтру ||
|| [crm.<тип>.permissions.get](./crm-entity-permissions-get-rest-v3.md) | Возвращает права текущего пользователя на элемент: изменение, удаление и доступные стадии ||
|| [crm.<тип>.permissions.field.list](./crm-entity-permissions-field-list-rest-v3.md) | Возвращает список полей прав на элемент ||
|| [crm.<тип>.permissions.field.get](./crm-entity-permissions-field-get-rest-v3.md) | Возвращает описание поля прав на элемент по имени ||
|| [crm.quote.convert](./crm-quote-convert-rest-v3.md) | Создает сделку из предложения ||
|| [crm.deal.convert](./crm-deal-convert-rest-v3.md) | Создает счет или предложение из сделки ||
|| [crm.lead.convert](./crm-lead-convert-rest-v3.md) | Конвертирует лид в сделку, контакт или компанию ||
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
|| [crm.mycompany.getdefault](./crm-my-company-get-default-rest-v3.md) | Возвращает идентификатор основной моей компании ||
|| [crm.mycompany.setdefault](./crm-my-company-set-default-rest-v3.md) | Назначает основную мою компанию ||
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
