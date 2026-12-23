# Добавить тип ресурса v 3.0 booking.resourcetype.add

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

Метод `booking.resourcetype.add` создает тип ресурса онлайн-записи, например «Кабинет» или «Специалист». Тип нужен, чтобы создать ресурс: метод [booking.resource.add](../booking-resource-add-rest-v3.md) требует `typeId`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Значения полей нового типа. [Описание параметра](#fields) ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть в ответе, например `["id", "name"]`. [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|#

### Параметр fields {#fields}

В полях `*Delay` и `confirmationNotificationRepetitionsInterval` время указано в секундах. Логические поля принимают только `true` и `false`.

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../data-types.md) | Название типа, например «Кабинет». Название должно быть уникальным ||
|| **code***
[`string`](../../../data-types.md) | Символьный код типа, например `room`. Код должен быть уникальным ||
|| **isInfoNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту сообщение о записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **infoNotificationDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после записи клиенту приходит сообщение о ней.

По умолчанию: `0` ||
|| **isCancellationNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту сообщение об отмене записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **cancellationNotificationDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после отмены клиенту приходит сообщение об отмене.

По умолчанию: `600` ||
|| **isConfirmationNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту просьбу подтвердить запись.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeConfirmation**
[`string`](../../../data-types.md) | Шаблон сообщения с просьбой подтвердить запись.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования

По умолчанию: `inanimate` ||
|| **confirmationNotificationDelay**
[`integer`](../../../data-types.md) | За сколько секунд до записи приходит первое сообщение с просьбой подтвердить ее.

По умолчанию: `86400` ||
|| **confirmationNotificationRepetitions**
[`integer`](../../../data-types.md) | Сколько раз повторить просьбу подтвердить запись, не считая первого сообщения.

По умолчанию: `0` ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../../data-types.md) | Интервал между повторными просьбами подтвердить запись, в секундах.

По умолчанию: `10800` ||
|| **confirmationCounterDelay**
[`integer`](../../../data-types.md) | За сколько секунд до записи включается счетчик неподтвержденной записи.

По умолчанию: `10800` ||
|| **isReminderNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту напоминание о записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeReminder**
[`string`](../../../data-types.md) | Шаблон напоминания. Единственное значение — `base`.

По умолчанию: `base` ||
|| **reminderNotificationDelay**
[`integer`](../../../data-types.md) | За сколько секунд до записи приходит напоминание. Значение `-1` — напоминание приходит утром в день записи.

По умолчанию: `-1` ||
|| **isFeedbackNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту просьбу оставить отзыв после визита.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeFeedback**
[`string`](../../../data-types.md) | Шаблон просьбы оставить отзыв.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам

По умолчанию: `inanimate` ||
|| **isDelayedNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту сообщение, если он опаздывает.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeDelayed**
[`string`](../../../data-types.md) | Шаблон сообщения об опоздании.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам

По умолчанию: `inanimate` ||
|| **delayedNotificationDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после начала записи клиенту приходит сообщение об опоздании.

По умолчанию: `300` ||
|| **delayedCounterDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после начала записи включается счетчик опоздания.

По умолчанию: `300` ||
|| **senderCode**
[`string`](../../../data-types.md) | Код сервиса, который отправляет клиенту сообщения, например `bitrix24` — уведомления Битрикс24. Код должен принадлежать сервису отправки, который доступен в Битрикс24 ||
|#

Поле `id` заполнить нельзя: метод ответит ошибкой «Поле "id" не доступно к заполнению».

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resourcetype.add`

{% endnote %}

Примеры создают тип ресурса «W-test v3 Кабинет» с кодом `w-test-v3-room`. Поля уведомлений получают значения по умолчанию.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"W-test v3 Кабинет","code":"w-test-v3-room"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resourcetype.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"W-test v3 Кабинет","code":"w-test-v3-room"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resourcetype.add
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
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resourcetype.add',
        params: {
          fields: {
            name: 'W-test v3 Кабинет',
            code: 'w-test-v3-room',
          },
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
      async function callResourcetypeAdd() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resourcetype.add',
            params: {
              fields: {
                name: 'W-test v3 Кабинет',
                code: 'w-test-v3-room',
              },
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

      document.addEventListener('DOMContentLoaded', callResourcetypeAdd)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resourcetype.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "name": "W-test v3 Кабинет",
                    "code": "w-test-v3-room",
                },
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
                'booking.resourcetype.add',
                [
                    'fields' => [
                        'name' => 'W-test v3 Кабинет',
                        'code' => 'w-test-v3-room',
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
        'booking.resourcetype.add',
        {
            fields: {
                name: 'W-test v3 Кабинет',
                code: 'w-test-v3-room',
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
        'booking.resourcetype.add',
        [
            'fields' => [
                'name' => 'W-test v3 Кабинет',
                'code' => 'w-test-v3-room',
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
    res, err := client.Core().Call(ctx, "booking.resourcetype.add", b24.Params{
    	"fields": b24.Params{
    		"name": "W-test v3 Кабинет",
    		"code": "w-test-v3-room",
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.resourcetype.add: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID   int    `json:"id"`
    	Name string `json:"name"`
    	Code string `json:"code"`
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
        "fields": {"name": "W-test v3 Кабинет", "code": "w-test-v3-room"}
    });
    let result: Value = client.call_json("booking.resourcetype.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 59,
            "name": "W-test v3 Кабинет",
            "code": "w-test-v3-room",
            "isInfoNotificationOn": true,
            "infoNotificationDelay": 0,
            "isCancellationNotificationOn": true,
            "cancellationNotificationDelay": 600,
            "isConfirmationNotificationOn": true,
            "templateTypeConfirmation": "inanimate",
            "confirmationNotificationDelay": 86400,
            "confirmationNotificationRepetitions": 0,
            "confirmationNotificationRepetitionsInterval": 10800,
            "confirmationCounterDelay": 10800,
            "isReminderNotificationOn": true,
            "templateTypeReminder": "base",
            "reminderNotificationDelay": -1,
            "isFeedbackNotificationOn": true,
            "templateTypeFeedback": "inanimate",
            "isDelayedNotificationOn": true,
            "templateTypeDelayed": "inanimate",
            "delayedNotificationDelay": 300,
            "delayedCounterDelay": 300,
            "senderCode": ""
        }
    },
    "time": {
        "start": 1797328391.42453,
        "finish": 1797328391.466766,
        "duration": 0.0422360897064209,
        "processing": 0.019912004470825195,
        "date_start": "2026-12-15T12:53:11+03:00",
        "date_finish": "2026-12-15T12:53:11+03:00",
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
[`object`](../../../data-types.md) | Созданный тип ресурса с полями из `select`. [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item) ||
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
                "message": "Resource type code already exists.",
                "field": "code"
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
|| `code` | Resource type code already exists. | Передайте другой код: тип с таким `code` уже есть ||
|| `templateTypeReminder` | Unknown notification template. | Передайте шаблон из списка возможных значений поля ||
|| `senderCode` | Unknown notification sender. | Передайте код сервиса отправки, который доступен в Битрикс24 ||
|| `isFeedbackNotificationOn` | Invalid JSON field type. | Передайте значение того типа, который указан в таблице полей: `true` или `false`, а не `"Y"` ||
|| `1053` | Ошибка при валидации объекта запроса | Тип с таким названием уже есть. Передайте другое название в `name` ||
|#

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `name` | Не заполнено обязательное поле "name" | Передайте `name` и `code` ||
|| `id` | Поле "id" не доступно к заполнению | Уберите `id` из `fields` ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `ResourceTypeDto` | Уберите из `fields` поле, которого нет в [описании параметра](#fields) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resourcetype.Add` не найден | Напишите имя метода в нижнем регистре: `booking.resourcetype.add` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resourcetype-get-rest-v3.md)
- [{#T}](./booking-resourcetype-update-rest-v3.md)
- [{#T}](../booking-resource-add-rest-v3.md)
- [{#T}](./index.md)
