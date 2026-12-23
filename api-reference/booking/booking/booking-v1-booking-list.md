# Получить список бронирований booking.v1.booking.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.booking.list` возвращает список бронирований с фильтром и сортировкой.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter**
[`object`](../../data-types.md) | Фильтр бронирований. Поддерживает ключи `resourceId`, `groupId`, `within`, `createdWithin` и `client` [(подробное описание)](#filter).

Условия из разных ключей объединяются по логике И. Неизвестные ключи метод пропускает без ошибки ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. Поддерживает поля `id`, `dateFrom` и `dateTo` [(подробное описание)](#order).

Направление — `ASC` по возрастанию или `DESC` по убыванию, регистр не важен. Неизвестные поля метод пропускает без ошибки.

Если `order` не передан, порядок бронирований не гарантирован ||
|| **start**
[`integer`](../../data-types.md) | Смещение для постраничной навигации. Метод возвращает до 50 бронирований за вызов, следующую страницу запрашивайте с `start` = 50, 100 и так далее. По умолчанию `0` ||
|#

### Параметр filter {#filter}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceId**
[`array`](../../data-types.md) | Массив идентификаторов ресурсов. Метод вернет бронирования, в которых участвует хотя бы один из указанных ресурсов.

Пустой массив или значение не в виде массива метод пропускает без ошибки.

Идентификаторы ресурсов возвращает метод [booking.v1.resource.list](../resource/booking-v1-resource-list.md) ||
|| **groupId**
[`integer`](../../data-types.md) | Идентификатор группового занятия. Метод вернет бронирования этого занятия.

Идентификатор возвращает поле `groupId` методов [booking.v1.booking.get](./booking-v1-booking-get.md) и [booking.v1.booking.list](./booking-v1-booking-list.md) ||
|| **within**
[`object`](../../data-types.md) | Период времени бронирования [(подробное описание)](#within) ||
|| **createdWithin**
[`object`](../../data-types.md) | Период создания бронирования [(подробное описание)](#createdWithin) ||
|| **client**
[`object`](../../data-types.md) | Клиент бронирования [(подробное описание)](#client) ||
|#

### Параметр within {#within}

#|
|| **Название**
`тип` | **Описание** ||
|| **dateFrom***
[`integer`](../../data-types.md) | Начало периода в формате Unix timestamp ||
|| **dateTo***
[`integer`](../../data-types.md) | Конец периода в формате Unix timestamp ||
|#

Метод вернет бронирования, время которых пересекается с периодом, в том числе бронирования, которые начались раньше `dateFrom` или заканчиваются позже `dateTo`.

### Параметр createdWithin {#createdWithin}

#|
|| **Название**
`тип` | **Описание** ||
|| **from***
[`date`](../../data-types.md) | Начало периода, включительно ||
|| **to***
[`date`](../../data-types.md) | Конец периода, не включительно ||
|#

{% note warning "" %}

Сейчас фильтр `createdWithin` не работает: при любых значениях `from` и `to` метод возвращает ошибку `422` `Invalid date`. Отбирайте бронирования по времени записи через `within`.

{% endnote %}

### Параметр client {#client}

#|
|| **Название**
`тип` | **Описание** ||
|| **entities***
[`array`](../../data-types.md) | Массив с описанием клиента [(подробное описание)](#entities) ||
|#

#### Элемент entities {#entities}

#|
|| **Название**
`тип` | **Описание** ||
|| **code***
[`string`](../../data-types.md) | Код типа клиента в верхнем регистре: `CONTACT` или `COMPANY`.

Доступные типы клиентов возвращает метод [booking.v1.clienttype.list](../booking-v1-clienttype-list.md) ||
|| **module***
[`string`](../../data-types.md) | Модуль типа клиента: `crm` ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор клиента. Метод принимает число или строку с числом.

Чтобы найти бронирования нескольких клиентов одного типа, передайте массив идентификаторов, например `[1, 2]` ||
|#

{% note warning "" %}

Метод вернет бронирование, если среди его клиентов есть хотя бы один клиент из `entities`. Контакт и компанию можно передать в одном запросе: метод вернет бронирования, где есть контакт или компания.

Если в массиве несколько элементов одного типа, метод учитывает только первый из них. Чтобы найти бронирования нескольких контактов, передайте их идентификаторы массивом в `id`.

Если `code` или `module` не совпадают с типом клиента, например `code` передан в нижнем регистре, метод пропускает фильтр `client` без ошибки.

{% endnote %}

### Параметр order {#order}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Сортировка по идентификатору бронирования: `ASC` или `DESC` ||
|| **dateFrom**
[`string`](../../data-types.md) | Сортировка по времени начала бронирования: `ASC` или `DESC` ||
|| **dateTo**
[`string`](../../data-types.md) | Сортировка по времени окончания бронирования: `ASC` или `DESC` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceId":[1],"within":{"dateFrom":1767225600,"dateTo":1769904000},"client":{"entities":[{"code":"CONTACT","module":"crm","id":1}]}},"order":{"dateFrom":"ASC"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceId":[1],"within":{"dateFrom":1767225600,"dateTo":1769904000},"client":{"entities":[{"code":"CONTACT","module":"crm","id":1}]}},"order":{"dateFrom":"ASC"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BookingListResult = {
      booking: {
        datePeriod: {
          from: { timestamp: number; timezone: string }
          to: { timestamp: number; timezone: string }
        }
        description: string | null
        groupId: number | null
        id: number
        name: string | null
        resourceIds: number[]
        visitStatus: 'unknown' | 'visited' | 'notVisited'
        isConfirmed: 'Y' | 'N'
      }[]
    }

    try {
      // booking.v1.booking.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<BookingListResult>({
        method: 'booking.v1.booking.list',
        params: {
          filter: {
            resourceId: [1],
            within: {
              dateFrom: 1767225600,
              dateTo: 1769904000,
            },
            client: {
              entities: [
                {
                  code: 'CONTACT',
                  module: 'crm',
                  id: 1,
                },
              ],
            },
          },
          order: {
            dateFrom: 'ASC',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.booking.length, result.booking)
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
      async function fetchBookingList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // booking.v1.booking.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.list',
            params: {
              filter: {
                resourceId: [1],
                within: {
                  dateFrom: 1767225600,
                  dateTo: 1769904000,
                },
                client: {
                  entities: [
                    {
                      code: 'CONTACT',
                      module: 'crm',
                      id: 1,
                    },
                  ],
                },
              },
              order: {
                dateFrom: 'ASC',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.booking.length, result.booking)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchBookingList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.list(
            filter={
                "resourceId": [1],
                "within": {
                    "dateFrom": 1767225600,
                    "dateTo": 1769904000,
                },
                "client": {
                    "entities": [
                        {
                            "code": "CONTACT",
                            "module": "crm",
                            "id": 1,
                        },
                    ],
                },
            },
            order={
                "dateFrom": "ASC",
            },
            start=0,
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
                'booking.v1.booking.list',
                [
                    'filter' => [
                        'resourceId' => [1],
                        'within'     => [
                            'dateFrom' => 1767225600,
                            'dateTo'   => 1769904000,
                        ],
                        'client'     => [
                            'entities' => [
                                [
                                    'code'   => 'CONTACT',
                                    'module' => 'crm',
                                    'id'     => 1,
                                ],
                            ],
                        ],
                    ],
                    'order'  => [
                        'dateFrom' => 'ASC',
                    ],
                    'start'  => 0,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching booking list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "booking.v1.booking.list",
        {
            filter: {
                resourceId: [1],
                within: {
                    dateFrom: 1767225600,
                    dateTo: 1769904000
                },
                client: {
                    entities: [
                        {
                            code: "CONTACT",
                            module: "crm",
                            id: 1
                        }
                    ]
                }
            },
            order: {
                dateFrom: "ASC"
            },
            start: 0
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
        'booking.v1.booking.list',
        [
            'filter' => [
                'resourceId' => [1],
                'within' => [
                    'dateFrom' => 1767225600,
                    'dateTo' => 1769904000
                ],
                'client' => [
                    'entities' => [
                        [
                            'code' => 'CONTACT',
                            'module' => 'crm',
                            'id' => 1
                        ]
                    ]
                ]
            ],
            'order' => [
                'dateFrom' => 'ASC'
            ],
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.booking.list", b24.Params{
    	"filter": b24.Params{
    		"resourceId": []int{1},
    		"within": b24.Params{
    			"dateFrom": 1767225600,
    			"dateTo":   1769904000,
    		},
    		"client": b24.Params{
    			"entities": []b24.Params{
    				{
    					"code":   "CONTACT",
    					"module": "crm",
    					"id":     1,
    				},
    			},
    		},
    	},
    	"order": b24.Params{
    		"dateFrom": "ASC",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "booking".
    raw, ok := b24.Unwrap(res.Result, "booking")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа booking")
    }

    var items []struct {
    	ID   b24.ID `json:"id"`
    	Name string `json:"name"`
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
    let params = json!({
        "filter": {
            "resourceId": [1],
            "within": {"dateFrom": 1767225600, "dateTo": 1769904000},
            "client": {
                "entities": [{"code": "CONTACT", "module": "crm", "id": 1}]
            }
        },
        "order": {"dateFrom": "ASC"},
        "start": 0
    });
    let page = client.call("booking.v1.booking.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "booking": [
            {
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
                "name": "бронирование 15",
                "resourceIds": [
                    1,
                    2
                ],
                "visitStatus": "unknown"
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
        "operating_reset_at": 1724068628,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **total**
[`integer`](../../data-types.md) | Служебное поле, всегда `0`. Чтобы узнать, есть ли следующая страница, проверьте количество бронирований: если их 50, запросите следующую страницу с `start` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **booking**
[`array`](../../data-types.md) | Массив бронирований на странице [(подробное описание)](#booking). Если бронирований нет, массив пустой ||
|#

#### Элемент booking {#booking}

#|
|| **Название**
`тип` | **Описание** ||
|| **datePeriod**
[`object`](../../data-types.md) | Период времени бронирования [(подробное описание)](#date-period) ||
|| **description**
[`string`](../../data-types.md) | Описание бронирования. Если описание не заполнено, возвращается `null` ||
|| **groupId**
[`integer`](../../data-types.md) | Идентификатор группового занятия, в которое входит бронирование. `null` — бронирование не входит в групповое занятие ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор бронирования ||
|| **isConfirmed**
[`string`](../../data-types.md) | Подтверждено ли бронирование. Возможные значения:
- `Y` — подтверждено
- `N` — не подтверждено ||
|| **name**
[`string`](../../data-types.md) | Название бронирования. Если название не заполнено, возвращается `null` ||
|| **resourceIds**
[`array`](../../data-types.md) | Массив идентификаторов ресурсов, связанных с бронированием. Описание ресурса возвращает метод [booking.v1.resource.get](../resource/booking-v1-resource-get.md) ||
|| **visitStatus**
[`string`](../../data-types.md) | Статус посещения. Возможные значения:
- `unknown` — неизвестно, пришел ли клиент
- `visited` — клиент пришел
- `notVisited` — клиент не пришел ||
|#

#### Объект datePeriod {#date-period}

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
    "error": "0",
    "error_description": "Required fields: dateTo"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Required fields: dateTo | В `within` не передан `dateFrom` или `dateTo`, в `createdWithin` — `from` или `to`, в `client` — `entities`, в элементе `entities` — `code`, `module` или `id`. В тексте перечислены пропущенные поля ||
|| `400` | `0` | Required fields: within | В `within`, `createdWithin` или `client` передан не объект. В тексте указано название ключа ||
|| `400` | `422` | Invalid date | В `createdWithin` переданы даты. Сейчас ошибка приходит при любых значениях ||
|| `400` | `100` | Invalid order "XYZ" | В `order` передано направление сортировки, отличное от `ASC` и `DESC`. В тексте указано переданное значение в верхнем регистре ||
|| `400` | `100` | Invalid value {abc} to match with parameter {filter}. Should be value of type array. | В `filter` или `order` передан не объект ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | Инструмент «Онлайн-запись» отключен администратором ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-update.md)
- [{#T}](./booking-v1-booking-get.md)
- [{#T}](./booking-v1-booking-delete.md)
- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./client/booking-v1-booking-client-list.md)
- [{#T}](./external-data/booking-v1-booking-externaldata-list.md)
- [{#T}](../booking-v1-clienttype-list.md)
