# Получить список типов ресурсов v 3.0 booking.resourcetype.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `booking.resourcetype.list` возвращает список типов ресурсов онлайн-записи с фильтром, поиском по названию, сортировкой и постраничной навигацией.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть для каждого типа ресурса, например `["id", "name", "code"]`. [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|| **filter**
[`array`](../../../data-types.md) | Условия отбора в формате REST 3.0. [Описание параметра](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. [Описание параметра](#order).

По умолчанию: по возрастанию `id` ||
|| **pagination**
[`object`](../../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination).

Если параметр не передан, метод возвращает первые 50 типов ресурсов ||
|| **count**
[`boolean`](../../../data-types.md) | Нужно ли вернуть общее количество типов ресурсов `total`.

Возможные значения:

- `true` — ответ содержит `total`
- `false` — ответ без `total`

По умолчанию: `true` ||
|| **searchQuery**
[`string`](../../../data-types.md) | Строка поиска по названию типа. Символы `%` и `_` метод ищет как обычные символы ||
|| **moduleId**
[`string`](../../../data-types.md) | Модуль, которому принадлежит тип. Типы онлайн-записи принадлежат модулю `booking`. Для модуля, у которого нет типов, метод вернет пустой список ||
|#

### Параметр filter {#filter}

Фильтр — массив условий. Метод соединяет условия массива логикой И. Условие записывается в формате `["поле", "оператор", значение]`, например `["code", "=", "room"]`.

Фильтровать можно по полям `id`, `name` и `code`. Операторы `=`, `!=`, `>`, `>=`, `<`, `<=`, `in` и `between` описаны в [обзоре REST 3.0](../../../rest-v3.md#operators). Оператора `like` нет: искать по части названия нельзя.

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

Сортировать можно по полям `id`, `name` и `code`. Если в `order` нет `id`, метод добавляет сортировку по возрастанию `id`. Сортировка по другому полю вызывает ошибку валидации.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество типов ресурсов на странице. Ноль вызывает [ошибку](#pagination-error).

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit` ||
|| **offset**
[`integer`](../../../data-types.md) | Количество типов ресурсов, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resourcetype.list`

{% endnote %}

Примеры ищут типы, в названии которых есть «W-test v3», и сортируют их по убыванию `id`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"searchQuery":"W-test v3","select":["id","name","code"],"order":{"id":"DESC"},"pagination":{"limit":10}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resourcetype.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"searchQuery":"W-test v3","select":["id","name","code"],"order":{"id":"DESC"},"pagination":{"limit":10},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resourcetype.list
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
        code: string
      }>
      total?: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resourcetype.list',
        params: {
          searchQuery: 'W-test v3',
          select: ['id', 'name', 'code'],
          order: {
            id: 'DESC',
          },
          pagination: {
            limit: 10,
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
      async function callResourcetypeList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resourcetype.list',
            params: {
              searchQuery: 'W-test v3',
              select: ['id', 'name', 'code'],
              order: {
                id: 'DESC',
              },
              pagination: {
                limit: 10,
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

      document.addEventListener('DOMContentLoaded', callResourcetypeList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resourcetype.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "searchQuery": "W-test v3",
                "select": ["id", "name", "code"],
                "order": {
                    "id": "DESC",
                },
                "pagination": {
                    "limit": 10,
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
                'booking.resourcetype.list',
                [
                    'searchQuery' => 'W-test v3',
                    'select' => ['id', 'name', 'code'],
                    'order' => [
                        'id' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 10,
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
        'booking.resourcetype.list',
        {
            searchQuery: 'W-test v3',
            select: ['id', 'name', 'code'],
            order: {
                id: 'DESC',
            },
            pagination: {
                limit: 10,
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
        'booking.resourcetype.list',
        [
            'searchQuery' => 'W-test v3',
            'select' => ['id', 'name', 'code'],
            'order' => [
                'id' => 'DESC',
            ],
            'pagination' => [
                'limit' => 10,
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
    res, err := client.Core().Call(ctx, "booking.resourcetype.list", b24.Params{
    	"searchQuery": "W-test v3",
    	"select":      []string{"id", "name", "code"},
    	"order":       b24.Params{
    		"id": "DESC",
    	},
    	"pagination":  b24.Params{
    		"limit": 10,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resourcetype.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID   int    `json:"id"`
    	Name string `json:"name"`
    	Code string `json:"code"`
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
        "searchQuery": "W-test v3",
        "select": ["id", "name", "code"],
        "order": {"id": "DESC"},
        "pagination": {"limit": 10}
    });
    let result: Value = client.call_json("booking.resourcetype.list", &params).await?;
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
                "id": 59,
                "name": "W-test v3 Кабинет",
                "code": "w-test-v3-room"
            }
        ]
    },
    "time": {
        "start": 1797328405.34071,
        "finish": 1797328405.360878,
        "duration": 0.020168066024780273,
        "processing": 0.00662994384765625,
        "date_start": "2026-12-15T12:53:25+03:00",
        "date_finish": "2026-12-15T12:53:25+03:00",
        "operating_reset_at": 1797328980,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.items**
[`array`](../../../data-types.md) | Массив типов ресурсов. [Поля типа ресурса](./booking-resourcetype-get-rest-v3.md#item) ||
|| **result.total**
[`integer`](../../../data-types.md) | Количество типов, которые подходят под условия, без учета `pagination`. Нет в ответе, если передан `count: false` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "В DTO `ResourceTypeDto` в поле `senderCode` требуется наличие атрибута `Sortable` для такого запроса",
                "field": "senderCode"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `senderCode` | В DTO `ResourceTypeDto` в поле `senderCode` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по полям из описания параметра [order](#order) ||
|| `senderCode` | В DTO `ResourceTypeDto` в поле `senderCode` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям из описания параметра [filter](#filter) ||
|| `count` | A boolean is required. | Передайте `count` значением `true` или `false` ||
|#

#### Ошибка фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `Operator "like" is not enabled for dto field "name".` | Уберите оператор `like`. Для поиска по названию используйте параметр `searchQuery` ||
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
|| `-` | Неизвестное поле `foo` для сущности `ResourceTypeDto` | Проверьте имена в `select` по [таблице полей](./booking-resourcetype-get-rest-v3.md#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resourcetype.List` не найден | Напишите имя метода в нижнем регистре: `booking.resourcetype.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resourcetype-get-rest-v3.md)
- [{#T}](./booking-resourcetype-add-rest-v3.md)
- [{#T}](./booking-resourcetype-field-list-rest-v3.md)
- [{#T}](./index.md)
