# Получить информацию о бронировании booking.v1.booking.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.get` возвращает информацию о бронировании по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор бронирования ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BookingGetResult = {
      booking: {
        datePeriod: {
          from: { timestamp: number; timezone: string }
          to: { timestamp: number; timezone: string }
        }
        description: string | null
        groupId: number | null
        id: number
        name: string
        resourceIds: number[]
        visitStatus: 'unknown' | 'visited' | 'notVisited'
        isConfirmed: 'Y' | 'N'
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BookingGetResult>({
        method: 'booking.v1.booking.get',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.booking.id, result.booking.name, result.booking.resourceIds)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getBooking() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.get',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.booking.id, result.booking.name, result.booking.resourceIds)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBooking)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.get(
            bitrix_id=123,
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```


- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.v1.booking.get',
                [
                    'id' => 15,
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

    ```js
    BX24.callMethod(
        "booking.v1.booking.get",
        {
            id: 15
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.booking.get',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.booking.get", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "booking".
    raw, ok := b24.Unwrap(res.Result, "booking")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа booking")
    }

    var item struct {
    	ID   b24.ID `json:"id"`
    	Name string `json:"name"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("booking.v1.booking.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
"result": {
    "booking": {
     "datePeriod": {
        "from": {
         "timestamp": 1723446900,
         "timezone": "Europe/Kaliningrad"
        },
        "to": {
         "timestamp": 1723447800,
         "timezone": "Europe/Kaliningrad"
        }
     },
     "description": null,
     "groupId": null,
     "id": 15,
     "isConfirmed": "Y",
     "name": "бронирование 1",
     "resourceIds": [
        1,
        2
     ],
     "visitStatus": "unknown"
    }
},
"time": {
    "start": 1741002780.099604,
    "finish": 1741002780.381558,
    "duration": 0.2819540500640869,
    "processing": 0.14896297454833984,
    "date_start": "2025-03-03T11:53:00+00:00",
    "date_finish": "2025-03-03T11:53:00+00:00",
    "operating": 0.14890098571777344
}
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит информацию о полях бронирования. Структура описана [ниже](#booking) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Бронирование {#booking}

#|
|| **datePeriod**
[`object`](../../data-types.md) | Период времени бронирования. Структура описана [ниже](#date-period) ||
|| **description**
[`string`](../../data-types.md) | Описание бронирования. Может быть `null` ||
|| **groupId**
[`integer`](../../data-types.md) | Идентификатор группового занятия, в которое входит бронирование. `null` — бронирование не входит в групповое занятие ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор бронирования ||
|| **isConfirmed**
[`string`](../../data-types.md) | Подтверждено ли бронирование. Возможные значения:
- `Y` — подтверждено
- `N` — не подтверждено ||
|| **name**
[`string`](../../data-types.md) | Название бронирования ||
|| **resourceIds**
[`array`](../../data-types.md) | Массив идентификаторов ресурсов, связанных с бронированием. Описание ресурсов можно получить методом [booking.v1.resource.get](../resource/booking-v1-resource-get.md) ||
|| **visitStatus**
[`string`](../../data-types.md) | Статус посещения. Возможные значения:
- `unknown` — неизвестно, пришел ли клиент
- `visited` — клиент пришел
- `notVisited` — клиент не пришел ||
|#

#### Поля datePeriod {#date-period}

#|
|| **Название**
`тип` | **Описание** ||
|| **from.timestamp**
[`integer`](../../data-types.md) | Дата и время начала бронирования в формате Unix timestamp ||
|| **from.timezone**
[`string`](../../data-types.md) | Часовой пояс времени начала в формате идентификатора IANA ||
|| **to.timestamp**
[`integer`](../../data-types.md) | Дата и время окончания бронирования в формате Unix timestamp ||
|| **to.timezone**
[`string`](../../data-types.md) | Часовой пояс времени окончания в формате идентификатора IANA ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": 1021,
    "error_description": "Booking not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `1021` | `Booking not found` | Бронь с таким `id` не найдена ||
|| `100` | `Could not find value for parameter ` | Не передан обязательный параметр ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./booking-v1-booking-update.md)
- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-list.md)
- [{#T}](./booking-v1-booking-delete.md)
