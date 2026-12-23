# Получить дело To-do v 3.0 crm.<тип>.activity.todo.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элемента CRM, к которому привязано дело

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.todo.get` возвращает универсальное дело To-do по идентификатору: поля дела, цвет, напоминания, клиентов, адрес, ссылку и событие календаря. Тип объекта задает сегмент `<тип>` в имени метода.

Метод находит только дело To-do, привязанное к элементу этого типа объекта. Дело другого вида, например звонок или письмо, и дело, привязанное только к элементам другого типа, метод не находит. Дело любого вида возвращает метод [crm.<тип>.activity.get](./crm-entity-activity-get-rest-v3.md).

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.todo.get` ||
|| Лид | `crm.lead.activity.todo.get` ||
|| Контакт | `crm.contact.activity.todo.get` ||
|| Компания | `crm.company.activity.todo.get` ||
|| Контакт поставщика | `crm.contractorcontact.activity.todo.get` ||
|| Контакт для подписи | `crm.documentcontact.activity.todo.get` ||
|| Компания-поставщик | `crm.contractorcompany.activity.todo.get` ||
|| Счет | `crm.smartinvoice.activity.todo.get` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.todo.get`, например `crm.smartprocess1038.activity.todo.get` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

У предложений, документов CRM, моей компании и документов КЭДО методов дел To-do нет. Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.todo.get`, а не `crm.smartInvoice.activity.todo.get`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор дела.

Идентификаторы дел элемента можно получить методом [crm.<тип>.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) ||
|| **select**
[`array`](../../../data-types.md) | Список полей дела, которые нужно вернуть, например `["id","subject","deadlineTime"]`. Доступные поля описаны в разделе [Поля дела To-do](#item). Для `bindings`, `clients` и `calendar` можно выбрать вложенные поля через точку: `bindings.entityId`.

По умолчанию: все поля дела ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.todo.get`

{% endnote %}

Примеры получают тему, крайний срок, статус, напоминания и привязки дела To-do `8885` сделки. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"select":["id","subject","deadlineTime","isCompleted","pingOffsets","bindings"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"select":["id","subject","deadlineTime","isCompleted","pingOffsets","bindings"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoGetResult = {
      item: {
        id: number
        subject: string
        deadlineTime: string
        isCompleted: boolean
        pingOffsets: number[]
        bindings: Array<{ entityTypeId: number; entityId: number }>
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoGetResult>({
        method: 'crm.deal.activity.todo.get',
        params: {
          id: 8885,
          select: ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.subject, item.deadlineTime, item.isCompleted)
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
      async function getTodo() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.get',
            params: {
              id: 8885,
              select: ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.subject, item.deadlineTime, item.isCompleted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTodo)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 8885,
                "select": ["id", "subject", "deadlineTime", "isCompleted", "pingOffsets", "bindings"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["subject"], item["deadlineTime"], item["isCompleted"])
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
                'crm.deal.activity.todo.get',
                [
                    'id' => 8885,
                    'select' => ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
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
        'crm.deal.activity.todo.get',
        {
            id: 8885,
            select: ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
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
        'crm.deal.activity.todo.get',
        [
            'id' => 8885,
            'select' => ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.get", b24.Params{
    	"id":     8885,
    	"select": []string{"id", "subject", "deadlineTime", "isCompleted", "pingOffsets", "bindings"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID           int    `json:"id"`
    		Subject      string `json:"subject"`
    		DeadlineTime string `json:"deadlineTime"`
    		IsCompleted  bool   `json:"isCompleted"`
    		PingOffsets  []int  `json:"pingOffsets"`
    		Bindings     []struct {
    			EntityTypeID int `json:"entityTypeId"`
    			EntityID     int `json:"entityId"`
    		} `json:"bindings"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.Subject, result.Item.DeadlineTime, result.Item.IsCompleted)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 8885,
        "select": [
            "id",
            "subject",
            "deadlineTime",
            "isCompleted",
            "pingOffsets",
            "bindings"
        ]
    });
    let result: Value = client.call_json("crm.deal.activity.todo.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "subject": "Позвонить клиенту",
            "deadlineTime": "2026-12-22T15:00:00+03:00",
            "bindings": [
                {
                    "entityTypeId": 2,
                    "entityId": 10223
                }
            ],
            "pingOffsets": [
                15,
                60
            ],
            "id": 8885,
            "isCompleted": false
        }
    },
    "time": {
        "start": 1797331721.568802,
        "finish": 1797331721.598608,
        "duration": 0.029805898666381836,
        "processing": 0.016288042068481445,
        "date_start": "2026-12-15T13:48:41+03:00",
        "date_finish": "2026-12-15T13:48:41+03:00",
        "operating_reset_at": 1797332280,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../../data-types.md) | Дело To-do. [Описание полей](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля дела To-do {#item}

Поля, у которых в колонке «Запись» стоит «Да», принимают методы [crm.<тип>.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md) и [crm.<тип>.activity.todo.update](./crm-entity-activity-todo-update-rest-v3.md). Остальные поля только для чтения.

#|
|| **Поле**
`тип` | **Описание** | **Запись** | **Фильтр** | **Сортировка** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор дела | Нет | Да | Да ||
|| **providerId**
[`string`](../../../data-types.md) | Провайдер дела, у дела To-do всегда `CRM_TODO` | Нет | Да | Нет ||
|| **subject**
[`string`](../../../data-types.md) | Тема дела | Да | Нет | Нет ||
|| **description**
[`string`](../../../data-types.md) | Описание дела | Да | Нет | Нет ||
|| **deadlineTime**
[`datetime`](../../../data-types.md) | Крайний срок в формате ISO 8601, например `2026-12-22T15:00:00+03:00`. Обязателен при создании дела. Совпадает с началом события календаря, если оно есть | Да | Да | Да ||
|| **isImportant**
[`boolean`](../../../data-types.md) | `true` — у дела высокая важность | Да | Нет | Нет ||
|| **isCompleted**
[`boolean`](../../../data-types.md) | `true` — дело завершено, `false` — в работе. Завершенное дело изменить нельзя | Нет | Да | Нет ||
|| **assignedById**
[`integer`](../../../data-types.md) | Идентификатор ответственного — активного сотрудника. По умолчанию ответственный — пользователь, который создал дело | Да | Да | Нет ||
|| **authorId**
[`integer`](../../../data-types.md) | Идентификатор автора | Нет | Нет | Нет ||
|| **editorId**
[`integer`](../../../data-types.md) | Идентификатор сотрудника, который последним изменил дело | Нет | Нет | Нет ||
|| **colorId**
[`string`](../../../data-types.md) | Цвет карточки дела в таймлайне, например `default`. `null`, если цвет не задан. Неизвестный цвет вызывает ошибку | Да | Нет | Нет ||
|| **pingOffsets**
[`integer[]`](../../../data-types.md) | Напоминания: за сколько минут до крайнего срока напомнить ответственному, например `[15, 60]`. Повторы метод убирает, значения сортирует по возрастанию. Отрицательное значение вызывает ошибку. Если поле не передать при создании, напоминания будут `[0, 15]` | Да | Нет | Нет ||
|| **bindings**
[`object[]`](../../../data-types.md) | Элементы CRM, к которым привязано дело: `entityTypeId` — тип объекта, `entityId` — идентификатор элемента. В методах `add` и `update` набор заменяется целиком, в нем должен остаться элемент типа из имени метода | Да | Нет | Нет ||
|| **clients**
[`object[]`](../../../data-types.md) | Контакты и компании дела парами `entityTypeId` и `entityId`. Клиентов, которых пользователь не может просматривать, метод не возвращает | Да | Нет | Нет ||
|| **address**
[`string`](../../../data-types.md) | Адрес встречи свободным текстом. Нельзя передать вместе с переговорной `calendar.locationId` | Да | Нет | Нет ||
|| **link**
[`string`](../../../data-types.md) | Ссылка, например на видеовстречу | Да | Нет | Нет ||
|| **files**
[`object[]`](../../../data-types.md) | Файлы дела. В методах `add` и `update` набор заменяется целиком: файл, который уже прикреплен к делу и должен остаться, передают объектом `{"id": <идентификатор>}` | Да | Нет | Нет ||
|| **calendar**
[`object`](../../../data-types.md) | Событие календаря дела. `null`, если события нет. [Описание объекта](#calendar) | Да | Нет | Нет ||
|| **calendarEventId**
[`integer`](../../../data-types.md) | Идентификатор события календаря. `null`, если события нет | Нет | Нет | Нет ||
|| **isOverlappingEvent**
[`boolean`](../../../data-types.md) | `true` — кто-то из участников события занят в это время | Нет | Нет | Нет ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Дата и время создания | Нет | Да | Да ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Дата и время последнего изменения | Нет | Да | Да ||
|| **startTime**
[`datetime`](../../../data-types.md) | Начало дела, совпадает с крайним сроком | Нет | Да | Да ||
|| **endTime**
[`datetime`](../../../data-types.md) | Окончание дела | Нет | Нет | Да ||
|#

Если привязок, клиентов или файлов нет, `bindings`, `clients` и `files` приходят пустым массивом `[]`.

#### Объект calendar {#calendar}

Метод создает событие, если в `calendar` передан календарь `sectionId`. Начало события — крайний срок дела `deadlineTime`.

#|
|| **Поле**
`тип` | **Описание** ||
|| **sectionId**
[`integer`](../../../data-types.md) | Идентификатор календаря, в который попадет событие. Календарь должен быть доступен пользователю ||
|| **startTime**
[`datetime`](../../../data-types.md) | Начало события. Должно совпадать с `deadlineTime`, иначе метод отвечает ошибкой ||
|| **endTime**
[`datetime`](../../../data-types.md) | Окончание события, не раньше начала ||
|| **attendeesId**
[`integer[]`](../../../data-types.md) | Идентификаторы участников — активных сотрудников ||
|| **locationId**
[`string`](../../../data-types.md) | Переговорная календаря. Нельзя передать вместе с `address` ||
|| **hostId**
[`integer`](../../../data-types.md) | Идентификатор организатора события, только для чтения ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `999999999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Дело не найдено {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999999` не найдена | Проверьте `id` и имя метода. Дела нет, это дело другого вида, оно не привязано к элементу этого типа объекта или у вас нет права на просмотр элемента. Идентификаторы дел возвращает метод [crm.<тип>.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` дела ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `TodoActivityDto` | Передайте в `select` поля из раздела [Поля дела To-do](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.todo.Get` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.activity.todo.get`. Проверьте тип объекта по таблице в начале страницы: у предложений методов дел To-do нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-add-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-update-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](./crm-entity-activity-complete-rest-v3.md)
