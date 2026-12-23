# Создать бронирование из листа ожидания booking.v1.booking.createfromwaitlist

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.createfromwaitlist` создает бронирование на основе записи из листа ожидания.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **waitListId***
[`integer`](../../data-types.md) | Идентификатор записи в лист ожидания. 
Можно получить методами [booking.v1.waitlist.add](../waitlist/booking-v1-waitlist-add.md) и [booking.v1.waitlist.list](../waitlist/booking-v1-waitlist-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Объект, содержащий значения полей для создания бронирования [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceIds***
[`array`](../../data-types.md#standart-types) | Массив идентификаторов ресурсов для брони. 
ID ресурсов можно получить методом [booking.v1.resource.list](../resource/booking-v1-resource-list.md) ||
|| **datePeriod***
[`object`](../../data-types.md#standart-types) | Объект, содержащий время брони [(подробное описание)](#datePeriod) ||
|#

### Параметр datePeriod {#datePeriod}

#|
|| **Название**
`тип` | **Описание** ||
|| **from***
[`object`](../../data-types.md#standart-types) | Время начала брони. Структура описана [ниже](#date) ||
|| **to***
[`object`](../../data-types.md#standart-types) | Время окончания брони. Структура описана [ниже](#date) ||
|#

#### Поля from и to {#date}

#|
|| **Название**
`тип` | **Описание** ||
|| **timestamp***
[`integer`](../../data-types.md) | Дата и время в формате Unix timestamp. Например, `1723446900` ||
|| **timezone***
[`string`](../../data-types.md) | Часовой пояс в формате идентификатора IANA. Например, `Europe/Moscow` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":10,"fields":{"resourceIds":[1,2,3],"datePeriod":{"from":{"timestamp":1723446900,"timezone":"Europe/Moscow"},"to":{"timestamp":1723447800,"timezone":"Europe/Moscow"}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.createfromwaitlist
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":10,"fields":{"resourceIds":[1,2,3],"datePeriod":{"from":{"timestamp":1723446900,"timezone":"Europe/Moscow"},"to":{"timestamp":1723447800,"timezone":"Europe/Moscow"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.createfromwaitlist
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'booking.v1.booking.createfromwaitlist',
        params: {
          waitListId: 10,
          fields: {
            resourceIds: [1, 2, 3],
            datePeriod: {
              from: {
                timestamp: 1723446900,
                timezone: 'Europe/Moscow',
              },
              to: {
                timestamp: 1723447800,
                timezone: 'Europe/Moscow',
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('New booking ID:', result)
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
      async function createBookingFromWaitlist() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.createfromwaitlist',
            params: {
              waitListId: 10,
              fields: {
                resourceIds: [1, 2, 3],
                datePeriod: {
                  from: {
                    timestamp: 1723446900,
                    timezone: 'Europe/Moscow',
                  },
                  to: {
                    timestamp: 1723447800,
                    timezone: 'Europe/Moscow',
                  },
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('New booking ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createBookingFromWaitlist)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    try:
        bitrix_response = client.booking.v1.booking.createfromwaitlist(wait_list_id=123, fields={
            "name": "Name",
            "description": "Description",
            "resourceIds": [
                1,
                2,
                3,
            ],
            "datePeriod": {
                "from": {
                    "timestamp": 1723446900,
                    "timezone": "Europe/Moscow",
                },
                "to": {
                    "timestamp": 1723447800,
                    "timezone": "Europe/Moscow",
                },
            },
        }).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print('Ошибка Bitrix API', f'error: {error.error}', f'error_description: {error.error_description}', sep='\n')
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
                'booking.v1.booking.createfromwaitlist',
                [
                    'waitListId' => 10,
                    'fields'     => [
                        'resourceIds' => [1, 2, 3],
                        'datePeriod'  => [
                            'from' => [
                                'timestamp' => 1723446900,
                                'timezone'  => 'Europe/Moscow',
                            ],
                            'to'   => [
                                'timestamp' => 1723447800,
                                'timezone'  => 'Europe/Moscow',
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
        "booking.v1.booking.createfromwaitlist",
        {
            waitListId: 10,
            fields: {
                resourceIds: [1, 2, 3],
                datePeriod: {
                    from: {
                        timestamp: 1723446900,
                        timezone: "Europe/Moscow"
                    },
                    to: {
                        timestamp: 1723447800,
                        timezone: "Europe/Moscow"
                    }
                }
            }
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
        'booking.v1.booking.createfromwaitlist',
        [
            'waitListId' => 10,
            'fields' => [
                'resourceIds' => [1, 2, 3],
                'datePeriod' => [
                    'from' => [
                        'timestamp' => 1723446900,
                        'timezone' => 'Europe/Moscow'
                    ],
                    'to' => [
                        'timestamp' => 1723447800,
                        'timezone' => 'Europe/Moscow'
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
    res, err := client.Core().Call(ctx, "booking.v1.booking.createfromwaitlist", b24.Params{
    	"waitListId": 10,
    	"fields": b24.Params{
    		"resourceIds": []int{1, 2, 3},
    		"datePeriod": b24.Params{
    			"from": b24.Params{
    				"timestamp": 1723446900,
    				"timezone":  "Europe/Moscow",
    			},
    			"to": b24.Params{
    				"timestamp": 1723447800,
    				"timezone":  "Europe/Moscow",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.createfromwaitlist: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "waitListId": 10,
        "fields": {
            "resourceIds": [1, 2, 3],
            "datePeriod": {
                "from": {
                    "timestamp": 1723446900,
                    "timezone": "Europe/Moscow"
                },
                "to": {
                    "timestamp": 1723447800,
                    "timezone": "Europe/Moscow"
                }
            }
        }
    });
    let result: Value = client.call_json("booking.v1.booking.createfromwaitlist", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 582,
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
[`integer`](../../data-types.md) | Корневой элемент ответа, содержит идентификатор добавленного бронирования ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": 422,
    "error_description": "Invalid date period"
}
```

Пример ответа, если запись пересекается по времени с другой записью ресурса, у которого выключен овербукинг:

```json
{
    "error": "1026",
    "error_description": "Для ресурса «Кабинет 1» овербукинг выключен. Выберите другое время"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `1038` | `wait list item not found` | Не найден список ожидания с указанными `id`, ресурсы недоступны для этого временного промежутка, пустой массив ресурсов или таких ресурсов не существует ||
|| `0` | `Required fields:` | Не передан обязательный параметр внутри `fields` ||
|| `100` | `Could not find value for parameter` | Не передан обязательный параметр ||
|| `422` | `Invalid date period` | Некорректный период времени ||
|| `1026` | `Для ресурса «Кабинет 1» овербукинг выключен. Выберите другое время` | Запись пересекается по времени с другой записью ресурса, у которого выключен овербукинг. Текст приходит на языке пользователя и содержит имя ресурса ||
|| `1026` | `Booking intersects with existing bookings: 15, 16` | Запись пересекается с существующими записями: на это время у ресурса уже две записи или овербукинг недоступен на тарифе. В тексте — ID пересекающихся записей ||
|#

Если у записи несколько ресурсов, ошибка `1026` придет, когда хотя бы у одного из них выключен овербукинг и это время у него занято.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-v1-booking-list.md)
- [{#T}](./booking-v1-booking-update.md)
- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-delete.md)
- [{#T}](./booking-v1-booking-get.md)
