# Добавить бронирование v 3.0 booking.booking.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `booking.booking.add` создает бронирование онлайн-записи: записывает клиента на ресурс на выбранное время. Одним вызовом можно сразу привязать клиентов и сделку CRM. Свободное время можно найти методом [booking.availability.slots](../booking-availability-slots-rest-v3.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей бронирования. [Описание параметра](#fields) ||
|| **clients**
[`array`](../../data-types.md) | Клиенты бронирования — контакты и компании CRM. [Описание параметра](#clients).

Если параметр не передан или пустой, бронирование создается без клиентов ||
|| **externalData**
[`array`](../../data-types.md) | Связанные объекты, например сделка CRM. [Описание параметра](#external-data) ||
|| **allowOverbooking**
[`boolean`](../../data-types.md) | Разрешить ли пересечение с другими бронированиями.

Возможные значения:

- `true` — действуют настройки ресурса `isOverbookingAllowed` и тарифа
- `false` — любое пересечение запрещено, метод ответит ошибкой [BOOKING_1026](#overlap)

По умолчанию: `true` ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть в ответе. [Поля бронирования](./booking-booking-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **resourceIds***
[`array`](../../data-types.md) | Идентификаторы ресурсов, которые нужно забронировать. Первый в списке — основной ресурс. Идентификаторы ресурсов можно получить методом [booking.resource.list](../resource/booking-resource-list-rest-v3.md) ||
|| **datePeriod***
[`object`](../../data-types.md) | Время бронирования. [Описание объекта](#date-period) ||
|| **name**
[`string`](../../data-types.md) | Название бронирования ||
|| **description**
[`string`](../../data-types.md) | Описание бронирования ||
|| **visitStatus**
[`string`](../../data-types.md) | Статус визита клиента.

Возможные значения:

- `unknown` — статус визита не указан
- `visited` — клиент пришел
- `notVisited` — клиент не пришел

По умолчанию: `unknown` ||
|| **skuIds**
[`array`](../../data-types.md) | Идентификаторы услуг каталога — до 1000 положительных чисел. Список услуг можно получить методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md). Чтобы передать поле, нужно право на чтение каталога ||
|#

Поле `isConfirmed` при создании передать нельзя: метод ответит ошибкой «Unsupported field.». Подтвердить бронирование можно методом [booking.booking.update](./booking-booking-update-rest-v3.md).

### Объект datePeriod {#date-period}

В `datePeriod` передайте все четыре поля.

#|
|| **Название**
`тип` | **Описание** ||
|| **from***
[`datetime`](../../data-types.md) | Начало бронирования в формате ISO 8601 с секундами и смещением, например `2027-01-13T10:00:00+03:00` ||
|| **to***
[`datetime`](../../data-types.md) | Конец бронирования в том же формате. Позже `from` ||
|| **timeZoneFrom***
[`string`](../../data-types.md) | Часовой пояс начала в формате IANA, например `Europe/Moscow`. Смещение в `from` должно ему соответствовать ||
|| **timeZoneTo***
[`string`](../../data-types.md) | Часовой пояс конца в формате IANA. Смещение в `to` должно ему соответствовать ||
|#

### Параметр clients {#clients}

Массив объектов. Один и тот же клиент не должен повторяться.

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор контакта или компании CRM. Идентификаторы контактов и компаний можно получить методами [crm.contact.list](../../crm/contacts/crm-contact-list.md) и [crm.company.list](../../crm/companies/crm-company-list.md) ||
|| **type***
[`object`](../../data-types.md) | Тип клиента — объект с полями `module` и `code`: `{"module": "crm", "code": "CONTACT"}` или `{"module": "crm", "code": "COMPANY"}`. Типы возвращает метод [booking.clienttype.list](../booking-clienttype-list-rest-v3.md) ||
|#

### Параметр externalData {#external-data}

Массив объектов. Онлайн-запись сама связывает бронирование с событием календаря `calendar` / `EVENT`, передать такую связь нельзя.

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../../data-types.md) | Модуль связанного объекта, например `crm` ||
|| **entityTypeId***
[`string`](../../data-types.md) | Тип связанного объекта, например `DEAL` ||
|| **value***
[`string`](../../data-types.md) | Идентификатор связанного объекта строкой, например `"10207"`. Идентификаторы сделок можно получить методом [crm.deal.list](../../crm/deals/crm-deal-list.md) ||
|#

Если у ресурса включено создание сделок `isDealCreationEnabled`, а сделка в `externalData` не передана, после создания бронирования Битрикс24 создаст сделку и свяжет ее с бронированием. Если передана сделка, а `clients` нет, клиенты берутся из сделки.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.add`

{% endnote %}

Примеры записывают контакт `5049` на ресурс `99` 13 января 2027 года с 10:00 до 11:00 по московскому времени. Пересечение с другими бронированиями запрещено.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"resourceIds":[99],"name":"W-test v3 Консультация","description":"Первичный прием","datePeriod":{"from":"2027-01-13T10:00:00+03:00","to":"2027-01-13T11:00:00+03:00","timeZoneFrom":"Europe/Moscow","timeZoneTo":"Europe/Moscow"}},"clients":[{"id":5049,"type":{"module":"crm","code":"CONTACT"}}],"allowOverbooking":false}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"resourceIds":[99],"name":"W-test v3 Консультация","description":"Первичный прием","datePeriod":{"from":"2027-01-13T10:00:00+03:00","to":"2027-01-13T11:00:00+03:00","timeZoneFrom":"Europe/Moscow","timeZoneTo":"Europe/Moscow"}},"clients":[{"id":5049,"type":{"module":"crm","code":"CONTACT"}}],"allowOverbooking":false,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        resourceIds: number[]
        name: string
        isConfirmed: boolean
        source: string
        dateFrom: string
        dateTo: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.add',
        params: {
          fields: {
            resourceIds: [99],
            name: 'W-test v3 Консультация',
            description: 'Первичный прием',
            datePeriod: {
              from: '2027-01-13T10:00:00+03:00',
              to: '2027-01-13T11:00:00+03:00',
              timeZoneFrom: 'Europe/Moscow',
              timeZoneTo: 'Europe/Moscow',
            },
          },
          clients: [
            {
              id: 5049,
              type: {
                module: 'crm',
                code: 'CONTACT',
              },
            },
          ],
          allowOverbooking: false,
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
      async function callBookingAdd() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.add',
            params: {
              fields: {
                resourceIds: [99],
                name: 'W-test v3 Консультация',
                description: 'Первичный прием',
                datePeriod: {
                  from: '2027-01-13T10:00:00+03:00',
                  to: '2027-01-13T11:00:00+03:00',
                  timeZoneFrom: 'Europe/Moscow',
                  timeZoneTo: 'Europe/Moscow',
                },
              },
              clients: [
                {
                  id: 5049,
                  type: {
                    module: 'crm',
                    code: 'CONTACT',
                  },
                },
              ],
              allowOverbooking: false,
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

      document.addEventListener('DOMContentLoaded', callBookingAdd)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "resourceIds": [99],
                    "name": "W-test v3 Консультация",
                    "description": "Первичный прием",
                    "datePeriod": {
                        "from": "2027-01-13T10:00:00+03:00",
                        "to": "2027-01-13T11:00:00+03:00",
                        "timeZoneFrom": "Europe/Moscow",
                        "timeZoneTo": "Europe/Moscow",
                    },
                },
                "clients": [
                    {
                        "id": 5049,
                        "type": {
                            "module": "crm",
                            "code": "CONTACT",
                        },
                    },
                ],
                "allowOverbooking": False,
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
                'booking.booking.add',
                [
                    'fields' => [
                        'resourceIds' => [99],
                        'name' => 'W-test v3 Консультация',
                        'description' => 'Первичный прием',
                        'datePeriod' => [
                            'from' => '2027-01-13T10:00:00+03:00',
                            'to' => '2027-01-13T11:00:00+03:00',
                            'timeZoneFrom' => 'Europe/Moscow',
                            'timeZoneTo' => 'Europe/Moscow',
                        ],
                    ],
                    'clients' => [
                        [
                            'id' => 5049,
                            'type' => [
                                'module' => 'crm',
                                'code' => 'CONTACT',
                            ],
                        ],
                    ],
                    'allowOverbooking' => false,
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
        'booking.booking.add',
        {
            fields: {
                resourceIds: [99],
                name: 'W-test v3 Консультация',
                description: 'Первичный прием',
                datePeriod: {
                    from: '2027-01-13T10:00:00+03:00',
                    to: '2027-01-13T11:00:00+03:00',
                    timeZoneFrom: 'Europe/Moscow',
                    timeZoneTo: 'Europe/Moscow',
                },
            },
            clients: [
                {
                    id: 5049,
                    type: {
                        module: 'crm',
                        code: 'CONTACT',
                    },
                },
            ],
            allowOverbooking: false,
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
        'booking.booking.add',
        [
            'fields' => [
                'resourceIds' => [99],
                'name' => 'W-test v3 Консультация',
                'description' => 'Первичный прием',
                'datePeriod' => [
                    'from' => '2027-01-13T10:00:00+03:00',
                    'to' => '2027-01-13T11:00:00+03:00',
                    'timeZoneFrom' => 'Europe/Moscow',
                    'timeZoneTo' => 'Europe/Moscow',
                ],
            ],
            'clients' => [
                [
                    'id' => 5049,
                    'type' => [
                        'module' => 'crm',
                        'code' => 'CONTACT',
                    ],
                ],
            ],
            'allowOverbooking' => false,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.add", b24.Params{
    	"fields":           b24.Params{
    		"resourceIds": []int{99},
    		"name":        "W-test v3 Консультация",
    		"description": "Первичный прием",
    		"datePeriod":  b24.Params{
    			"from":         "2027-01-13T10:00:00+03:00",
    			"to":           "2027-01-13T11:00:00+03:00",
    			"timeZoneFrom": "Europe/Moscow",
    			"timeZoneTo":   "Europe/Moscow",
    		},
    	},
    	"clients":          []any{
    		b24.Params{
    			"id":   5049,
    			"type": b24.Params{
    				"module": "crm",
    				"code":   "CONTACT",
    			},
    		},
    	},
    	"allowOverbooking": false,
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.add: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID          int    `json:"id"`
    	ResourceIDs []int  `json:"resourceIds"`
    	Name        string `json:"name"`
    	IsConfirmed bool   `json:"isConfirmed"`
    	Source      string `json:"source"`
    	DateFrom    string `json:"dateFrom"`
    	DateTo      string `json:"dateTo"`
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
        "fields": {
            "resourceIds": [99],
            "name": "W-test v3 Консультация",
            "description": "Первичный прием",
            "datePeriod": {
                "from": "2027-01-13T10:00:00+03:00",
                "to": "2027-01-13T11:00:00+03:00",
                "timeZoneFrom": "Europe/Moscow",
                "timeZoneTo": "Europe/Moscow"
            }
        },
        "clients": [
            {
                "id": 5049,
                "type": {"module": "crm", "code": "CONTACT"}
            }
        ],
        "allowOverbooking": false
    });
    let result: Value = client.call_json("booking.booking.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 105,
            "resourceIds": [
                99
            ],
            "datePeriod": {
                "from": "2027-01-13T10:00:00+03:00",
                "to": "2027-01-13T11:00:00+03:00",
                "timeZoneFrom": "Europe/Moscow",
                "timeZoneTo": "Europe/Moscow"
            },
            "name": "W-test v3 Консультация",
            "description": "Первичный прием",
            "visitStatus": "unknown",
            "isConfirmed": false,
            "skuIds": [],
            "skus": [],
            "source": "rest",
            "createdBy": 1295,
            "updatedAt": "2026-12-15T12:55:04+03:00",
            "dateFrom": "2027-01-13T10:00:00+03:00",
            "dateTo": "2027-01-13T11:00:00+03:00"
        }
    },
    "time": {
        "start": 1797328504.731979,
        "finish": 1797328505.220515,
        "duration": 0.48853611946105957,
        "processing": 0.4705240726470947,
        "date_start": "2026-12-15T12:55:04+03:00",
        "date_finish": "2026-12-15T12:55:05+03:00",
        "operating_reset_at": 1797329100,
        "operating": 0.47019505500793457
    }
}
```

Клиенты и связанные объекты в ответ не входят. Их возвращают методы [booking.booking.client.list](./client/booking-booking-client-list-rest-v3.md) и [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md).

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../data-types.md) | Созданное бронирование с полями из `select`. [Поля бронирования](./booking-booking-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BOOKING_1026",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Booking overlaps with an existing booking.",
                "field": 1026
            }
        ],
        "data": {
            "intersections": [
                {
                    "id": 105,
                    "resourceIds": [
                        99
                    ],
                    "datePeriod": {
                        "from": "2027-01-13T10:00:00+03:00",
                        "to": "2027-01-13T11:00:00+03:00",
                        "timeZoneFrom": "Europe/Moscow",
                        "timeZoneTo": "Europe/Moscow"
                    }
                }
            ]
        }
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | resourceIds and datePeriod are required. | Передайте в `fields` поля `resourceIds` и `datePeriod` ||
|| `fields` | Unsupported field. | Уберите из `fields` поле, которое нельзя передать при создании, например `isConfirmed` ||
|| `datePeriod.from` | An ISO 8601 moment with an offset is required. | Передайте время со смещением, например `2027-01-13T10:00:00+03:00` ||
|| `timeZoneFrom` | The timezone offset must match the moment. | Передайте смещение, которое соответствует часовому поясу на эту дату ||
|| `timeZoneFrom` | An IANA timezone is required. | Передайте в `datePeriod` все четыре поля ||
|| `datePeriod` | The end must be after the start. | Передайте `to` позже `from` ||
|| `resourceIds` | A list of positive integer identifiers is required. | Передайте непустой массив идентификаторов ресурсов ||
|| `visitStatus` | Unknown visit status. | Передайте `unknown`, `visited` или `notVisited` ||
|| `name` | A string is required. | Передайте строку. Для пустого названия передайте `""`, а не `null` ||
|| `clients` | Client not found. | Контакта или компании с таким `id` нет или у пользователя нет права их читать. Проверьте клиента методом [crm.contact.list](../../crm/contacts/crm-contact-list.md) или [crm.company.list](../../crm/companies/crm-company-list.md) ||
|| `clients` | Duplicate clients are not allowed. | Уберите повтор: один и тот же клиент передан дважды ||
|| `clients` | Only CRM CONTACT and COMPANY clients are supported. | Передайте тип `CONTACT` или `COMPANY` модуля `crm` ||
|| `clients.type` | An object is required. | Передайте у клиента объект `type` с полями `module` и `code` ||
|| `externalData` | Calendar event links are managed by Booking. | Связь с событием календаря онлайн-запись ведет сама. Уберите `calendar` / `EVENT` из запроса ||
|#

#### Пересечение с другим бронированием {#overlap}

Код ошибки: `BOOKING_1026`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `1026` | Booking overlaps with an existing booking. | Выберите свободное время методом [booking.availability.slots](../booking-availability-slots-rest-v3.md) или передайте `allowOverbooking: true`, если ресурс разрешает пересечения. Пересекающиеся бронирования перечислены в `error.data.intersections` ||
|#

#### Ресурс не найден

Код ошибки: `BOOKING_1018`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `1018` | Booking operation failed. | Ресурса с таким идентификатором нет. Проверьте `resourceIds` методом [booking.resource.list](../resource/booking-resource-list-rest-v3.md) ||
|#

#### Услуга не найдена

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **422**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `skuIds` | A booked service does not exist. | Проверьте идентификаторы услуг методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) ||
|#

#### Ошибка доступа {#access-denied}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Сделки с таким идентификатором нет или у пользователя нет права ее читать. Проверьте сделку методом [crm.deal.list](../../crm/deals/crm-deal-list.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.Add` не найден | Напишите имя метода в нижнем регистре: `booking.booking.add` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./booking-booking-update-rest-v3.md)
- [{#T}](../booking-availability-slots-rest-v3.md)
- [{#T}](./client/booking-booking-client-set-rest-v3.md)
- [{#T}](./index.md)
