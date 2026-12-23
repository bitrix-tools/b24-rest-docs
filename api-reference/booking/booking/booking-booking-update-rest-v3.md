# Изменить бронирование v 3.0 booking.booking.update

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

Метод `booking.booking.update` изменяет бронирование онлайн-записи: время, ресурсы, название, статус визита, подтверждение и услуги. Поля, которые не переданы, сохраняют прежние значения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор бронирования.

Идентификаторы бронирований можно получить методом [booking.booking.list](./booking-booking-list-rest-v3.md) ||
|| **fields***
[`object`](../../data-types.md) | Новые значения полей. [Описание параметра](#fields) ||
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
|| **resourceIds**
[`array`](../../data-types.md) | Идентификаторы ресурсов. Заменяют прежний список ||
|| **datePeriod**
[`object`](../../data-types.md) | Новое время бронирования. Нужны все четыре поля. [Описание объекта](./booking-booking-add-rest-v3.md#date-period) ||
|| **name**
[`string`](../../data-types.md) | Название бронирования ||
|| **description**
[`string`](../../data-types.md) | Описание бронирования ||
|| **visitStatus**
[`string`](../../data-types.md) | Статус визита клиента.

Возможные значения:

- `unknown` — статус визита не указан
- `visited` — клиент пришел
- `notVisited` — клиент не пришел ||
|| **isConfirmed**
[`boolean`](../../data-types.md) | Подтверждено ли бронирование.

Возможные значения:

- `true` — подтверждено
- `false` — не подтверждено ||
|| **skuIds**
[`array`](../../data-types.md) | Идентификаторы услуг каталога. Заменяют прежний список, пустой массив `[]` убирает все услуги ||
|#

Клиентов и связанные объекты метод не меняет. Для них есть методы [booking.booking.client.set](./client/booking-booking-client-set-rest-v3.md) и [booking.booking.externaldata.set](./external-data/booking-booking-externaldata-set-rest-v3.md). Поля `source`, `createdBy` и другие поля только для чтения передать нельзя. Параметр `filter` метод не поддерживает.

У занятия группы онлайн-записи нельзя изменить `visitStatus` и `isConfirmed` этим методом: в ответ придут ошибки [BOOKING_GROUP_BOOKING_VISIT_REQUIRES_GROUP_API](#group-visit) и [BOOKING_1019](#booking-1019).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.update`

{% endnote %}

Примеры переносят бронирование `105` на 14:00–15:00, подтверждают его и отмечают, что клиент пришел.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105,"fields":{"datePeriod":{"from":"2027-01-13T14:00:00+03:00","to":"2027-01-13T15:00:00+03:00","timeZoneFrom":"Europe/Moscow","timeZoneTo":"Europe/Moscow"},"isConfirmed":true,"visitStatus":"visited"},"allowOverbooking":false,"select":["id","datePeriod","isConfirmed","visitStatus"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105,"fields":{"datePeriod":{"from":"2027-01-13T14:00:00+03:00","to":"2027-01-13T15:00:00+03:00","timeZoneFrom":"Europe/Moscow","timeZoneTo":"Europe/Moscow"},"isConfirmed":true,"visitStatus":"visited"},"allowOverbooking":false,"select":["id","datePeriod","isConfirmed","visitStatus"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        datePeriod: {
          from: string
          to: string
          timeZoneFrom: string
          timeZoneTo: string
        }
        visitStatus: string
        isConfirmed: boolean
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.update',
        params: {
          id: 105,
          fields: {
            datePeriod: {
              from: '2027-01-13T14:00:00+03:00',
              to: '2027-01-13T15:00:00+03:00',
              timeZoneFrom: 'Europe/Moscow',
              timeZoneTo: 'Europe/Moscow',
            },
            isConfirmed: true,
            visitStatus: 'visited',
          },
          allowOverbooking: false,
          select: ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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
      async function callBookingUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.update',
            params: {
              id: 105,
              fields: {
                datePeriod: {
                  from: '2027-01-13T14:00:00+03:00',
                  to: '2027-01-13T15:00:00+03:00',
                  timeZoneFrom: 'Europe/Moscow',
                  timeZoneTo: 'Europe/Moscow',
                },
                isConfirmed: true,
                visitStatus: 'visited',
              },
              allowOverbooking: false,
              select: ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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

      document.addEventListener('DOMContentLoaded', callBookingUpdate)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 105,
                "fields": {
                    "datePeriod": {
                        "from": "2027-01-13T14:00:00+03:00",
                        "to": "2027-01-13T15:00:00+03:00",
                        "timeZoneFrom": "Europe/Moscow",
                        "timeZoneTo": "Europe/Moscow",
                    },
                    "isConfirmed": True,
                    "visitStatus": "visited",
                },
                "allowOverbooking": False,
                "select": ["id", "datePeriod", "isConfirmed", "visitStatus"],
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
                'booking.booking.update',
                [
                    'id' => 105,
                    'fields' => [
                        'datePeriod' => [
                            'from' => '2027-01-13T14:00:00+03:00',
                            'to' => '2027-01-13T15:00:00+03:00',
                            'timeZoneFrom' => 'Europe/Moscow',
                            'timeZoneTo' => 'Europe/Moscow',
                        ],
                        'isConfirmed' => true,
                        'visitStatus' => 'visited',
                    ],
                    'allowOverbooking' => false,
                    'select' => ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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
        'booking.booking.update',
        {
            id: 105,
            fields: {
                datePeriod: {
                    from: '2027-01-13T14:00:00+03:00',
                    to: '2027-01-13T15:00:00+03:00',
                    timeZoneFrom: 'Europe/Moscow',
                    timeZoneTo: 'Europe/Moscow',
                },
                isConfirmed: true,
                visitStatus: 'visited',
            },
            allowOverbooking: false,
            select: ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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
        'booking.booking.update',
        [
            'id' => 105,
            'fields' => [
                'datePeriod' => [
                    'from' => '2027-01-13T14:00:00+03:00',
                    'to' => '2027-01-13T15:00:00+03:00',
                    'timeZoneFrom' => 'Europe/Moscow',
                    'timeZoneTo' => 'Europe/Moscow',
                ],
                'isConfirmed' => true,
                'visitStatus' => 'visited',
            ],
            'allowOverbooking' => false,
            'select' => ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.update", b24.Params{
    	"id":               105,
    	"fields":           b24.Params{
    		"datePeriod":  b24.Params{
    			"from":         "2027-01-13T14:00:00+03:00",
    			"to":           "2027-01-13T15:00:00+03:00",
    			"timeZoneFrom": "Europe/Moscow",
    			"timeZoneTo":   "Europe/Moscow",
    		},
    		"isConfirmed": true,
    		"visitStatus": "visited",
    	},
    	"allowOverbooking": false,
    	"select":           []string{"id", "datePeriod", "isConfirmed", "visitStatus"},
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.update: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID          int      `json:"id"`
    	DatePeriod  struct {
    		From         string `json:"from"`
    		To           string `json:"to"`
    		TimeZoneFrom string `json:"timeZoneFrom"`
    		TimeZoneTo   string `json:"timeZoneTo"`
    	} `json:"datePeriod"`
    	VisitStatus string   `json:"visitStatus"`
    	IsConfirmed bool     `json:"isConfirmed"`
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
        "id": 105,
        "fields": {
            "datePeriod": {
                "from": "2027-01-13T14:00:00+03:00",
                "to": "2027-01-13T15:00:00+03:00",
                "timeZoneFrom": "Europe/Moscow",
                "timeZoneTo": "Europe/Moscow"
            },
            "isConfirmed": true,
            "visitStatus": "visited"
        },
        "allowOverbooking": false,
        "select": ["id", "datePeriod", "isConfirmed", "visitStatus"]
    });
    let result: Value = client.call_json("booking.booking.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 105,
            "datePeriod": {
                "from": "2027-01-13T14:00:00+03:00",
                "to": "2027-01-13T15:00:00+03:00",
                "timeZoneFrom": "Europe/Moscow",
                "timeZoneTo": "Europe/Moscow"
            },
            "visitStatus": "visited",
            "isConfirmed": true
        }
    },
    "time": {
        "start": 1797328546.550009,
        "finish": 1797328546.72075,
        "duration": 0.17074108123779297,
        "processing": 0.15726208686828613,
        "date_start": "2026-12-15T12:55:46+03:00",
        "date_finish": "2026-12-15T12:55:46+03:00",
        "operating_reset_at": 1797329100,
        "operating": 0.15700197219848633
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../data-types.md) | Бронирование после изменения с полями из `select`. [Поля бронирования](./booking-booking-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "A JSON boolean is required.",
                "field": "isConfirmed"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не заполнено значение хотя бы одного обязательного поля: id, filter | Передайте `id` ||
|| `id` | A positive integer identifier is required. | Передайте `id` положительным целым числом ||
|| `filter` | Filtering is not supported for this action. | Уберите `filter` из запроса: метод работает с одним объектом по `id` ||
|| `fields` | Unsupported field. | Уберите из `fields` поле только для чтения, например `source` ||
|| `isConfirmed` | A JSON boolean is required. | Передайте `true` или `false` ||
|| `datePeriod.from` | An ISO 8601 moment with an offset is required. | Передайте время со смещением, например `2027-01-13T10:00:00+03:00` ||
|| `timeZoneFrom` | The timezone offset must match the moment. | Передайте смещение, которое соответствует часовому поясу на эту дату ||
|| `timeZoneFrom` | An IANA timezone is required. | Передайте в `datePeriod` все четыре поля ||
|| `datePeriod` | The end must be after the start. | Передайте `to` позже `from` ||
|| `resourceIds` | A list of positive integer identifiers is required. | Передайте непустой массив идентификаторов ресурсов ||
|| `visitStatus` | Unknown visit status. | Передайте `unknown`, `visited` или `notVisited` ||
|| `name` | A string is required. | Передайте строку. Для пустого названия передайте `""`, а не `null` ||
|#

#### Пересечение с другим бронированием {#overlap}

Код ошибки: `BOOKING_1026`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `1026` | Booking overlaps with an existing booking. | Выберите свободное время методом [booking.availability.slots](../booking-availability-slots-rest-v3.md) или передайте `allowOverbooking: true`, если ресурс разрешает пересечения. Пересекающиеся бронирования перечислены в `error.data.intersections` ||
|#

#### Ресурс не найден или действие для группы {#booking-1019}

Код ошибки: `BOOKING_1019`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `1019` | Booking operation failed. | Ресурса с таким идентификатором нет или подтверждение занятия группы меняют не этим методом. Проверьте `resourceIds` методом [booking.resource.list](../resource/booking-resource-list-rest-v3.md) ||
|#

#### Статус визита занятия группы {#group-visit}

Код ошибки: `BOOKING_GROUP_BOOKING_VISIT_REQUIRES_GROUP_API`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `GROUP_BOOKING_VISIT_REQUIRES_GROUP_API` | Booking operation failed. | Статус визита у занятия группы этим методом не меняют ||
|#

#### Услуга не найдена

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **422**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `skuIds` | A booked service does not exist. | Проверьте идентификаторы услуг методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) ||
|#

#### Бронирование не найдено {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Бронирования с таким `id` нет или оно удалено. Проверьте идентификатор методом [booking.booking.list](./booking-booking-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.Update` не найден | Напишите имя метода в нижнем регистре: `booking.booking.update` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./booking-booking-add-rest-v3.md)
- [{#T}](./client/booking-booking-client-set-rest-v3.md)
- [{#T}](./external-data/booking-booking-externaldata-set-rest-v3.md)
- [{#T}](./index.md)
