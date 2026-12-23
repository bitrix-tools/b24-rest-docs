# Создать бронирование из листа ожидания v 3.0 booking.booking.createfromwaitlist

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

Метод `booking.booking.createfromwaitlist` переносит запись из листа ожидания в бронирование: создает бронирование и удаляет запись из листа. В бронирование переходят комментарий, клиенты и связанные объекты, например сделка.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **waitListId***
[`integer`](../../data-types.md) | Идентификатор записи в листе ожидания.

Идентификаторы записей можно получить методом [booking.waitlist.list](../waitlist/booking-waitlist-list-rest-v3.md) ||
|| **fields***
[`object`](../../data-types.md) | Ресурсы, время и услуги бронирования. [Описание параметра](#fields) ||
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
[`array`](../../data-types.md) | Идентификаторы ресурсов. Идентификаторы ресурсов можно получить методом [booking.resource.list](../resource/booking-resource-list-rest-v3.md) ||
|| **datePeriod***
[`object`](../../data-types.md) | Время бронирования. Нужны все четыре поля. [Описание объекта](./booking-booking-add-rest-v3.md#date-period) ||
|| **skuIds**
[`array`](../../data-types.md) | Идентификаторы услуг каталога. Список услуг можно получить методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) ||
|#

Если перенос не удался, запись остается в листе ожидания. После успешного переноса повторный вызов с тем же `waitListId` вернет ошибку [«Запись не найдена»](#not-found): запись уже перенесена.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.createfromwaitlist`

{% endnote %}

Примеры переносят запись в листе ожидания `597` в бронирование ресурса `99` на 14 января 2027 года с 10:00 до 11:00.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":597,"fields":{"resourceIds":[99],"datePeriod":{"from":"2027-01-14T10:00:00+03:00","to":"2027-01-14T11:00:00+03:00","timeZoneFrom":"Europe/Moscow","timeZoneTo":"Europe/Moscow"}},"allowOverbooking":false,"select":["id","name","resourceIds","datePeriod","source"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.createfromwaitlist
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":597,"fields":{"resourceIds":[99],"datePeriod":{"from":"2027-01-14T10:00:00+03:00","to":"2027-01-14T11:00:00+03:00","timeZoneFrom":"Europe/Moscow","timeZoneTo":"Europe/Moscow"}},"allowOverbooking":false,"select":["id","name","resourceIds","datePeriod","source"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.createfromwaitlist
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
        datePeriod: {
          from: string
          to: string
          timeZoneFrom: string
          timeZoneTo: string
        }
        name: string
        source: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.createfromwaitlist',
        params: {
          waitListId: 597,
          fields: {
            resourceIds: [99],
            datePeriod: {
              from: '2027-01-14T10:00:00+03:00',
              to: '2027-01-14T11:00:00+03:00',
              timeZoneFrom: 'Europe/Moscow',
              timeZoneTo: 'Europe/Moscow',
            },
          },
          allowOverbooking: false,
          select: ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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
      async function callBookingCreatefromwaitlist() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.createfromwaitlist',
            params: {
              waitListId: 597,
              fields: {
                resourceIds: [99],
                datePeriod: {
                  from: '2027-01-14T10:00:00+03:00',
                  to: '2027-01-14T11:00:00+03:00',
                  timeZoneFrom: 'Europe/Moscow',
                  timeZoneTo: 'Europe/Moscow',
                },
              },
              allowOverbooking: false,
              select: ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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

      document.addEventListener('DOMContentLoaded', callBookingCreatefromwaitlist)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.createfromwaitlist"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "waitListId": 597,
                "fields": {
                    "resourceIds": [99],
                    "datePeriod": {
                        "from": "2027-01-14T10:00:00+03:00",
                        "to": "2027-01-14T11:00:00+03:00",
                        "timeZoneFrom": "Europe/Moscow",
                        "timeZoneTo": "Europe/Moscow",
                    },
                },
                "allowOverbooking": False,
                "select": ["id", "name", "resourceIds", "datePeriod", "source"],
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
                'booking.booking.createfromwaitlist',
                [
                    'waitListId' => 597,
                    'fields' => [
                        'resourceIds' => [99],
                        'datePeriod' => [
                            'from' => '2027-01-14T10:00:00+03:00',
                            'to' => '2027-01-14T11:00:00+03:00',
                            'timeZoneFrom' => 'Europe/Moscow',
                            'timeZoneTo' => 'Europe/Moscow',
                        ],
                    ],
                    'allowOverbooking' => false,
                    'select' => ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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
        'booking.booking.createfromwaitlist',
        {
            waitListId: 597,
            fields: {
                resourceIds: [99],
                datePeriod: {
                    from: '2027-01-14T10:00:00+03:00',
                    to: '2027-01-14T11:00:00+03:00',
                    timeZoneFrom: 'Europe/Moscow',
                    timeZoneTo: 'Europe/Moscow',
                },
            },
            allowOverbooking: false,
            select: ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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
        'booking.booking.createfromwaitlist',
        [
            'waitListId' => 597,
            'fields' => [
                'resourceIds' => [99],
                'datePeriod' => [
                    'from' => '2027-01-14T10:00:00+03:00',
                    'to' => '2027-01-14T11:00:00+03:00',
                    'timeZoneFrom' => 'Europe/Moscow',
                    'timeZoneTo' => 'Europe/Moscow',
                ],
            ],
            'allowOverbooking' => false,
            'select' => ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.createfromwaitlist", b24.Params{
    	"waitListId":       597,
    	"fields":           b24.Params{
    		"resourceIds": []int{99},
    		"datePeriod":  b24.Params{
    			"from":         "2027-01-14T10:00:00+03:00",
    			"to":           "2027-01-14T11:00:00+03:00",
    			"timeZoneFrom": "Europe/Moscow",
    			"timeZoneTo":   "Europe/Moscow",
    		},
    	},
    	"allowOverbooking": false,
    	"select":           []string{"id", "name", "resourceIds", "datePeriod", "source"},
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.createfromwaitlist: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID          int      `json:"id"`
    	ResourceIDs []int    `json:"resourceIds"`
    	DatePeriod  struct {
    		From         string `json:"from"`
    		To           string `json:"to"`
    		TimeZoneFrom string `json:"timeZoneFrom"`
    		TimeZoneTo   string `json:"timeZoneTo"`
    	} `json:"datePeriod"`
    	Name        string   `json:"name"`
    	Source      string   `json:"source"`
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
        "waitListId": 597,
        "fields": {
            "resourceIds": [99],
            "datePeriod": {
                "from": "2027-01-14T10:00:00+03:00",
                "to": "2027-01-14T11:00:00+03:00",
                "timeZoneFrom": "Europe/Moscow",
                "timeZoneTo": "Europe/Moscow"
            }
        },
        "allowOverbooking": false,
        "select": ["id", "name", "resourceIds", "datePeriod", "source"]
    });
    let result: Value = client.call_json("booking.booking.createfromwaitlist", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 109,
            "resourceIds": [
                99
            ],
            "datePeriod": {
                "from": "2027-01-14T10:00:00+03:00",
                "to": "2027-01-14T11:00:00+03:00",
                "timeZoneFrom": "Europe/Moscow",
                "timeZoneTo": "Europe/Moscow"
            },
            "name": "",
            "source": "rest"
        }
    },
    "time": {
        "start": 1797328608.499976,
        "finish": 1797328608.905785,
        "duration": 0.4058091640472412,
        "processing": 0.3907811641693115,
        "date_start": "2026-12-15T12:56:48+03:00",
        "date_finish": "2026-12-15T12:56:48+03:00",
        "operating_reset_at": 1797329160,
        "operating": 0.39052796363830566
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
[`object`](../../data-types.md) | Созданное бронирование с полями из `select`. [Поля бронирования](./booking-booking-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `597` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | An object is required. | Передайте объект `fields` с `resourceIds` и `datePeriod` ||
|| `waitListId` | Обязательное поле `waitListId` не указано | Передайте `waitListId` ||
|| `datePeriod.from` | An ISO 8601 moment with an offset is required. | Передайте время со смещением, например `2027-01-13T10:00:00+03:00` ||
|| `timeZoneFrom` | The timezone offset must match the moment. | Передайте смещение, которое соответствует часовому поясу на эту дату ||
|| `timeZoneFrom` | An IANA timezone is required. | Передайте в `datePeriod` все четыре поля ||
|| `datePeriod` | The end must be after the start. | Передайте `to` позже `from` ||
|| `resourceIds` | A list of positive integer identifiers is required. | Передайте непустой массив идентификаторов ресурсов ||
|#

#### Пересечение с другим бронированием {#overlap}

Код ошибки: `BOOKING_1026`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `1026` | Booking overlaps with an existing booking. | Выберите свободное время методом [booking.availability.slots](../booking-availability-slots-rest-v3.md) или передайте `allowOverbooking: true`, если ресурс разрешает пересечения. Пересекающиеся бронирования перечислены в `error.data.intersections` ||
|#

#### Запись не найдена {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `597` не найдена | Записи с таким `waitListId` нет или она уже перенесена. Проверьте идентификатор методом [booking.waitlist.list](../waitlist/booking-waitlist-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.Createfromwaitlist` не найден | Напишите имя метода в нижнем регистре: `booking.booking.createfromwaitlist` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](../waitlist/booking-waitlist-createfrombooking-rest-v3.md)
- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](../waitlist/booking-waitlist-list-rest-v3.md)
- [{#T}](./index.md)
