# Добавить клиентов к бронированию booking.v1.booking.client.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.client.set` заменяет список клиентов бронирования переданным списком.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **bookingId***
[`integer`](../../../data-types.md) | Идентификатор бронирования.

Можно получить методами [booking.v1.booking.add](../booking-v1-booking-add.md) и [booking.v1.booking.list](../booking-v1-booking-list.md) ||
|| **clients***
[`array`](../../../data-types.md) | Массив клиентов бронирования [(подробное описание)](#clients). В массиве может быть несколько контактов и компаний.

Метод заменяет весь текущий список: клиенты, которых нет в массиве, отвязываются от бронирования. Чтобы добавить клиента к уже привязанным, получите текущий список методом [booking.v1.booking.client.list](./booking-v1-booking-client-list.md) и передайте его вместе с новым клиентом.

Пустой массив `[]` снимает всех клиентов, как метод [booking.v1.booking.client.unset](./booking-v1-booking-client-unset.md). Исключение — бронирование, связанное со сделкой, у которого клиентов уже нет: тогда метод подставляет контакты и компанию из сделки ||
|#

### Параметр clients {#clients}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

Ключи объекта передавайте в нижнем регистре: `id`, `type`, `module`, `code`. Ключи в верхнем регистре метод не распознает и возвращает ошибку `Required fields`.

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор существующего контакта или компании CRM.

Получить идентификатор можно методом [crm.item.list](../../../crm/universal/crm-item-list.md): для контактов с `entityTypeId = 3`, для компаний с `entityTypeId = 4` ||
|| **type***
[`object`](../../../data-types.md) | Тип клиента [(подробное описание)](#type) ||
|#

### Параметр type {#type}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **module***
[`string`](../../../data-types.md) | Модуль клиента. Возможное значение — `crm` ||
|| **code***
[`string`](../../../data-types.md) | Код типа клиента. Возможные значения:
- `CONTACT` — [контакт CRM](../../../crm/contacts/index.md)
- `COMPANY` — [компания CRM](../../../crm/companies/index.md)

Список доступных типов возвращает метод [booking.v1.clienttype.list](../../booking-v1-clienttype-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":14,"clients":[{"id":1,"type":{"module":"crm","code":"CONTACT"}},{"id":2,"type":{"module":"crm","code":"CONTACT"}}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.client.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":14,"clients":[{"id":1,"type":{"module":"crm","code":"CONTACT"}},{"id":2,"type":{"module":"crm","code":"CONTACT"}}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.client.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'booking.v1.booking.client.set',
        params: {
          bookingId: 14,
          clients: [
            {
              id: 1,
              type: {
                module: 'crm',
                code: 'CONTACT',
              },
            },
            {
              id: 2,
              type: {
                module: 'crm',
                code: 'CONTACT',
              },
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Clients set successfully:', result)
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
      async function setBookingClients() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.client.set',
            params: {
              bookingId: 14,
              clients: [
                {
                  id: 1,
                  type: {
                    module: 'crm',
                    code: 'CONTACT',
                  },
                },
                {
                  id: 2,
                  type: {
                    module: 'crm',
                    code: 'CONTACT',
                  },
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Clients set successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setBookingClients)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.client.set(
            booking_id=14,
            clients=[
                {
                    "id": 1,
                    "type": {
                        "module": "crm",
                        "code": "CONTACT",
                    },
                },
                {
                    "id": 2,
                    "type": {
                        "module": "crm",
                        "code": "CONTACT",
                    },
                },
            ],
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
                'booking.v1.booking.client.set',
                [
                    'bookingId' => 14,
                    'clients'   => [
                        [
                            'id'   => 1,
                            'type' => [
                                'module' => 'crm',
                                'code'   => 'CONTACT',
                            ],
                        ],
                        [
                            'id'   => 2,
                            'type' => [
                                'module' => 'crm',
                                'code'   => 'CONTACT',
                            ],
                        ],
                    ],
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
        "booking.v1.booking.client.set",
        {
            bookingId: 14,
            clients: [
                {
                    id: 1,
                    type: {
                        module: "crm",
                        code: "CONTACT"
                    }
                },
                {
                    id: 2,
                    type: {
                        module: "crm",
                        code: "CONTACT"
                    }
                }
            ]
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
        'booking.v1.booking.client.set',
        [
            'bookingId' => 14,
            'clients' => [
                [
                    'id' => 1,
                    'type' => [
                        'module' => 'crm',
                        'code' => 'CONTACT'
                    ]
                ],
                [
                    'id' => 2,
                    'type' => [
                        'module' => 'crm',
                        'code' => 'CONTACT'
                    ]
                ]
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.booking.client.set", b24.Params{
    	"bookingId": 14,
    	"clients": []b24.Params{
    		{
    			"id": 1,
    			"type": b24.Params{
    				"module": "crm",
    				"code":   "CONTACT",
    			},
    		},
    		{
    			"id": 2,
    			"type": b24.Params{
    				"module": "crm",
    				"code":   "CONTACT",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.client.set: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "bookingId": 14,
        "clients": [
            {"id": 1, "type": {"module": "crm", "code": "CONTACT"}},
            {"id": 2, "type": {"module": "crm", "code": "CONTACT"}}
        ]
    });
    let result: Value = client.call_json("booking.v1.booking.client.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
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
[`boolean`](../../../data-types.md) | Корневой элемент ответа, содержит `true` в случае успеха ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
|| `100` | `Could not find value for parameter {clients}` | Не передан обязательный параметр `clients` ||
|| `100` | `Invalid value {abc} to match with parameter {bookingId}. Should be value of type int.` | В `bookingId` передано значение другого типа, а не число ||
|| `100` | `Invalid value {abc} to match with parameter {clients}. Should be value of type array.` | В `clients` передан не массив ||
|| `0` | `Required fields: id, type` | В элементе `clients` не передан `id`, `type`, `type.module` или `type.code`, либо ключи переданы в верхнем регистре. В тексте ошибки перечислены недостающие поля ||
|| `1021` | `Booking not found` | Бронирование с указанным `bookingId` не найдено ||
|| `422` | `client not found` | Контакт или компания CRM не найдены или недоступны пользователю на чтение. Метод не различает эти случаи и не меняет клиентов бронирования ||
|| `1025` | `Client type not found` | В `type` передана неизвестная пара `module` и `code`, например `"code": "LEAD"` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-booking-client-unset.md)
- [{#T}](./booking-v1-booking-client-list.md)
- [{#T}](../../booking-v1-clienttype-list.md)
