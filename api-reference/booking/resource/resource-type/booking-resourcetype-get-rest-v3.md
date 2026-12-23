# Получить тип ресурса по id v 3.0 booking.resourcetype.get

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

Метод `booking.resourcetype.get` возвращает тип ресурса онлайн-записи по идентификатору: название, код и настройки уведомлений клиенту.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор типа ресурса.

Идентификаторы типов можно получить методом [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть, например `["id", "name", "code"]`. [Поля типа ресурса](#item).

По умолчанию метод возвращает все поля ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resourcetype.get`

{% endnote %}

Примеры получают тип ресурса `59`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":59}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resourcetype.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":59,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resourcetype.get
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
        isReminderNotificationOn: boolean
        reminderNotificationDelay: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resourcetype.get',
        params: {
          id: 59,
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
      async function callResourcetypeGet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resourcetype.get',
            params: {
              id: 59,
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

      document.addEventListener('DOMContentLoaded', callResourcetypeGet)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resourcetype.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 59,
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
                'booking.resourcetype.get',
                [
                    'id' => 59,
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
        'booking.resourcetype.get',
        {
            id: 59,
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
        'booking.resourcetype.get',
        [
            'id' => 59,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.resourcetype.get", b24.Params{
    	"id": 59,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resourcetype.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID                        int    `json:"id"`
    	Name                      string `json:"name"`
    	Code                      string `json:"code"`
    	IsReminderNotificationOn  bool   `json:"isReminderNotificationOn"`
    	ReminderNotificationDelay int    `json:"reminderNotificationDelay"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 59});
    let result: Value = client.call_json("booking.resourcetype.get", &params).await?;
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
        "start": 1797328393.749823,
        "finish": 1797328393.772775,
        "duration": 0.022951841354370117,
        "processing": 0.004189014434814453,
        "date_start": "2026-12-15T12:53:13+03:00",
        "date_finish": "2026-12-15T12:53:13+03:00",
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
[`object`](../../../data-types.md) | Тип ресурса. [Поля типа ресурса](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля типа ресурса {#item}

В полях `*Delay` и `confirmationNotificationRepetitionsInterval` время указано в секундах.

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор типа ресурса ||
|| **name**
[`string`](../../../data-types.md) | Название типа ||
|| **code**
[`string`](../../../data-types.md) | Символьный код типа. Уникален в Битрикс24 ||
|| **isInfoNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту сообщение о записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять ||
|| **infoNotificationDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после записи клиенту приходит сообщение о ней ||
|| **isCancellationNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту сообщение об отмене записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять ||
|| **cancellationNotificationDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после отмены клиенту приходит сообщение об отмене ||
|| **isConfirmationNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту просьбу подтвердить запись.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять ||
|| **templateTypeConfirmation**
[`string`](../../../data-types.md) | Шаблон сообщения с просьбой подтвердить запись.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования ||
|| **confirmationNotificationDelay**
[`integer`](../../../data-types.md) | За сколько секунд до записи приходит первое сообщение с просьбой подтвердить ее ||
|| **confirmationNotificationRepetitions**
[`integer`](../../../data-types.md) | Сколько раз повторить просьбу подтвердить запись, не считая первого сообщения ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../../data-types.md) | Интервал между повторными просьбами подтвердить запись, в секундах ||
|| **confirmationCounterDelay**
[`integer`](../../../data-types.md) | За сколько секунд до записи включается счетчик неподтвержденной записи ||
|| **isReminderNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту напоминание о записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять ||
|| **templateTypeReminder**
[`string`](../../../data-types.md) | Шаблон напоминания. Единственное значение — `base` ||
|| **reminderNotificationDelay**
[`integer`](../../../data-types.md) | За сколько секунд до записи приходит напоминание. Значение `-1` — напоминание приходит утром в день записи ||
|| **isFeedbackNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту просьбу оставить отзыв после визита.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять ||
|| **templateTypeFeedback**
[`string`](../../../data-types.md) | Шаблон просьбы оставить отзыв.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам ||
|| **isDelayedNotificationOn**
[`boolean`](../../../data-types.md) | Отправлять ли клиенту сообщение, если он опаздывает.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять ||
|| **templateTypeDelayed**
[`string`](../../../data-types.md) | Шаблон сообщения об опоздании.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам ||
|| **delayedNotificationDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после начала записи клиенту приходит сообщение об опоздании ||
|| **delayedCounterDelay**
[`integer`](../../../data-types.md) | Через сколько секунд после начала записи включается счетчик опоздания ||
|| **senderCode**
[`string`](../../../data-types.md) | Код сервиса, который отправляет клиенту сообщения, например `bitrix24` — уведомления Битрикс24. Код должен принадлежать сервису отправки, который доступен в Битрикс24 ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `999999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` ||
|| `id` | A positive integer identifier is required. | Передайте `id` положительным целым числом ||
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
|| `-` | Неизвестное поле `foo` для сущности `ResourceTypeDto` | Проверьте имена в `select` по [таблице полей](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resourcetype.Get` не найден | Напишите имя метода в нижнем регистре: `booking.resourcetype.get` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resourcetype-list-rest-v3.md)
- [{#T}](./booking-resourcetype-add-rest-v3.md)
- [{#T}](./booking-resourcetype-update-rest-v3.md)
- [{#T}](./index.md)
