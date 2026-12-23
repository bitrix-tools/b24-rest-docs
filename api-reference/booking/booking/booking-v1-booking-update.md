# Обновить бронирование booking.v1.booking.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.update` обновляет информацию о бронировании.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор бронирования ||
|| **fields***
[`object`](../../data-types.md) | Объект, содержащий значения полей для обновления брони [(подробное описание)](#fields)||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceIds**
[`array`](../../data-types.md#standart-types) | Массив идентификаторов ресурсов. 
ID ресурсов можно получить методом [booking.v1.resource.list](../resource/booking-v1-resource-list.md) ||
|| **name**
[`string`](../../data-types.md) | Название бронирования ||
|| **description**
[`string`](../../data-types.md) | Описание бронирования ||
|| **datePeriod**
[`object`](../../data-types.md#standart-types) | Объект, содержащий время брони [(подробное описание)](#datePeriod) ||
|| **visitStatus**
[`string`](../../data-types.md) | Статус посещения. Возможные значения:
- `unknown` — неизвестно, пришел ли клиент
- `visited` — клиент пришел
- `notVisited` — клиент не пришел ||
|| **isConfirmed**
[`string`](../../data-types.md) | Подтверждено ли бронирование. Возможные значения:
- `Y` — подтверждено
- `N` — не подтверждено

Передавайте значение строкой: `true` и другие значения метод не принимает.

Поле можно передать вместе с другими полями: метод применит все изменения одним обновлением. Исключение — смена `datePeriod`, описанная ниже ||
|#

Если в запросе меняется время `datePeriod`, метод не учитывает `isConfirmed`: Битрикс24 сам пересчитывает подтверждение, как при переносе в интерфейсе. Чтобы подтвердить перенесенное бронирование, вызовите метод еще раз только с `isConfirmed`.

У бронирования группового занятия — с заполненным `groupId` — нельзя изменить `visitStatus` и `isConfirmed`. Время, название и описание изменить можно.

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
    -d '{"id":10,"fields":{"name":"Название","description":"Описание","resourceIds":[1,2,3],"datePeriod":{"from":{"timestamp":1723446900,"timezone":"Europe/Moscow"},"to":{"timestamp":1723447800,"timezone":"Europe/Moscow"}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"Название","description":"Описание","resourceIds":[1,2,3],"datePeriod":{"from":{"timestamp":1723446900,"timezone":"Europe/Moscow"},"to":{"timestamp":1723447800,"timezone":"Europe/Moscow"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.update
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
        method: 'booking.v1.booking.update',
        params: {
          id: 10,
          fields: {
            name: 'Name',
            description: 'Description',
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
        console.info('Booking updated:', result)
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
      async function updateBooking() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.update',
            params: {
              id: 10,
              fields: {
                name: 'Name',
                description: 'Description',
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
          console.info('Booking updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBooking)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.update(
            bitrix_id=123,
            fields={
                "name": "Updated name",
                "description": "Updated description",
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
            },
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
                'booking.v1.booking.update',
                [
                    'id' => 10,
                    'fields' => [
                        'name' => 'Название',
                        'description' => 'Описание',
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
        "booking.v1.booking.update",
        {
            id: 10,
            fields: {
                name: "Название",
                description: "Описание",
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
        'booking.v1.booking.update',
        [
            'id' => 10,
            'fields' => [
                'name' => 'Название',
                'description' => 'Описание',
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
    res, err := client.Core().Call(ctx, "booking.v1.booking.update", b24.Params{
    	"id": 10,
    	"fields": b24.Params{
    		"name":        "Название",
    		"description": "Описание",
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
    	return fmt.Errorf("booking.v1.booking.update: %w", err)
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
        "id": 10,
        "fields": {
            "name": "Название",
            "description": "Описание",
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
    let result: Value = client.call_json("booking.v1.booking.update", &params).await?;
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
[`boolean`](../../data-types.md) | Корневой элемент ответа, содержит `true` в случае успеха ||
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
|| `1019` | `Booking not found` | Запись с таким `id` не найдена ||
|| `1019` | `Some resources were not found: 999999` | Ресурсов с такими ID не существует. В тексте — ID ненайденных ресурсов ||
|| `0` | `Empty resource collection` | Передан пустой массив `resourceIds` ||
|| `0` | `Required fields:` |  Не передан обязательный параметр внутри `fields`  ||
|| `100` | `Could not find value for parameter ` | Не передан обязательный параметр ||
|| `422` | `Invalid date period` | Некорректный период времени ||
|| `422` | `Invalid value of the visitStatus field` | В `visitStatus` передано значение не из списка ||
|| `422` | `Invalid value of the isConfirmed field` | В `isConfirmed` передано значение, отличное от строк `Y` и `N` ||
|| `GROUP_BOOKING_VISIT_REQUIRES_GROUP_API` | `Group booking visits require the group booking API` | Передан `visitStatus` для бронирования группового занятия ||
|| `1019` | `Failed updating booking` | Передан `isConfirmed`, который меняет подтверждение бронирования группового занятия. Текущее значение ошибку не вызывает ||
|| `1026` | `Для ресурса «Кабинет 1» овербукинг выключен. Выберите другое время` | Запись пересекается по времени с другой записью ресурса, у которого выключен овербукинг. Текст приходит на языке пользователя и содержит имя ресурса ||
|| `1026` | `Booking intersects with existing bookings: 15, 16` | Запись пересекается с существующими записями: на это время у ресурса уже две записи или овербукинг недоступен на тарифе. В тексте — ID пересекающихся записей ||
|#

Метод проверяет пересечение с другими записями и возвращает ошибку `1026`, только если меняются время записи, ресурсы или правило повторения. Если у записи, которая уже пересекается с другой, изменить клиента, заметку или другие поля, запрос пройдет.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./booking-v1-booking-delete.md)
- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-list.md)
- [{#T}](./booking-v1-booking-get.md)
