# Получить список бронирований v 3.0 booking.booking.list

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

Метод `booking.booking.list` возвращает список бронирований онлайн-записи. Отобрать бронирования можно по ресурсам, времени, клиентам, связанной сделке и полям бронирования.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть для каждого бронирования, например `["id", "name", "dateFrom"]`. [Поля бронирования](./booking-booking-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|| **filter**
[`array`](../../data-types.md) | Условия отбора в формате REST 3.0. [Описание параметра](#filter) ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. [Описание параметра](#order).

По умолчанию: по возрастанию `id` ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination).

Если параметр не передан, метод возвращает первые 50 бронирований ||
|| **count**
[`boolean`](../../data-types.md) | Нужно ли вернуть общее количество бронирований `total`.

Возможные значения:

- `true` — ответ содержит `total`
- `false` — ответ без `total`

По умолчанию: `true` ||
|| **resourceIds**
[`array`](../../data-types.md) | Идентификаторы ресурсов. Метод вернет бронирования хотя бы одного из них. Пустой массив не ограничивает выборку. Идентификаторы ресурсов можно получить методом [booking.resource.list](../resource/booking-resource-list-rest-v3.md) ||
|| **withinFrom**
[`datetime`](../../data-types.md) | Начало интервала в формате ISO 8601 со смещением. Без `withinTo` метод вернет бронирования, которые начинаются с этого момента. С `withinTo` — бронирования, которые пересекаются с интервалом ||
|| **withinTo**
[`datetime`](../../data-types.md) | Конец интервала в формате ISO 8601 со смещением. Передается вместе с `withinFrom` ||
|| **createdFrom**
[`datetime`](../../data-types.md) | Бронирования, созданные в этот момент или позже. Формат ISO 8601 со смещением ||
|| **createdTo**
[`datetime`](../../data-types.md) | Бронирования, созданные раньше этого момента. Формат ISO 8601 со смещением ||
|| **updatedFrom**
[`datetime`](../../data-types.md) | Бронирования, измененные в этот момент или позже. Формат ISO 8601 со смещением ||
|| **updatedTo**
[`datetime`](../../data-types.md) | Бронирования, измененные раньше этого момента. Формат ISO 8601 со смещением ||
|| **clients**
[`array`](../../data-types.md) | Клиенты в формате `[{"id": 5049, "type": {"module": "crm", "code": "CONTACT"}}]`. Клиенты одного типа метод соединяет логикой ИЛИ, разных типов — логикой И. Пустой массив не ограничивает выборку ||
|| **externalData**
[`object`](../../data-types.md) | Связанный объект в формате `{"moduleId": "crm", "entityTypeId": "DEAL", "value": "10207"}`. Метод вернет бронирования, связанные с ним. Для сделки нужно право на ее чтение ||
|#

### Параметр filter {#filter}

Фильтр — массив условий. Метод соединяет условия массива логикой И. Условие записывается в формате `["поле", "оператор", значение]`, например `["dateFrom", ">=", "2027-01-13T00:00:00+03:00"]`.

Фильтровать можно по полям `id`, `name`, `visitStatus`, `isConfirmed`, `source`, `createdBy`, `dateFrom` и `dateTo`. Операторы `=`, `!=`, `>`, `>=`, `<`, `<=`, `in` и `between` описаны в [обзоре REST 3.0](../../rest-v3.md#operators). Оператора `like` нет: искать по части названия нельзя. Значения дат передавайте в формате ISO 8601 со смещением.

Чтобы соединить условия логикой ИЛИ, передайте группу — объект с ключами `type` со значением `filter`, `logic` со значением `or` и `conditions` — массивом условий:

```json
{
    "filter": [
        {
            "type": "filter",
            "logic": "or",
            "conditions": [
                ["id", "=", 1],
                ["id", "=", 5]
            ]
        }
    ]
}
```

### Параметр order {#order}

Объект, где ключ — имя поля, а значение — направление сортировки:

- `ASC` — по возрастанию
- `DESC` — по убыванию

Сортировать можно по полям `id`, `dateFrom` и `dateTo`. Если в `order` нет `id`, метод добавляет сортировку по возрастанию `id`. Сортировка по другому полю вызывает ошибку валидации.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Количество бронирований на странице. Ноль вызывает [ошибку](#pagination-error).

По умолчанию: `50` ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit` ||
|| **offset**
[`integer`](../../data-types.md) | Количество бронирований, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Дополнительные параметры `resourceIds`, `withinFrom`, `createdFrom`, `clients` и другие метод соединяет с `filter` логикой И.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.booking.list`

{% endnote %}

Примеры получают бронирования ресурса `99`, которые пересекаются с 13 января 2027 года, и сортируют их по времени начала.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceIds":[99],"withinFrom":"2027-01-13T00:00:00+03:00","withinTo":"2027-01-14T00:00:00+03:00","select":["id","name","dateFrom","dateTo","isConfirmed"],"order":{"dateFrom":"ASC"},"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceIds":[99],"withinFrom":"2027-01-13T00:00:00+03:00","withinTo":"2027-01-14T00:00:00+03:00","select":["id","name","dateFrom","dateTo","isConfirmed"],"order":{"dateFrom":"ASC"},"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        id: number
        name: string
        isConfirmed: boolean
        dateFrom: string
        dateTo: string
      }>
      total?: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.list',
        params: {
          resourceIds: [99],
          withinFrom: '2027-01-13T00:00:00+03:00',
          withinTo: '2027-01-14T00:00:00+03:00',
          select: ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
          order: {
            dateFrom: 'ASC',
          },
          pagination: {
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { items, total } = response.getData()!.result
        console.info(items, total)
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
      async function callBookingList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.list',
            params: {
              resourceIds: [99],
              withinFrom: '2027-01-13T00:00:00+03:00',
              withinTo: '2027-01-14T00:00:00+03:00',
              select: ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
              order: {
                dateFrom: 'ASC',
              },
              pagination: {
                limit: 20,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { items, total } = response.getData().result
          console.info(items, total)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callBookingList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "resourceIds": [99],
                "withinFrom": "2027-01-13T00:00:00+03:00",
                "withinTo": "2027-01-14T00:00:00+03:00",
                "select": ["id", "name", "dateFrom", "dateTo", "isConfirmed"],
                "order": {
                    "dateFrom": "ASC",
                },
                "pagination": {
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        print(response["result"]["items"])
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
                'booking.booking.list',
                [
                    'resourceIds' => [99],
                    'withinFrom' => '2027-01-13T00:00:00+03:00',
                    'withinTo' => '2027-01-14T00:00:00+03:00',
                    'select' => ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
                    'order' => [
                        'dateFrom' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 20,
                    ],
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
        'booking.booking.list',
        {
            resourceIds: [99],
            withinFrom: '2027-01-13T00:00:00+03:00',
            withinTo: '2027-01-14T00:00:00+03:00',
            select: ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
            order: {
                dateFrom: 'ASC',
            },
            pagination: {
                limit: 20,
            },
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
        'booking.booking.list',
        [
            'resourceIds' => [99],
            'withinFrom' => '2027-01-13T00:00:00+03:00',
            'withinTo' => '2027-01-14T00:00:00+03:00',
            'select' => ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
            'order' => [
                'dateFrom' => 'ASC',
            ],
            'pagination' => [
                'limit' => 20,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.list", b24.Params{
    	"resourceIds": []int{99},
    	"withinFrom":  "2027-01-13T00:00:00+03:00",
    	"withinTo":    "2027-01-14T00:00:00+03:00",
    	"select":      []string{"id", "name", "dateFrom", "dateTo", "isConfirmed"},
    	"order":       b24.Params{
    		"dateFrom": "ASC",
    	},
    	"pagination":  b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.booking.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID          int    `json:"id"`
    	Name        string `json:"name"`
    	IsConfirmed bool   `json:"isConfirmed"`
    	DateFrom    string `json:"dateFrom"`
    	DateTo      string `json:"dateTo"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Printf("%+v\n", it)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "resourceIds": [99],
        "withinFrom": "2027-01-13T00:00:00+03:00",
        "withinTo": "2027-01-14T00:00:00+03:00",
        "select": ["id", "name", "dateFrom", "dateTo", "isConfirmed"],
        "order": {"dateFrom": "ASC"},
        "pagination": {"limit": 20}
    });
    let result: Value = client.call_json("booking.booking.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "total": 1,
        "items": [
            {
                "id": 105,
                "name": "W-test v3 Консультация",
                "isConfirmed": false,
                "dateFrom": "2027-01-13T10:00:00+03:00",
                "dateTo": "2027-01-13T11:00:00+03:00"
            }
        ]
    },
    "time": {
        "start": 1797328528.462567,
        "finish": 1797328528.487789,
        "duration": 0.025221824645996094,
        "processing": 0.010570049285888672,
        "date_start": "2026-12-15T12:55:28+03:00",
        "date_finish": "2026-12-15T12:55:28+03:00",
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
|| **result.items**
[`array`](../../data-types.md) | Массив бронирований. [Поля бронирования](./booking-booking-get-rest-v3.md#item) ||
|| **result.total**
[`integer`](../../data-types.md) | Количество бронирований, которые подходят под условия, без учета `pagination`. Нет в ответе, если передан `count: false` ||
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
                "message": "An ISO 8601 moment with an offset is required.",
                "field": "createdFrom"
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
|| `name` | В DTO `BookingDto` в поле `name` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по полям из описания параметра [order](#order) ||
|| `description` | В DTO `BookingDto` в поле `description` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям из описания параметра [filter](#filter) ||
|| `count` | A boolean is required. | Передайте `count` значением `true` или `false` ||
|| `createdFrom` | An ISO 8601 moment with an offset is required. | Передайте время со смещением, например `2026-12-15T00:00:00+03:00` ||
|| `withinTo` | The interval must have an end after its start. | Передайте `withinFrom` вместе с `withinTo`: `withinTo` позже `withinFrom` ||
|#

#### Ошибка постраничной навигации {#pagination-error}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте `limit` больше нуля и неотрицательный `offset` ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `BookingDto` | Проверьте имена в `select` по [таблице полей](./booking-booking-get-rest-v3.md#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.booking.List` не найден | Напишите имя метода в нижнем регистре: `booking.booking.list` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./booking-booking-add-rest-v3.md)
- [{#T}](./booking-booking-field-list-rest-v3.md)
- [{#T}](./index.md)
