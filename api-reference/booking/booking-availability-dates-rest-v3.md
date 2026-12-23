# Найти даты со свободным временем v 3.0 booking.availability.dates

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../rest-v3.md).

{% endnote %}

Метод `booking.availability.dates` возвращает даты, на которые у выбранных ресурсов или у ресурсов с выбранными услугами есть свободное время для записи. Период поиска — до 62 дней.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **dateFrom***
[`string`](../data-types.md) | Начало периода в формате `Y-m-d` ||
|| **dateTo***
[`string`](../data-types.md) | Конец периода в формате `Y-m-d`. Период включает обе даты ||
|| **timezone***
[`string`](../data-types.md) | Часовой пояс в формате IANA, например `Europe/Moscow`. В нем метод считает даты периода ||
|| **resourceIds**
[`array`](../data-types.md) | Идентификаторы ресурсов — от 1 до 50 положительных чисел. Время подходит, если в этот момент свободны все перечисленные ресурсы.

Передайте `resourceIds` или `skuIds`, но не оба параметра. Идентификаторы ресурсов можно получить методом [booking.resource.list](./resource/booking-resource-list-rest-v3.md) ||
|| **skuIds**
[`array`](../data-types.md) | Идентификаторы услуг каталога — от 1 до 50 положительных чисел. Метод ищет время отдельно у каждого ресурса, который оказывает все перечисленные услуги. Список услуг можно получить методом [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md) ||
|#

Параметр `rescheduleBookingId` метод не принимает. Свободное время на конкретные даты возвращает метод [booking.availability.slots](./booking-availability-slots-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.availability.dates`

{% endnote %}

Примеры получают даты января 2027 года, на которые у ресурса `99` есть свободное время.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2027-01-01","dateTo":"2027-01-31","timezone":"Europe/Moscow","resourceIds":[99]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.availability.dates
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2027-01-01","dateTo":"2027-01-31","timezone":"Europe/Moscow","resourceIds":[99],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.availability.dates
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        dates: string[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.availability.dates',
        params: {
          dateFrom: '2027-01-01',
          dateTo: '2027-01-31',
          timezone: 'Europe/Moscow',
          resourceIds: [99],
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
      async function callAvailabilityDates() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.availability.dates',
            params: {
              dateFrom: '2027-01-01',
              dateTo: '2027-01-31',
              timezone: 'Europe/Moscow',
              resourceIds: [99],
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

      document.addEventListener('DOMContentLoaded', callAvailabilityDates)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.availability.dates"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "dateFrom": "2027-01-01",
                "dateTo": "2027-01-31",
                "timezone": "Europe/Moscow",
                "resourceIds": [99],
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
                'booking.availability.dates',
                [
                    'dateFrom' => '2027-01-01',
                    'dateTo' => '2027-01-31',
                    'timezone' => 'Europe/Moscow',
                    'resourceIds' => [99],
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
        'booking.availability.dates',
        {
            dateFrom: '2027-01-01',
            dateTo: '2027-01-31',
            timezone: 'Europe/Moscow',
            resourceIds: [99],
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
        'booking.availability.dates',
        [
            'dateFrom' => '2027-01-01',
            'dateTo' => '2027-01-31',
            'timezone' => 'Europe/Moscow',
            'resourceIds' => [99],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.availability.dates", b24.Params{
    	"dateFrom":    "2027-01-01",
    	"dateTo":      "2027-01-31",
    	"timezone":    "Europe/Moscow",
    	"resourceIds": []int{99},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.availability.dates: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	Dates []string `json:"dates"`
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
        "dateFrom": "2027-01-01",
        "dateTo": "2027-01-31",
        "timezone": "Europe/Moscow",
        "resourceIds": [99]
    });
    let result: Value = client.call_json("booking.availability.dates", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "dates": [
                "2027-01-01",
                "2027-01-04",
                "2027-01-05",
                "2027-01-06",
                "2027-01-07",
                "2027-01-08",
                "2027-01-11",
                "2027-01-12",
                "2027-01-13",
                "2027-01-14",
                "2027-01-15",
                "2027-01-18",
                "2027-01-19",
                "2027-01-20",
                "2027-01-21",
                "2027-01-22",
                "2027-01-25",
                "2027-01-26",
                "2027-01-27",
                "2027-01-28",
                "2027-01-29"
            ]
        }
    },
    "time": {
        "start": 1797328480.642698,
        "finish": 1797328480.678621,
        "duration": 0.035923004150390625,
        "processing": 0.021962881088256836,
        "date_start": "2026-12-15T12:54:40+03:00",
        "date_finish": "2026-12-15T12:54:40+03:00",
        "operating_reset_at": 1797329040,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../data-types.md) | Объект с результатом поиска ||
|| **result.item.dates**
[`array`](../data-types.md) | Даты в формате `Y-m-d` в часовом поясе из запроса ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "The period exceeds 62 calendar days.",
                "field": "dateTo"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `dateTo` | The period exceeds 62 calendar days. | Сократите период до 62 дней ||
|| `resourceIds` | Exactly one of resourceIds or skuIds is required. | Передайте один из параметров: `resourceIds` или `skuIds` ||
|| `resourceIds` | Positive integer identifiers are required. | Передайте идентификаторы числами, а не строками ||
|| `resourceIds` | Every resource must exist and be readable. | Проверьте идентификаторы методом [booking.resource.list](./resource/booking-resource-list-rest-v3.md) ||
|| `skuIds` | Every service must exist. | Проверьте идентификаторы услуг методом [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md) ||
|| `timezone` | A valid timezone identifier is required. | Передайте часовой пояс в формате IANA, например `Europe/Moscow` ||
|| `rescheduleBookingId` | Unsupported request parameter. | Уберите `rescheduleBookingId` из запроса: метод его не поддерживает ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.availability.Dates` не найден | Напишите имя метода в нижнем регистре: `booking.availability.dates` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-availability-slots-rest-v3.md)
- [{#T}](./resource/slots/booking-resource-dateslots-list-rest-v3.md)
- [{#T}](./index.md)
