# Получить список полей СМС v 3.0 crm.<тип>.activity.sms.field.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.sms.field.list` возвращает список полей СМС элемента CRM с их признаками: какие поля обязательны при отправке и сохранении, какие можно передавать, по каким фильтровать и сортировать.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.sms.field.list` ||
|| Лид | `crm.lead.activity.sms.field.list` ||
|| Контакт | `crm.contact.activity.sms.field.list` ||
|| Компания | `crm.company.activity.sms.field.list` ||
|| Контакт поставщика | `crm.contractorcontact.activity.sms.field.list` ||
|| Контакт для подписи | `crm.documentcontact.activity.sms.field.list` ||
|| Компания-поставщик | `crm.contractorcompany.activity.sms.field.list` ||
|| Предложение | `crm.quote.activity.sms.field.list` ||
|| Счет | `crm.smartinvoice.activity.sms.field.list` ||
|| Документ CRM | `crm.smartdocument.activity.sms.field.list` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.sms.field.list`, например `crm.smartprocess1038.activity.sms.field.list` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании метода нет.

Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.sms.field.list`, а не `crm.smartInvoice.activity.Sms.field.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

Состав и признаки полей одинаковые для всех типов объекта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей описания, которые нужно вернуть, например `["name", "requiredGroups", "editable"]`. [Поля описания](#item).

По умолчанию метод возвращает все поля описания ||
|#

Метод возвращает полный список полей: параметры `filter`, `order` и `pagination` он пропускает без ошибки.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.sms.field.list`

{% endnote %}

Примеры получают у СМС сделки имена полей, методы, которые требуют поле, и признак, можно ли поле передавать. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","requiredGroups","editable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","requiredGroups","editable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.field.list
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldListResult = {
      items: Array<{
        name: string
        requiredGroups: string[] | null
        editable: boolean
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FieldListResult>(
        'crm.deal.activity.sms.field.list',
        {
          select: ['name', 'requiredGroups', 'editable'],
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.requiredGroups, field.editable))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.field.list',
            {
              select: ['name', 'requiredGroups', 'editable'],
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.requiredGroups, field.editable))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listFields)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "requiredGroups", "editable"],
            },
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["requiredGroups"], field["editable"])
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.activity.sms.field.list',
                [
                    'select' => ['name', 'requiredGroups', 'editable'],
                ]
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
        'crm.deal.activity.sms.field.list',
        {
            select: ['name', 'requiredGroups', 'editable'],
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
        'crm.deal.activity.sms.field.list',
        [
            'select' => ['name', 'requiredGroups', 'editable'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.field.list", b24.Params{
    	"select": []string{"name", "requiredGroups", "editable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name           string   `json:"name"`
    		RequiredGroups []string `json:"requiredGroups"`
    		Editable       bool     `json:"editable"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.RequiredGroups, f.Editable)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "direction",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "communications",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "body",
                "requiredGroups": [
                    "send",
                    "add"
                ],
                "editable": true
            },
            {
                "name": "to",
                "requiredGroups": [
                    "send",
                    "add"
                ],
                "editable": true
            },
            {
                "name": "senderId",
                "requiredGroups": [
                    "send"
                ],
                "editable": true
            },
            {
                "name": "from",
                "requiredGroups": [
                    "send"
                ],
                "editable": true
            },
            {
                "name": "messageId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "deliveryStatus",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "ownerId",
                "requiredGroups": [
                    "send",
                    "add"
                ],
                "editable": true
            },
            {
                "name": "toEntityTypeId",
                "requiredGroups": null,
                "editable": true
            },
            {
                "name": "toEntityId",
                "requiredGroups": null,
                "editable": true
            },
            {
                "name": "id",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "providerId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "isCompleted",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "assignedById",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "assignedBy",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "authorId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "author",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "editorId",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "editor",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "createdTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "updatedTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "startTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "endTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "deadlineTime",
                "requiredGroups": null,
                "editable": false
            },
            {
                "name": "bindings",
                "requiredGroups": null,
                "editable": false
            }
        ]
    },
    "time": {
        "start": 1796219141,
        "finish": 1796219141.461572,
        "duration": 0.46157193183898926,
        "processing": 0,
        "date_start": "2026-12-02T16:45:41+03:00",
        "date_finish": "2026-12-02T16:45:41+03:00",
        "operating_reset_at": 1796219700,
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
|| **result.items**
[`object[]`](../../../data-types.md) | Массив описаний полей СМС. [Поля описания](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Метод возвращает 26 полей. Значения полей, которые приходят в СМС, описаны в [таблице объекта item](./crm-entity-activity-sms-get-rest-v3.md#item), поля запроса — в [параметре fields метода crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md#fields). Что показывают признаки:

- `body`, `to` и `ownerId` обязательны в методах `send` и `add`, `senderId` и `from` — только в `send`
- передавать можно `body`, `to`, `senderId`, `from`, `ownerId`, `toEntityTypeId` и `toEntityId`. Поля `ownerId`, `toEntityTypeId` и `toEntityId` есть только в запросе, в ответах методов СМС их нет
- фильтровать можно по `direction`, `id`, `providerId`, `isCompleted`, `assignedById`, `createdTime`, `updatedTime`, `startTime` и `deadlineTime`. У `ownerId` признак `filterable` — `false`, но условие по `ownerId` обязательно в `filter` метода [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md#filter)
- сортировать можно по `id`, `createdTime`, `updatedTime`, `startTime`, `endTime` и `deadlineTime`

#### Поля описания {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../../data-types.md) | Имя поля, например `body` ||
|| **type**
[`string`](../../../data-types.md) | Тип данных: `int`, `string`, `bool` или `object` ||
|| **title**
[`string`](../../../data-types.md) | Название поля. Совпадает с `name` ||
|| **description**
[`string`](../../../data-types.md) | Описание поля. У полей СМС — `null` ||
|| **validationRules**
[`array`](../../../data-types.md) | Правила проверки значения. У `ownerId`, `toEntityTypeId` и `toEntityId` — `[{}]`: значение должно быть положительным числом, параметры правила в ответ не попадают. У остальных полей — пустой массив ||
|| **requiredGroups**
[`array`](../../../data-types.md) | Методы, которые требуют это поле: `send` — [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md), `add` — [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md). Если поле не обязательно — `null` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Можно ли фильтровать по полю в методе [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) ||
|| **sortable**
[`boolean`](../../../data-types.md) | Можно ли сортировать по полю в методе [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) ||
|| **editable**
[`boolean`](../../../data-types.md) | Можно ли передавать поле в методах [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) и [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) ||
|| **editableGroups**
[`array`](../../../data-types.md) | Методы, в которых поле можно изменять. У полей, которые можно передавать, — пустой массив, у остальных — `null` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Множественное ли поле. У полей СМС — `false` ||
|| **elementType**
[`string`](../../../data-types.md) | Тип элемента для составных полей. У `communications`, `assignedBy`, `author`, `editor` и `bindings` — `object`, у остальных полей — `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Неизвестное поле `foo` для сущности `DtoFieldDto`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `DtoFieldDto` | Проверьте имена в `select` по [таблице полей описания](#item) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Методы дел в REST 3.0 недоступны на этом Битрикс24 ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.Sms.field.list` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.deal.activity.sms.field.list`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании метода нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-field-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
