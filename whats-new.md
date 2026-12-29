# Что нового?

## 2026

### 29 декабря, 2026

- Обновили обзор методов [старых счетов](./api-reference/crm/outdated/invoice/index.md) `crm.invoice.*`: с 31 декабря 2026 года старые счета автоматически переходят в режим «только выгрузка», и методы возвращают ошибку `CRM_OLD_INVOICE_DISABLED`. Для новых счетов используйте [универсальные методы](./api-reference/crm/universal/invoice.md)

### 18 декабря, 2026

- Добавили методы получения схемы полей `field.list` и `field.get` для объектов [онлайн-записи в REST 3.0](./api-reference/booking/index.md#rest-v3) `booking.*` — бронирований, ресурсов и типов ресурсов, графика работы, листа ожидания, их клиентов и связанных объектов, типов клиентов и свободного времени — и для [нумераторов документов CRM](./api-reference/crm/rest-v3/document-template-numerators/index.md): [crm.document.template.numerator.field.list](./api-reference/crm/rest-v3/document-template-numerators/crm-document-template-numerator-field-list-rest-v3.md) и [crm.document.template.numerator.field.get](./api-reference/crm/rest-v3/document-template-numerators/crm-document-template-numerator-field-get-rest-v3.md)

### 17 декабря, 2026

- Добавили методы CRM в REST 3.0: [стоп-лист CRM](./api-reference/crm/rest-v3/blacklist/index.md) `crm.blacklist.*` — добавление телефона или адреса [crm.blacklist.add](./api-reference/crm/rest-v3/blacklist/crm-blacklist-add-rest-v3.md), список записей [crm.blacklist.list](./api-reference/crm/rest-v3/blacklist/crm-blacklist-list-rest-v3.md), удаление записи [crm.blacklist.delete](./api-reference/crm/rest-v3/blacklist/crm-blacklist-delete-rest-v3.md) и добавление в стоп-лист телефонов и адресов элемента CRM [crm.blacklist.excludeEntity](./api-reference/crm/rest-v3/blacklist/crm-blacklist-exclude-entity-rest-v3.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы CRM в REST 3.0: объединение дубликатов лидов, сделок, контактов, компаний, предложений, счетов и смарт-процессов [crm.<тип>.duplicate.merge](./api-reference/crm/rest-v3/items/crm-entity-duplicate-merge-rest-v3.md)
- Обновили методы [коннекторов открытых линий](./api-reference/imopenlines/imconnector/index.md) `imconnector.*`: включать коннектор, менять его настройки, получать статус и передавать сообщения может только приложение, которое зарегистрировало коннектор. Остальные приложения получают ошибку `WRONG_APP_ID`. Как найти причину ошибки — в разделе [Владелец коннектора](./api-reference/imopenlines/imconnector/index.md#connector-owner)

### 15 декабря, 2026

- Добавили раздел [Онлайн-запись в REST 3.0](./api-reference/booking/index.md#rest-v3) `booking.*`: бронирования и их клиенты, ресурсы и типы ресурсов, график работы и свободное время, лист ожидания
- Добавили методы онлайн-записи: свободное время для записи [booking.v1.availability.slots](./api-reference/booking/booking-v1-availability-slots.md) и даты со свободным временем [booking.v1.availability.dates](./api-reference/booking/booking-v1-availability-dates.md), сделка по бронированию [booking.v1.booking.createDeal](./api-reference/booking/booking/booking-v1-booking-createdeal.md), расписание ресурса на отдельные даты [booking.v1.resource.dateslots.set](./api-reference/booking/resource/slots/booking-v1-resource-dateslots-set.md), [list](./api-reference/booking/resource/slots/booking-v1-resource-dateslots-list.md) и [unset](./api-reference/booking/resource/slots/booking-v1-resource-dateslots-unset.md)
- Добавили методы CRM в REST 3.0: [дела To-do](./api-reference/crm/rest-v3/activities/index.md) `crm.<тип>.activity.todo.*`, конвертация лида [crm.lead.convert](./api-reference/crm/rest-v3/items/crm-lead-convert-rest-v3.md), [нумераторы документов](./api-reference/crm/rest-v3/document-template-numerators/index.md) `crm.document.template.numerator.*`, [регулярные сделки, счета и элементы смарт-процессов](./api-reference/crm/rest-v3/recurring/index.md) `crm.<тип>.recurring.*`, счетчики дел [crm.<тип>.activitycounter.list](./api-reference/crm/rest-v3/activities/crm-entity-activity-counter-list-rest-v3.md), основная своя компания [crm.mycompany.getdefault](./api-reference/crm/rest-v3/items/crm-my-company-get-default-rest-v3.md) и [crm.mycompany.setdefault](./api-reference/crm/rest-v3/items/crm-my-company-set-default-rest-v3.md)
- Добавили методы оргструктуры: удаление отдела [humanresources.node.delete](./api-reference/departments/node/humanresources-node-delete.md), порядок отделов [humanresources.node.changeorder](./api-reference/departments/node/humanresources-node-changeorder.md), настройки отдела [humanresources.node.settings.get](./api-reference/departments/node/humanresources-node-settings-get.md) и [humanresources.node.settings.update](./api-reference/departments/node/humanresources-node-settings-update.md), сотрудники отдела [humanresources.node.member.list](./api-reference/departments/node-member/humanresources-node-member-list.md)
- Обновили списки CRM в REST 3.0: элементы можно [отбирать по делам, истории стадий, источнику и товарам](./api-reference/crm/rest-v3/items/crm-entity-list-rest-v3.md#extra-filters) и по колонке [вида «Дела»](./api-reference/crm/rest-v3/items/crm-entity-list-rest-v3.md#activity-view)

### 14 декабря, 2026

- Добавили методы чатов: [стикеры](./api-reference/chat-bots/chat-bots-v2/im.v2/stickers/index.md) `im.v2.Sticker.*` — загрузка файла стикера [im.v2.Sticker.upload](./api-reference/chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md), создание набора [im.v2.Sticker.Pack.add](./api-reference/chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md), добавление стикеров в набор [im.v2.Sticker.add](./api-reference/chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md), получение набора [im.v2.Sticker.Pack.get](./api-reference/chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md) и удаление набора [im.v2.Sticker.Pack.delete](./api-reference/chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-delete.md)
- Добавили методы прошлой версии для [записей о рабочем времени](./api-reference/timeman/record/index.md): список записей с фильтром и сортировкой по любому полю [timeman.worktimerecord.list](./api-reference/timeman/record/timeman-worktimerecord-list.md) и запись по идентификатору [timeman.worktimerecord.get](./api-reference/timeman/record/timeman-worktimerecord-get.md)

### 11 декабря, 2026

- Добавили методы CRM в REST 3.0: [настройки CRM](./api-reference/crm/rest-v3/settings/index.md) `crm.settings.*` — список настроек с текущими значениями и схемой значения [crm.settings.list](./api-reference/crm/rest-v3/settings/crm-settings-list-rest-v3.md), настройка по идентификатору [crm.settings.get](./api-reference/crm/rest-v3/settings/crm-settings-get-rest-v3.md) и изменение настройки [crm.settings.set](./api-reference/crm/rest-v3/settings/crm-settings-set-rest-v3.md), включая методы получения схемы полей `field.list` и `field.get`

### 9 декабря, 2026

- Добавили методы CRM в REST 3.0: счет или предложение из сделки [crm.deal.convert](./api-reference/crm/rest-v3/items/crm-deal-convert-rest-v3.md), создание, изменение и удаление цифровых рабочих мест [crm.automatedsolution.add](./api-reference/crm/automated-solution/crm-automated-solution-add-rest-v3.md), [crm.automatedsolution.update](./api-reference/crm/automated-solution/crm-automated-solution-update-rest-v3.md) и [crm.automatedsolution.delete](./api-reference/crm/automated-solution/crm-automated-solution-delete-rest-v3.md), [почтовые шаблоны](./api-reference/crm/rest-v3/email-templates/index.md) `crm.emailtemplate.*` и [сегменты повторных продаж](./api-reference/crm/rest-v3/repeat-sale-segments/index.md) `crm.repeatsale.segment.*`, включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы [штрихкодов товаров](./api-reference/catalog/product-barcode/index.md) Торгового каталога в REST 3.0: [catalog.product.barcode.list](./api-reference/catalog/product-barcode/catalog-product-barcode-list.md) возвращает штрихкоды товара или вариации, [catalog.product.barcode.set](./api-reference/catalog/product-barcode/catalog-product-barcode-set.md) заменяет их набор, включая методы получения схемы полей `field.list` и `field.get`
- Добавили в REST 3.0 [методы для поставщиков и контактов для подписи](./api-reference/crm/rest-v3/items/index.md#system-categories): `crm.contractorcontact.*`, `crm.contractorcompany.*` и `crm.documentcontact.*` работают с контактами и компаниями своей системной воронки так же, как методы `crm.contact.*` и `crm.company.*`
- Обновили методы CRM в REST 3.0: в `select` элементов появились состояния бизнес-процессов `workflowStates` и ближайшее дело `nearestActivity`, у лида — адрес `address`, у контакта и компании — реквизиты `requisite`. В списках сделок, счетов и смарт-процессов можно фильтровать и сортировать по полям основного клиента. Подробнее — в [crm.<тип>.list](./api-reference/crm/rest-v3/items/crm-entity-list-rest-v3.md). К письмам [crm.<тип>.activity.email.send](./api-reference/crm/rest-v3/activities/crm-entity-activity-email-send-rest-v3.md) и [crm.activity.email.reply](./api-reference/crm/rest-v3/activities/crm-activity-email-reply-rest-v3.md) можно прикрепить документы и файлы Диска
- Обновили [landing.block.updateStyles](./api-reference/landing/block/methods/landing-block-update-styles.md): фон элемента задает ключ `styleImage`, а параметр `returnStyleImageFiles` возвращает идентификаторы сохраненных файлов фона

### 2 декабря, 2026

- Добавили методы CRM в REST 3.0: права пользователя на элемент [crm.<тип>.permissions.get](./api-reference/crm/rest-v3/items/crm-entity-permissions-get-rest-v3.md), основная компания контакта [crm.contact.setprimarycompany](./api-reference/crm/rest-v3/items/crm-contact-set-primary-company-rest-v3.md), сделка из предложения [crm.quote.convert](./api-reference/crm/rest-v3/items/crm-quote-convert-rest-v3.md), компании и реквизиты по ИНН [crm.requisite.lookup](./api-reference/crm/rest-v3/requisites/crm-requisite-lookup-rest-v3.md), [crm.company.addbyinn](./api-reference/crm/rest-v3/requisites/crm-company-add-by-inn-rest-v3.md) и [crm.company.requisite.addbyinn](./api-reference/crm/rest-v3/requisites/crm-company-requisite-add-by-inn-rest-v3.md), СМС элемента [crm.<тип>.activity.sms.*](./api-reference/crm/rest-v3/activities/index.md), цифровые рабочие места [crm.automatedsolution.get](./api-reference/crm/automated-solution/crm-automated-solution-get-rest-v3.md) и [crm.automatedsolution.list](./api-reference/crm/automated-solution/crm-automated-solution-list-rest-v3.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили раздел [Чекин](./api-reference/stafftrack/index.md) с методами REST 3.0: отметки сотрудников за период [stafftrack.checkin.list](./api-reference/stafftrack/stafftrack-checkin-list.md), расстояние по дням [stafftrack.checkin.distance.get](./api-reference/stafftrack/stafftrack-checkin-distance-get.md) и [stafftrack.checkin.distance.list](./api-reference/stafftrack/stafftrack-checkin-distance-list.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы учета рабочего времени в REST 3.0: [рабочие отчеты](./api-reference/timeman/fullreport/index.md) [timeman.fullreport.list](./api-reference/timeman/fullreport/timeman-fullreport-list.md) и комментарии к ним [timeman.fullreport.comment.list](./api-reference/timeman/fullreport/timeman-fullreport-comment-list.md), комментарии к рабочим дням [timeman.record.comment.list](./api-reference/timeman/record/timeman-record-comment-list.md), включая методы получения схемы полей `field.list` и `field.get`. В [timeman.record.list](./api-reference/timeman/record/timeman-record-list.md) появилось поле `comments`
- Добавили в BX24.js команды [showAlert](./sdk/bx24-js-sdk/system-dialogues/bx24-show-alert.md) и [showNotification](./sdk/bx24-js-sdk/system-dialogues/bx24-show-notification.md): приложение показывает системное окно с сообщением и всплывающее уведомление Битрикс24
- В REST 3.0 у лидов, сделок, контактов, компаний и предложений появился [поиск по комментарию](./api-reference/crm/rest-v3/items/crm-entity-list-rest-v3.md#comments-search): оператор `search` для поля `comments`

### 27 ноября, 2026

- Добавили методы CRM в REST 3.0: письма [crm.activity.email.*](./api-reference/crm/rest-v3/activities/index.md) и письма элемента `crm.<тип>.activity.email.*`, [стадии предложений](./api-reference/crm/rest-v3/categories/index.md#quote-stages-methods) `crm.quote.stage.*`, [комментарии таймлайна](./api-reference/crm/rest-v3/timeline-comments/index.md) `crm.<тип>.timeline.comment.*` и удаление типа смарт-процесса [crm.smartprocess.delete](./api-reference/crm/rest-v3/smart-process-types/crm-smart-process-delete-rest-v3.md)
- Методы `crm.activity.mail.getContent` и `crm.activity.mail.getThread` удалены, используйте [crm.activity.email.get](./api-reference/crm/rest-v3/activities/crm-activity-email-get-rest-v3.md) и [crm.activity.email.getthread](./api-reference/crm/rest-v3/activities/crm-activity-email-get-thread-rest-v3.md). Метод `crm.activity.mail.reply` устарел, его заменяет [crm.activity.email.reply](./api-reference/crm/rest-v3/activities/crm-activity-email-reply-rest-v3.md)

### 25 ноября, 2026

- Добавили метод [landing.landing.cutblock](./api-reference/landing/page/block-methods/landing-landing-cut-block.md): записывает вырезание блока в историю для последующего переноса
- Добавили методы Базы знаний 2.0 в REST 3.0: [note.document.content.get](./api-reference/note/document/note-document-content-get.md) возвращает актуальный текст документа в Markdown, [note.document.content.edit](./api-reference/note/document/note-document-content-edit.md) изменяет его точечными заменами или полностью

### 24 ноября, 2026

- Добавили методы [biconnector.key.*](./api-reference/biconnector/key/index.md): приложение создает ключи доступа BI-коннектора, получает их значения, включает, отключает и удаляет ключи

### 23 ноября, 2026

- Добавили методы CRM в REST 3.0: [типы смарт-процессов](./api-reference/crm/rest-v3/smart-process-types/index.md) `crm.smartprocess.*`, [историю изменений и историю стадий](./api-reference/crm/rest-v3/history/index.md) элементов, [корзину CRM](./api-reference/crm/rest-v3/recyclebin/index.md), копирование элемента [crm.<тип>.copy](./api-reference/crm/rest-v3/items/crm-entity-copy-rest-v3.md), [звонки](./api-reference/crm/rest-v3/activities/crm-entity-activity-call-list-rest-v3.md) и [чаты открытых линий](./api-reference/crm/rest-v3/activities/crm-entity-activity-openline-list-rest-v3.md) элемента, справочник типов пользовательских полей [customfieldtype](./api-reference/crm/rest-v3/dictionaries/crm-dictionary-list-rest-v3.md#custom-field-types)
- Добавили метод [tasks.flow.Team.list](./api-reference/tasks/flow/tasks-flow-team-list.md): возвращает сотрудников команды потока, с параметром `withNavigation` — с данными постраничной навигации
- Добавили методы шаблонов задач в REST 3.0: шаблон [tasks.template.*](./api-reference/tasks/template/index.md#rest-v3), его файлы, история, повторение и создание задачи по шаблону, чек-лист [tasks.template.checklist.*](./api-reference/tasks/template/checklist/tasks-template-checklist-get-rest-v3.md) и связи шаблонов [tasks.template.relation.*](./api-reference/tasks/template/relation/index.md). Поля шаблона описаны на странице [Поля шаблона задачи v 3.0](./api-reference/tasks/template/fields-rest-v3.md)

### 19 ноября, 2026

- Добавили методы [syncconnector.followup.*](./api-reference/telephony/follow-up/index.md#sync) в REST 3.0: получают Follow-up звонков Битрикс24 Синк — список за период и итоги одной страницы подробного разбора, включая методы получения схемы полей `field.list` и `field.get`
- Обновили методы [call.followup.*](./api-reference/telephony/follow-up/index.md): теперь они возвращают Follow-up звонков Битрикс24 Синк вместе с Follow-up звонков Битрикс24, а новое поле `source` показывает источник: `call` или `sync`

### 18 ноября, 2026

- Добавили метод [tasks.template.list](./api-reference/tasks/template/tasks-template-list.md): возвращает список шаблонов задач, доступных пользователю, с фильтром, сортировкой и выбором полей

### 17 ноября, 2026

- Добавили методы складов и остатков Торгового каталога в REST 3.0: [catalog.store.*](./api-reference/catalog/store/index.md) и [catalog.store.product.*](./api-reference/catalog/store-product/index.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы свойств товаров Торгового каталога в REST 3.0: [catalog.product.property.get](./api-reference/catalog/product-property/catalog-product-property-get-rest-v3.md), [catalog.product.property.list](./api-reference/catalog/product-property/catalog-product-property-list-rest-v3.md), [catalog.product.property.update](./api-reference/catalog/product-property/catalog-product-property-update-rest-v3.md) и [catalog.product.property.delete](./api-reference/catalog/product-property/catalog-product-property-delete-rest-v3.md), значения списочных свойств [catalog.product.property.enum.*](./api-reference/catalog/product-property-enum/index.md), параметры свойств [catalog.product.property.feature.*](./api-reference/catalog/product-property-feature/index.md) и секционные настройки свойств [catalog.product.property.section.*](./api-reference/catalog/product-property-section/index.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы [catalog.pricetype.group.list](./api-reference/catalog/price-type/price-type-group/catalog-price-type-group-list-rest-v3.md), [catalog.pricetype.lang.get](./api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-get-rest-v3.md) и [catalog.pricetype.lang.list](./api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-list-rest-v3.md) в REST 3.0
- Обновили [catalog.product.property.add](./api-reference/catalog/product-property/catalog-product-property-add-rest-v3.md) в REST 3.0: метод создает свойства всех типов, флаги принимает значениями `true` и `false` и возвращает все поля свойства. В [catalog.pricetype.group.add](./api-reference/catalog/price-type/price-type-group/catalog-price-type-group-add-rest-v3.md) поле `access` теперь принимает `true` и `false` вместо `Y` и `N`

### 12 ноября, 2026

- Добавили метод [voximplant.user.deactivatePhone](./api-reference/telephony/voximplant/users/voximplant-user-deactivate-phone.md): снимает у сотрудника признак наличия SIP-аппарата

### 5 ноября, 2026

- Добавили методы CRM в REST 3.0: элементы, поля, воронки и стадии, товарные позиции, реквизиты, адреса, дела, виды карточки и справочники. Аналоги старых методов собраны на странице [Переход на новые методы CRM](./api-reference/crm/migration.md), все группы — в [обзоре CRM](./api-reference/crm/index.md)

### 3 ноября, 2026

- Добавили метод [task.checklistitem.deleteall](./api-reference/tasks/checklist-item/task-checklist-item-delete-all.md): удаляет все чек-листы задачи одним вызовом

### 23 октября, 2026

- Добавили методы [sign.b2e.provider.*](./api-reference/sign/index.md#providers) в раздел КЭДО: администратор может подключить к Битрикс24 собственный провайдер подписи методом [sign.b2e.provider.add](./api-reference/sign/sign-b2e-provider-add.md), изменить его данные методом [sign.b2e.provider.update](./api-reference/sign/sign-b2e-provider-update.md), получить список провайдеров методом [sign.b2e.provider.tail](./api-reference/sign/sign-b2e-provider-tail.md) и отключить провайдера методом [sign.b2e.provider.delete](./api-reference/sign/sign-b2e-provider-delete.md). Методы работают только из приложения с OAuth-авторизацией

### 22 октября, 2026

- Добавили методы [crm.form.*](./api-reference/crm/form/index.md) в REST 3.0 для работы с CRM-формами: поиск и получение конфигурации формы, создание с проверкой конфигурации до сохранения, частичное изменение, включение и выключение с учетом лимита активных форм, удаление, справочники конструктора и полей объектов CRM, код для размещения на сайте и настройка кнопки и автопоказа, просмотр виджетов сайта и открытых линий формы
- Добавили методы Торгового каталога в REST 3.0: [catalog.catalog.*](./api-reference/catalog/catalog/index.md) с новыми методами [catalog.catalog.add](./api-reference/catalog/catalog/catalog-catalog-add.md), [catalog.catalog.update](./api-reference/catalog/catalog/catalog-catalog-update.md) и [catalog.catalog.delete](./api-reference/catalog/catalog/catalog-catalog-delete.md), [catalog.section.*](./api-reference/catalog/section/index.md), [catalog.measure.*](./api-reference/catalog/measure/index.md) и [catalog.vat.*](./api-reference/catalog/vat/index.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы цен Торгового каталога в REST 3.0: [catalog.price.*](./api-reference/catalog/price/index.md), [catalog.pricetype.*](./api-reference/catalog/price-type/index.md) с привязками к группам покупателей [catalog.pricetype.group.*](./api-reference/catalog/price-type/price-type-group/index.md) и переводами названий [catalog.pricetype.lang.*](./api-reference/catalog/price-type/price-type-lang/index.md), [catalog.roundingrule.*](./api-reference/catalog/rounding-rule/index.md), [catalog.extra.*](./api-reference/catalog/extra/index.md) и [catalog.ratio.*](./api-reference/catalog/ratio/index.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы товаров Торгового каталога в REST 3.0: [catalog.product.*](./api-reference/catalog/product/index.md), [catalog.product.sku.*](./api-reference/catalog/product/sku/index.md), [catalog.product.offer.*](./api-reference/catalog/product/offer/index.md), [catalog.product.service.*](./api-reference/catalog/product/service/index.md), [catalog.product.image.*](./api-reference/catalog/product-image/index.md), справочники [catalog.product.type.list](./api-reference/catalog/product/catalog-product-type-list.md) и [catalog.product.property.type.list](./api-reference/catalog/product-property/catalog-product-property-type-list.md), методы [catalog.product.fields.getbyfilter](./api-reference/catalog/product/catalog-product-fields-get-by-filter.md) и [catalog.product.property.add](./api-reference/catalog/product-property/catalog-product-property-add-rest-v3.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили методы складского учета Торгового каталога в REST 3.0: [catalog.document.*](./api-reference/catalog/document/index.md) с проведением и отменой проведения, режимом складского учета и справочником типов документов, [catalog.document.element.*](./api-reference/catalog/document/document-element/index.md), [catalog.document.contractor.*](./api-reference/catalog/documentcontractor/index.md), [catalog.document.userfield.*](./api-reference/catalog/userfield-document/index.md), справочник поставщиков [catalog.contractor.*](./api-reference/catalog/contractor/index.md) и [catalog.contract.agent.delete](./api-reference/catalog/agent-contract/catalog-contract-agent-delete.md), включая методы получения схемы полей `field.list` и `field.get`
- Добавили раздел [Форум](./api-reference/forum/index.md) в REST 3.0: удаление сообщений форума и комментариев методом [forum.message.delete](./api-reference/forum/message/forum-message-delete.md), пользовательские поля сообщений [forum.message.field.custom.*](./api-reference/forum/userfield/index.md) и значения полей типа «Список» `forum.message.field.custom.enum.*`
- Добавили раздел [Инфоблоки](./api-reference/iblock/index.md) в REST 3.0: получение элементов инфоблока со свойствами методами [iblock.element.get](./api-reference/iblock/iblock-element-get.md) и [iblock.element.list](./api-reference/iblock/iblock-element-list.md) и схема полей элемента. Методы работают только с инфоблоками, у которых в административной панели включен доступ через REST

### 21 октября, 2026

- Добавили методы Базы знаний 2.0 в REST 3.0: [note.document.list](./api-reference/note/document/note-document-list.md) для получения всех доступных документов, [note.document.move](./api-reference/note/document/note-document-move.md) и [note.collection.move](./api-reference/note/collection/note-collection-move.md) для перемещения документов и баз знаний, [note.document.unarchive](./api-reference/note/document/note-document-unarchive.md) и [note.collection.unarchive](./api-reference/note/collection/note-collection-unarchive.md) для возврата из архива, [note.document.restore](./api-reference/note/document/note-document-restore.md) и [note.collection.restore](./api-reference/note/collection/note-collection-restore.md) для восстановления из корзины, [note.file.list](./api-reference/note/file/note-file-list.md) для получения списка файлов документа
- Добавили метод [log.blogcomment.get](./api-reference/log/blogcomment/log-blogcomment-get.md): получает опубликованные комментарии к сообщению Ленты новостей с прикрепленными файлами и поддерживает постраничную выдачу

### 17 сентября, 2026

- Добавили методы [biconnector.table.*](./api-reference/biconnector/table/index.md) для работы с таблицами BI-Конструктора: создание, обновление описания, получение по идентификатору, список с фильтром, удаление, обновление состава колонок и описание полей

### 16 сентября, 2026

- Добавили страницу [Как выполнить пакет запросов batch 3.0](./settings/how-to-call-rest-api/batch-v3.md): описали последовательное выполнение методов REST 3.0 и передачу результатов между подзапросами через `$ref` и `$refArray`

### 10 сентября, 2026

- Добавили туториал [Как работать с полем Привязка к справочникам CRM](./tutorials/field-types/how-to-use-crm-status-field.md)
- Добавили туториал [Как работать с полем Привязка к элементам инфоблоков](./tutorials/field-types/how-to-use-iblock-binding-field.md)
- Добавили туториал [Как работать с полем Привязка к разделам инфоблоков](./tutorials/field-types/how-to-use-iblock-section-binding-field.md)
- Добавили туториал [Как работать с полем типа Список](./tutorials/field-types/how-to-use-enumeration-field.md)
- Добавили туториал [Как сохранить сумму оплат в поле сделки](./tutorials/crm/how-to-edit-crm-objects/how-to-set-paid-sum-to-deal.md)
- Собрали туториалы по работе с полями в отдельный раздел [Типы полей](./tutorials/field-types/index.md)

### 08 сентября, 2026

- Добавили туториал [Как передать незавершенные задачи уволенного сотрудника](./tutorials/tasks/how-to-delegate-fired-employee-tasks.md)
- Добавили туториал [Как передать или завершить дела уволенного сотрудника](./tutorials/crm/how-to-edit-crm-objects/how-to-transfer-fired-employee-activities.md)

### 04 сентября, 2026

- Обновили документацию: [Доступные скоупы Битрикс24](./api-reference/scopes/permissions.md), [Вложения в сообщениях](./api-reference/chats/messages/attachments.md), [Интеграция UI Kit с REST API и бизнес-логикой](./api-reference/widgets/ui-kit/app-logic.md), [Работа в контексте текущего пользователя](./sdk/crest-php-sdk/using-in-users-context.md), [Установка умных сценариев](./settings/app-installation/smart-scripts-installation.md), [Callback установки](./settings/app-installation/mass-market-apps/installation-callback.md)

### 03 сентября, 2026

- Добавили событие [ONAPPUSERREADY](./api-reference/common/events/on-app-user-ready.md) для получения долгоживущей авторизации системного пользователя приложения после установки

### 01 сентября, 2026

- Добавили туториал [Как перенести файл из поля CRM в задачу](./tutorials/tasks/how-to-transfer-file-from-crm-to-task.md)
- Добавили туториал [Как отправить письмо из подключенного ящика](./tutorials/mail/how-to-send-email-from-mailbox.md)
- Добавили туториал [Как создать дело CRM из входящего письма](./tutorials/mail/how-to-create-crm-activity-from-email.md)
- Добавили туториал [Как работать с полем Привязка к элементам CRM](./tutorials/field-types/how-to-use-crm-binding-field.md)

### 31 августа, 2026

- Добавили методы [imopenlines.v2.*](./api-reference/imopenlines/statistics/index.md) для статистики открытых линий: агрегаты, список сессий, метрики сессий, оценки, переводы и нагрузка операторов
- Добавили туториал [Как автоматически заполнить зависимое поле CRM после изменения основного поля](./tutorials/field-types/how-to-autofill-dependent-field.md)

### 28 августа, 2026

- Обновили документацию: [Виджеты, встраиваемые в интерфейс объектов пользовательских типов CRM](./api-reference/crm/universal/widgets.md), [Локальные приложения](./local-integrations/local-apps.md), [Типовые кейсы использования REST API в CRM и туториалы](./api-reference/crm/tutorials.md), [Компоненты и шаблоны](./api-reference/widgets/ui-kit/components.md), [Установка отраслевых CRM](./settings/app-installation/vertical-crm-installation.md)
- Добавили туториал [Как создать свое действие для бизнес-процесса](./tutorials/bizproc/how-to-create-custom-activity.md)
- Добавили туториал [Как посчитать затраченное время по задачам для каждого сотрудника](./tutorials/tasks/how-to-calculate-employee-time-by-tasks.md)

### 26 августа, 2026

- Добавили метод [tasks.task.gantt.link.list](./api-reference/tasks/tasks-task-gantt-link-list.md): получает связи Ганта задачи с типом связи и поддерживает постраничную выдачу
- Добавили страницу [Ограничения длины полей CRM](./api-reference/crm/field-length-limits.md): максимальная длина стандартных полей основных объектов CRM и способ получить лимиты пользовательских полей
- Добавили статью [Как скачать файлы](./api-reference/files/how-to-download-files.md): виды файловых полей, ссылки для скачивания и получение файлов из CRM, Диска, задач, ленты, чатов, каталога и других разделов

### 22 августа, 2026

- Разделили контексты исполнения в разделе [Интерфейс, навигация и контекст](./sdk/bx24-js-sdk/additional-functions/index.md). Объект `Messenger` доступен только коду на домене Битрикс24. Приложение работает в своем фрейме, на другом origin, — рантайма Битрикс24 в нем нет, поэтому `Messenger.*` и `BX.Runtime.loadExtension` из приложения не вызываются
- Вернули методы [BX24.im.callTo](./sdk/bx24-js-sdk/additional-functions/bx24-im-call-to.md), [BX24.im.phoneTo](./sdk/bx24-js-sdk/additional-functions/bx24-im-phone-to.md), [BX24.im.openMessenger](./sdk/bx24-js-sdk/additional-functions/bx24-im-open-messenger.md) и [BX24.im.openHistory](./sdk/bx24-js-sdk/additional-functions/bx24-im-open-history.md) и сняли с них статус DEPRECATED: для приложения во фрейме это единственный способ поднять звонок или открыть чат, замены у них нет
- Удалили страницы `Messenger.startVideoCall`, `Messenger.startPhoneCall` и `Messenger.openChat` из раздела BX24 JS SDK. Они описывали API, недоступный приложению во фрейме, и предлагали его как замену методам `BX24.im.*` — код по этим примерам в приложении не работал
- Добавили плашки о границе контекстов: на страницы методов `BX24.im.*` и в обзор раздела — о работе приложения во фрейме, в статью [Передача контекста боту при открытии чата](./api-reference/chat-bots/chat-bots-v2/imbot.v2/bot-context.md) — о доступности объекта `Messenger` только коду на домене Битрикс24
- Описали deprecation-нотис, который портал печатает в консоли при вызове `BX24.im.*`: он рекомендует перейти на `Messenger.*` и для приложения во фрейме неверен — эти методы принадлежат верхнему окну и из фрейма недостижимы

### 20 августа, 2026

- Обновили страницу [Входящие и исходящие вебхуки](./local-integrations/local-webhooks.md): добавили сценарии создания вебхуков, примеры GET-запросов для быстрой проверки методов и ограничения для рабочих интеграций
- Добавили методы [crm.quote.contact.*](./api-reference/crm/quote/contacts/index.md) для связи контактов с коммерческим предложением
- Добавили метод [sign.b2e.hcmlink.document.get](./api-reference/sign/sign-b2e-hcmlink-document-get.md) и событие [OnSignHcmLinkB2eDocumentSigned](./api-reference/sign/events/on-sign-hcm-link-b2e-document-signed.md) для получения подписанных документов HCM Link

### 19 августа, 2026

- Обновили документацию по методам [landing.role.getRights](./api-reference/landing/rights/role-model/landing-role-get-rights.md), [landing.role.setRights](./api-reference/landing/rights/role-model/landing-role-set-rights.md), [landing.role.setAccessCodes](./api-reference/landing/rights/role-model/landing-role-set-access-codes.md), [landing.role.enable](./api-reference/landing/rights/landing-role-enable.md): описали параметр `scope` и ошибку `ROLE_SCOPE_MISMATCH`
- Обновили документацию по методам [bizproc.workflow.instances](./api-reference/bizproc/bizproc-workflow-instances.md), [bizproc.workflow.template.list](./api-reference/bizproc/template/bizproc-workflow-template-list.md), [bizproc.task.list](./api-reference/bizproc/bizproc-task/bizproc-task-list.md): описали типы фильтрации `=` и `!=`

### 18 августа, 2026

- Добавили туториал [Как добавить позицию в заказ с произвольной ценой](./tutorials/sale/add-basket-item-to-order.md)

### 14 августа, 2026

- Добавили события [onCrmTypeUserField*](./api-reference/crm/universal/userfieldconfig/events/index.md) для пользовательских полей смарт-процессов, счетов и документов на подпись

### 07 августа, 2026

- Добавили страницу [Интеграция КЭДО с системами кадрового учета: обзор методов](./api-reference/sign/hcm-link/index.md)
- Добавили методы [humanresources.hcmlink.*](./api-reference/sign/hcm-link/index.md) для интеграции КЭДО с системами кадрового учета

### 04 августа, 2026

- Обновили туториал [Как добавить действие для создания смарт-счета на основании лида или сделки](./tutorials/bizproc/activity.md)
- Обновили туториал [Как встроить свой UI в параметры робота](./tutorials/bizproc/setting-robot.md)
- Обновили туториал [Как создать чат-бота для Открытых линий](./tutorials/chat-bots/open-lines-bot.md)
- Обновили туториал [Как создать коннектор открытых линий для чата на сайте](./tutorials/openlines/example-connector.md)
- Обновили туториал [Как сделать свою карточку редактирования контакта](./tutorials/crm/how-to-edit-crm-objects/how-to-make-contact-edit-card.md)
- Обновили страницу [Онлайн-запись: обзор методов и событий](./api-reference/booking/index.md)
- Обновили страницу [Бронирование: обзор методов](./api-reference/booking/booking/index.md)

### 31 июля, 2026

- Добавили метод [disk.file.search](./api-reference/disk/file/disk-file-search.md)
- Обновили туториал [Как сделать свою карточку редактирования сделки](./tutorials/crm/how-to-edit-crm-objects/how-to-generate-edit-form-for-deal.md)
- Обновили туториал [Как сделать свою карточку редактирования лида](./tutorials/crm/how-to-edit-crm-objects/how-to-generate-edit-form-for-lead.md)

### 27 июля, 2026

- Обновили туториал [Как создать канал поддержки через открытую линию Битрикс24 Network](./tutorials/chat-bots/support-bot.md)
- Обновили туториал [Как сделать свою карточку редактирования компании](./tutorials/crm/how-to-edit-crm-objects/how-to-generate-edit-form-for-company.md)

### 24 июля, 2026

- Обновили страницу [Как создать объект CRM с товарами, скидками и налогами](./tutorials/crm/how-to-add-crm-objects/how-to-product-binding.md)
- Обновили страницу [Как изменить значения пользовательских полей товара](./tutorials/catalog/how-to-change-product-custom-field-values.md)

### 21 июля, 2026

- Обновили страницу [Лимиты REST API](./limits.md)
- Обновили страницу [Как получить большие объемы данных](./settings/performance/huge-data.md)

### 17 июля, 2026

- Обновили страницу [Как исправить ошибку «Сайт не позволяет установить соединение» при открытии приложения](./local-integrations/site-does-not-allow-connection.md)
- Обновили туториал [Как связать контакт и сделку со сквозной аналитикой](./tutorials/crm/how-to-use-analitycs/use-analitics-for-add-contact.md)
- Обновили страницу [Пример приложения с дополнительными контентными блоками](./api-reference/crm/timeline/layout-blocks/content-blocks-test-app.md)

### 16 июля, 2026

- Обновили страницу [Как получить доступ к REST API](first-steps/access-to-rest-api.md)
- Обновили страницу [Как проверить свой обработчик для обработки событий Битрикс24](api-reference/events/test-handler.md)
- Обновили страницу [Как встроить приложение в календарь](api-reference/calendar/calendar-grid-view.md)

### 14 июля, 2026

- Добавили методы [call.followup.*](./api-reference/telephony/follow-up/index.md) для работы с AI-итогами звонков 

### 10 июля, 2026

- Обновили страницу [B24PhpSDK: установка и первый вызов](./sdk/b24phpsdk/index.md)
- Обновили страницу [CRest PHP SDK: установка и первый вызов](./sdk/crest-php-sdk/index.md)
- Обновили страницу [Как создать дело из приложения](./api-reference/crm/timeline/activities/app-embedding/activity-app.md)

### 09 июля, 2026

- Добавили туториал [Как добавить товар со значениями пользовательских свойств](./tutorials/catalog/index.md)

### 06 июля, 2026

- Добавили туториал [Как перенести запланированное дело на другую дату](./tutorials/crm/how-to-edit-crm-objects/how-to-change-date-in-activity.md)
- Обновили страницу [CRM: типовые сценарии](./tutorials/crm/index.md)

### 03 июля, 2026

- Добавили туториал [Как найти CRM-объект, созданный из диалога открытой линии](./tutorials/openlines/find-crm-object-by-dialog.md)

### 30 июня, 2026

- Добавили метод [crm.activity.call.getTranscript](./api-reference/crm/timeline/activities/activity-base/crm-activity-call-get-transcript.md)

### 29 июня, 2026

- Обновили туториал [Как получить воронки сделок со стадиями и семантикой](./tutorials/crm/how-to-get-lists/how-to-get-deal-funnels.md)

### 25 июня, 2026

- Обновили туториал [Как встроить виджет во вкладку карточки CRM](./tutorials/crm/crm-widgets/widget-as-detail-tab.md)
- Добавили методы [humanresources.node.member.field.get](./api-reference/departments/node-member/humanresources-node-member-field-get.md) и [humanresources.node.member.field.list](./api-reference/departments/node-member/humanresources-node-member-field-list.md)
- Обновили страницу [Как подготовить пользовательский шаблон](./api-reference/landing/demos/introduction.md)
- Обновили страницу [Установка локальных приложений: обзор сценариев](./settings/app-installation/local-apps/index.md)
- Обновили страницу [Локальные интеграции: сценарии использования](./local-integrations/use-cases.md)
- Обновили страницу [BX24.js: обзор библиотеки](./sdk/bx24-js-sdk/index.md)
- Обновили страницу [Вызов методов REST через BX24.js](./sdk/bx24-js-sdk/how-to-call-rest-methods/index.md)

### 22 июня, 2026

- Добавили методы раздела [База знаний 2.0](./api-reference/note/collection/index.md)
- Добавили методы раздела [Документы в Базе знаний 2.0](./api-reference/note/document/index.md)
- Добавили методы раздела [Файлы в Базе знаний 2.0](./api-reference/note/file/index.md)

### 19 июня, 2026

- Обновили страницу [Как встроить виджет в лид в виде пользовательского поля](./tutorials/crm/crm-widgets/widget-as-field-in-lead-page.md)

### 18 июня, 2026

- Обновили туториал [Открытые линии: типовые сценарии](./tutorials/openlines/index.md)
- Обновили туториал [Как подключить СМС-провайдера к Битрикс24](./tutorials/messageservice/index.md)
- Обновили страницу [Битрикс24 UI Kit: обзор](./api-reference/widgets/ui-kit/index.md)
- Обновили туториал [Как использовать сквозную аналитику при создании лида](./tutorials/crm/how-to-use-analitycs/use-analitics-for-add-lead.md)

### 17 июня, 2026

- Добавили описание метода [tasks.task.list](./api-reference/tasks/tasks-task-list-rest-v3.md)

### 10 июня, 2026

- Добавили методы раздела [Коммуникации отделов и команд](./api-reference/departments/node-communication/index.md)
- Добавили методы раздела [Сотрудники](./api-reference/departments/employee/index.md)
- Обновили главную страницу раздела [Встраивание приложений в дела CRM](./api-reference/crm/timeline/activities/app-embedding/index.md)

### 05 июня, 2026

- Добавили методы раздела [Записи о рабочем времени](./api-reference/timeman/record/index.md)
- Добавили методы раздела [Отделы и команды](./api-reference/departments/node/index.md)
- Добавили методы раздела [Участники отделов и команд](./api-reference/departments/node-member/index.md)

### 04 июня, 2026

- Обновили страницу [Права на методы и скоупы](./api-reference/scopes/index.md)
- Обновили страницу [Импорт данных в CRM: обзор методов](./api-reference/crm/universal/import/index.md)
- Обновили страницу [Товарные позиции в объектах CRM: обзор методов](./api-reference/crm/universal/product-rows/index.md)
- Обновили страницу [Обзор событий при работе с элементами смарт-процессов](./api-reference/crm/universal/events/index.md)

### 03 июня, 2026

- Добавили статью [Передача контекста боту при открытии чата](./api-reference/chat-bots/chat-bots-v2/imbot.v2/bot-context.md)

### 28 мая, 2026

- Добавили раздел для работы с [методами почты для REST 3.0](./api-reference/mail/index.md)
- Обновили главную страницу [Справочник REST API: инструменты и методы Битрикс24](./api-reference/index.md)
- Обновили туториал [Бизнес-процессы и роботы: типовые сценарии](./tutorials/bizproc/index.md)
- Обновили туториал [Как встраивать виджеты в CRM](./tutorials/crm/crm-widgets/index.md)
- Обновили туториал [Онлайн-продажи: типовые сценарии](./tutorials/sale/index.md)
- Обновили туториал [Задачи: типовые сценарии](./tutorials/tasks/index.md)

### 25 мая, 2026

- Добавили подраздел [Автозаполнение реквизитов в карточке CRM](./api-reference/widgets/crm/requisites-autocomplete/index.md) в Виджетах. Описали точки встраивания для автозаполнения реквизитов клиента и банковских реквизитов
- Обновили статью [Работа с клавиатурами](./api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/message-keyboards.md)

### 21 мая, 2026

- Добавили описание методов [tasks.task.pin](./api-reference/tasks/user-actions/tasks-task-pin.md) и [tasks.task.unpin](./api-reference/tasks/user-actions/tasks-task-unpin.md) 
- Обновили туториалы [Как использовать данные сквозной аналитики](./tutorials/crm/how-to-use-analitycs/index.md) и [Как передать данные в сквозную аналитику CRM](./tutorials/crm/how-to-use-analitycs/info-to-analitics.md)

### 15 мая, 2026

- Добавили описание методов работы с [Результатами задачи](./api-reference/tasks/result/index.md) REST 3.0

### 13 мая, 2026

- Добавили новую статью [Битрикс24 Вайбкод: cоздать приложение для Битрикс24 с помощью AI-агента](./ai-tools/vibecode.md)

### 07 мая, 2026

- Обновили туториал [Как интегрировать внешнюю телефонию с Битрикс24](./tutorials/telephony/index.md)

### 28 апреля, 2026

- Обновили страницы [Как добавить данные в CRM: обзор кейсов и сценариев](./tutorials/crm/how-to-add-crm-objects/index.md) и [Типовые кейсы и сценарии в Открытых линиях](./tutorials/openlines/index.md)

### 24 апреля, 2026

- Обновили кейсы раздела [Частые кейсы и сценарии генератора документов](./api-reference/document-generator/examples/index.md). Добавили пояснения по подготовке данных для генерации документов

### 23 апреля, 2026

- Обновили страницу [Рекомендации по безопасности в приложениях на REST API](./settings/cloud-and-on-premise/security-recommendations.md)
- Обновили главную страницу раздела [Сайты и магазины](./api-reference/landing/index.md). Добавили пояснения по выбору методов для работы с блоками
- Обновили страницу [Работа с блоками страницы](./api-reference/landing/page/block-methods/index.md). Добавили таблицу выбора метода по задаче
- Обновили страницу [Как работать с файлами](./api-reference/files/index.md). Добавили вводную информацию, типы файловых полей, связи с другими объектами и выбор инструкции
- Обновили страницу [Редактирование данных в CRM](./tutorials/crm/how-to-edit-crm-objects/index.md). Добавили вводную информацию, связи с объектами CRM и обзор сценариев
- Обновили страницу [Получение списков в CRM](./tutorials/crm/how-to-get-lists/index.md). Добавили вводную информацию, связи с объектами CRM и обзор сценариев
- Обновили главную страницу раздела [Системное дело](./api-reference/crm/timeline/activities/activity-base/index.md) в CRM. Добавили вводную информацию, сценарий начала работы, связи с другими объектами и обзор методов
- Обновили главную страницу раздела [Связи дел с элементами CRM](./api-reference/crm/timeline/activities/binding/index.md). Добавили вводную информацию, сценарий начала работы, особенности работы и связи с другими объектами
- Обновили главную страницу раздела [Связи записей таймлайна с элементами CRM](./api-reference/crm/timeline/bindings/index.md). Добавили вводную информацию, сценарий начала работы, связи с другими объектами и обзор методов
- Обновили главную страницу раздела [Заметки к записям таймлайна](./api-reference/crm/timeline/note/index.md). Добавили вводную информацию, сценарий начала работы, связи с другими объектами и обзор методов

### 22 апреля, 2026

- Добавили новые методы [sign.b2e.document.send](./api-reference/sign/sign-b2e-document-send.md), [sign.b2e.document.get](./api-reference/sign/sign-b2e-document-get.md), [sign.b2e.company.provider.list](./api-reference/sign/sign-b2e-company-provider-list.md) и события [OnSignB2eDocumentStatusChanged](./api-reference/sign/events/on-sign-b2e-document-status-changed.md), [OnSignB2eMemberStatusChanged](./api-reference/sign/events/on-sign-b2e-member-status-changed.md) в разделе [Подпись](./api-reference/sign/index.md)

### 21 апреля, 2026

- Обновили главную страницу раздела [Дополнительные контентные блоки таймлайна](./api-reference/crm/timeline/layout-blocks/index.md)
- Обновили главную страницу раздела [Роботы приложений](./api-reference/bizproc/bizproc-robot/index.md)

### 20 апреля, 2026

- Обновили главную страницу раздела [CRM](./api-reference/crm/index.md). Добавили вводную информацию, связи с другими объектами и обзор разделов и методов
- Обновили главную страницу раздела [Журнал лог-записей](./api-reference/crm/timeline/logmessage/index.md)
- Обновили главную страницу раздела [Иконки лог-записей](./api-reference/crm/timeline/logmessage/icons/index.md)
- Обновили главную страницу раздела [Логотипы лог-записей](./api-reference/crm/timeline/logmessage/logo/index.md)
- Обновили главную страницу раздела [Методы работы с блоками](./api-reference/landing/block/methods/index.md) в Сайтах и магазинах. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Управление карточками элементов](./api-reference/crm/universal/item-details-configuration/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Комментарии](./api-reference/crm/timeline/comments/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [События](./api-reference/crm/timeline/comments/events/index.md) в Комментариях CRM

### 17 апреля, 2026

- Обновили главную страницу раздела [События при работе с делами CRM](./api-reference/crm/timeline/activities/events/index.md). Добавили вводную информацию и обзор событий
- Обновили главную страницу раздела [События при работе с реквизитами](./api-reference/crm/requisites/events/index.md). Добавили вводную информацию и обзор событий
- Обновили страницу [Автоматизация CRM: обзор методов](./api-reference/crm/automation/index.md). Добавили вводную информацию, сценарии начала работы и связи с другими объектами
- Обновили главную страницу раздела [Триггеры автоматизации CRM](./api-reference/crm/automation/triggers/index.md). Добавили вводную информацию и сценарий начала работы
- Обновили страницу [Генератор документов: обзор методов и событий](./api-reference/crm/document-generator/index.md). Добавили вводную информацию, сценарий начала работы, связи с другими объектами и обзор методов и событий
- Обновили главную страницу раздела [Документы](./api-reference/crm/document-generator/documents/index.md) в Генераторе документов. Добавили вводную информацию и сценарий начала работы
- Обновили главную страницу раздела [Шаблоны документов](./api-reference/crm/document-generator/templates/index.md) в Генераторе документов. Добавили вводную информацию, сценарий начала работы и связи с другими объектами
- Обновили главную страницу раздела [Нумераторы](./api-reference/crm/document-generator/numerator/index.md) в Генераторе документов. Добавили вводную информацию, сценарий начала работы и важные ограничения
- Обновили главную страницу раздела [Воронки CRM](./api-reference/crm/universal/category/index.md). Добавили вводную информацию, сценарий начала работы и связи с другими объектами
- Обновили главную страницу раздела [BIconnector](./api-reference/biconnector/index.md)
- Обновили главную страницу раздела [Настройки пользовательских полей](./api-reference/crm/universal/userfieldconfig/index.md) в CRM
- Обновили главную страницу раздела [Платежные системы](./api-reference/pay-system/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Связь CRM с заказами интернет-магазина](./api-reference/crm/universal/order-entity/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Универсальные методы CRM](./api-reference/crm/universal/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [События пользовательских типов CRM](./api-reference/crm/universal/events/type/index.md)
- Обновили главную страницу раздела [Системные диалоги](./sdk/bx24-js-sdk/system-dialogues/index.md)

### 16 апреля, 2026

- Обновили страницу [Общие методы и события: обзор](./api-reference/common/index.md). Добавили вводную информацию, связи с другими объектами и обзор методов и событий с вкладками
- Обновили главную страницу раздела [Сообщения](./api-reference/chats/messages/index.md) в Чатах. Добавили сценарий начала работы, связи с другими объектами и обновили обзор методов
- Обновили главную страницу раздела [Объект Блоки](./api-reference/landing/block/index.md) в Сайтах и магазинах. Добавили вводную информацию, связи со страницей и репозиторием, а также обзор методов
- Обновили страницу [Интерактивность в приложениях: обзор сценариев и методов](./settings/interactivity/index.md)
- Обновили страницу [Места встраивания в разделе Сайты: обзор методов](./api-reference/landing/embedding/index.md)
- Обновили страницу [Места встраивания Базы знаний: обзор методов](./api-reference/landing/embedding/knowledge-base/index.md)
- Обновили страницу [Устаревшие методы приложений для чата](./api-reference/chats/outdated/index.md)
- Обновили страницу [Действия приложений: обзор методов](./api-reference/bizproc/bizproc-activity/index.md) в разделе Бизнес-процессы и роботы
- Обновили страницу [Как вызывать методы REST API](./settings/how-to-call-rest-api/index.md)

### 15 апреля, 2026

- Обновили главную страницу раздела [Чаты](./api-reference/chats/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Универсальные виджеты](./api-reference/widgets/universal/index.md) в Виджетах
- Обновили главную страницу раздела [Виджеты в профиле пользователя](./api-reference/widgets/user-profile/index.md) в Виджетах
- Обновили страницу [Интернет-магазин: обзор разделов](./api-reference/sale/index.md)
- Обновили главную страницу раздела [События в Интернет-магазине](./api-reference/sale/events/index.md)
- Обновили главную страницу раздела [Привязка свойств заказа в Интернет-магазине](./api-reference/sale/property-relation/index.md)
- Обновили главную страницу раздела [Значения свойств заказа в Интернет-магазине](./api-reference/sale/property-value/index.md)

### 14 апреля, 2026

- Обновили главную страницу раздела [Частые кейсы и сценарии](./api-reference/document-generator/examples/index.md) в Генераторе документов
- Обновили главные страницы разделов [Инициализация и авторизация](./sdk/bx24-js-sdk/system-functions/index.md) и [Интерфейс, навигация и контекст](./sdk/bx24-js-sdk/additional-functions/index.md) в BX24 JS SDK. Исправили вводную информацию, связи с другими объектами и ссылки на методы
- Обновили главную страницу раздела [События](./api-reference/common/events/index.md) в Общих методах и событиях
- Обновили главную страницу раздела [Доставки](./api-reference/crm/universal/delivery/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Оплаты и доставки](./api-reference/crm/universal/payment/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Товарные позиции в составе оплаты](./api-reference/crm/universal/payment/products-in-payment/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Доставки в оплатах](./api-reference/crm/universal/payment/delivery-in-payment/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили страницу [Торговый каталог: обзор разделов](./api-reference/catalog/index.md)
- Обновили главную страницу раздела [Наценки в Торговом каталоге](./api-reference/catalog/extra/index.md)
- Обновили главную страницу раздела [Коэффициенты единиц измерения в Торговом каталоге](./api-reference/catalog/ratio/index.md)
- Обновили главную страницу раздела [Значения списочных свойств товаров](./api-reference/catalog/product-property-enum/index.md)
- Обновили главную страницу раздела [Параметры свойств товаров и вариаций](./api-reference/catalog/product-property-feature/index.md)
- Обновили главную страницу раздела [Переводы названий типов цен](./api-reference/catalog/price-type/price-type-lang/index.md)

### 13 апреля, 2026

- Обновили главную страницу раздела [Чек-листы шаблонов](./api-reference/tasks/template/checklist/index.md) в Задачах. Добавили вводную информацию, а также обзор методов и связей
- Обновили главные страницы разделов [Дополнительные услуги](./api-reference/sale/delivery/extra-service/index.md) и [Транспортные заявки](./api-reference/sale/delivery/delivery-request/index.md) в Интернет-магазине. Добавили вводную информацию, а также обзор методов и связей

### 10 апреля, 2026

- Обновили главную страницу раздела [Информация о пользователе](./api-reference/common/users/index.md). Исправили вводную информацию, структуру страницы и ссылки на методы
- Обновили главную страницу раздела [Системные методы](./api-reference/common/system/index.md). Исправили вводную информацию, связи с другими объектами и ссылки на методы
- Обновили главную страницу раздела [Настройки приложения](./api-reference/common/settings/index.md). Исправили вводную информацию, плашку с ограничением по контексту и ссылки на методы
- Обновили главную страницу раздела [Триггеры автоматизации CRM](./api-reference/crm/automation/triggers/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Перечисления Торгового каталога](./api-reference/catalog/enum/index.md)
- Обновили главную страницу раздела [Привязка типов цен к группам покупателей](./api-reference/catalog/price-type/price-type-group/index.md)
- Обновили главную страницу раздела [Секционные настройки свойств Торгового каталога](./api-reference/catalog/product-property-section/index.md)
- Обновили главную страницу раздела [Пользовательские поля документов складского учета](./api-reference/catalog/userfield-document/index.md)
- Обновили главную страницу раздела [Объект Шаблон представления](./api-reference/landing/template/index.md)
- Обновили главные страницы разделов [Права](./api-reference/landing/rights/index.md), [Расширенная модель](./api-reference/landing/rights/extended-model/index.md), [Ролевая модель](./api-reference/landing/rights/role-model/index.md) в Сайтах и магазинах
- Обновили главную страницу раздела [Специальные страницы сайта](./api-reference/landing/page/special-pages/index.md)
- Обновили главные страницы разделов [Объект Страница](./api-reference/landing/page/index.md) и [Работа со страницей](./api-reference/landing/page/methods/index.md)

### 09 апреля, 2026

- Обновили страницу [Отвязать виджет от блока](./api-reference/landing/embedding/landing-repo-unbind.md)
- Обновили главную страницу раздела [Push&Pull](./settings/interactivity/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Пользовательские блоки](./api-reference/landing/user-blocks/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Пользовательские шаблоны](./api-reference/landing/demos/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили страницу [Как подготовить пользовательский шаблон](./api-reference/landing/demos/introduction.md)
- Обновили страницу [Локализация шаблона](./api-reference/landing/demos/localization.md)
- Обновили главную страницу раздела [Хранилища данных](./api-reference/entity/entities/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Разделы хранилища данных](./api-reference/entity/sections/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Элементы хранилища данных](./api-reference/entity/items/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Свойства элементов хранилища данных](./api-reference/entity/items/properties/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Шаблоны](./api-reference/document-generator/templates/index.md) в Генераторе документов. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Генератор документов](./api-reference/document-generator/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Множественные поля](./api-reference/crm/auxiliary/multifield/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Пользовательские поля](./api-reference/crm/universal/user-defined-fields/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей
- Обновили страницу [Обзор событий при работе с карточкой звонка WebRTC-клиента](./api-reference/widgets/ui-interaction/page-background-worker/events/index.md)
- Добавили страницу [Управление карточкой звонка WebRTC-клиента: обзор методов](./api-reference/widgets/ui-interaction/page-background-worker/index.md)
- Обновили главную страницу раздела [Шаблоны](./api-reference/tasks/template/index.md) в Задачах. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Настройки поиска дубликатов по любым полям](./api-reference/crm/duplicates/volatile-type/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей

### 08 апреля, 2026

- Обновили главную страницу раздела [Интерактивные блоки](./api-reference/landing/block/interactive/index.md)
- Обновили главную страницу раздела [Открытые линии](./api-reference/imopenlines/index.md)
- Обновили главные страницы в подразделах [Открытые линии](./api-reference/imopenlines/openlines/index.md), [Операторы](./api-reference/imopenlines/openlines/operators/index.md), [Диалоги](./api-reference/imopenlines/openlines/sessions/index.md) раздела Открытые линии

### 07 апреля, 2026

- Обновили главную страницу раздела [BitrixGPT](./api-reference/ai/index.md)
- Обновили главную страницу раздела [Специальные блоки](./api-reference/landing/block/special/index.md)
- Добавили страницу с перечнем актуальных изменений в API Чат-ботов 2.0 [Изменения API imbot.v2](./api-reference/chat-bots/chat-bots-v2/change-log.md)
- Добавили метод [imbot.v2.Revision.get](./api-reference/chat-bots/chat-bots-v2/imbot.v2/revision-get.md)
- Обновили главную страницу раздела [Виджеты в мессенджере](./api-reference/widgets/im/index.md) в Виджетах. Добавили вводную информацию, а также обзор методов и связей
- Обновили страницу [Работа с типами сайтов и скоупами](./api-reference/landing/types.md)
- Обновили страницу [Поля шаблона представления](./api-reference/landing/template/fields.md)
- Обновили страницу [Поля сайта](./api-reference/landing/site/base-fields.md)
- Обновили страницу [Дополнительные поля сайта](./api-reference/landing/site/additional-fields.md)
- Обновили главную страницу раздела [Нумераторы](./api-reference/document-generator/numerators/index.md) в Генераторе документов. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Регионы](./api-reference/document-generator/region/index.md) в Генераторе документов. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Роли](./api-reference/document-generator/role/index.md) в Генераторе документов. Добавили вводную информацию, а также обзор методов и связей
- Обновили главную страницу раздела [Телефония](./api-reference/telephony/index.md)
- Обновили главную страницу раздела [SIP и встроенная телефония](./api-reference/telephony/voximplant/index.md)
- Обновили главную страницу раздела [Управление линиями](./api-reference/telephony/voximplant/lines/index.md)
- Обновили главную страницу раздела [Управление SIP-подключениями](./api-reference/telephony/voximplant/sip/index.md)
- Обновили главную страницу раздела [Управление пользователями](./api-reference/telephony/voximplant/users/index.md)

### 03 апреля, 2026

- Обновили документацию по методам [ai.engine.*](./api-reference/ai/index.md) в разделе BitrixGPT
- Обновили страницу [Дополнительные поля](./api-reference/landing/page/additional-fields.md)
- Обновили страницу [Цветовые темы](./api-reference/landing/page/color-themes.md)
- Обновили страницу [Блоки-меню](./api-reference/landing/block/special/menu.md)
- Обновили страницу [Формы в блоках](./api-reference/landing/block/special/crm-forms.md)
- Обновили страницу [Карты в блоках](./api-reference/landing/block/special/maps.md)
- Обновили страницу [Навигация и заголовок](./api-reference/landing/block/special/navigation.md)
- Обновили страницу [Формы поиска](./api-reference/landing/block/special/search-forms.md)
- Обновили страницу [Результаты поиска](./api-reference/landing/block/special/search.md)
- Обновили страницу [Файл манифеста](./api-reference/landing/block/manifest.md)
- Обновили страницу [Атрибуты](./api-reference/landing/block/attributes.md)
- Обновили страницу [Типы нод](./api-reference/landing/block/node-types.md)
- Обновили страницу [Расширенное описание карточек](./api-reference/landing/block/extended-description.md)
- Обновили страницу [Локализация блока](./api-reference/landing/block/localization.md)
- Добавили документацию по методам [crm.tracking.trace.*](./api-reference/crm/tracking/index.md) в разделе Сквозная аналитика CRM
- Обновили страницу [Типы данных и форматы параметров в REST API](./api-reference/data-types.md)
- Обновили страницу [Галереи](./api-reference/landing/block/interactive/gallery.md)
- Обновили страницу [Счетчики обратного отсчета](./api-reference/landing/block/interactive/timer.md)
- Обновили страницу [Слайдеры](./api-reference/landing/block/interactive/sliders.md)

### 02 апреля, 2026

- Обновили документацию по методам в разделе [BX24 JS SDK](./sdk/bx24-js-sdk/additional-functions/index.md)
- Обновили документацию по методам [landing.demos.*](./api-reference/landing/demos/index.md) в разделе Пользовательские шаблоны
- Обновили документацию по методам [landing.site.*](./api-reference/landing/embedding/knowledge-base/index.md) в разделе Места встройки Баз знаний
- Обновили документацию по методам [landing.repo.*](./api-reference/landing/user-blocks/index.md) в разделе Пользовательские блоки
- Обновили документацию по методам [placement.*](./api-reference/widgets/placements.md) в разделе Места для встройки виджетов
- Обновили документацию по методам [pull.application.*](./settings/interactivity/index.md) в разделе Push&Pull
- Обновили документацию по виджетам [LANDING_BLOCK_*](./api-reference/landing/embedding/block.md) и [LANDING_SETTINGS](./api-reference/landing/embedding/settings.md)
- Обновили документацию по виджету [CONTACT_CENTER](./api-reference/widgets/contact-center.md)
- Обновили страницу [Методы BX24 SDK для виджетов](./api-reference/widgets/bx24-widget-methods.md)
- Обновили страницу [Карточка звонка CALL_CARD: обзор методов и событий](./api-reference/widgets/ui-interaction/call-card/index.md)
- Обновили страницу [Взаимодействие с UI: обзор методов](./api-reference/widgets/ui-interaction/index.md)

### 31 марта, 2026

- Обновили документацию по событиям [BackgroundCallCard*](./api-reference/widgets/ui-interaction/page-background-worker/events/index.md) в разделе WebRTC — управление карточкой звонка
- Обновили документацию по методам [landing.role.enable](./api-reference/landing/rights/landing-role-enable.md), [landing.role.isEnabled](./api-reference/landing/rights/landing-role-is-enabled.md), [landing.site.getRights](./api-reference/landing/rights/extended-model/landing-site-get-rights.md), [landing.site.setRights](./api-reference/landing/rights/extended-model/landing-site-set-rights.md), [landing.role.getList](./api-reference/landing/rights/role-model/landing-role-get-list.md), [landing.role.getRights](./api-reference/landing/rights/role-model/landing-role-get-rights.md), [landing.role.setAccessCodes](./api-reference/landing/rights/role-model/landing-role-set-access-codes.md), [landing.role.setRights](./api-reference/landing/rights/role-model/landing-role-set-rights.md) в разделе Права

### 30 марта, 2026

- Обновили документацию по методам [CallCardSetMute](./api-reference/widgets/ui-interaction/page-background-worker/call-card-set-mute.md), [CallCardSetHold](./api-reference/widgets/ui-interaction/page-background-worker/call-card-set-hold.md), [CallCardSetUiState](./api-reference/widgets/ui-interaction/page-background-worker/call-card-set-ui-state.md), [CallCardGetListUiStates](./api-reference/widgets/ui-interaction/page-background-worker/call-card-get-list-ui-states.md), [CallCardSetCardTitle](./api-reference/widgets/ui-interaction/page-background-worker/call-card-set-card-title.md), [CallCardSetStatusText](./api-reference/widgets/ui-interaction/page-background-worker/call-card-set-status-text.md), [CallCardClose](./api-reference/widgets/ui-interaction/page-background-worker/call-card-close.md) в разделе WebRTC — управление карточкой звонка
- Обновили документацию по методам [landing.template.getLandingRef](./api-reference/landing/template/landing-template-get-landing-ref.md), [landing.template.getSiteRef](./api-reference/landing/template/landing-template-get-site-ref.md), [landing.template.getlist](./api-reference/landing/template/landing-template-get-list.md), [landing.template.setLandingRef](./api-reference/landing/template/landing-template-set-landing-ref.md), [landing.template.setSiteRef](./api-reference/landing/template/landing-template-set-site-ref.md) в разделе Объект Шаблон представления
  
### 27 марта, 2026

- Обновили документацию по методам [getStatus](./api-reference/widgets/ui-interaction/call-card/get-status.md), [enableAutoClose](./api-reference/widgets/ui-interaction/call-card/enable-auto-close.md), [disableAutoClose](./api-reference/widgets/ui-interaction/call-card/disable-auto-close.md) и событиям [CallCard::EntityChanged](./api-reference/widgets/ui-interaction/call-card/call-card-entity-changed.md), [CallCard::CallStateChanged](./api-reference/widgets/ui-interaction/call-card/call-card-call-state-changed.md), [CallCard::BeforeClose](./api-reference/widgets/ui-interaction/call-card/call-card-before-close.md) в разделе Взаимодействие с карточкой звонка
- Обновили документацию по методам [BX24.isAdmin](./sdk/bx24-js-sdk/additional-functions/bx24-is-admin.md), [BX24.fitWindow](./sdk/bx24-js-sdk/additional-functions/bx24-fit-window.md), [BX24.getScrollSize](./sdk/bx24-js-sdk/additional-functions/bx24-get-scroll-size.md), [BX24.reloadWindow](./sdk/bx24-js-sdk/additional-functions/bx24-reload-window.md), [BX24.resizeWindow](./sdk/bx24-js-sdk/additional-functions/bx24-resize-window.md), [BX24.getLang](./sdk/bx24-js-sdk/additional-functions/bx24-get-lang.md), [BX24.scrollParentWindow](./sdk/bx24-js-sdk/additional-functions/bx24-scroll-parent-window.md) в разделе Дополнительные функции BX24 JS SDK

### 26 марта, 2026

- Обновили документацию по методам [documentgenerator.region.*](./api-reference/document-generator/region/index.md) в разделе Регионы в Генераторе документов
- Обновили документацию по методам [entity.item.*](./api-reference/entity/items/index.md) в разделе Элементы хранилища данных
- Обновили документацию по методам [entity.item.property.*](./api-reference/entity/items/properties/index.md) в разделе Свойства элементов хранилища данных
- Обновили документацию по методам [userfieldconfig.*](./api-reference/crm/universal/userfieldconfig/index.md) в разделе Настройки пользовательских полей
- Обновили документацию по методам [landing.block.clonecard](./api-reference/landing/block/methods/landing-block-clone-card.md), [landing.block.removecard](./api-reference/landing/block/methods/landing-block-remove-card.md), [landing.block.updatenodes](./api-reference/landing/block/methods/landing-block-update-nodes.md), [landing.block.changeNodeName](./api-reference/landing/block/methods/landing-block-change-node-name.md), [landing.block.updateattrs](./api-reference/landing/block/methods/landing-block-update-attrs.md), [landing.block.updateStyles](./api-reference/landing/block/methods/landing-block-update-styles.md), [landing.block.getcontent](./api-reference/landing/block/methods/landing-block-get-content.md), [landing.block.getlist](./api-reference/landing/block/methods/landing-block-get-list.md), [landing.block.getbyid](./api-reference/landing/block/methods/landing-block-get-by-id.md), [landing.block.getmanifest](./api-reference/landing/block/methods/landing-block-get-manifest.md), [landing.block.getmanifestfile](./api-reference/landing/block/methods/landing-block-get-manifest-file.md), [landing.block.getrepository](./api-reference/landing/block/methods/landing-block-get-repository.md), [landing.block.uploadfile](./api-reference/landing/block/methods/landing-block-upload-file.md), [landing.block.updatecontent](./api-reference/landing/block/methods/landing-block-update-content.md), [landing.block.addcard](./api-reference/landing/block/methods/landing-block-add-card.md), [landing.block.updateCards](./api-reference/landing/block/methods/landing-block-update-cards.md), [landing.block.changeAnchor](./api-reference/landing/block/methods/landing-block-change-anchor.md), [landing.block.getContentFromRepository](./api-reference/landing/block/methods/landing-block-get-content-from-repository.md) в разделе Методы работы с блоками

### 25 марта, 2026

- Обновили документацию по методам [messageservice.sender.*](./api-reference/messageservice/index.md)
- Обновили документацию по методу [socialnetwork.api.workgroup.list](./api-reference/sonet-group/socialnetwork-api-workgroup-list.md)
- Обновили документацию по методам [documentgenerator.numerator.*](./api-reference/document-generator/numerators/index.md) в разделе Нумераторы в Генераторе документов


### 24 марта, 2026

- Обновили документацию по методам [entity.*](./api-reference/entity/entities/index.md) в разделе Хранилища данных
- Обновили документацию по методам [entity.section.*](./api-reference/entity/sections/index.md) в разделе Разделы хранилища данных
- Обновили документацию по методам [crm.documentgenerator.document.*](./api-reference/crm/document-generator/documents/index.md) в разделе Документы в CRM
- Добавили новые методы для [Чат-ботов 2.0](./api-reference/chat-bots/chat-bots-v2/index.md) в разделе Бот-платформа
- Обновили документацию по методам [catalog.enum.*](./api-reference/catalog/enum/index.md) в разделе Перечисления в Торговом каталоге
- Обновили документацию по методам [catalog.priceTypeGroup.*](./api-reference/catalog/price-type/price-type-group/index.md) в разделе Привязки типов цен к группам покупателей в Торговом каталоге
- Обновили документацию по методам [catalog.productPropertyEnum.*](./api-reference/catalog/product-property-enum/index.md) в разделе Значения списочных свойств в Торговом каталоге
- Обновили документацию по методам [catalog.productPropertyFeature.*](./api-reference/catalog/product-property-feature/index.md) в разделе Параметры свойств товаров или вариаций в Торговом каталоге
- Обновили документацию по методам [catalog.productPropertySection.*](./api-reference/catalog/product-property-section/index.md) в разделе Секционные настройки свойств товаров или вариаций в Торговом каталоге
- Обновили документацию по методам [catalog.userfield.document.*](./api-reference/catalog/userfield-document/index.md) в разделе Пользовательские поля документов складского учета в Торговом каталоге
- Обновили страницу [Типы данных и структура объектов в REST API Каталога](./api-reference/catalog/data-types.md) в Торговом каталоге
- Обновили документацию по методам [documentgenerator.template.*](./api-reference/document-generator/templates/index.md) в разделе Шаблоны в Генераторе документов
- Обновили документацию по методам [landing.syspage.set](./api-reference/landing/page/special-pages/landing-syspage-set.md), [landing.syspage.get](./api-reference/landing/page/special-pages/landing-syspage-get.md), [landing.syspage.getSpecialPage](./api-reference/landing/page/special-pages/landing-syspage-get-special-page.md), [landing.syspage.deleteForLanding](./api-reference/landing/page/special-pages/landing-syspage-delete-for-landing.md), [landing.syspage.deleteForSite](./api-reference/landing/page/special-pages/landing-syspage-delete-for-site.md) в разделе Специальные страницы

### 23 марта, 2026

- Обновили документацию по методам [documentgenerator.role.*](./api-reference/document-generator/role/index.md) в разделе Роли и права в Генераторе документов

### 20 марта, 2026

- Обновили документацию по методам [sonet_group.user.*](./api-reference/sonet-group/members/index.md) в разделе Участники групп и проектов
- Обновили документацию по методам [sonet_group.create](./api-reference/sonet-group/sonet-group-create.md), [sonet_group.delete](./api-reference/sonet-group/sonet-group-delete.md), [sonet_group.feature.access](./api-reference/sonet-group/sonet-group-feature-access.md), [sonet_group.get](./api-reference/sonet-group/sonet-group-get.md), [sonet_group.setowner](./api-reference/sonet-group/sonet-group-setowner.md), [sonet_group.update](./api-reference/sonet-group/sonet-group-update.md), [sonet_group.user.groups](./api-reference/sonet-group/sonet-group-user-groups.md)
- Обновили документацию по методам [documentgenerator.document.add](./api-reference/document-generator/document-generator-document-add.md), [documentgenerator.document.update](./api-reference/document-generator/document-generator-document-update.md), [documentgenerator.document.get](./api-reference/document-generator/document-generator-document-get.md), [documentgenerator.document.list](./api-reference/document-generator/document-generator-document-list.md), [documentgenerator.document.delete](./api-reference/document-generator/document-generator-document-delete.md), [documentgenerator.document.enablepublicurl](./api-reference/document-generator/document-generator-document-enable-public-url.md), [documentgenerator.document.getfields](./api-reference/document-generator/document-generator-document-get-fields.md) в разделе Генератор документов
- Обновили документацию по методам [crm.userfield.*](./api-reference/crm/universal/user-defined-fields/index.md) в разделе Пользовательские поля
- Обновили документацию по методам [landing.landing.addblock](./api-reference/landing/page/block-methods/landing-landing-add-block.md), [landing.landing.copyblock](./api-reference/landing/page/block-methods/landing-landing-copy-block.md), [landing.landing.deleteblock](./api-reference/landing/page/block-methods/landing-landing-delete-block.md), [landing.landing.downblock](./api-reference/landing/page/block-methods/landing-landing-down-block.md), [landing.landing.favoriteBlock](./api-reference/landing/page/block-methods/landing-landing-favorite-block.md), [landing.landing.hideblock](./api-reference/landing/page/block-methods/landing-landing-hide-block.md), [landing.landing.markdeletedblock](./api-reference/landing/page/block-methods/landing-landing-mark-deleted-block.md), [landing.landing.markundeletedblock](./api-reference/landing/page/block-methods/landing-landing-mark-undeleted-block.md), [landing.landing.moveblock](./api-reference/landing/page/block-methods/landing-landing-move-block.md), [landing.landing.showblock](./api-reference/landing/page/block-methods/landing-landing-show-block.md), [landing.landing.unFavoriteBlock](./api-reference/landing/page/block-methods/landing-landing-unfavorite-block.md), [landing.landing.upblock](./api-reference/landing/page/block-methods/landing-landing-up-block.md) в разделе Блоки
- Обновили документацию по методам [catalog.productProperty.*](./api-reference/catalog/product-property/index.md) в разделе Свойства товаров и вариаций
- Обновили документацию по методам [mailservice.*](./api-reference/mailservice/index.md) в разделе Почтовые сервисы

### 19 марта, 2026

- Обновили документацию по методам [log.blogpost.add](./api-reference/log/log-blogpost-add.md), [log.blogpost.delete](./api-reference/log/log-blogpost-delete.md), [log.blogpost.get](./api-reference/log/log-blogpost-get.md), [log.blogpost.getusers.important](./api-reference/log/log-blogpost-getusers-important.md), [log.blogpost.share](./api-reference/log/log-blogpost-share.md), [log.blogpost.update](./api-reference/log/log-blogpost-update.md) 
- Обновили документацию по методам [landing.landing.add](./api-reference/landing/page/methods/landing-landing-add.md), [landing.landing.addByTemplate](./api-reference/landing/page/methods/landing-landing-add-by-template.md), [landing.landing.copy](./api-reference/landing/page/methods/landing-landing-copy.md), [landing.landing.delete](./api-reference/landing/page/methods/landing-landing-delete.md), [landing.landing.getAdditionalFields](./api-reference/landing/page/methods/landing-landing-get-additional-fields.md), [landing.landing.getList](./api-reference/landing/page/methods/landing-landing-get-list.md), [landing.landing.getPreview](./api-reference/landing/page/methods/landing-landing-get-preview.md), [landing.landing.getPublicUrl](./api-reference/landing/page/methods/landing-landing-get-public-url.md), [landing.landing.markDelete](./api-reference/landing/page/methods/landing-landing-mark-delete.md), [landing.landing.markUnDelete](./api-reference/landing/page/methods/landing-landing-mark-undelete.md), [landing.landing.move](./api-reference/landing/page/methods/landing-landing-move.md), [landing.landing.publication](./api-reference/landing/page/methods/landing-landing-publication.md), [landing.landing.removeEntities](./api-reference/landing/page/methods/landing-landing-remove-entities.md), [landing.landing.resolveIdByPublicUrl](./api-reference/landing/page/methods/landing-landing-resolve-id-by-public-url.md), [landing.landing.unpublic](./api-reference/landing/page/methods/landing-landing-unpublic.md), [landing.landing.update](./api-reference/landing/page/methods/landing-landing-update.md) в разделе Страницы
- Обновили документацию по методам работы с нумераторами генератора документов [crm.documentgenerator.numerator.*](./api-reference/crm/document-generator/numerator/index.md)
- Обновили документацию по методам работы с шаблонами генератора документов [crm.documentgenerator.template.*](./api-reference/crm/document-generator/templates/index.md)

### 18 марта, 2026

- Обновили документацию по методам [imopenlines.crm.chat.get](./api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-get.md), [imopenlines.crm.chat.getLastId](./api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-get-last-id.md), [imopenlines.crm.chat.user.add](./api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-user-add.md), [imopenlines.crm.chat.user.delete](./api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-user-delete.md) в разделе Чаты CRM
- Обновили документацию по методам [imopenlines.session.*](./api-reference/imopenlines/openlines/sessions/imopenlines-session-open.md) в разделе Диалоги Открытых линий
- Обновили документацию по методам [imopenlines.bot.session.*](./api-reference/imopenlines/openlines/chat-bots/index.md) в разделе Чат-боты Открытых линий
- Обновили документацию по методам [imopenlines.operator.*](./api-reference/imopenlines/openlines/operators/index.md) в разделе Операторы Открытых линий
- Обновили документацию по событиям [OnImConnector*](./api-reference/imopenlines/imconnector/events/index.md) в разделе Коннекторы Открытых линий

### 17 марта, 2026

- Обновили документацию по методам работы с коммерческими предложениями [crm.quote.*](./api-reference/crm/quote/index.md)
- Обновили документацию по методам [voximplant.line.*](./api-reference/telephony/voximplant/lines/index.md) в разделе Управление линиями
- Обновили документацию по методам [voximplant.sip.*](./api-reference/telephony/voximplant/sip/index.md) в разделе Управление SIP-подключениями
- Обновили документацию по методам [voximplant.user.*](./api-reference/telephony/voximplant/users/index.md) в разделе Управление пользователями
- Обновили документацию по методам [voximplant.callback.start](./api-reference/telephony/voximplant/voximplant-callback-start.md), [voximplant.infocall.startwithsound](./api-reference/telephony/voximplant/voximplant-infocall-start-with-sound.md), [voximplant.infocall.startwithtext](./api-reference/telephony/voximplant/voximplant-infocall-start-with-text.md)
- Обновили документацию по методам [imopenlines.config.add](./api-reference/imopenlines/openlines/imopenlines-config-add.md), [imopenlines.config.delete](./api-reference/imopenlines/openlines/imopenlines-config-delete.md), [imopenlines.config.get](./api-reference/imopenlines/openlines/imopenlines-config-get.md), [imopenlines.config.list.get](./api-reference/imopenlines/openlines/imopenlines-config-list-get.md), [imopenlines.config.path.get](./api-reference/imopenlines/openlines/imopenlines-config-path-get.md), [imopenlines.config.update](./api-reference/imopenlines/openlines/imopenlines-config-update.md), [imopenlines.network.join](./api-reference/imopenlines/openlines/imopenlines-network-join.md), [imopenlines.network.message.add](./api-reference/imopenlines/openlines/imopenlines-network-message-add.md), [imopenlines.revision.get](./api-reference/imopenlines/openlines/imopenlines-revision-get.md) в разделе Открытые линии
- Обновили документацию по управлению карточками лидов [crm.lead.details.configuration.*](./api-reference/crm/leads/custom-form/index.md)

### 16 марта, 2026

- Добавили документацию по методам REST 3.0 для получения полей [журнала событий](./api-reference/event-log/index.md) и [задач](./api-reference/tasks/index.md#all-methods)

### 13 марта, 2026

- Добавили документацию по методам работы с [шаблонами задач](./api-reference/tasks/template/index.md)
- Добавили документацию по методам работы с [чек-листами шаблонов задач](./api-reference/tasks/template/index.md)
- Обновили документацию по методам [imconnector.*](./api-reference/imopenlines/imconnector/index.md) в разделе Коннекторы открытых линий
- Обновили документацию по методам работы с [контактами компаний](./api-reference/crm/companies/contacts/index.md)

### 12 марта, 2026

- Обновили документацию по методам [voximplant.sip.connector.status](./api-reference/telephony/voximplant/sip/voximplant-sip-connector-status.md), [voximplant.sip.status](./api-reference/telephony/voximplant/sip/voximplant-sip-status.md), [voximplant.tts.voices.get](./api-reference/telephony/voximplant/voximplant-tts-voices-get.md), [voximplant.url.get](./api-reference/telephony/voximplant/voximplant-url-get.md)
- Обновили документацию по событиям [ONEXTERNALCALLBACKSTART](./api-reference/telephony/events/on-external-call-back-start.md), [ONEXTERNALCALLSTART](./api-reference/telephony/events/on-external-call-start.md), [ONVOXIMPLANTCALLEND](./api-reference/telephony/voximplant/events/on-voximplant-call-end.md), [ONVOXIMPLANTCALLINIT](./api-reference/telephony/voximplant/events/on-voximplant-call-init.md), [ONVOXIMPLANTCALLSTART](./api-reference/telephony/voximplant/events/on-voximplant-call-start.md)
- Обновили документацию по управлению карточками сделок [crm.deal.details.configuration.*](./api-reference/crm/deals/custom-form/index.md)
- Обновили документацию по методам связи сделок с контактами [crm.deal.contact.*](./api-reference/crm/deals/contacts/index.md)

### 11 марта, 2026

- Обновили методы в разделе [Телефония](./api-reference/telephony/index.md)
- Обновили раздел [Вложения в сообщениях ATTACH](./api-reference/chats/messages/attachments.md)
- Обновили метод [imopenlines.session.history.get](./api-reference/imopenlines/openlines/sessions/imopenlines-session-history-get.md) в разделе Открытые линии

### 10 марта, 2026

- Обновили документацию по методам работы с Пользовательскими полями задач [task.item.userfield.*](./api-reference/tasks/user-field/index.md)

### 06 марта, 2026

- Обновили страницу [Работа с клавиатурами](./api-reference/chats/messages/keyboards.md)
- Обновили страницу [Работа с контекстным меню](./api-reference/chats/messages/menu.md)
- Обновили документацию по виджетам чатов [IM_CONTEXT_MENU](./api-reference/widgets/im/context-menu.md), [IM_SIDEBAR](./api-reference/widgets/im/sidebar.md), [IM_TEXTAREA](./api-reference/widgets/im/textarea.md)
- Обновили документацию по методам чатов [im.dialog.writing](./api-reference/chats/messages/im-dialog-writing.md), [im.message.add](./api-reference/chats/messages/im-message-add.md), [im.message.command](./api-reference/chats/messages/im-message-command.md), [im.message.delete](./api-reference/chats/messages/im-message-delete.md), [im.message.like](./api-reference/chats/messages/im-message-like.md), [im.message.share](./api-reference/chats/messages/im-message-share.md), [im.message.update](./api-reference/chats/messages/im-message-update.md) в разделе Сообщения

### 05 марта, 2026

- Обновили документацию по методам чатов [im.search.*](./api-reference/chats/search/index.md) в разделе Поиск
- Обновили документацию по методам чатов [im.notify.*](./api-reference/chats/notifications/index.md) в разделе Уведомления
- Обновили документацию по методам чатов [im.user.*](./api-reference/chats/users/index.md) в разделе Пользователи

### 04 марта, 2026

- Обновили документацию по методам чатов [im.dialog.messages.get](./api-reference/chats/messages/im-dialog-messages-get.md), [im.dialog.read](./api-reference/chats/messages/im-dialog-read.md), [im.dialog.unread](./api-reference/chats/messages/im-dialog-unread.md) в разделе Сообщения

### 03 марта, 2026

- Обновили документацию по методам чатов [im.chat.mute](./api-reference/chats/special-operations/im-chat-mute.md), [im.recent.pin](./api-reference/chats/special-operations/im-recent-pin.md), [im.recent.hide](./api-reference/chats/special-operations/im-recent-hide.md) в разделе Специальные операции
- Добавили метод [imbot.chat.setManager](./api-reference/chat-bots/outdated/chats/imbot-chat-set-manager.md) для назначения или снятия прав администратора чата
- Обновили документацию по методам чатов [im.disk.file.commit](./api-reference/chats/files/im-disk-file-commit.md), [im.disk.file.delete](./api-reference/chats/files/im-disk-file-delete.md), [im.disk.file.save](./api-reference/chats/files/im-disk-file-save.md), [im.disk.folder.get](./api-reference/chats/files/im-disk-folder-get.md) в разделе Файлы
- Обновили документацию по методам чатов [im.department.get](./api-reference/chats/departments/im-department-get.md), [im.department.managers.get](./api-reference/chats/departments/im-department-managers-get.md), [im.department.employees.get](./api-reference/chats/departments/im-department-employees-get.md), [im.department.colleagues.list](./api-reference/chats/departments/im-department-colleagues-list.md) в разделе Подразделения
- Обновили документацию по методам чатов [im.chat.setOwner](./api-reference/chats/chat-update/im-chat-set-owner.md), [im.chat.updateAvatar](./api-reference/chats/chat-update/im-chat-update-avatar.md), [im.chat.updateColor](./api-reference/chats/chat-update/im-chat-update-color.md), [im.chat.updateTitle](./api-reference/chats/chat-update/im-chat-update-title.md) в разделе Обновление чата
- Обновили документацию по методам чатов [im.chat.leave](./api-reference/chats/chat-users/im-chat-leave.md), [im.chat.user.add](./api-reference/chats/chat-users/im-chat-user-add.md), [im.chat.user.delete](./api-reference/chats/chat-users/im-chat-user-delete.md), [im.chat.user.list](./api-reference/chats/chat-users/im-chat-user-list.md), [im.dialog.users.list](./api-reference/chats/chat-users/im-dialog-users-list.md) в разделе Участники чата
- Обновили документацию по методам чатов [im.dialog.read.all](./api-reference/chats/special-operations/im-dialog-read-all.md), [im.recent.unread](./api-reference/chats/special-operations/im-recent-unread.md) в разделе Специальные операции в чатах

### 27 февраля, 2026

- Обновили документацию по методам чатов [im.chat.add](./api-reference/chats/im-chat-add.md), [im.chat.get](./api-reference/chats/im-chat-get.md), [im.counters.get](./api-reference/chats/im-counters-get.md), [im.dialog.get](./api-reference/chats/im-dialog-get.md), [im.recent.get](./api-reference/chats/im-recent-get.md), [im.recent.list](./api-reference/chats/im-recent-list.md)
- Обновили документацию по методам [imbot.command.register](./api-reference/chat-bots/outdated/commands/imbot-command-register.md), [imbot.command.update](./api-reference/chat-bots/outdated/commands/imbot-command-update.md), [imbot.command.answer](./api-reference/chat-bots/outdated/commands/imbot-command-answer.md), [imbot.command.unregister](./api-reference/chat-bots/outdated/commands/imbot-command-unregister.md)
- Обновили документацию по методам [imbot.register](./api-reference/chat-bots/outdated/bots/imbot-register.md), [imbot.update](./api-reference/chat-bots/outdated/bots/imbot-update.md), [imbot.unregister](./api-reference/chat-bots/outdated/bots/imbot-unregister.md) и [imbot.bot.list](./api-reference/chat-bots/outdated/bots/imbot-bot-list.md)
- Обновили документацию по методам [imbot.chat.sendTyping](./api-reference/chat-bots/outdated/chats/imbot-chat-send-typing.md), [imbot.message.update](./api-reference/chat-bots/outdated/messages/imbot-message-update.md), [imbot.message.delete](./api-reference/chat-bots/outdated/messages/imbot-message-delete.md) и [imbot.message.like](./api-reference/chat-bots/outdated/messages/imbot-message-like.md)
- Обновили документацию по событиям [ONIMBOTMESSAGEUPDATE](./api-reference/chat-bots/outdated/messages/events/on-imbot-message-update.md), [ONIMBOTMESSAGEDELETE](./api-reference/chat-bots/outdated/messages/events/on-imbot-message-delete.md), [ONIMCOMMANDADD](./api-reference/chat-bots/outdated/commands/events/on-im-command-add.md), [ONIMBOTJOINCHAT](./api-reference/chat-bots/outdated/chats/events/on-imbot-join-chat.md) и [ONIMBOTDELETE](./api-reference/chat-bots/outdated/events/on-imbot-delete.md)

### 26 февраля, 2026

- Обновили документацию по методам чатов чат-ботов [imbot.chat.*](./api-reference/chat-bots/outdated/chats/index.md)

### 25 февраля, 2026

- Обновили статью [Что позволяет REST API Битрикс24](./developing-with-rest-api.md)
- Обновили статью [Кодирование данных](./settings/how-to-call-rest-api/data-encoding.md)
- Обновили документацию по методу [imbot.message.add](./api-reference/chat-bots/outdated/messages/imbot-message-add.md) и событию [ONIMBOTMESSAGEADD](./api-reference/chat-bots/outdated/messages/events/on-imbot-message-add.md)

### 19 февраля, 2026

- Обновили документацию по методам пользовательских полей для лидов в CRM [crm.lead.userfield.*](./api-reference/crm/leads/userfield/index.md)
- Обновили документацию по методам пользовательских полей для коммерческих предложений в CRM [crm.quote.userfield.*](./api-reference/crm/quote/user-field/index.md)
- Обновили документацию по методам [disk.file.getVersions](./api-reference/disk/file/disk-file-get-versions.md), [disk.file.get](./api-reference/disk/file/disk-file-get.md), [disk.file.markdeleted](./api-reference/disk/file/disk-file-mark-deleted.md), [disk.file.moveto](./api-reference/disk/file/disk-file-move-to.md), [disk.file.rename](./api-reference/disk/file/disk-file-rename.md), [disk.file.restoreFromVersion](./api-reference/disk/file/disk-file-restore-from-version.md), [disk.file.restore](./api-reference/disk/file/disk-file-restore.md), [disk.file.uploadversion](./api-reference/disk/file/disk-file-upload-version.md)

### 17 февраля, 2026

- Обновили документацию по методам пользовательских полей для компаний в CRM [crm.company.userfield.*](./api-reference/crm/companies/userfields/index.md)

### 13 февраля, 2026

- Добавили метод [im.dialog.messages.search](./api-reference/chats/messages/im-dialog-messages-search.md) для поиска сообщений в чате
- Обновили статью [Инструменты для локальных интеграций](./local-integrations/index.md)

### 10 февраля, 2026

- Обновили документацию по методам [disk.file.copyto](./api-reference/disk/file/disk-file-copy-to.md), [disk.file.delete](./api-reference/disk/file/disk-file-delete.md), [disk.file.getExternalLink](./api-reference/disk/file/disk-file-get-external-link.md), [disk.file.getfields](./api-reference/disk/file/disk-file-get-fields.md)

### 05 февраля, 2026

- Обновили документацию по методам [disk.storage.getforapp](./api-reference/disk/storage/disk-storage-get-for-app.md), [disk.storage.getlist](./api-reference/disk/storage/disk-storage-get-list.md), [disk.storage.rename](./api-reference/disk/storage/disk-storage-rename.md), [disk.storage.uploadfile](./api-reference/disk/storage/disk-storage-upload-file.md)
- Обновили главную страницу раздела [Хранилище](./api-reference/disk/storage/index.md). Добавили вводную информацию, а также обзор методов

### 03 февраля, 2026

- Добавили методы [main.eventlog.*](./api-reference/event-log/index.md) для получения записей журнала событий

### 30 января, 2026

- Обновили статью [Поддержка и комьюнити для разработчиков](./support.md)

### 29 января, 2026

- Обновили документацию по методам [disk.folder.uploadfile](./api-reference/disk/folder/disk-folder-upload-file.md), [disk.storage.addfolder](./api-reference/disk/storage/disk-storage-add-folder.md), [disk.storage.getchildren](./api-reference/disk/storage/disk-storage-get-children.md), [disk.storage.getfields](./api-reference/disk/storage/disk-storage-get-fields.md), [disk.storage.gettypes](./api-reference/disk/storage/disk-storage-get-types.md), [disk.storage.get](./api-reference/disk/storage/disk-storage-get.md)

### 27 января, 2026

- Обновили документацию по методам компаний в CRM [crm.company.*](./api-reference/crm/companies/index.md)

### 26 января, 2026

- Обновили документацию по методам управления карточками компаний [crm.company.details.configuration.*](./api-reference/crm/companies/custom-form/index.md)

### 23 января, 2026

- Добавили статью [Мастер настройки для REST-only приложений](./settings/app-installation/mass-market-apps/rest-only-installation-master.md)
- Обновили документацию по методам [task.checklistitem.isactionallowed](./api-reference/tasks/checklist-item/task-checklist-item-is-action-allowed.md), [task.checklistitem.getmanifest](./api-reference/tasks/checklist-item/task-checklist-item-get-manifest.md) в Чек-листах задач
- Обновили документацию по методам [disk.folder.get](./api-reference/disk/folder/disk-folder-get.md), [disk.folder.markdeleted](./api-reference/disk/folder/disk-folder-mark-deleted.md), [disk.folder.moveto](./api-reference/disk/folder/disk-folder-move-to.md), [disk.folder.rename](./api-reference/disk/folder/disk-folder-rename.md), [disk.folder.restore](./api-reference/disk/folder/disk-folder-restore.md)
- Добавили метод [disk.folder.sharetouser](./api-reference/disk/folder/disk-folder-share-to-user.md)
- Обновили главную страницу раздела [Прикрепленный файл](./api-reference/disk/attached-object/index.md). Добавили вводную информацию, а также обзор методов
- Обновили статью [Как выполнить свой первый запрос к API](./first-steps/first-rest-api-call.md)
- Обновили статью [Обратная связь](./feedback.md)

### 19 января, 2026

- Обновили статью [Как получить доступ к REST API](./first-steps/access-to-rest-api.md)

### 15 января, 2026

- Обновили документацию по методам [disk.folder.addsubfolder](./api-reference/disk/folder/disk-folder-add-subfolder.md), [disk.folder.copyto](./api-reference/disk/folder/disk-folder-copy-to.md), [disk.folder.deletetree](./api-reference/disk/folder/disk-folder-delete-tree.md), [disk.folder.getchildren](./api-reference/disk/folder/disk-folder-get-children.md), [disk.folder.getexternallink](./api-reference/disk/folder/disk-folder-get-external-link.md), [disk.folder.getfields](./api-reference/disk/folder/disk-folder-get-fields.md)

### 13 января, 2026

- Добавили туториал [Как получить список поставщиков](./tutorials/crm/how-to-get-lists/how-to-get-contractors.md)
- Обновили статью [С чего начать](./first-steps/index.md)
- Обновили главную страницу раздела [Права доступа к диску](./api-reference/disk/rights/index.md). Добавили вводную информацию, а также обзор методов
- Обновили главную страницу раздела [Версия файла](./api-reference/disk/version/index.md). Добавили вводную информацию, а также обзор методов

### 12 января, 2026

- Добавили туториал [Как создать поставщика в CRM](./tutorials/crm/how-to-add-crm-objects/how-to-add-contractor.md)

## 2025

### 24 декабря, 2025

- Обновили главную страницу раздела [События](./api-reference/events/index.md)
- Добавили статью [Задачи: обзор методов](./api-reference/tasks/index.md#all-methods)
- Обновили документацию по методам [catalog.documentcontractor.add](./api-reference/catalog/documentcontractor/catalog-documentcontractor-add.md), [catalog.documentcontractor.delete](./api-reference/catalog/documentcontractor/catalog-documentcontractor-delete.md), [catalog.documentcontractor.getFields](./api-reference/catalog/documentcontractor/catalog-documentcontractor-get-fields.md), [catalog.documentcontractor.list](./api-reference/catalog/documentcontractor/catalog-documentcontractor-list.md)
- Обновили документацию по методам [disk.attachedObject.get](./api-reference/disk/attached-object/disk-attached-object-get.md), [disk.rights.getTasks](./api-reference/disk/rights/disk-rights-get-tasks.md), [disk.version.get](./api-reference/disk/version/disk-version-get.md)

### 17 декабря, 2025

- Добавили раздел [REST 3.0](./api-reference/rest-v3.md)
- Добавили новые методы задач для REST 3.0 [tasks.task.access.get](./api-reference/tasks/tasks-task-access-get.md), [tasks.task.add](./api-reference/tasks/tasks-task-add-rest-v3.md), [tasks.task.chat.message.send](./api-reference/tasks/tasks-task-chat-message-send.md), [tasks.task.delete](./api-reference/tasks/tasks-task-delete-rest-v3.md), [tasks.task.file.attach](./api-reference/tasks/tasks-task-file-attach.md), [tasks.task.get](./api-reference/tasks/tasks-task-get-rest-v3.md), [tasks.task.update](./api-reference/tasks/tasks-task-update-rest-v3.md)
- Добавили статью с описанием полей задачи и связанных объектов [Поля задачи в REST 3.0](./api-reference/tasks/fields-rest-v3.md)

### 12 декабря, 2025

- Обновили документацию по методам [lists.field.add](./api-reference/lists/fields/lists-field-add.md), [lists.field.update](./api-reference/lists/fields/lists-field-update.md), [lists.field.get](./api-reference/lists/fields/lists-field-get.md), [lists.field.delete](./api-reference/lists/fields/lists-field-delete.md), [lists.field.type.get](./api-reference/lists/fields/lists-field-type-get.md) в Работе с полями

### 10 декабря, 2025

- Обновили документацию по методам [task.checklistitem.renew](./api-reference/tasks/checklist-item/task-checklist-item-renew.md), [task.checklistitem.complete](./api-reference/tasks/checklist-item/task-checklist-item-complete.md) в Чек-листах задач

### 09 декабря, 2025

- Обновлена главная страница раздела [Сообщения](./api-reference/imopenlines/openlines/messages/index.md) в Открытых линиях. Добавили вводную информацию, а также обзор методов и связей

### 05 декабря, 2025

- Обновили документацию по методам [lists.add](./api-reference/lists/lists/lists-add.md), [lists.update](./api-reference/lists/lists/lists-update.md), [lists.get](./api-reference/lists/lists/lists-get.md), [lists.delete](./api-reference/lists/lists/lists-delete.md), [lists.get.iblock.type.id](./api-reference/lists/lists/lists-get-iblock-type-id.md) в Работе со списками
- Обновили главную страницу раздела [Работа со списками](./api-reference/lists/lists/index.md). Добавили вводную информацию, а также обзор методов и связей

### 03 декабря, 2025

- Обновили документацию по методам [task.checklistitem.delete](./api-reference/tasks/checklist-item/task-checklist-item-delete.md), [task.checklistitem.moveafteritem](./api-reference/tasks/checklist-item/task-checklist-item-move-after-item.md) в Чек-листах задач

### 28 ноября, 2025

- Обновили события [OnTaskComment*](./api-reference/tasks/comment-item/events-comment/index.md), добавили информацию по работе с новой карточкой задач

### 27 ноября, 2025

- Добавили статью [Новая карточка задач: комментарии и события](./api-reference/tasks/tasks-new.md)
- Добавили метод [tasks.task.chat.message.send](./api-reference/tasks/tasks-task-chat-message-send.md)

### 25 ноября, 2025

- Обновили документацию по методам [lists.element.add](./api-reference/lists/elements/lists-element-add.md), [lists.element.update](./api-reference/lists/elements/lists-element-update.md), [lists.element.get](./api-reference/lists/elements/lists-element-get.md), [lists.element.delete](./api-reference/lists/elements/lists-element-delete.md), [lists.element.get.file.url](./api-reference/lists/elements/lists-element-get-file-url.md) в Работе с элементами
- Обновили главную страницу раздела [Работа с элементами](./api-reference/lists/elements/index.md). Добавили вводную информацию, а также обзор методов и связей

### 10 ноября, 2025

- Обновлена документация по методам [task.checklistitem.get](./api-reference/tasks/checklist-item/task-checklist-item-get.md), [task.checklistitem.getlist](./api-reference/tasks/checklist-item/task-checklist-item-get-list.md) в Чек-листах задач

### 07 ноября, 2025

- Обновлена документация по методам [imopenlines.crm.message.add](./api-reference/imopenlines/openlines/messages/imopenlines-crm-message-add.md), [imopenlines.message.quick.save](./api-reference/imopenlines/openlines/messages/imopenlines-message-quick-save.md) в Сообщениях Открытых линий
- Обновлена документация по методам [task.checklistitem.add](./api-reference/tasks/checklist-item/task-checklist-item-add.md), [task.checklistitem.update](./api-reference/tasks/checklist-item/task-checklist-item-update.md) в Чек-листах задач

### 06 ноября, 2025

- Обновили документацию по методам [catalog.document.catalog.document.conductList](./api-reference/catalog/document/catalog-document-conduct-list.md), [catalog.document.conduct](./api-reference/catalog/document/catalog-document-conduct.md),[catalog.document.cancel](./api-reference/catalog/document/catalog-document-cancel.md), [catalog.document.cancelList](./api-reference/catalog/document/catalog-document-cancel-list.md) в Складском учете Торгового каталога

### 01 ноября, 2025

- Обновили документацию по методам [catalog.document.list](./api-reference/catalog/document/catalog-document-list.md), [catalog.document.delete](./api-reference/catalog/document/catalog-document-delete.md), [catalog.document.deleteList](./api-reference/catalog/document/catalog-document-delete-list.md) в Складском учете Торгового каталога

### 31 октября, 2025

- Обновлен туториал [Как подключить кассу к Битрикс24](./tutorials/sale/cashbox-add-example.md)
- Обновлена документация по методам [log.blogcomment.add](./api-reference/log/blogcomment/log-blogcomment-add.md), [log.blogcomment.user.get](./api-reference/log/blogcomment/log-blogcomment-user-get.md), [log.blogcomment.delete](./api-reference/log/blogcomment/log-blogcomment-delete.md) в Ленте новостей
- Обновлена главная страница раздела [Комментарии](./api-reference/log/blogcomment/index.md) в Ленте новостей. Добавили вводную информацию, а также обзор методов и связей

### 30 октября, 2025

- Обновили главную страницу раздела [Товары в документе складского учета](./api-reference/catalog/document/document-element/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновили документацию по методам [catalog.document.add](./api-reference/catalog/document/catalog-document-add.md), [catalog.document.update](./api-reference/catalog/document/catalog-document-update.md), [catalog.document.getFields](./api-reference/catalog/document/catalog-document-get-fields.md), [catalog.document.mode.status](./api-reference/catalog/document/catalog-document-mode-status.md) в Складском учете Торгового каталога
- Обновили главную страницу раздела [Чек-листы](./api-reference/tasks/checklist-item/index.md) в Задачах. Добавили вводную информацию, а также обзор методов и связей

### 24 октября, 2025

- Обновили документацию по методам [lists.section.add](./api-reference/lists/sections/lists-section-add.md), [lists.section.update](./api-reference/lists/sections/lists-section-update.md), [lists.section.get](./api-reference/lists/sections/lists-section-get.md), [lists.section.delete](./api-reference/lists/sections/lists-section-delete.md) в Работе с разделами
- Обновили главную страницу раздела [Работа с разделами](./api-reference/lists/sections/index.md). Добавили вводную информацию, а также обзор методов и связей

### 24 октября, 2025

- Обновлен туториал [Настроить службу доставки для CRM](./tutorials/sale/delivery-in-crm.md)

### 22 октября, 2025

- Обновили документацию по методам [catalog.document.element.add](./api-reference/catalog/document/document-element/catalog-document-element-add.md), [catalog.document.element.update](./api-reference/catalog/document/document-element/catalog-document-element-update.md), [catalog.document.element.list](./api-reference/catalog/document/document-element/catalog-document-element-list.md), [catalog.document.element.delete](./api-reference/catalog/document/document-element/catalog-document-element-delete.md), [catalog.document.element.getFields](./api-reference/catalog/document/document-element/catalog-document-element-get-fields.md) в Торговом каталоге

### 21 октября, 2025

- Добавлен новый туториал [Как получить список стадий c семантикой для объектов CRM](./tutorials/crm/how-to-get-lists/how-to-get-stages-with-semantics.md)

### 17 октября, 2025

- Обновили главную страницу раздела [Пользовательские соглашения](./api-reference/user-consent/index.md). Добавили вводную информацию, а также обзор методов и связей

### 16 октября, 2025

- Обновили документацию по методам [userconsent.agreement.list](./api-reference/user-consent/user-consent-agreement-list.md), [userconsent.agreement.text](./api-reference/user-consent/user-consent-agreement-text.md), [userconsent.consent.add](./api-reference/user-consent/user-consent-consent-add.md) в Пользовательских соглашениях

### 16 октября, 2025

- Обновили документацию по методам [tasks.task.add](./api-reference/tasks/tasks-task-add.md), [tasks.task.update](./api-reference/tasks/tasks-task-update.md), [tasks.task.get](./api-reference/tasks/tasks-task-get.md), [tasks.task.list](./api-reference/tasks/tasks-task-list.md) в Задачах

### 15 октября, 2025

- Добавили статью [SDK для разработки под Битрикс24](./sdk/index.md)

### 08 октября, 2025

- Обновлена главная страница раздела [Привязка объектов к записи в лист ожидания](./api-reference/booking/waitlist/external-data/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей

### 07 октября, 2025

- Добавили статью [MCP-сервер для работы с REST API Битрикс24](./ai-tools/mcp.md)

### 01 октября, 2025

- Обновлены главные страницы событий в разделах [Чаты](./api-reference/chat-bots/outdated/chats/events/index.md) и [Сообщения](./api-reference/chat-bots/outdated/messages/events/index.md) в Чат-ботах. Добавили вводную информацию, а также обзор событий
- Обновлена главная страница раздела [Остатки по складам](./api-reference/catalog/store-product/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Привязка объектов к бронированию](./api-reference/booking/booking/external-data/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей
- Обновили документацию по методам [tasks.task.getFields](./api-reference/tasks/tasks-task-get-fields.md), [tasks.task.files.attach](./api-reference/tasks/tasks-task-files-attach.md), [tasks.task.counters.get](./api-reference/tasks/tasks-task-counters-get.md), [tasks.task.history.list](./api-reference/tasks/tasks-task-history-list.md) в Задачах

### 19 сентября, 2025

- Обновлена главная страница раздела [Чаты](./api-reference/imopenlines/openlines/chats/index.md) в Открытых линиях. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница событий в разделе [Валюты](./api-reference/crm/currency/events/index.md). Добавили вводную информацию, а также обзор событий

### 18 сентября, 2025

- Добавили статью [Завершение установки приложений](./settings/app-installation/installation-finish.md)
- Обновили документацию по методам [tasks.task.favorite.add](./api-reference/tasks/user-actions/tasks-task-favorite-add.md), [tasks.task.favorite.remove](./api-reference/tasks/user-actions/tasks-task-favorite-remove.md), [tasks.task.getaccess](./api-reference/tasks/tasks-task-get-access.md) в Задачах
- Обновили документацию по методам [tasks.task.delete](./api-reference/tasks/tasks-task-delete.md), [tasks.task.delegate](./api-reference/tasks/tasks-task-delegate.md), [tasks.task.approve](./api-reference/tasks/tasks-task-approve.md), [tasks.task.disapprove](./api-reference/tasks/tasks-task-disapprove.md) в Задачах

### 17 сентября, 2025

- Обновили документацию по методам [catalog.storeproduct.*](./api-reference/catalog/store-product/index.md) в Торговом каталоге

### 11 сентября, 2025

- Обновили документацию по методам [tasks.task.mute](./api-reference/tasks/user-actions/tasks-task-mute.md), [tasks.task.unmute](./api-reference/tasks/user-actions/tasks-task-unmute.md), [tasks.task.startwatch](./api-reference/tasks/user-actions/tasks-task-start-watch.md), [tasks.task.stopwatch](./api-reference/tasks/user-actions/tasks-task-stop-watch.md) в Задачах

### 10 сентября, 2025

- Обновили документацию по методам смены статуса задачи [tasks.task.complete](./api-reference/tasks/status/tasks-task-complete.md), [tasks.task.pause](./api-reference/tasks/status/tasks-task-pause.md), [tasks.task.start](./api-reference/tasks/status/tasks-task-start.md), [tasks.task.defer](./api-reference/tasks/status/tasks-task-defer.md), [tasks.task.renew](./api-reference/tasks/status/tasks-task-renew.md) в Задачах

### 05 сентября, 2025

- Обновили документацию по методам цен [catalog.price.*](./api-reference/catalog/price/index.md) в Торговом каталоге

### 04 сентября, 2025

- Добавлены новые возможности для встройки [CRM_XXX_DETAIL_ACTIVITY](./api-reference/widgets/crm/detail-activity-area.md)

### 22 августа, 2025

- Обновлена главная страница раздела [Клиент в листе ожидания](./api-reference/booking/waitlist/client/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей
- Обновлена документация по методам работы с результатами задачи [tasks.task.result.*](./api-reference/tasks/result/index.md) в Задачах

### 21 августа, 2025

- Добавлен новый туториал [Как получить список дел из сделок](./tutorials/crm/how-to-get-lists/get-activity-list-by-deals.md)

### 20 августа, 2025

- Добавлены методы для работы с опросами, голосованиями [vote*](./api-reference/vote/index.md)

### 15 августа, 2025

- Обновлена документация по методу [task.planner.getlist](./api-reference/tasks/planner/task-planner-get-list.md) в Задачах
- Обновлена главная страница раздела [План рабочего дня](./api-reference/tasks/planner/index.md) в Задачах. Добавили вводную информацию, а также обзор методов и связей

### 14 августа, 2025

- Обновлена главная страница раздела [Изменить чат](./api-reference/chats/chat-update/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей

### 13 августа, 2025

- Добавлен новый метод делегирования заданий бизнес-процесса [bizproc.task.delegate](./api-reference/bizproc/bizproc-task/bizproc-task-delegate.md)

### 12 августа, 2025

- Обновлен метод получения истории движения по стадиям [crm.stagehistory.list](./api-reference/crm/crm-stage-history-list.md) в CRM. Добавили поддержку всех объектов CRM со стадиями и воронками

### 06 августа, 2025

- Обновлена главная страница раздела [Пользователи](./api-reference/user/index.md). Добавили вводную информацию, а также обзор методов и связей

### 06 августа, 2025

- Обновлены главные страницы событий в разделах: [Телефония](./api-reference/telephony/events/index.md), [SIP и встроенная телефония](./api-reference/telephony/voximplant/events/index.md), [Рабочие группы и проекты](./api-reference/sonet-group/events/index.md). Добавили вводную информацию, а также обзор событий

### 05 августа, 2025

- Обновлен туториал [Добавить лид с файлами через веб-форму](./tutorials/crm/how-to-add-crm-objects/how-to-add-lead-with-files.md)
- Обновлена главная страница раздела [Клиент бронирования](./api-reference/booking/booking/client/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Пользователи](./api-reference/chats/users/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей
  
### 04 августа, 2025

- Обновлена главная страница раздела [Список обзвона](./api-reference/crm/call-list/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей

### 01 августа, 2025

- Обновлен туториал [Как создать коннектор открытых линий для чата на сайте](./tutorials/openlines/example-connector.md)

### 31 июля, 2025

- Обновлен туториал [Добавить дело в новый лид или сделку в зависимости от режима CRM](./tutorials/crm/how-to-add-crm-objects/how-to-add-objects-with-crm-mode.md)

### 30 июля, 2025

- Обновлена документация по методам пользовательских полей сделок [crm.deal.userfield.*](./api-reference/crm/deals/user-defined-fields/index.md) в CRM

### 28 июля, 2025

- Добавлена документация по методам списков обзвона [crm.calllist.*](./api-reference/crm/call-list/index.md) в CRM

### 24 июля, 2025

- Обновлена документация по методам работы с комментариями [task.commentitem.*](./api-reference/tasks/comment-item/index.md) в Задачах

### 18 июля, 2025

- Обновлена главная страница раздела [Слоты](./api-reference/booking/resource/slots/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей

### 16 июля, 2025

- Обновлена главная страница раздела [Работа с CRM-поставщиками](./api-reference/catalog/documentcontractor/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей

### 15 июля, 2025

- Обновлена главная страница раздела [Типы ресурсов](./api-reference/booking/resource/resource-type/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей

### 10 июля, 2025

- Обновлена документация по методам справочников [crm.status.*](./api-reference/crm/status/index.md) в CRM
- Обновлен туториал [Как добавить шаблон и создать документ на его основе](./tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)

### 09 июля, 2025

- Обновлена документация по методам ставок НДС [crm.vat.*](./api-reference/crm/outdated/vat/index.md) в CRM
- Добавлен новый туториал [Как создать новую воронку со стадиями в смарт-процессе](./tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)
- Обновлены главные страницы событий в разделах: [События календаря](./api-reference/calendar/calendar-event/events/index.md), [Календарь](./api-reference/calendar/events/index.md). Добавили вводную информацию, а также обзор событий

### 08 июля, 2025

- Добавлены события для модуля Онлайн-записи: [onBooking*](./api-reference/booking/booking/events/index.md), [onBookingResource*](./api-reference/booking/resource/events/index.md), [onBookingResourceType*](./api-reference/booking/resource/resource-type/events/index.md), [onBookingWaitListItem*](./api-reference/booking/waitlist/events/index.md)
- Обновлен туториал [Добавить лид через веб-форму](./tutorials/crm/how-to-add-crm-objects/how-to-add-lead.md)

### 04 июля, 2025

- Обновлена главная страница раздела [Головные товары](./api-reference/catalog/product/sku/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Смарт-процессы](./api-reference/crm/universal/user-defined-object-types/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей

### 03 июля, 2025

- Обновлена главная страница раздела [Вариации товара](./api-reference/catalog/product/offer/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей
- Обновлен туториал [Как найти дубликаты в CRM по телефону и email](./tutorials/crm/how-to-get-lists/search-by-phone-and-email.md)
- Обновлены главные страницы событий в разделах: [Задачи](./api-reference/tasks/events-tasks/index.md), [Комментарии](./api-reference/tasks/comment-item/events-comment/index.md). Добавили вводную информацию, а также обзор событий

### 02 июля, 2025

- Обновлена документация по методам работы с настройками [timeman.timecontrol.reports.settings.get](./api-reference/timeman/timecontrol/timeman-timecontrol-reports-settings-get.md), [timeman.timecontrol.settings.get](./api-reference/timeman/timecontrol/timeman-timecontrol-settings-get.md), [timeman.timecontrol.settings.set](./api-reference/timeman/timecontrol/timeman-timecontrol-settings-set.md) в разделе Контроль времени.

### 27 июня, 2025

- Обновлена главная страница раздела [Услуги](./api-reference/catalog/product/service/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей

### 26 июня, 2025

- Обновлена документация по методам [crm.duplicate.volatileType.*](./api-reference/crm/duplicates/volatile-type/index.md) в CRM 

### 24 июня, 2025

- Обновлена документация по методам [crm.duplicate.findbycomm](./api-reference/crm/duplicates/crm-duplicate-find-by-comm.md), [crm.entity.mergeBatch](./api-reference/crm/duplicates/crm-entity-merge-batch.md), [crm.multifield.fields](./api-reference/crm/auxiliary/multifield/crm-multifield-fields.md) в CRM 

### 20 июня, 2025

- Добавлена статья [Пользовательские типы полей в CRM](./api-reference/crm/universal/user-defined-fields/userfield-type.md)
- Обновлен туториал [Как отправить письмо клиенту от имени сотрудника](./tutorials/crm/how-to-add-crm-objects/how-to-send-email.md)

### 18 июня, 2025

- Обновлена документация по методам перечислений [crm.enum.*](./api-reference/crm/auxiliary/enum/index.md) в CRM

### 11 июня, 2025

- Обновлены страницы [системных событий](./api-reference/common/events/index.md) и событие [onOfflineEvent](./api-reference/events/on-offline-event.md)

### 10 июня, 2025

- Обновлены главные страницы событий в разделах: [Лиды](./api-reference/crm/leads/events/index.md), [Пользовательские поля лидов](./api-reference/crm/leads/userfield/events/index.md), [Коммерческие предложения](./api-reference/crm/quote/events/index.md), [Пользовательские поля коммерческих предложений](./api-reference/crm/quote/user-field/events/index.md). Добавили вводную информацию, а также обзор событий
- Обновлены главные страницы событий в разделах: [Сделки](./api-reference/crm/deals/events/index.md), [Пользовательские поля сделок](./api-reference/crm/deals/user-defined-fields/events/index.md), [Регулярные сделки](./api-reference/crm/deals/recurring-deals/events/index.md). Добавили вводную информацию, а также обзор событий

### 06 июня, 2025

- Обновлена главная страница раздела [Пользовательские поля](./api-reference/user/userfields/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлен туториал [Добавить повторный лид](./tutorials/crm/how-to-add-crm-objects/how-to-add-repeat-lead.md)

### 05 июня, 2025

- Обновлены страницы событий [onCrmDocumentGeneratorDocument*](./api-reference/crm/document-generator/documents/events/index.md)
- Обновлен туториал [Как изменить или удалить номера телефонов и email](./tutorials/crm/how-to-edit-crm-objects/how-to-change-email-or-phone.md)
- Обновлены главные страницы событий в разделах: [Контакты](./api-reference/crm/contacts/events/index.md), [Пользователськие поля контактов](./api-reference/crm/contacts/userfield/events/index.md), [Пользовательские поля компаний](./api-reference/crm/companies/userfields/events/index.md). Добавили вводную информацию, а также обзор событий
- Обновлена документация по методу получения рабочего графика [timeman.schedule.get](./api-reference/timeman/schedule/timeman-schedule-get.md)

### 04 июня, 2025

- Добавлена статья [Как обновить и удалить файлы](./api-reference/files/how-to-update-files.md)
- Обновлен туториал [Добавить контакт с реквизитами через веб-форму](./tutorials/crm/how-to-add-crm-objects/how-to-add-contact-with-requisite.md)

### 30 мая, 2025

- Обновлена документация по методам работы с [пользовательскими полями](./api-reference/user/userfields/index.md) в разделе Пользователи
- Обновлена документация по методам работы с отчетами [timeman.timecontrol.report.add](./api-reference/timeman/timecontrol/timeman-timecontrol-report-add.md), [timeman.timecontrol.report.get](./api-reference/timeman/timecontrol/timeman-timecontrol-reports-get.md), [timeman.timecontrol.reports.users.get](./api-reference/timeman/timecontrol/timeman-timecontrol-reports-users-get.md) в разделе Контроль времени
- Обновлен туториал [Добавить компанию с реквизитами через веб-форму](./tutorials/crm/how-to-add-crm-objects/how-to-add-company-with-requisite.md)
- Обновлен туториал [Добавить сделку и компанию с реквизитами](./tutorials/crm/how-to-add-crm-objects/how-to-add-deal-with-choice-of-requisite.md)

### 29 мая, 2025

- Обновлена главная страница раздела [Свойства товаров и вариаций](./api-reference/catalog/product-property/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Файлы](./api-reference/chats/files/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей

### 27 мая, 2025

- Обновлен туториал [Добавить контакт через веб-форму](./tutorials/crm/how-to-add-crm-objects/how-to-add-contact.md)
- Обновлен туториал [Добавить компанию через веб-форму](./tutorials/crm/how-to-add-crm-objects/how-to-add-company.md)

### 23 мая, 2025

- Обновлен туториал [Добавить событие календаря для работы с клиентами](./tutorials/crm/how-to-add-crm-objects/how-to-add-activity-to-contact.md)

### 21 мая, 2025

- Добавлен новый туториал [Как отфильтровать элементы по названию стадии](./tutorials/crm/how-to-get-lists/how-to-get-elements-by-stage-filter.md)

### 16 мая, 2025

- Обновлена главная страница раздела [Цена](./api-reference/catalog/price/index.md) в Торговом каталоге. Добавили вводную информацию, а также обзор методов и связей
- Обновлены главные страницы событий в разделах: [Лента новостей](./api-reference/log/events/index.md), [Открытые линии](./api-reference/imopenlines/openlines/events/index.md), [Коннекторы открытых линий](./api-reference/imopenlines/imconnector/events/index.md). Добавили вводную информацию, а также обзор событий

### 15 мая, 2025

- Обновлена главная страница раздела [Подразделения](./api-reference/chats/departments/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей

### 14 мая, 2025

- Добавлены методы для модуля BIconnector: [Коннектор](./api-reference/biconnector/connector/index.md), [Источники](./api-reference/biconnector/source/index.md), [Датасеты](./api-reference/biconnector/dataset/index.md)

### 13 мая, 2025

- Обновлены главные страницы событий в разделах Торгового каталога: [Единица измерения](./api-reference/catalog/measure/events/index.md), [Цена](./api-reference/catalog/price/events/index.md), [Тип цены](./api-reference/catalog/price-type/events/index.md), [Товары](./api-reference/catalog/product/events/index.md), [Правила округления](./api-reference/catalog/rounding-rule/events/index.md). Добавили вводную информацию, а также обзор событий

### 12 мая, 2025

- Обновлена главная страница раздела [Чат-боты](./api-reference/imopenlines/openlines/chat-bots/index.md) в Открытых линиях. Добавили вводную информацию, а также обзор методов и связей

### 07 мая, 2025

- Добавили информацию о новых полях для работы со временем отправки сообщений в методы [booking.v1.resource.*](./api-reference/booking/resource/index.md) и [booking.v1.resourcetype.*](./api-reference/booking/resource/resource-type/index.md)

### 06 мая, 2025

- Добавлен новый туториал [Как внести дату оплаты в поле сделки](./tutorials/crm/how-to-edit-crm-objects/how-to-set-paid-date-to-deal.md)

### 30 апреля, 2025

- Обновлена главная страница раздела [Бронирование](./api-reference/booking/booking/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей

### 28 апреля, 2025

- Обновлена главная страница раздела [Ресурсы](./api-reference/booking/resource/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Лист ожидания](./api-reference/booking/waitlist/index.md) в Онлайн-записи. Добавили вводную информацию, а также обзор методов и связей

### 23 апреля, 2025

- Добавлен новый туториал [Как массово завершить бизнес-процессы с фильтром по дате](./tutorials/bizproc/how-to-filter-and-kill-workflows.md)

### 21 апреля, 2025

- Обновлена главная страница раздела [Онлайн-запись: обзор методов](./api-reference/booking/index.md). Добавили вводную информацию и обзор методов

### 17 апреля, 2025

- Добавили методы нового модуля [Онлайн-запись](./api-reference/booking/index.md)

### 10 апреля, 2025

- Добавлен новый туториал [Как завершить бизнес-процессы уволенного сотрудника](./tutorials/bizproc/how-to-kill-workflows.md)

### 08 апреля, 2025

- Обновлена главная страница раздела [Пользовательские поля коммерческих предложений](./api-reference/crm/quote/user-field/index.md). Добавили вводную информацию, а также обзор методов и ошибок

### 04 апреля, 2025

- Обновлены страницы событий при работе c пользовательскими полями коммерческих предложений [onCrmQuoteUserField*](./api-reference/crm/quote/user-field/events/index.md)
- Обновлена главная страница раздела [Лента новостей](./api-reference/log/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Участники групп и проектов](./api-reference/sonet-group/members/index.md). Добавили вводную информацию, а также обзор методов и связей

### 03 апреля, 2025

- Обновлены страницы событий при работе c коммерческими предложениями [onCrmQuote*](./api-reference/crm/quote/events/index.md)
- Обновлена главная страница раздела [Уведомления](./api-reference/chats/notifications/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей

### 01 апреля, 2025

- Добавили параметр `storeId` в методы [crm.item.productrows.*](./api-reference/crm/universal/product-rows/index.md). Параметр доступен только на чтение

### 31 марта, 2025

- Обновлены страницы событий при работе c пользовательскими полями компаний [onCrmCompanyUserField*](./api-reference/crm/companies/userfields/events/index.md)

### 28 марта, 2025

- Обновлена главная страница раздела [Провайдеры сообщений, СМС-провайдеры](./api-reference/messageservice/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлены страницы событий при работе c компаниями [onCrmCompany*](./api-reference/crm/companies/events/index.md)

### 27 марта, 2025

- Обновлены страницы событий при работе c пользовательскими полями лидов [onCrmLeadUserField*](./api-reference/crm/leads/userfield/events/index.md)
- Обновлена документация по методам работы с [рабочим днем](./api-reference/timeman/base/index.md) в разделе Учет рабочего времени
- Обновлена документация по методам работы с [офисными сетями](./api-reference/timeman/networkrange/index.md) в разделе Учет рабочего времени
- Обновлена главная страница раздела [Поиск](./api-reference/chats/search/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей

### 26 марта, 2025

- Обновлена главная страница раздела [Перечисления](./api-reference/crm/auxiliary/enum/index.md) в CRM. Добавили вводную информацию, а также обзор методов и связей

### 25 марта, 2025

- Обновлена главная страница раздела [Ставки НДС в CRM](./api-reference/crm/outdated/vat/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлены страницы событий при работе c лидами [onCrmLead*](./api-reference/crm/leads/events/index.md)

### 24 марта, 2025

- Добавили статью [Рабочие группы и проекты: обзор методов](./api-reference/sonet-group/index.md)
- Дополнили описание событий: на добавление новой рабочей группы [onSonetGroupAdd](./api-reference/sonet-group/events/on-sonet-group-add.md), на изменение рабочей группы [onSonetGroupUpdate](./api-reference/sonet-group/events/on-sonet-group-update.md), на удаление рабочей группы [onSonetGroupDelete](./api-reference/sonet-group/events/on-sonet-group-delete.md).

### 20 марта, 2025

- Добавлена поддержка поля `contactIds` в фильтре для метода [crm.item.list](./api-reference/crm/universal/crm-item-list.md)

### 19 марта, 2025

- Обновлены страницы событий при работе с валютой [onCrmCurrency*](./api-reference/crm/currency/events/index.md)
- Обновлена главная страница раздела [Связь лида с контактами](./api-reference/crm/leads/management-communication/index.md). Добавили вводную информацию и обзор методов

### 14 марта, 2025

- Добавили новый параметр `useOriginalUfNames` в методы [crm.item.*](./api-reference/crm/universal/index.md) для управления форматом имен пользовательских полей

### 13 марта, 2025

- Добавлен новый туториал [Как перенести дело из одного типа объекта в другой](./tutorials/crm/how-to-edit-crm-objects/how-to-move-activity-between-objects.md)
- Добавлен новый туториал [Как перенести дело между элементами одного типа](./tutorials/crm/how-to-edit-crm-objects/how-to-move-activity.md)
- Обновлена главная страница раздела [Обработчики служб доставки](./api-reference/sale/delivery/handler/index.md) в Интернет-магазине. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Службы доставки](./api-reference/sale/delivery/delivery/index.md) в Интернет-магазине. Добавили вводную информацию, а также обзор методов и связей

### 12 марта, 2025

- Обновлена главная страница раздела [Специальные операции](./api-reference/chats/special-operations/index.md) в Чатах. Добавили вводную информацию, а также обзор методов и связей

### 05 марта, 2025

- Обновлены страницы событий регулярных сделок [onCrmDealRecurring*](./api-reference/crm/deals/recurring-deals/events/index.md)
- Обновлена главная страница раздела [Участники чата](./api-reference/chats/chat-users/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавили статью с описанием использования универсальных методов для новых счетов [Счета: обзор методов](./api-reference/crm/universal/invoice.md). Добавили вводную информацию, а также обзор методов и связей

### 04 марта, 2025

- Обновлена главная страница раздела [Регулярные сделки](./api-reference/crm/deals/recurring-deals/index.md). Добавили вводную информацию, а также обзор методов и связей

### 28 февраля, 2025

- Обновлена главная страница раздела [Привязка оплат к отгрузкам](./api-reference/sale/payment-item-shipment/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Привязка элементов корзины к оплатам](./api-reference/sale/payment-item-basket/index.md). Добавили вводную информацию, а также обзор методов и связей

### 27 февраля, 2025

- Обновлена главная страница раздела [Складской учет](./api-reference/catalog/document/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Источники заказов](./api-reference/sale/trade-platform/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Привязка источников заказов к заказам](./api-reference/sale/trade-binding/index.md). Добавили вводную информацию, а также обзор методов и связей

### 26 февраля, 2025

- Добавлен новый туториал [Как настроить округление для пользовательского поля типа «Число»](./tutorials/field-types/how-to-add-precision-to-user-field.md)
- Обновлена главная страница раздела [Учет рабочего времени](./api-reference/timeman/index.md). Добавили вводную информацию, а также обзор методов и связей

### 25 февраля, 2025

- Обновлена главная страница раздела [Офисные сети](./api-reference/timeman/networkrange/index.md). Добавили вводную информацию, а также обзор методов и связей

### 24 февраля, 2025

- Добавлен новый раздел [Действия с записями в таймлайне](./api-reference/crm/timeline/actions/index.md). Добавили новые методы [crm.timeline.item.pin](./api-reference/crm/timeline/actions/crm-timeline-item-pin.md) и [crm.timeline.item.unpin](./api-reference/crm/timeline/actions/crm-timeline-item-unpin.md)

### 18 февраля, 2025

- Обновлена документация по методам работы со [складами](./api-reference/catalog/store/index.md) в разделе Торговый каталог
- Добавили раздел с методами модуля [Подпись](./api-reference/sign/index.md). Добавили новые методы [sign.b2e.personal.tail](./api-reference/sign/sign-b2e-personal-tail.md) и [sign.b2e.mysafe.tail](./api-reference/sign/sign-b2e-mysafe-tail.md)
- Обновлена главная страница раздела [Склады](./api-reference/catalog/store/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Контроль времени](./api-reference/timeman/timecontrol/index.md). Добавили вводную информацию, а также обзор методов и связей

### 14 февраля, 2025

- Обновлена главная страница раздела [Ставки НДС](./api-reference/catalog/vat/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Варианты свойства заказа типа ENUM](./api-reference/sale/property-variant/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Табличная часть отгрузки](./api-reference/sale/shipment-item/index.md). Добавили вводную информацию, а также обзор методов и связей

### 13 февраля, 2025

- Обновлена главная страница раздела [Задания бизнес-процессов](./api-reference/bizproc/bizproc-task/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Рабочий день](./api-reference/timeman/base/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена информация по методам дел в CRM [crm.activity.*](./api-reference/crm/timeline/activities/activity-base/index.md)
- Обновлена главная страница раздела [Изображения товаров и вариаций](./api-reference/catalog/product-image/index.md). Добавили вводную информацию, а также обзор методов и связей

### 10 февраля, 2025

- Обновлена информация по методам универсальных дел в CRM [crm.activity.todo.*](./api-reference/crm/timeline/activities/todo/index.md)

### 7 февраля, 2025

- Обновлена главная страница раздела [Шаблоны бизнес-процессов](./api-reference/bizproc/template/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавлен раздел по работе с файлами со статьей [Как загрузить файлы](./api-reference/files/how-to-upload-files.md)

### 6 февраля, 2025

- Обновлена документация по методам работы с [заданиями](./api-reference/bizproc/bizproc-task/index.md) в разделе Бизнес-процессы и роботы
- Обновлена главная страница раздела [Единицы Измерения](./api-reference/catalog/measure/index.md). Добавили вводную информацию, а также обзор методов и связей

### 5 февраля, 2025

- Обновлена документация по методам, структуре и бейджам конфигурируемых дел в CRM [crm.activity.configurable.*](./api-reference/crm/timeline/activities/configurable/index.md)

### 4 февраля, 2025

- Обновлена документация по методам привязки дел в таймлайне CRM [crm.activity.binding.*](./api-reference/crm/timeline/activities/binding/index.md)

### 31 января, 2025

- Обновлена главная страница раздела [Коннекторы открытых линий](./api-reference/imopenlines/imconnector/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена документация по [действиям приложений](./api-reference/bizproc/bizproc-activity/index.md) в разделе Бизнес-процессы и роботы
- Обновлена документация по [роботам приложений](./api-reference/bizproc/bizproc-robot/index.md) в разделе Бизнес-процессы и роботы

### 29 января, 2025

- Добавлен новый туториал [Как создать пользовательское поле в смарт-процессе](./tutorials/field-types/how-to-add-user-field-to-spa.md)
- Обновлена информация по методам пользовательских типов дел в CRM [crm.activity.type.*](./api-reference/crm/timeline/activities/types/index.md)
- Обновлена информация по событиям дел в CRM [onCrmActivity*](./api-reference/crm/timeline/activities/events/index.md)

### 28 января, 2025

- Дополнено описание методов по встраиванию приложений: [BX24.placement.info](./api-reference/widgets/ui-interaction/bx24-placement-info.md), [BX24.placement.getInterface](./api-reference/widgets/ui-interaction/bx24-placement-get-interface.md), [BX24.placement.call](./api-reference/widgets/ui-interaction/bx24-placement-call.md) и [BX24.placement.bindEvent](./api-reference/widgets/ui-interaction/bx24-placement-bind-event.md)
- Обновлена главная страница раздела [Локализация статусов](./api-reference/sale/status-lang/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Календарь](./api-reference/calendar/index.md). Добавили вводную информацию, а также обзор методов и связей

### 27 января, 2025

- Обновлена главная страница раздела [Кассы](./api-reference/sale/cashbox/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавлен новый туториал [Как прикрепить задачу к смарт-процессу](./tutorials/tasks/how-to-connect-task-to-spa.md)

### 23 января, 2025

- Дополнено описание методов в разделе [Структура компании](./api-reference/departments/index.md)
- Обновлена документация по [шаблонам бизнес-процессов](./api-reference/bizproc/template/index.md) в разделе Бизнес-процессы
- Обновлена главная страница раздела [Бронирование ресурсов](./api-reference/calendar/resource/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Значения свойств отгрузки](./api-reference/sale/shipment-property-value/index.md). Добавили вводную информацию, а также обзор методов и связей

### 22 января, 2025

- Обновлена главная страница раздела [Объект Сайт](./api-reference/landing/site/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавлен новый метод для получения пользовательского типа объекта CRM [crm.type.getByEntityTypeId](./api-reference/crm/universal/user-defined-object-types/crm-type-get-by-entity-type-id.md)
- Добавлена возможность работать с мультиполями в методах [crm.item.add](./api-reference/crm/universal/crm-item-add.md) и [crm.item.update](./api-reference/crm/universal/crm-item-update.md)

### 21 января, 2025

- Обновлена главная страница раздела [События календаря](./api-reference/calendar/calendar-event/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Службы доставки](./api-reference/sale/delivery/index.md). Добавили вводную информацию, а также обзор методов и связей

### 16 января, 2025

- Обновлена главная страница раздела [Статусы типов плательщиков](./api-reference/sale/business-value-person-domain/index.md). Добавили вводную информацию, а также обзор методов
- Обновлена главная страница раздела [Отгрузки](./api-reference/sale/shipment/index.md). Добавили вводную информацию, а также обзор методов

### 15 января, 2025

- Обновлена документация по [бронированию ресурсов](./api-reference/calendar/resource/index.md) в разделе Календарь
- Обновлена документация по [событиям пользовательских полей сделок](./api-reference/crm/deals/user-defined-fields/events/index.md)

### 14 января, 2025

- Обновлена главная страница раздела [Связь сделки с контактами](./api-reference/crm/deals/contacts/index.md). Добавили вводную информацию, а также обзор методов
- Обновлена главная страница раздела [Статусы](./api-reference/sale/status/index.md). Добавили вводную информацию, а также обзор методов и связей

### 13 января, 2025

- Обновлена документация по методам работы c товарными позицими сделок [crm.deal.productrows.get](./api-reference/crm/deals/crm-deal-productrows-get.md), [crm.deal.productrows.set](./api-reference/crm/deals/crm-deal-productrows-set.md)
- Обновлена документация по событиям [Календаря](./api-reference/calendar/events/index.md)

### 10 января, 2025

- Обновлена главная страница раздела [Управление карточками лидов](./api-reference/crm/leads/custom-form/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Типы плательщиков](./api-reference/sale/person-type/index.md). Добавили вводную информацию, а также обзор методов и связей

### 09 января, 2025

- Обновлена документация по событиям сделок [onCrmDealAdd](./api-reference/crm/deals/events/on-crm-deal-add.md), [onCrmDealUpdate](./api-reference/crm/deals/events/on-crm-deal-update.md), [onCrmDealDelete](./api-reference/crm/deals/events/on-crm-deal-delete.md)
- Обновлена документация по работе с переводами названий типов цен [catalog.priceTypeLang.*](./api-reference/catalog/price-type/price-type-lang/index.md)
- Добавили документацию по событию изменения воронки сделки [onCrmDealMoveToCategory](./api-reference/crm/deals/events/on-crm-deal-move-to-category.md)

## 2024

### 28 декабря, 2024

- Обновлена главная страница раздела [Управление карточками сделок](./api-reference/crm/deals/custom-form/index.md). Добавили вводную информацию, а также обзор методов и связей

### 26 декабря, 2024

- Обновлена главная страница раздела [Пользовательские поля лидов](./api-reference/crm/leads/userfield/index.md). Добавили вводную информацию, а также обзор методов и ошибок
- Обновлена главная страница раздела [Пользовательские поля сделок](./api-reference/crm/deals/user-defined-fields/index.md). Добавили вводную информацию, а также обзор методов и ошибок

### 25 декабря, 2024

- Обновлена документация по методам работы с календарем [calendar.section.*](./api-reference/calendar/calendar-section-add.md)
- Обновлена главная страница раздела [Пользовательские поля контактов](./api-reference/crm/contacts/userfield/index.md). Добавили вводную информацию, а также обзор методов и ошибок

### 24 декабря, 2024

- Обновлена документация по методам настроек календаря [calendar.settings.get](./api-reference/calendar/calendar-settings-get.md), [calendar.user.settings.get](./api-reference/calendar/calendar-user-settings-get.md) и [calendar.user.settings.set](./api-reference/calendar/calendar-user-settings-set.md)

### 23 декабря, 2024

- Обновлена главная страница раздела [Связь контакта с компаниями](./api-reference/crm/contacts/company/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Пользовательские поля компаний](./api-reference/crm/companies/userfields/index.md). Добавили вводную информацию, а также обзор методов и ошибок
- Обновлена документация по методам календаря [calendar.meeting.status.get](./api-reference/calendar/calendar-event/calendar-meeting-status-get.md), [calendar.meeting.status.set](./api-reference/calendar/calendar-event/calendar-meeting-status-set.md) и [calendar.accessibility.get](./api-reference/calendar/calendar-event/calendar-accessibility-get.md)

### 20 декабря, 2024

- Обновлена главная страница раздела [Управление карточками контактов](./api-reference/crm/contacts/custom-form/index.md). Добавили вводную информацию, а также обзор методов и связей

### 19 декабря, 2024

- Обновлена документация по событиям [правил округления цен](./api-reference/catalog/rounding-rule/index.md)

### 18 декабря, 2024

- Обновлена документация по методам работы с событиями календаря [calendar.event.*](./api-reference/calendar/calendar-event/index.md)
- Обновлена главная страница раздела [Почтовые сервисы](./api-reference/mailservice/index.md). Добавили вводную информацию и обзор методов

### 17 декабря, 2024

- Обновлена документация по событиям [типов цен](./api-reference/catalog/price-type/index.md)
- Обновлена документация по событиям [товаров](./api-reference/catalog/product/index.md)

### 13 декабря, 2024

- Обновлена документация по событиям [единиц измерения](./api-reference/catalog/measure/index.md)
- Обновлена документация по событиям [цен](./api-reference/catalog/price/index.md)

### 12 декабря, 2024

- Обновлена главная страница раздела [Свойства отгрузки](./api-reference/sale/shipment-property/index.md). Добавили вводную информацию, а также обзор методов и связей

### 11 декабря, 2024

- Обновлена главная страница раздела [Оплаты](./api-reference/sale/payment/index.md). Добавили вводную информацию, а также обзор методов и связей

### 10 декабря, 2024

- Добавлен новый метод [imconnector.chat.name.set](./api-reference/imopenlines/imconnector/imconnector-chat-name-set.md)

### 9 декабря, 2024

- Обновлена главная страница раздела [Структура компании](./api-reference/departments/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавили новую статью [Как исправить ошибку «Сайт не позволяет установить соединение» при открытии приложения](./local-integrations/site-does-not-allow-connection.md)

### 5 декабря, 2024

- Обновлена главная страница раздела [Свойства заказа](./api-reference/sale/property/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Свойства корзины](./api-reference/sale/basket-properties/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Группы свойств](./api-reference/sale/property-group/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Контакты компаний](./api-reference/crm/companies/contacts/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Управление карточками компаний](./api-reference/crm/companies/custom-form/index.md). Добавили вводную информацию, а также обзор методов и связей

### 4 декабря, 2024

- Обновлена главная страница раздела [Хранилище данных](./api-reference/entity/index.md). Добавили вводную информацию и обзор методов

### 3 декабря, 2024

- Обновлена главная страница раздела [Комментарии](./api-reference/tasks/comment-item/index.md) в задачах. Добавили вводную информацию, а также обзор методов и связей
- Добавлены [записи докладов](./meetups.md) о новых SDK на PHP и JS, а также о новом UI-Kit, сделанные по материалам для митапов во время партнерской конференции 26 ноября
- Добавлен новый метод [tasks.flow.flow.pin](./api-reference/tasks/flow/tasks-flow-flow-pin.md)
- Добавлено описание нового типа распределения Самостоятельное распределение в статью [{#T}](./api-reference/tasks/flow/index.md). В методах работы с потоками изменились параметры и возвращаемые поля

### 29 ноября, 2024

- Обновлена главная страница раздела [Пользовательский поля](./api-reference/tasks/user-field/index.md) в задачах. Добавили вводную информацию, а также обзор методов и связей

### 28 ноября, 2024

- Добавлен новый туториал [Как создать комментарий в задаче и прикрепить к нему файл](./tutorials/tasks/how-to-create-comment-with-file.md) 
- Добавлен метод [imconnector.connector.data.set](./api-reference/imopenlines/imconnector/imconnector-connector-data-set.md)
- Дополнены методы [telephony.externalcall.finish](./api-reference/telephony/telephony-external-call-finish.md), [voximplant.sip.add](./api-reference/telephony/voximplant/sip/voximplant-sip-add.md) и [voximplant.sip.status](./api-reference/telephony/voximplant/sip/voximplant-sip-status.md)

### 27 ноября, 2024

- Обновлена главная страница раздела [Корзина](./api-reference/sale/basket-item/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавлена статья [Особенности вызовов REST при изменении адреса Битрикс24](./settings/how-to-call-rest-api/change-domen.md)
- Добавлен туториал [Как создать коннектор Открытых линий для онлайн-чата на сайте](./tutorials/openlines/example-connector.md)
- Добавлена статья [Как проверить свой обработчик для обработки событий Битрикс24](./api-reference/events/test-handler.md)

### 25 ноября, 2024

- Добавлен новый метод [messageservice.sender.update](./api-reference/messageservice/messageservice-sender-update.md)
- Добавлены новые события [OnImConnectorDialogStart](./api-reference/imopenlines/imconnector/events/on-im-connector-dialog-start.md) и [OnImConnectorDialogFinish](./api-reference/imopenlines/imconnector/events/on-im-connector-dialog-finish.md)
- Обновлена главная страница раздела [Вспомогательные методы](./api-reference/crm/auxiliary/index.md) в CRM. Добавили вводную информацию и обзор методов
- Добавлены новые события [OnSessionStart](./api-reference/imopenlines/openlines/events/on-session-start.md) и [OnSessionFinish](./api-reference/imopenlines/openlines/events/on-session-finish.md)
- Добавлены новые события [OnOpenLineMessageAdd](./api-reference/imopenlines/openlines/events/on-open-line-message-add.md), [OnOpenLineMessageUpdate](./api-reference/imopenlines/openlines/events/on-open-line-message-update.md) и [OnOpenLineMessageDelete](./api-reference/imopenlines/openlines/events/on-open-line-message-delete.md)

### 22 ноября, 2024

- Обновлена главная страница раздела [Заказы](./api-reference/sale/order/index.md). Добавили вводную информацию, а также обзор методов и связей

### 21 ноября, 2024

- Обновлена главная страница раздела [Разделы каталога](./api-reference/catalog/section/index.md). Добавили вводную информацию, а также обзор методов и связей
- Добавлен параметр `ACTIVE_ONLY` в метод [imopenlines.crm.chat.get](./api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-get.md)
- Добавлен пример ответа с описанием возвращаемых данных в метод [imconnector.send.messages](./api-reference/imopenlines/imconnector/imconnector-send-messages.md). В результате теперь возвращается информация о диалоге открытой линии

### 18 ноября, 2024

- Добавлен новый туториал [Как добавить комментарий в таймлайн смарт-процесса](./tutorials/crm/how-to-add-crm-objects/how-to-add-comment-to-spa.md) 

### 14 ноября, 2024

- Обновлена документация по работе с наценками [catalog.extra.*](./api-reference/catalog/extra/index.md)

### 13 ноября, 2024

- Обновлена главная страница раздела [Торговый каталог](./api-reference/catalog/catalog/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлены главные страницы разделов [Валюты](./api-reference/crm/currency/index.md) и [Локализации валют](./api-reference/crm/currency/localizations/index.md). Добавили вводную информацию, а также обзор методов и связей

### 11 ноября, 2024

- Добавлены новые туториалы: [Как создать задачу с прикрепленным файлом](./tutorials/tasks/how-to-create-task-with-file.md), [Как загрузить файл в задачу](./tutorials/tasks/how-to-upload-file-to-task.md)

### 8 ноября, 2024

- Обновлена главная страница раздела [Задачи](./api-reference/tasks/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Потоки](./api-reference/tasks/flow/index.md) в задачах. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Результат задачи](./api-reference/tasks/flow/index.md) в задачах. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Товары](./api-reference/catalog/product/index.md). Добавили вводную информацию, а также обзор методов и связей

### 6 ноября, 2024

- Обновлена документация по работе с коэффициентом единицы измерения [catalog.ratio.*](./api-reference/catalog/ratio/index.md)

### 2 ноября, 2024

- Обновлена главная страница раздела [Поиск и обработка дубликатов](./api-reference/crm/duplicates/index.md). Добавили вводную информацию и обзор методов

### 1 ноября, 2024

- Обновлена главная страница раздела [Папка](./api-reference/disk/folder/index.md). Добавили вводную информацию и обзор методов
- Обновлена главная страница раздела [Файл](./api-reference/disk/file/index.md). Добавили вводную информацию и обзор методов
- Обновлена главная страница раздела [Дела](./api-reference/crm/timeline/activities/index.md). Добавили вводную информацию, обзор методов и связей
- Обновлена главная страница раздела [Справочники](./api-reference/crm/status/index.md). Добавили вводную информацию и обзор методов

### 31 октября, 2024

- Обновлена главная страница раздела [Диск](./api-reference/disk/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Стадии канбана и «Моего плана»](./api-reference/tasks/stages/index.md) в задачах. Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Таймлайн](./api-reference/crm/timeline/index.md). Добавили вводную информацию, обзор методов и связей

### 30 октября, 2024

- Обновлена главная страница раздела [Скрам](./api-reference/sonet-group/scrum/index.md). Добавили вводную информацию, а также обзор методов и связей

### 29 октября, 2024

- Обновлена главная страница раздела [Задачи Скрама](./api-reference/sonet-group/scrum/task/index.md). Добавили вводную информацию, а также обзор методов и связей

### 28 октября, 2024

- Обновлена главная страница раздела [Работа с полями](./api-reference/lists/fields/index.md) универсальных списков. Добавили вводную информацию, а также обзор методов и связей

### 25 октября, 2024

- Добавлен новый туториал [Как получить адрес клиента из CRM](./tutorials/crm/how-to-get-lists/how-to-get-address.md) 

### 24 октября, 2024

- Обновлена главная страница раздела [Канбан](./api-reference/sonet-group/scrum/backlog/index.md) в Скраме. Добавили вводную информацию, а также обзор методов и связей

### 23 октября, 2024

- Обновлена главная страница раздела [Бэклог](./api-reference/sonet-group/scrum/backlog/index.md). Добавили вводную информацию, а также обзор методов и связей

### 22 октября, 2024

- Обновлена главная страница раздела [Спринты](./api-reference/sonet-group/scrum/sprint/index.md). Добавили вводную информацию, а также обзор методов и связей
- Обновлена главная страница раздела [Правила округления цен](./api-reference/catalog/rounding-rule/index.md). Добавили вводную информацию, а также обзор методов и связей.

### 21 октября, 2024

- Обновлена документация по работе с изображениями товаров [catalog.productImage.*](./api-reference/catalog/product-image/index.md)
- Обновлена главная страница раздела [Коммерческие предложения](./api-reference/crm/quote/index.md). Добавили вводную информацию, обзор методов и связей
- Обновлена главная страница раздела [Эпики](./api-reference/sonet-group/scrum/epic/index.md). Добавили вводную информацию, а также обзор методов и связей

### 18 октября, 2024

- Добавлена документация по методам [landing.repowidget.getlist](./api-reference/vibe/landing-repowidget-get-list.md) и [landing.repowidget.debug](./api-reference/vibe/landing-repowidget-debug.md).
- Обновлена главная страница раздела [Универсальные списки](./api-reference/lists/index.md). Добавили вводную информацию, а также обзор методов и связей.
- Обновлена главная страница раздела [Реквизиты](./api-reference/crm/requisites/index.md). Добавили вводную информацию, обзор методов и связей.

### 16 октября, 2024

- Обновлена главная страница раздела [Типы цены](./api-reference/catalog/price-type/index.md). Добавили вводную информацию, а также обзор методов и связей.

### 15 октября, 2024

- Обновлена документация по работе с правилами округления цен [catalog.roundingrule.*](./api-reference/catalog/rounding-rule/index.md)
- Обновлена главная страница раздела [Компании](./api-reference/crm/companies/index.md). Добавили вводную информацию, обзор методов и связей, описали дополнительные возможности для реализации через REST API с карточкой компании.

### 14 октября, 2024

- Обновлена документация по работе с типами цены [catalog.priceType.*](./api-reference/catalog/price-type/index.md)
- Обновлена главная страница раздела [Контакты](./api-reference/crm/contacts/index.md). Добавили вводную информацию, обзор методов и связей, описали дополнительные возможности для реализации через REST API с карточкой контакта.

### 9 октября, 2024

- Обновили главные страницы разделов [Лиды](./api-reference/crm/leads/index.md) и [Сделки](./api-reference/crm/deals/index.md). Добавили вводную информацию, обзор методов и связей, описали дополнительные возможности для реализации через REST API с карточками сделок и лидов.

### 2 октября, 2024

- Обновлены общие методы с [информацией о пользователе](./api-reference/common/users/index.md)

### 1 октября, 2024

- Добавлен [список ошибок сервера OAuth](./settings/oauth/error-codes.md)
- Добавлена документация по [Виджетам для Вайбов](./api-reference/vibe/index.md)

### 26 сентября, 2024

- Обновлена документация по основным методам работы с бизнес-процессами [bizproc.workflow.*](./api-reference/bizproc/bizproc-workflow-start.md)

### 25 сентября, 2024

- Обновлена документация по [системным методам](./api-reference/common/system/index.md)

### 24 сентября, 2024

- Обновлена документация по событиям [контактов](./api-reference/crm/contacts/events/index.md) и [пользовательских полей контактов](./api-reference/crm/contacts/userfield/events/index.md)
- Обновлена документация по работе со ставками НДС [catalog.vat.*](./api-reference/catalog/vat/index.md)

### 23 сентября, 2024

- Обновлена документация по основным методам работы со сделками [crm.deal.*](./api-reference/crm/deals/index.md)

### 20 сентября, 2024

- Обновлена документация по общим методам, связанным с хранением и получением [настроек приложения](./api-reference/common/settings/index.md)

### 19 сентября, 2024

- Обновлена документация по встраиванию в виде пользовательских типов полей [userfieldtype.*](./api-reference/widgets/user-field/index.md)
- Обновлена документация по работе с контактами [crm.contact.*](./api-reference/crm/contacts/index.md)
- Обновлена документация по работе с пользовательскими полями контактов [crm.contact.userfield.*](./api-reference/crm/contacts/userfield/index.md)

### 17 сентября, 2024

- Добавлена документация по [Потокам](./api-reference/tasks/flow/index.md)

### 29 августа, 2024

- Спасибо [Andrey Nikolaev](https://github.com/gromdron)! Обновлена статья [Как выполняется запрос](./settings/how-to-call-rest-api/general-principles.md), добавлены важные нюансы и наглядные примеры, касающиеся использования метода [batch](./settings/how-to-call-rest-api/batch.md)
  
- Обновлены статьи [раздела событий контактов](./api-reference/crm/contacts/events/index.md)
- Обновлены статьи [раздела универсальных событий CRM](./api-reference/crm/universal/events/index.md)
- Обновлены статьи [раздела событий пользовательских типов CRM](./api-reference/crm/universal/events/index.md)
- Обновлены статьи [раздела универсальных методов управления карточками элементов](./api-reference/crm/universal/item-details-configuration/index.md)
- Обновлены статьи [раздела управления карточками контактов](./api-reference/crm/contacts/custom-form/index.md)

### 27 августа, 2024

- Спасибо [Andrey Nikolaev](https://github.com/gromdron)! Обновлена статья [Получение списка дел](./api-reference/crm/timeline/activities/activity-base/crm-activity-list.md), добавлены важные нюансы, касающиеся связей дел с объектами CRM, а также три дополнительных частных примера.
  
### 21 августа, 2024

- Добавлен [раздел с записями митапов и выступлений для разработчиков](./meetups.md)
- Добавлен [раздел с записями митапов и выступлений для разработчиков](./market/meetups.md)

### Август, 2024

Мы полностью переделали документацию по REST API и поменяли внутренние принципы ее обновления.

- Все материалы переведены в формат markdown, принятый в международном сообществе разработчиков для технической документации;
- Мы объединили отдельные существовавшие материалы и курсы в единую документацию по REST API (единственным исключением остается [видео-курс](https://dev.1c-bitrix.ru/learning/course/index.php?COURSE_ID=266&INDEX=Y), который предназначен для быстрого ознакомления);
- Структура материалов во многом пересмотрена. Мы постарались изложить все обилие информации в последовательности, которая поможет решению практических вопросов. И мы продолжаем работать над улучшением структуры;
- Многие статьи по методам, событиям и виджетам были полностью переписаны. Мы постарались сделать их как можно более понятными и при этом максимально подробными. Вместе с разработчиками Битрикс24 мы продолжаем работать над переделкой тех статей, которые пока еще содержат неполную информацию;
- Все материалы выложены на [github](https://github.com/bitrix-tools/b24-rest-docs) по MIT-лицензии. Мы надеемся на вашу помощь в улучшении документации и будем приветствовать ваши правки, статьи и примеры кода. Обещаем максимально быстро рассматривать любой pull-request и следить за issues. 
