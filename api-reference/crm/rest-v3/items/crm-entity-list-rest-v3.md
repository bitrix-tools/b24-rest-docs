# Получить список элементов CRM v 3.0 crm.<тип>.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение элементов этого типа объекта CRM. Для моей компании — администратор CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.list` возвращает список элементов CRM с фильтрацией, сортировкой и постраничной навигацией. Тип объекта задает сегмент `<тип>` в имени метода.

В список попадают только элементы, которые пользователь может читать. Элементы без доступа метод пропускает без ошибки.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** | **Поля** ||
|| Сделка | `crm.deal.list` | [Поля сделки](./fields-deal.md) ||
|| Лид | `crm.lead.list` | [Поля лида](./fields-lead.md) ||
|| Контакт | `crm.contact.list` | [Поля контакта](./fields-contact.md) ||
|| Компания | `crm.company.list` | [Поля компании](./fields-company.md) ||
|| Контакт поставщика | `crm.contractorcontact.list` | [Поля контакта](./fields-contact.md) ||
|| Контакт для подписи | `crm.documentcontact.list` | [Поля контакта](./fields-contact.md) ||
|| Компания-поставщик | `crm.contractorcompany.list` | [Поля компании](./fields-company.md) ||
|| Предложение | `crm.quote.list` | [Поля предложения](./fields-quote.md) ||
|| Счет | `crm.smartinvoice.list` | [Поля счета](./fields-smart-invoice.md) ||
|| Моя компания | `crm.mycompany.list` | [Поля моей компании](./fields-my-company.md) ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.list`, например `crm.smartprocess1038.list` | [Поля смарт-процесса](./fields-smart-process.md) ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.list`, а не `crm.smartInvoice.list`. На имя в другом регистре или с несуществующим `entityTypeId` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

Количество элементов по тому же фильтру без выгрузки списка возвращает метод [crm.<тип>.aggregate](./crm-entity-aggregate-rest-v3.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть для каждого элемента. [Описание параметра](#select)

Если параметр не передан, каждый элемент списка содержит только `id` ||
|| **filter**
[`array`](../../../data-types.md) | Условия отбора элементов в формате REST 3.0. [Описание параметра](#filter)

Если параметр не передан, метод возвращает все доступные элементы ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. [Описание параметра](#order)

По умолчанию: `{"id": "ASC"}` ||
|| **pagination**
[`object`](../../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination)

По умолчанию метод возвращает первые 50 элементов ||
|#

### Параметр select {#select}

Имена полей пишутся в camelCase: `title`, `stageId`, `assignedById`. Состав полей у каждого типа объекта свой, описания полей — на страницах:

- [поля сделки](./fields-deal.md)
- [поля лида](./fields-lead.md)
- [поля контакта](./fields-contact.md)
- [поля компании](./fields-company.md)
- [поля предложения](./fields-quote.md)
- [поля счета](./fields-smart-invoice.md)
- [поля моей компании](./fields-my-company.md)
- [поля смарт-процесса](./fields-smart-process.md)

Список полей возвращает метод [crm.<тип>.field.list](../fields/crm-entity-field-list-rest-v3.md).

Элементы в ответе содержат только поля из `select`. Поле `id` не добавляется автоматически — передайте его в списке, если оно нужно в ответе. Пустой массив `[]` возвращает элементы пустыми массивами. Звездочка `*` не поддерживается.

Связанные объекты запрашиваются по имени поля без суффикса `Id`: `assignedBy`, `stage`, `category`, `company`. Есть два способа:

- имя связанного объекта целиком, например `assignedBy`, возвращает все поля объекта
- путь через точку, например `assignedBy.firstName`, `stage.name` или `company.title`, возвращает только выбранные поля

Путь допускает одну точку: `company.assignedBy.firstName` вызывает ошибку неизвестного поля. Исключение — адреса реквизитов у контактов и компаний, например `requisite.addresses.city`. У сотрудников — `assignedBy`, `createdBy` и других — имя хранится в полях `firstName` и `lastName`, поля `name` нет. Подробнее о связанных полях — в [обзоре REST 3.0](../../../rest-v3.md#connection).

Пользовательские поля передаются по имени, например `UF_CRM_1687529546`. Их список возвращает метод [crm.<тип>.field.custom.list](../fields/crm-entity-field-custom-list-rest-v3.md).

Неизвестное поле в `select` — у самого элемента или у связанного объекта — вызывает ошибку `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`. Метод не пропускает такое поле молча.

### Параметр filter {#filter}

Фильтр — массив условий. Условия массива соединяются логикой И. Условие записывается одним из способов:

- `["поле", "оператор", значение]` — например `["opportunity", ">=", 10000]`
- `["поле", значение]` — оператор `=`, а для значения-массива `in`: `["id", [17, 19]]`

Операторы: `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `between`. Их описание — в [обзоре REST 3.0](../../../rest-v3.md#operators). Для поля `comments` есть еще оператор `search` — [поиск по тексту комментария](#comments-search). Оператор `like` есть только у полей адреса лида `address.*` и реквизитов `requisite.*` у контактов и компаний. Других операторов нет: `like` и поиск по части строки в остальных полях не поддерживаются, `["title", "=", "Поставка"]` находит только элементы с точно таким названием.

Фильтровать можно по полям, у которых в ответе [crm.<тип>.field.list](../fields/crm-entity-field-list-rest-v3.md) признак `filterable` равен `true`. Значение должно соответствовать типу поля:

#|
|| **Тип поля** | **Формат значения** ||
|| `int`, `float` | Число: `69`, `10000` ||
|| `bool` | `true` или `false`. Строки `Y` и `N` вызывают ошибку валидации ||
|| `date-time` | Дата и время с часовым поясом: `2026-11-03T14:41:00+03:00`. Без пояса или только дата — ошибка валидации ||
|| `date` | Дата: `2026-11-01` ||
|| `string` | Строка, сравнение на точное совпадение ||
|#

#### Группы условий

Чтобы соединить условия логикой ИЛИ, передайте группу — объект с ключами:

- `type` — значение `filter`. Внутри массива `filter` ключ обязателен: группа без него вызывает ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`
- `logic` — `and` или `or`, по умолчанию `and`
- `negative` — `true` инвертирует группу: подходят элементы, для которых условие группы не выполнено
- `conditions` — массив условий и вложенных групп

Пример: элементы воронки `69` с суммой от 10 000, у которых стадия `DT1038_69:CLIENT` или ответственный — пользователь `1`.

```json
{
    "filter": [
        ["categoryId", "=", 69],
        ["opportunity", ">=", 10000],
        {
            "type": "filter",
            "logic": "or",
            "conditions": [
                ["stageId", "=", "DT1038_69:CLIENT"],
                ["assignedById", "=", 1]
            ]
        }
    ]
}
```

Если весь фильтр — одна группа, ее можно передать объектом вместо массива: `"filter": {"logic": "or", "conditions": [...]}`. В этом случае `type` можно не указывать.

Ограничения фильтра:

- вложенность групп — до 8 уровней
- условий и групп в фильтре — до 100
- значений во всех списках `in` фильтра — до 1000

#### Связанные поля в фильтре

Условие можно задать по полю связанного объекта через точку:

- поле связанного элемента CRM — `["company.title", "=", "Ромашка"]`, `["myCompany.title", "=", "Моя компания"]`, `["contact.name", "=", "Иван"]`
- значение телефона, почты, сайта или мессенджера — `["phone.value", "=", "+79990000000"]`, у сделки — `["contact.phone.value", "=", "+79990000000"]`. Для этих полей доступны только операторы `=` и `in`
- метка UTM — `["utm.source", "=", "google"]`, поля `source`, `medium`, `campaign`, `content`, `term`
- время последней коммуникации — `["lastCommunication.callTime", ">", "2026-11-01T00:00:00+03:00"]`
- текст основного клиента у сделок, счетов и смарт-процессов — `["contact.fullName", "=", "иван"]`, `["contact.comments", "=", "доставка"]`, `["company.comments", "=", "опт"]`. Оператор `=` ищет по части текста без учета регистра. У предложений работает только `contact.fullName`. Подробнее — на странице [полей сделки](./fields-deal.md#client-fields)
- адрес лида — `["address.city", "=", "Казань"]`. Для полей адреса есть еще оператор `like`. Подробнее — на странице [полей лида](./fields-lead.md#address). См. также [пример поиска по городу в B24PhpSDK](../../../../sdk/b24phpsdk/index.md#lead-like)
- реквизиты контакта и компании — `["requisite.inn", "=", "7707083893"]`, `["requisite.addresses.city", "like", "%Казан%"]`. Подробнее — на странице [полей компании](./fields-company.md#requisite)

Поля сотрудников, стадий, воронок и других справочников через точку не фильтруются: `["assignedBy.lastName", "=", "Иванова"]` вызывает ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`. Фильтруйте по идентификатору: `assignedById`, `stageId`, `categoryId`.

#### Отбор по делам, истории стадий, источнику и товарам {#extra-filters}

Элементы можно отобрать не только по их полям, но и по связанным данным: делам, истории стадий, источнику сквозной аналитики и товарам.

Эти условия есть только в фильтре: в `select` и `order` их передать нельзя. Условия `activity.*`, `stageHistory.*`, `trackingTrace.sourceId`, `trackingTrace.channelCode` и условия [вида «Дела»](#activity-view) соединяются с остальными условиями только логикой И: в группе с `"logic": "or"` или `"negative": true` метод вернет ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`.

Условия `stageHistory.*` и условия вида «Дела» работают, только если у вебхука или приложения есть весь scope `crm`. Если доступ выдан только к отдельным методам или к части полей, метод вернет [ошибку доступа](#insufficient-scope).

Условия `activity.*` отбирают элементы по связанным делам. Они есть у лидов, сделок, контактов, компаний, предложений, счетов и смарт-процессов. У моих компаний такой фильтр вызывает ошибку.

#|
|| **Условие** | **Операторы** | **Значение** ||
|| `activity.createdTime` — дата создания дела
`activity.deadlineTime` — крайний срок дела | `>`, `>=`, `<`, `<=`, `between` | Дата и время с часовым поясом: `2026-12-01T00:00:00+03:00` ||
|| `activity.assignedById` — ответственный за дело
`activity.authorId` — автор дела | `=`, `in` | Идентификатор пользователя ||
|| `activity.kind` — вид дела | `=`, `in` | `planned` — запланированное дело, `incoming` — входящее ||
|| `activity.typeCode` — тип дела | `=`, `in` | Код типа дела, например `CRM_TODO.*.*` — универсальное дело, `2.1` — входящий звонок. Коды возвращает метод [crm.dictionary.activitytypecode.list](../dictionaries/crm-dictionary-list-rest-v3.md#activity-type-codes), регистр важен ||
|| `activity.isCompleted` — статус дела | `=` | `true` — дело завершено, `false` — не завершено ||
|#

Все условия `activity.*` проверяются по одному и тому же делу элемента. Метод ищет только среди дел, созданных за последние 365 дней.

Пример: сделки с незавершенным делом, ответственный за которое — пользователь `1`, а крайний срок — в декабре 2026 года.

```json
{
    "filter": [
        ["activity.assignedById", "=", 1],
        ["activity.isCompleted", "=", false],
        ["activity.deadlineTime", "between", ["2026-12-01T00:00:00+03:00", "2026-12-31T23:59:59+03:00"]]
    ]
}
```

Условия `stageHistory.*` отбирают элементы по истории стадий. Они есть только у лидов и сделок. Каждое условие можно передать один раз. Все условия проверяются по одной и той же записи истории стадий.

#|
|| **Условие** | **Операторы** | **Значение** ||
|| `stageHistory.stageId` — стадия, на которой был элемент | `=`, `in` | Идентификатор стадии, например `NEW`. У сделки вне основной воронки — `C<идентификатор воронки>:<стадия>`, например `C9:NEW` ||
|| `stageHistory.supposedStageId` — стадия с учетом пропущенных | `=`, `in` | Идентификатор стадии. Если элемент перешел через несколько стадий сразу, пропущенные стадии считаются пройденными ||
|| `stageHistory.stageSemanticId` — группа этой стадии | `=`, `in` | Группа стадии, на которой был элемент: `P` — в работе, `S` — успешная, `F` — провальная ||
|| `stageHistory.activeDate` — период активности | `between` | Период в формате `["2026-12-01", "2026-12-31"]`, обе даты включаются. Подходят элементы, которые попали на стадию не позже конца периода и не были закрыты до его начала — как в поле «Период активности» фильтра списка ||
|#

Условие `trackingTrace.sourceId` отбирает элементы по источнику сквозной аналитики. Операторы — `=` и `in`. Значение — идентификатор источника, в том числе архивного, как в поле `trackingSourceId`, или строка `organic` для элементов без источника. Условие проверяет всю историю элемента, а не только текущий источник.

Условие `trackingTrace.channelCode` отбирает элементы по каналу пути клиента в сквозной аналитике, например `call` — звонок, `form` — CRM-форма. Операторы — `=` и `in`. Коды каналов в нижнем регистре возвращает метод [crm.dictionary.trackingpathchannel.list](../dictionaries/crm-dictionary-list-rest-v3.md#tracking-path-channels).

Условие `productsId` отбирает элементы по товарам. Оно есть у лидов, сделок, предложений, счетов и смарт-процессов. Подходят элементы, у которых есть товарная позиция с одним из переданных товаров. Операторы: `=` для одного идентификатора товара и `in` для списка. Пустой список `[]` не находит ни одного элемента. В группе с `"negative": true` условие вызывает ошибку.

#### Вид «Дела» {#activity-view}

Список лидов, сделок и смарт-процессов в Битрикс24 можно открыть в виде «Дела» — канбане, где элементы разложены по срокам дел. Фильтр может отобрать элементы одной его колонки. У смарт-процесса для этого должны быть включены счетчики. Колонку задает обязательное условие `activityViewStage` с оператором `=`:

- `OVERDUE` — просрочены
- `PENDING` — на сегодня
- `THIS_WEEK` — на этой неделе
- `NEXT_WEEK` — на следующей неделе
- `IDLE` — без дел
- `LATER` — больше двух недель

Дополнительные условия:

- `activityCounterType` с операторами `=` и `in` — тип счетчика, как в фильтре списка:
  - `INCOMING_CHANNEL` — входящие
  - `READY_TODO` — пора выполнять
  - `PENDING` — на сегодня
  - `OVERDUE` — просрочены
  - `IDLE` — нет дел
- `activityViewUserScope` с оператором `=` — чьи дела учитывать: `all` — всех сотрудников, `others` — других сотрудников. Без этого условия колонка строится по делам текущего пользователя
- `activityResponsibleId` с операторами `=` и `in` — идентификаторы ответственных за дела

Как выбрать сотрудников, зависит от режима счетчиков дел. Режим возвращает метод [crm.settings.get](../settings/crm-settings-get-rest-v3.md) по настройке `crm.counter.activity_responsible.used`:

- `true` — по ответственному за дело. Сотрудников задает `activityResponsibleId`
- `false` — по ответственному за элемент. Сотрудников задает условие `assignedById` с оператором `=` или `in`, а `activityResponsibleId` вызывает ошибку

`activityViewUserScope` нельзя передать вместе с идентификаторами сотрудников.

Условие `categoryId` с оператором `=` задает воронку, по которой строится колонка.

Пример: элементы с просроченными делами всех сотрудников в основной воронке.

```json
{
    "filter": [
        ["activityViewStage", "=", "OVERDUE"],
        ["activityViewUserScope", "=", "all"],
        ["categoryId", "=", 0]
    ]
}
```

Если у типа объекта нет вида «Дела» или у смарт-процесса выключены счетчики, метод вернет ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`.

#### Поиск по комментарию {#comments-search}

У лидов, сделок, контактов, компаний и предложений поле `comments` фильтруется оператором `search` — поиск по тексту комментария без учета регистра. Слово ищется как часть текста: запрос `Bitrix` найдет комментарий со словом `BitrixGPT`.

```json
{
    "filter": [
        ["comments", "search", "delivery | payment"]
    ]
}
```

Синтаксис строки поиска:

- слова через пробел или `&` — в комментарии есть все слова
- слова через `|` — в комментарии есть хотя бы одно слово
- `~` перед словом — слова в комментарии нет, например `delivery & ~payment`
- фраза в двойных кавычках ищется целиком

Ограничения:

- строка поиска не пустая и не длиннее 2000 байт
- каждое слово поиска считается условием и входит в лимит 100 условий фильтра
- оператор `search` работает только с полем `comments` и только в методах `list` и [aggregate](./crm-entity-aggregate-rest-v3.md)
- у смарт-процессов, счетов и «Моих компаний» поле `comments` не фильтруется: метод вернет ошибку «требуется наличие атрибута `Filterable`»

Чтобы найти элементы с комментарием или без него, используйте `["comments", "!=", null]` и `["comments", "=", null]`. Другие операторы и значения с полем `comments` вызывают ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`.

#### Пустые значения и множественные поля

Условие `["поле", "=", null]` находит элементы с незаполненным полем, `["поле", "!=", null]` — с заполненным. Так можно фильтровать:
- обычные и пользовательские поля. Незаполненной считается строка `null` или `""`, число `null` или `0`, у остальных типов — `null`
- привязки `contactId`, `contactsId`, `observersId` — элементы без контактов или наблюдателей
- поля `phone`, `email`, `web`, `im` — элементы без телефона, почты, сайта или мессенджера
- поле `trackingSourceId` — элементы без источника сквозной аналитики

`null` можно передать только с операторами `=` и `!=`. Для поля `id` и в массиве для оператора `in` значение `null` вызывает ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`.

Пустая привязка к элементу CRM хранится по-разному: в ответе `companyId` равен `null`, но в базе может лежать `0`. Чтобы найти все элементы без компании, проверяйте оба значения:

```json
{
    "filter": [
        {
            "type": "filter",
            "logic": "or",
            "conditions": [
                ["companyId", "=", 0],
                ["companyId", "=", null]
            ]
        }
    ]
}
```

Для множественных полей `contactsId` и `observersId` доступны только операторы `=`, `!=` и `in`. Условие `["contactsId", "in", [5, 7]]` находит элементы, к которым привязан хотя бы один из контактов. Для полей-идентификаторов связанных элементов, например `contactId`, оператор `between` не поддерживается.

{% note warning "" %}

Если `filter` передан не массивом и не объектом, например строкой или числом, метод не возвращает ошибку: условие не применяется, и ответ содержит все доступные элементы. Объект с полями вида `{"id": 17}` вызывает ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`.

{% endnote %}

### Параметр order {#order}

Объект, где ключ — имя поля, а значение — направление сортировки. Сортировать можно по полям, у которых в ответе [crm.<тип>.field.list](../fields/crm-entity-field-list-rest-v3.md) признак `sortable` равен `true`. Множественные поля, например `contactsId`, сортировку не поддерживают. Поля связанных объектов через точку тоже не сортируются, кроме трех случаев:

- поля основного контакта и компании у сделок, счетов и смарт-процессов, например `{"company.title": "ASC"}`. Список полей — на странице [полей сделки](./fields-deal.md#client-fields)
- поля адреса лида, например `{"address.city": "ASC"}`
- ближайшее дело у лидов, сделок, контактов, компаний, счетов и смарт-процессов — `{"nearestActivity": "ASC"}`

Возможные значения направления:

- `ASC` — по возрастанию
- `DESC` — по убыванию

Регистр направления не важен: `asc` и `ASC` работают одинаково.

Если передано несколько полей, элементы сортируются по ним в порядке перечисления: `{"stageId": "ASC", "opportunity": "DESC"}`. Если `id` нет в `order`, метод добавляет его последним ключом с направлением `ASC`. Поэтому порядок элементов с одинаковыми значениями не меняется между страницами.

Строковые поля сортируются по значению. Например, `stageId` сортируется по коду стадии, а не по ее положению в воронке.

По умолчанию: `{"id": "ASC"}`

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество элементов на странице. Значения больше `1000` уменьшаются до `1000`. Ноль, отрицательное и нечисловое значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit`. Ноль и отрицательное значение возвращают первую страницу.

Если передан `page`, параметр `offset` не учитывается ||
|| **offset**
[`integer`](../../../data-types.md) | Количество элементов, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Другие ключи в `pagination` вызывают ошибку. Параметр `start` из предыдущей версии REST метод не учитывает.

{% note info "" %}

Ответ не содержит общего количества элементов. Если на странице вернулось меньше элементов, чем указано в `limit`, это последняя страница. Количество элементов по фильтру возвращает метод [crm.<тип>.aggregate](./crm-entity-aggregate-rest-v3.md).

{% endnote %}

## Отличия типов объектов

- `crm.company.list` не возвращает компании из списка «Мои компании». Их получают методом `crm.mycompany.list`
- `crm.deal.list` не возвращает шаблоны регулярных сделок. Шаблоны регулярных счетов и смарт-процессов с включенной регулярностью метод тоже пропускает
- у смарт-процесса состав полей зависит от настроек типа: например, без стадий нет `stageId`, без привязки к клиенту — `companyId` и `contactId`. Подробнее — на странице [полей смарт-процесса](./fields-smart-process.md)

{% note warning "" %}

У смарт-процессов поле `stageSemanticId` и объект `stageSemantic` есть в ответе `crm.<тип>.field.list`, но в `select`, `filter` и `order` вызывают ошибку `Неизвестное поле stageSemanticId`. Группу стадии смарт-процесса берите из объекта `stage` — поле `semanticId`. У сделки `stageSemanticId` работает.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.smartprocess1038.list`

{% endnote %}

Примеры получают элементы смарт-процесса с идентификатором типа `1038` из воронки `69` с суммой от 10 000 — первую страницу по два элемента, по убыванию суммы. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","stageId","opportunity","assignedBy.firstName"],"filter":[["categoryId","=",69],["opportunity",">=",10000]],"order":{"opportunity":"DESC"},"pagination":{"limit":2,"page":1}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.smartprocess1038.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","stageId","opportunity","assignedBy.firstName"],"filter":[["categoryId","=",69],["opportunity",">=",10000]],"order":{"opportunity":"DESC"},"pagination":{"limit":2,"page":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.smartprocess1038.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ItemListResult = {
      items: {
        id: number
        title: string
        stageId: string
        opportunity: number
        assignedBy: {
          firstName: string
        }
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ItemListResult>({
        method: 'crm.smartprocess1038.list',
        params: {
          select: ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
          filter: [
            ['categoryId', '=', 69],
            ['opportunity', '>=', 10000],
          ],
          order: {
            opportunity: 'DESC',
          },
          pagination: {
            limit: 2,
            page: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Items:', result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function listItems() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.smartprocess1038.list',
            params: {
              select: ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
              filter: [
                ['categoryId', '=', 69],
                ['opportunity', '>=', 10000],
              ],
              order: {
                opportunity: 'DESC',
              },
              pagination: {
                limit: 2,
                page: 1,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Items:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listItems)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.smartprocess1038.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "title", "stageId", "opportunity", "assignedBy.firstName"],
                "filter": [
                    ["categoryId", "=", 69],
                    ["opportunity", ">=", 10000],
                ],
                "order": {"opportunity": "DESC"},
                "pagination": {"limit": 2, "page": 1},
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"], item["opportunity"])
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.smartprocess1038.list',
                [
                    'select' => ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
                    'filter' => [
                        ['categoryId', '=', 69],
                        ['opportunity', '>=', 10000],
                    ],
                    'order' => [
                        'opportunity' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 2,
                        'page' => 1,
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'crm.smartprocess1038.list',
        {
            select: ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
            filter: [
                ['categoryId', '=', 69],
                ['opportunity', '>=', 10000],
            ],
            order: {
                opportunity: 'DESC',
            },
            pagination: {
                limit: 2,
                page: 1,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.smartprocess1038.list',
        [
            'select' => ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
            'filter' => [
                ['categoryId', '=', 69],
                ['opportunity', '>=', 10000],
            ],
            'order' => [
                'opportunity' => 'DESC',
            ],
            'pagination' => [
                'limit' => 2,
                'page' => 1,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.smartprocess1038.list", b24.Params{
    	"select": []string{"id", "title", "stageId", "opportunity", "assignedBy.firstName"},
    	"filter": []any{
    		[]any{"categoryId", "=", 69},
    		[]any{"opportunity", ">=", 10000},
    	},
    	"order": b24.Params{
    		"opportunity": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit": 2,
    		"page":  1,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.smartprocess1038.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID          int     `json:"id"`
    	Title       string  `json:"title"`
    	StageID     string  `json:"stageId"`
    	Opportunity float64 `json:"opportunity"`
    	AssignedBy  struct {
    		FirstName string `json:"firstName"`
    	} `json:"assignedBy"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title, it.Opportunity)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": [
            "id",
            "title",
            "stageId",
            "opportunity",
            "assignedBy.firstName"
        ],
        "filter": [["categoryId", "=", 69], ["opportunity", ">=", 10000]],
        "order": {"opportunity": "DESC"},
        "pagination": {"limit": 2, "page": 1}
    });
    let result: Value = client.call_json("crm.smartprocess1038.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 21,
                "title": "Ремонт оргтехники",
                "stageId": "DT1038_69:CLIENT",
                "opportunity": 95000,
                "assignedBy": {
                    "firstName": "Мария"
                }
            },
            {
                "id": 19,
                "title": "Поставка картриджей",
                "stageId": "DT1038_69:PREPARATION",
                "opportunity": 48000,
                "assignedBy": {
                    "firstName": "Мария"
                }
            }
        ]
    },
    "time": {
        "start": 1793706441,
        "finish": 1793706441.814752,
        "duration": 0.8147521018981934,
        "processing": 0,
        "date_start": "2026-11-03T14:47:21+03:00",
        "date_finish": "2026-11-03T14:47:21+03:00",
        "operating_reset_at": 1793706780,
        "operating": 0.14652299880981445
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.isTruncated**
[`boolean`](../../../data-types.md) | Есть в ответе `crm.contact.list` и `crm.company.list`, только если в `select` запрошены реквизиты `requisite`. `true` — выбрано больше 1000 реквизитов или адресов и часть из них не вернулась, `false` — вернулись все ||
|| **result.items**
[`array`](../../../data-types.md) | Массив элементов текущей страницы. Если под фильтр ничего не подходит или страница за пределами списка, массив пустой ||
|| **result.items[]**
[`object`](../../../data-types.md) | Элемент CRM. Состав полей задает параметр `select`, без него элемент содержит только `id`. Связанные поля из `select` приходят вложенными объектами, например `"assignedBy": {"firstName": "Мария"}`. Описание полей — на странице полей типа объекта ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Не удается распознать выражение фильтра `{\"logic\":\"or\",\"conditions\":[[\"id\",17],[\"id\",\"in\",[21,23]]]}`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `#FIELD#` | В DTO `#DTO#` в поле `#FIELD#` требуется наличие атрибута `Filterable` для такого запроса | Поле не участвует в фильтре. Используйте поля, у которых в `crm.<тип>.field.list` признак `filterable` равен `true` ||
|| `#FIELD#` | В DTO `#DTO#` в поле `#FIELD#` требуется наличие атрибута `Sortable` для такого запроса | Поле не участвует в сортировке. Используйте поля, у которых в `crm.<тип>.field.list` признак `sortable` равен `true` ||
|| `#FIELD#` | В поле `#FIELD#` требуется тип данных `#TYPE#` для такого запроса | Передайте значение типа поля: число, `true` или `false`, дату и время с часовым поясом ||
|| `activity.typeCode` | Запись с ID = `NOPE` не найдена | Передайте код из метода [crm.dictionary.activitytypecode.list](../dictionaries/crm-dictionary-list-rest-v3.md#activity-type-codes) в том же регистре ||
|#

#### Ошибки фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `#FILTER#` | Проверьте условие из текста ошибки. Частые причины: группа внутри массива без `"type": "filter"`, неверное значение `logic`, условие не из двух или трех элементов, объект вида `{"id": 17}` вместо массива условий, недопустимый оператор для поля, `null` с оператором кроме `=` и `!=` или для поля `id`, путь через точку к полю сотрудника или справочника ||
|| `-` | Не удается распознать выражение фильтра `Filter node limit exceeded.` | Сократите фильтр до 100 условий и групп ||
|| `-` | Не удается распознать выражение фильтра `Filter depth limit exceeded.` | Уменьшите вложенность групп до 8 уровней ||
|| `-` | Не удается распознать выражение фильтра `Filter collection operand limit exceeded.` | Передайте во всех списках `in` не больше 1000 значений ||
|| `-` | Не удается распознать выражение фильтра `Comment search length limit exceeded.` | Сократите строку поиска по `comments` до 2000 байт ||
|| `-` | Не удается распознать выражение фильтра `Invalid comment search expression.` | Исправьте строку поиска по `comments`: например, закройте скобки и кавычки ||
|| `-` | Не удается распознать выражение фильтра `activity.*` | Уберите условия `activity.*` из фильтра: у моих компаний фильтра по делам нет ||
|| `-` | Не удается распознать выражение фильтра `[["trackingTrace.channelCode","=","nope"]]` | Передайте код канала из метода [crm.dictionary.trackingpathchannel.list](../dictionaries/crm-dictionary-list-rest-v3.md#tracking-path-channels) в нижнем регистре ||
|| `-` | Не удается распознать выражение фильтра `stageHistory` | Уберите условия `stageHistory.*`: они есть только у лидов и сделок ||
|| `-` | Не удается распознать выражение фильтра `activityViewStage` | Добавьте `["activityViewStage", "=", "<колонка>"]` на верхний уровень фильтра: без него и внутри группы с `"logic": "or"` условия вида «Дела» не работают ||
|| `-` | Не удается распознать выражение фильтра `activityViewUserScope` | Оставьте одно из условий: `activityViewUserScope` или идентификаторы сотрудников ||
|| `-` | Не удается распознать выражение фильтра `This entity type does not support the activity view.` | Уберите условия вида «Дела»: он есть только у лидов, сделок и смарт-процессов ||
|| `-` | Не удается распознать выражение фильтра `This entity type does not support activity counters.` | У смарт-процесса выключены счетчики. Включите их в настройках типа ||
|| `-` | Не удается распознать выражение фильтра `The user role does not match the activity view mode.` | Задайте сотрудников условием `assignedById`: в режиме по ответственному за элемент `activityResponsibleId` не работает ||
|#

#### Неизвестный оператор фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестный оператор фильтра `#OPERATOR#` | Используйте операторы из [обзора REST 3.0](../../../rest-v3.md#operators) ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `#FIELD#` для сущности `#DTO#` | Проверьте имя поля в `select`, `filter` или `order` по странице полей типа объекта. Ошибку вызывают также путь через точку в `order` и путь с двумя точками в `select` ||
|#

#### Ошибка формата select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение select `#SELECT#` | Передайте `select` массивом строк, например `["id","title"]` ||
|#

#### Ошибка сортировки

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение сортировки `#ORDER#` | Передайте `order` объектом, например `{"opportunity":"DESC"}`, с направлением `ASC` или `DESC` ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `#PAGINATION#` | Передайте `pagination` объектом только с ключами `limit`, `page`, `offset`. В `limit` — положительное число, в `offset` — неотрицательное, в `page` — число ||
|#

#### Недостаточно прав доступа {#insufficient-scope}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | В фильтре есть условия `stageHistory.*` или условия вида «Дела», а у вебхука или приложения нет всего scope `crm`. Выдайте scope `crm` целиком или уберите эти условия ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `#METHOD#` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.smartinvoice.list`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](../history/crm-entity-history-list-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./crm-entity-add-rest-v3.md)
- [{#T}](./crm-entity-update-rest-v3.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-delete-rest-v3.md)
- [{#T}](./crm-entity-aggregate-rest-v3.md)
- [{#T}](../fields/crm-entity-field-list-rest-v3.md)
