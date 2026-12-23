# Получить бронирование по id v 3.0 booking.booking.get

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

Метод `booking.booking.get` возвращает бронирование онлайн-записи по идентификатору: ресурсы, время, статусы, услуги и источник.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор бронирования.

Идентификаторы бронирований можно получить методом [booking.booking.list](./booking-booking-list-rest-v3.md) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть, например `["id", "name", "datePeriod.from"]`. Из `datePeriod` и `skus` можно выбрать часть полей через точку. [Поля бронирования](#item).

По умолчанию метод возвращает все поля ||
|#

Клиентов и связанные объекты, например сделку, метод не возвращает. Их возвращают методы [booking.booking.client.list](./client/booking-booking-client-list-rest-v3.md) и [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.get`

{% endnote %}

Примеры получают бронирование `105`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.get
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
        visitStatus: string
        isConfirmed: boolean
        dateFrom: string
        dateTo: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.get',
        params: {
          id: 105,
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
      async function callBookingGet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.get',
            params: {
              id: 105,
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

      document.addEventListener('DOMContentLoaded', callBookingGet)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 105,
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
                'booking.booking.get',
                [
                    'id' => 105,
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
        'booking.booking.get',
        {
            id: 105,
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
        'booking.booking.get',
        [
            'id' => 105,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.get", b24.Params{
    	"id": 105,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.booking.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID          int    `json:"id"`
    	ResourceIDs []int  `json:"resourceIds"`
    	Name        string `json:"name"`
    	VisitStatus string `json:"visitStatus"`
    	IsConfirmed bool   `json:"isConfirmed"`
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
    let params = json!({"id": 105});
    let result: Value = client.call_json("booking.booking.get", &params).await?;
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
        "start": 1797328526.745325,
        "finish": 1797328526.809279,
        "duration": 0.06395387649536133,
        "processing": 0.045104026794433594,
        "date_start": "2026-12-15T12:55:26+03:00",
        "date_finish": "2026-12-15T12:55:26+03:00",
        "operating_reset_at": 1797329100,
        "operating": 0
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
[`object`](../../data-types.md) | Бронирование. [Поля бронирования](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля бронирования {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор бронирования ||
|| **resourceIds**
[`array`](../../data-types.md) | Идентификаторы ресурсов, которые забронированы. Первый в списке — основной ресурс ||
|| **datePeriod**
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
- `notVisited` — клиент не пришел ||
|| **isConfirmed**
[`boolean`](../../data-types.md) | Подтверждено ли бронирование.

Возможные значения:

- `true` — подтверждено
- `false` — не подтверждено ||
|| **skuIds**
[`array`](../../data-types.md) | Идентификаторы забронированных услуг каталога ||
|| **skus**
[`array`](../../data-types.md) | Забронированные услуги: `id`, название `name`, цена `price` и валюта `currencyId`. Без права на чтение каталога массив пустой ||
|| **source**
[`string`](../../data-types.md) | Откуда создано бронирование.

Возможные значения:

- `internal` — в интерфейсе Битрикс24
- `crm_form` — из CRM-формы
- `yandex` — из Яндекса
- `rest` — через REST
- `mcp_tools` — через MCP-сервер ||
|| **createdBy**
[`integer`](../../data-types.md) | Идентификатор пользователя, который создал бронирование ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата и время последнего изменения в формате ISO 8601 ||
|| **dateFrom**
[`datetime`](../../data-types.md) | Начало бронирования в формате ISO 8601. Совпадает с `datePeriod.from`, по полю можно фильтровать и сортировать ||
|| **dateTo**
[`datetime`](../../data-types.md) | Конец бронирования в формате ISO 8601. Совпадает с `datePeriod.to`, по полю можно фильтровать и сортировать ||
|#

#### Объект datePeriod {#date-period}

#|
|| **Название**
`тип` | **Описание** ||
|| **from**
[`datetime`](../../data-types.md) | Начало бронирования в формате ISO 8601 с секундами и смещением, например `2027-01-13T10:00:00+03:00` ||
|| **to**
[`datetime`](../../data-types.md) | Конец бронирования в том же формате. Позже `from` ||
|| **timeZoneFrom**
[`string`](../../data-types.md) | Часовой пояс начала в формате IANA, например `Europe/Moscow`. Смещение в `from` должно ему соответствовать ||
|| **timeZoneTo**
[`string`](../../data-types.md) | Часовой пояс конца в формате IANA. Смещение в `to` должно ему соответствовать ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `99999999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` ||
|| `id` | A positive integer identifier is required. | Передайте `id` положительным целым числом ||
|#

#### Бронирование не найдено {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Бронирования с таким `id` нет или оно удалено. Проверьте идентификатор методом [booking.booking.list](./booking-booking-list-rest-v3.md) ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `BookingDto` | Проверьте имена в `select` по [таблице полей](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.Get` не найден | Напишите имя метода в нижнем регистре: `booking.booking.get` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-booking-list-rest-v3.md)
- [{#T}](./booking-booking-update-rest-v3.md)
- [{#T}](./client/booking-booking-client-list-rest-v3.md)
- [{#T}](./index.md)
