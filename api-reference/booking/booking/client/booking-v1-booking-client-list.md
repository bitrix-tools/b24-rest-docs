# Получить список клиентов бронирования booking.v1.booking.client.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.client.list` возвращает список клиентов для указанного бронирования.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **bookingId***
[`integer`](../../../data-types.md) | Идентификатор бронирования.

Можно получить методами [booking.v1.booking.add](../booking-v1-booking-add.md) и [booking.v1.booking.list](../booking-v1-booking-list.md) ||
|#

{% note info "" %}

Метод возвращает всех клиентов бронирования одним ответом. Постраничной выборки, фильтра и сортировки у метода нет, параметр `start` он не учитывает.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":123}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.client.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":123,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.client.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BookingClientListResult = {
      bookingClient: {
        id: number
        type: {
          code: string
          module: string
        }
        visitStatus: 'unknown' | 'visited' | 'notVisited'
      }[]
    }

    // booking.v1.booking.client.list returns all clients of the booking in one response:
    // the method has no pagination and ignores `start`, so a single call.make is enough
    try {
      const response = await $b24.actions.v2.call.make<BookingClientListResult>({
        method: 'booking.v1.booking.client.list',
        params: {
          bookingId: 123,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Booking clients:', result.bookingClient, 'Count:', result.bookingClient.length)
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
      async function listBookingClients() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // booking.v1.booking.client.list returns all clients of the booking in one response:
          // the method has no pagination and ignores `start`, so a single call.make is enough
          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.client.list',
            params: {
              bookingId: 123,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Booking clients:', result.bookingClient, 'Count:', result.bookingClient.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listBookingClients)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.client.list(
            booking_id=123,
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
                'booking.v1.booking.client.list',
                [
                    'bookingId' => 123,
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
        "booking.v1.booking.client.list",
        {
            bookingId: 123,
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
        'booking.v1.booking.client.list',
        [
            'bookingId' => 123
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.booking.client.list", b24.Params{
    	"bookingId": 123,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.client.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "bookingClient".
    raw, ok := b24.Unwrap(res.Result, "bookingClient")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа bookingClient")
    }

    var items []struct {
    	ID b24.ID `json:"id"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"bookingId": 123});
    let page = client.call("booking.v1.booking.client.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "bookingClient": [
            {
                "id": 1,
                "type": {
                    "code": "COMPANY",
                    "module": "crm"
                },
                "visitStatus": "notVisited"
            },
            {
                "id": 2,
                "type": {
                    "code": "CONTACT",
                    "module": "crm"
                },
                "visitStatus": "notVisited"
            }
        ]
    },
    "total": 0,
    "time": {
        "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **total**
[`integer`](../../../data-types.md) | Служебное поле, всегда `0`. Количество клиентов считайте по длине массива `bookingClient` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **bookingClient**
[`array`](../../../data-types.md) | Массив клиентов бронирования [(подробное описание)](#bookingClient). Клиенты идут в том порядке, в котором их передали в [booking.v1.booking.client.set](./booking-v1-booking-client-set.md).

Если клиентов нет, возвращается пустой массив `[]` ||
|#

#### Объект bookingClient {#bookingClient}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор контакта или компании CRM. Данные клиента можно получить методом [crm.item.get](../../../crm/universal/crm-item-get.md): для контакта с `entityTypeId = 3`, для компании с `entityTypeId = 4` ||
|| **type**
[`object`](../../../data-types.md) | Тип клиента [(подробное описание)](#type) ||
|| **visitStatus**
[`string`](../../../data-types.md) | Статус посещения клиента. Возможные значения:
- `unknown` — неизвестно, пришел ли клиент
- `visited` — клиент пришел
- `notVisited` — клиент не пришел ||
|#

#### Объект type {#type}

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../../../data-types.md) | Код типа клиента:
- `CONTACT` — [контакт CRM](../../../crm/contacts/index.md)
- `COMPANY` — [компания CRM](../../../crm/companies/index.md) ||
|| **module**
[`string`](../../../data-types.md) | Модуль клиента. Возможное значение — `crm` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "1021",
    "error_description": "Booking not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `100` | `Could not find value for parameter {bookingId}` | Не передан обязательный параметр `bookingId` ||
|| `100` | `Invalid value {abc} to match with parameter {bookingId}. Should be value of type int.` | В `bookingId` передано значение другого типа, а не число ||
|| `1021` | `Booking not found` | Бронирование с указанным `bookingId` не найдено ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-booking-client-set.md)
- [{#T}](./booking-v1-booking-client-unset.md)
