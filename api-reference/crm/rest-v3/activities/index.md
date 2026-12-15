# Дела в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Дела — звонки, встречи, письма, задачи и другие действия, которые сотрудники выполняют с клиентом. Дело привязано к одному или нескольким элементам CRM и показывается в их карточках. Методы REST 3.0 читают дела, завершают их и возвращают в работу, удаляют, меняют привязки к элементам. Отдельные методы создают и изменяют универсальные дела To-do и возвращают счетчики дел над списком элементов. Методы для писем CRM читают текст и цепочку, отправляют письмо и ответ. Отдельные методы читают звонки телефонии и чаты открытых линий элемента вместе с данными звонка и сессии, отправляют и читают СМС элемента.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Дела в CRM](https://helpdesk.bitrix24.ru/open/21623188/)

{% note warning "" %}

Методы REST 3.0 создают универсальные дела To-do, письма и СМС: дело To-do создает [crm.<тип>.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md), письмо отправляет [crm.<тип>.activity.email.send](./crm-entity-activity-email-send-rest-v3.md), СМС — [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) и [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md). Изменить в REST 3.0 можно только дело To-do — методом [crm.<тип>.activity.todo.update](./crm-entity-activity-todo-update-rest-v3.md). Для дел других типов используйте метод прошлой версии [crm.activity.add](../../timeline/activities/activity-base/crm-activity-add.md).

{% endnote %}

## Как выбрать метод

Методы чтения и изменения дела есть в двух вариантах: в контексте типа объекта и без него.

#|
|| **Вариант** | **Пример** | **Когда использовать** ||
|| В контексте типа объекта | `crm.deal.activity.get`, `crm.smartprocess1038.activity.list` | Работа с делами одного элемента CRM. Метод находит только дела, привязанные к элементу этого типа. Список дел элемента — [crm.<тип>.activity.list](./crm-entity-activity-list-rest-v3.md) ||
|| Без типа объекта | `crm.activity.get`, `crm.activity.list` | Дело известно по идентификатору, а к чему оно привязано — неважно. [crm.activity.list](./crm-activity-list-rest-v3.md) возвращает дела всего Битрикс24, которые может видеть пользователь ||
|#

Тип объекта задает сегмент `<тип>` в имени метода:

#|
|| **Тип объекта** | **Сегмент в имени метода** ||
|| Сделка | `deal` ||
|| Лид | `lead` ||
|| Контакт | `contact` ||
|| Компания | `company` ||
|| Предложение | `quote` ||
|| Счет | `smartinvoice` ||
|| Документ CRM | `smartdocument` ||
|| Смарт-процесс | `smartprocess<entityTypeId>`, например `smartprocess1038` ||
|#

У моей компании и документов КЭДО методов дел нет. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). Имена методов пишутся в нижнем регистре: `crm.deal.activity.get`, `crm.activity.email.getthread`.

## Связь с другими объектами

Дело связано с элементами CRM, сотрудниками, почтой, СМС, телефонией и открытыми линиями.

**Элементы CRM.** Дело привязано к одному или нескольким элементам: привязки приходят в поле `bindings` парами `entityTypeId` и `entityId`. Право на дело следует из прав на элементы, к которым оно привязано. Привязки меняют методы [crm.activity.binding.bind](./crm-activity-binding-bind-rest-v3.md), [unbind](./crm-activity-binding-unbind-rest-v3.md) и [move](./crm-activity-binding-move-rest-v3.md). Последнюю привязку снять нельзя, ее можно только перенести на другой элемент. Идентификаторы типов объектов возвращает метод [crm.dictionary.entitytype.list](../dictionaries/crm-dictionary-list-rest-v3.md).

**Сотрудники.** В `assignedById` — ответственный, в `authorId` — автор, в `editorId` — последний, кто изменял дело. Данные сотрудников можно получить методом [user.get](../../../user/user-get.md).

**Почта.** Письма CRM — дела с `providerId` равным `CRM_EMAIL`. Письмо возвращает [crm.activity.email.get](./crm-activity-email-get-rest-v3.md), переписку — [crm.activity.email.getthread](./crm-activity-email-get-thread-rest-v3.md), ответ отправляет [crm.activity.email.reply](./crm-activity-email-reply-rest-v3.md). Устаревший метод [crm.activity.mail.reply](./crm-activity-mail-reply-rest-v3.md) тоже отвечает на письмо, но его развитие остановлено. Получить и отправить письмо от имени элемента можно методами `crm.<тип>.activity.email.*`.

**Дела To-do.** Универсальные дела To-do — дела с `providerId` равным `CRM_TODO`. Кроме полей дела, у них есть цвет карточки, напоминания, клиенты, адрес, ссылка и событие календаря. Методы [crm.<тип>.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md), [update](./crm-entity-activity-todo-update-rest-v3.md), [get](./crm-entity-activity-todo-get-rest-v3.md) и [list](./crm-entity-activity-todo-list-rest-v3.md) создают, изменяют и возвращают такие дела. У предложений, документов CRM, моей компании и документов КЭДО методов дел To-do нет.

**Счетчики дел.** Метод [crm.<тип>.activitycounter.list](./crm-entity-activity-counter-list-rest-v3.md) возвращает счетчики над списком элементов: сколько у пользователя входящих, запланированных и других дел.

**СМС.** СМС — дела с `providerId` равным `CRM_SMS`. Каналы, номера отправителей и получателей для элемента возвращает метод [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md). Метод [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) отправляет сообщение через выбранный канал и сохраняет его делом, а [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) только сохраняет делом СМС, отправленное другим способом. Методы [crm.<тип>.activity.sms.get](./crm-entity-activity-sms-get-rest-v3.md) и [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) возвращают СМС с каналом, отправителем и статусом доставки. У моей компании и документов КЭДО методов СМС нет.

**Телефония.** Звонки — дела с `providerId` равным `VOXIMPLANT_CALL`. Кроме полей дела, методы [crm.<тип>.activity.call.get](./crm-entity-activity-call-get-rest-v3.md) и [crm.<тип>.activity.call.list](./crm-entity-activity-call-list-rest-v3.md) возвращают направление, длительность, исход звонка, запись, комментарий, оценку, линию и номер. Методы работают только на чтение. У моей компании и документов КЭДО их нет.

**Открытые линии.** Чаты открытых линий — дела с `providerId` равным `IMOPENLINES_SESSION`. Методы [crm.<тип>.activity.openline.get](./crm-entity-activity-openline-get-rest-v3.md) и [crm.<тип>.activity.openline.list](./crm-entity-activity-openline-list-rest-v3.md) дополнительно возвращают открытую линию, канал, сессию, `chatId` и оценку клиента. Методы работают только на чтение. У моей компании и документов КЭДО их нет. Имя пишется в нижнем регистре: `openline`, а не `openLine`.

## Поля дела {#fields}

Методы `get` и `list` без `select` возвращают все поля из таблицы. Чтобы получить часть полей, перечислите их в `select`. Поля в таблице только для чтения: методы чтения, завершения и привязок их не меняют. Поля дела To-do меняет метод [crm.<тип>.activity.todo.update](./crm-entity-activity-todo-update-rest-v3.md), их поля описаны на странице метода [crm.<тип>.activity.todo.get](./crm-entity-activity-todo-get-rest-v3.md#item).

#|
|| **Поле**
`тип` | **Описание** | **Фильтр** | **Сортировка** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор дела | Да | Да ||
|| **type**
[`string`](../../../data-types.md) | Вид дела.

Возможные значения:

- `meeting` — встреча
- `call` — звонок
- `task` — задача
- `email` — письмо
- `activity` — дело
- `provider` — дело, которое ведет провайдер, например универсальное дело `CRM_TODO` | Да | Нет ||
|| **providerId**
[`string`](../../../data-types.md) | Провайдер дела, например `CRM_TODO`, `CRM_EMAIL`, `VOXIMPLANT_CALL`. Провайдеры возвращает метод [crm.dictionary.activityprovider.list](../dictionaries/crm-dictionary-list-rest-v3.md) | Да | Нет ||
|| **providerTypeId**
[`string`](../../../data-types.md) | Подтип дела у провайдера, например `TODO` | Да | Нет ||
|| **subject**
[`string`](../../../data-types.md) | Тема дела | Нет | Нет ||
|| **description**
[`string`](../../../data-types.md) | Описание дела. Формат задает `descriptionType` | Нет | Нет ||
|| **descriptionType**
[`string`](../../../data-types.md) | Формат описания: `plain` — текст, `bbcode` — BB-код, `html` — HTML | Нет | Нет ||
|| **isCompleted**
[`boolean`](../../../data-types.md) | `true` — дело завершено, `false` — в работе | Да | Нет ||
|| **assignedById**
[`integer`](../../../data-types.md) | Идентификатор ответственного | Да | Нет ||
|| **authorId**
[`integer`](../../../data-types.md) | Идентификатор автора | Нет | Нет ||
|| **editorId**
[`integer`](../../../data-types.md) | Идентификатор сотрудника, который последним изменил дело | Нет | Нет ||
|| **originatorId**
[`string`](../../../data-types.md) | Внешняя система, из которой импортировано дело. `null`, если дело создано в Битрикс24 | Нет | Нет ||
|| **originId**
[`string`](../../../data-types.md) | Идентификатор дела во внешней системе | Нет | Нет ||
|| **isImportant**
[`boolean`](../../../data-types.md) | `true` — у дела высокая важность | Нет | Нет ||
|| **direction**
[`string`](../../../data-types.md) | Направление коммуникации: `incoming` — входящее, `outgoing` — исходящее, `undefined` — без направления | Да | Нет ||
|| **isIncomingChannel**
[`boolean`](../../../data-types.md) | `true` — дело пришло из канала входящих обращений | Нет | Нет ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Дата и время создания | Да | Да ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Дата и время последнего изменения | Да | Да ||
|| **startTime**
[`datetime`](../../../data-types.md) | Начало дела | Да | Да ||
|| **endTime**
[`datetime`](../../../data-types.md) | Окончание дела | Нет | Да ||
|| **deadlineTime**
[`datetime`](../../../data-types.md) | Крайний срок. `null`, если срока нет | Да | Да ||
|| **bindings**
[`object[]`](../../../data-types.md) | Элементы CRM, к которым привязано дело: `entityTypeId` — тип объекта, `entityId` — идентификатор элемента | Нет | Нет ||
|| **communications**
[`object[]`](../../../data-types.md) | Контакты коммуникации: `type` — канал, например `EMAIL` или `PHONE`, `value` — адрес или номер, `entityTypeId` и `entityId` — элемент CRM, которому принадлежит адрес. Если у вас нет доступа к элементу, `value`, `entityTypeId` и `entityId` равны `null` | Нет | Нет ||
|| **files**
[`object[]`](../../../data-types.md) | Файлы дела: `id`, `name`, `url`, `downloadUrl` | Нет | Нет ||
|#

Пустые `bindings`, `communications` и `files` приходят пустым массивом `[]`. Поле `assignedBy`, `author` и `editor` с данными сотрудника `select` принимает, но в ответе возвращает только идентификатор: `assignedById`, `authorId` или `editorId`.

Чтобы найти дела без крайнего срока, используйте условие `["deadlineTime","=",null]`. При сортировке по `deadlineTime` дела без срока могут оказаться и в начале, и в конце списка.

Описание полей с признаками `filterable` и `sortable` возвращают методы `crm.<тип>.activity.field.list` и `crm.<тип>.activity.field.get`, для методов без типа — `crm.activity.field.list` и `crm.activity.field.get`. Они устроены как остальные методы полей REST 3.0: `field.list` принимает `select` со списком признаков, `field.get` — еще и `name` с именем поля, например `{"name":"deadlineTime"}`. Описание полей привязки возвращают `crm.activity.binding.field.list` и `crm.activity.binding.field.get`, полей дела To-do — `crm.<тип>.activity.todo.field.list` и `crm.<тип>.activity.todo.field.get`, полей счетчика — `crm.<тип>.activitycounter.field.list` и `crm.<тип>.activitycounter.field.get`.

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: в зависимости от метода

### Дела элемента CRM

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.activity.get](./crm-entity-activity-get-rest-v3.md) | Возвращает дело, привязанное к элементу этого типа объекта ||
|| [crm.<тип>.activity.list](./crm-entity-activity-list-rest-v3.md) | Возвращает дела одного элемента ||
|| [crm.<тип>.activity.delete](./crm-entity-activity-delete-rest-v3.md) | Удаляет дело ||
|| [crm.<тип>.activity.complete](./crm-entity-activity-complete-rest-v3.md) | Завершает дело ||
|| [crm.<тип>.activity.uncomplete](./crm-entity-activity-uncomplete-rest-v3.md) | Возвращает дело в работу ||
|| `crm.<тип>.activity.field.list` | Возвращает описание полей дела ||
|| `crm.<тип>.activity.field.get` | Возвращает описание поля дела по имени ||
|#

### Дела To-do элемента

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md) | Создает дело To-do в элементе ||
|| [crm.<тип>.activity.todo.update](./crm-entity-activity-todo-update-rest-v3.md) | Изменяет незавершенное дело To-do ||
|| [crm.<тип>.activity.todo.get](./crm-entity-activity-todo-get-rest-v3.md) | Возвращает дело To-do с цветом, напоминаниями и событием календаря ||
|| [crm.<тип>.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) | Возвращает дела To-do одного элемента ||
|| `crm.<тип>.activity.todo.field.list` | Возвращает описание полей дела To-do ||
|| `crm.<тип>.activity.todo.field.get` | Возвращает описание поля дела To-do по имени ||
|#

### Счетчики дел

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.activitycounter.list](./crm-entity-activity-counter-list-rest-v3.md) | Возвращает счетчики дел текущего пользователя над списком элементов ||
|| `crm.<тип>.activitycounter.field.list` | Возвращает описание полей счетчика ||
|| `crm.<тип>.activitycounter.field.get` | Возвращает описание поля счетчика по имени ||
|#

### Звонки и чаты открытых линий элемента

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.activity.call.get](./crm-entity-activity-call-get-rest-v3.md) | Возвращает звонок элемента с данными телефонии ||
|| [crm.<тип>.activity.call.list](./crm-entity-activity-call-list-rest-v3.md) | Возвращает звонки одного элемента ||
|| [crm.<тип>.activity.openline.get](./crm-entity-activity-openline-get-rest-v3.md) | Возвращает чат открытой линии элемента с данными сессии ||
|| [crm.<тип>.activity.openline.list](./crm-entity-activity-openline-list-rest-v3.md) | Возвращает чаты открытых линий одного элемента ||
|#

### СМС элемента

#|
|| **Метод** | **Описание** ||
|| [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) | Отправляет СМС из элемента CRM и сохраняет его делом ||
|| [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) | Сохраняет делом СМС, отправленное другим способом ||
|| [crm.<тип>.activity.sms.get](./crm-entity-activity-sms-get-rest-v3.md) | Возвращает СМС элемента с каналом и статусом доставки ||
|| [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) | Возвращает СМС одного элемента ||
|| [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) | Возвращает каналы, отправителей и получателей для отправки СМС ||
|| [crm.<тип>.activity.sms.field.list](./crm-entity-activity-sms-field-list-rest-v3.md) | Возвращает список полей СМС с признаками: обязательность при отправке, фильтр и сортировка ||
|| [crm.<тип>.activity.sms.field.get](./crm-entity-activity-sms-field-get-rest-v3.md) | Возвращает описание поля СМС по имени ||
|#

### Дела без типа объекта

#|
|| **Метод** | **Описание** ||
|| [crm.activity.get](./crm-activity-get-rest-v3.md) | Возвращает дело по идентификатору ||
|| [crm.activity.list](./crm-activity-list-rest-v3.md) | Возвращает дела всего Битрикс24 в пределах прав пользователя ||
|| [crm.activity.delete](./crm-activity-delete-rest-v3.md) | Удаляет дело ||
|| [crm.activity.complete](./crm-activity-complete-rest-v3.md) | Завершает дело ||
|| [crm.activity.uncomplete](./crm-activity-uncomplete-rest-v3.md) | Возвращает дело в работу ||
|| `crm.activity.field.list` | Возвращает описание полей дела ||
|| `crm.activity.field.get` | Возвращает описание поля дела по имени ||
|#

### Привязки дела

#|
|| **Метод** | **Описание** ||
|| [crm.activity.binding.bind](./crm-activity-binding-bind-rest-v3.md) | Привязывает дело к элементу CRM ||
|| [crm.activity.binding.unbind](./crm-activity-binding-unbind-rest-v3.md) | Отвязывает дело от элемента CRM ||
|| [crm.activity.binding.move](./crm-activity-binding-move-rest-v3.md) | Переносит привязку дела на другой элемент CRM ||
|| [crm.activity.binding.list](./crm-activity-binding-list-rest-v3.md) | Возвращает привязки дела ||
|| `crm.activity.binding.field.list` | Возвращает описание полей привязки ||
|| `crm.activity.binding.field.get` | Возвращает описание поля привязки по имени ||
|#

### Письма

#|
|| **Метод** | **Описание** ||
|| [crm.activity.email.get](./crm-activity-email-get-rest-v3.md) | Возвращает письмо по идентификатору ||
|| [crm.activity.email.getthread](./crm-activity-email-get-thread-rest-v3.md) | Возвращает доступные письма цепочки ||
|| [crm.activity.email.reply](./crm-activity-email-reply-rest-v3.md) | Отправляет ответ на письмо ||
|| [crm.<тип>.activity.email.get](./crm-entity-activity-email-get-rest-v3.md) | Возвращает письмо в контексте типа объекта ||
|| [crm.<тип>.activity.email.list](./crm-entity-activity-email-list-rest-v3.md) | Возвращает письма элемента ||
|| [crm.<тип>.activity.email.send](./crm-entity-activity-email-send-rest-v3.md) | Отправляет письмо от имени элемента CRM ||
|#
