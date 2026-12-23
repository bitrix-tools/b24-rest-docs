# Изменить тип ресурса v 3.0 booking.resourcetype.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `booking.resourcetype.update` изменяет название, код и настройки уведомлений типа ресурса. Поля, которые не переданы, сохраняют прежние значения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор типа ресурса.

Идентификаторы типов можно получить методом [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) ||
|| **fields***
[`object`](../../../data-types.md) | Новые значения полей, хотя бы одно поле. Поля те же, что у метода [booking.resourcetype.add](./booking-resourcetype-add-rest-v3.md#fields), обязательных среди них нет ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть в ответе. [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|#

Параметр `filter` метод не поддерживает.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resourcetype.update`

{% endnote %}

Примеры переименовывают тип `59` и выключают просьбу оставить отзыв.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":59,"fields":{"name":"W-test v3 Кабинет врача","isFeedbackNotificationOn":false},"select":["id","name","code","isFeedbackNotificationOn"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resourcetype.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":59,"fields":{"name":"W-test v3 Кабинет врача","isFeedbackNotificationOn":false},"select":["id","name","code","isFeedbackNotificationOn"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resourcetype.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        name: string
        code: string
        isFeedbackNotificationOn: boolean
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resourcetype.update',
        params: {
          id: 59,
          fields: {
            name: 'W-test v3 Кабинет врача',
            isFeedbackNotificationOn: false,
          },
          select: ['id', 'name', 'code', 'isFeedbackNotificationOn'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callResourcetypeUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resourcetype.update',
            params: {
              id: 59,
              fields: {
                name: 'W-test v3 Кабинет врача',
                isFeedbackNotificationOn: false,
              },
              select: ['id', 'name', 'code', 'isFeedbackNotificationOn'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourcetypeUpdate)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resourcetype.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 59,
                "fields": {
                    "name": "W-test v3 Кабинет врача",
                    "isFeedbackNotificationOn": False,
                },
                "select": ["id", "name", "code", "isFeedbackNotificationOn"],
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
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
                'booking.resourcetype.update',
                [
                    'id' => 59,
                    'fields' => [
                        'name' => 'W-test v3 Кабинет врача',
                        'isFeedbackNotificationOn' => false,
                    ],
                    'select' => ['id', 'name', 'code', 'isFeedbackNotificationOn'],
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
        'booking.resourcetype.update',
        {
            id: 59,
            fields: {
                name: 'W-test v3 Кабинет врача',
                isFeedbackNotificationOn: false,
            },
            select: ['id', 'name', 'code', 'isFeedbackNotificationOn'],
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
        'booking.resourcetype.update',
        [
            'id' => 59,
            'fields' => [
                'name' => 'W-test v3 Кабинет врача',
                'isFeedbackNotificationOn' => false,
            ],
            'select' => ['id', 'name', 'code', 'isFeedbackNotificationOn'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.resourcetype.update", b24.Params{
    	"id":     59,
    	"fields": b24.Params{
    		"name":                     "W-test v3 Кабинет врача",
    		"isFeedbackNotificationOn": false,
    	},
    	"select": []string{"id", "name", "code", "isFeedbackNotificationOn"},
    })
    if err != nil {
    	return fmt.Errorf("booking.resourcetype.update: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID                       int    `json:"id"`
    	Name                     string `json:"name"`
    	Code                     string `json:"code"`
    	IsFeedbackNotificationOn bool   `json:"isFeedbackNotificationOn"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 59,
        "fields": {
            "name": "W-test v3 Кабинет врача",
            "isFeedbackNotificationOn": false
        },
        "select": ["id", "name", "code", "isFeedbackNotificationOn"]
    });
    let result: Value = client.call_json("booking.resourcetype.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 59,
            "name": "W-test v3 Кабинет врача",
            "code": "w-test-v3-room",
            "isFeedbackNotificationOn": false
        }
    },
    "time": {
        "start": 1797328414.424152,
        "finish": 1797328414.463681,
        "duration": 0.03952908515930176,
        "processing": 0.022617101669311523,
        "date_start": "2026-12-15T12:53:34+03:00",
        "date_finish": "2026-12-15T12:53:34+03:00",
        "operating_reset_at": 1797328980,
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
[`object`](../../../data-types.md) | Тип ресурса после изменения с полями из `select`. [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Unknown notification template.",
                "field": "templateTypeReminder"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` ||
|| `fields` | A non-empty object of editable fields is required. | Передайте в `fields` хотя бы одно поле ||
|| `-` | Не заполнено значение хотя бы одного обязательного поля: id, filter | Передайте `id` ||
|| `id` | A positive integer identifier is required. | Передайте `id` положительным целым числом ||
|| `filter` | Filtering is not supported for this action. | Уберите `filter` из запроса: метод работает с одним объектом по `id` ||
|| `code` | Resource type code already exists. | Передайте другой код: тип с таким `code` уже есть ||
|| `templateTypeReminder` | Unknown notification template. | Передайте шаблон из списка возможных значений поля ||
|| `senderCode` | Unknown notification sender. | Передайте код сервиса отправки, который доступен в Битрикс24 ||
|| `isFeedbackNotificationOn` | Invalid JSON field type. | Передайте значение того типа, который указан в таблице полей: `true` или `false`, а не `"Y"` ||
|| `1053` | Ошибка при валидации объекта запроса | Тип с таким названием уже есть. Передайте другое название в `name` ||
|#

#### Тип ресурса не найден {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Типа с таким `id` нет. Проверьте идентификатор методом [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `ResourceTypeDto` | Уберите из `fields` поле, которого нет в [описании параметра](./booking-resourcetype-add-rest-v3.md#fields) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resourcetype.Update` не найден | Напишите имя метода в нижнем регистре: `booking.resourcetype.update` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resourcetype-get-rest-v3.md)
- [{#T}](./booking-resourcetype-add-rest-v3.md)
- [{#T}](./booking-resourcetype-delete-rest-v3.md)
- [{#T}](./index.md)
