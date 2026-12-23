# Получить список записей в листе ожидания v 3.0 booking.waitlist.list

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

Метод `booking.waitlist.list` возвращает записи в листе ожидания с отбором по времени создания и постраничной навигацией.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть для каждой записи, например `["id", "note"]`. [Поля записи](./booking-waitlist-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|| **filter**
[`array`](../../data-types.md) | Условия отбора в формате REST 3.0. [Описание параметра](#filter) ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. [Описание параметра](#order).

По умолчанию: по возрастанию `id` ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination).

Если параметр не передан, метод возвращает первые 50 записей ||
|| **count**
[`boolean`](../../data-types.md) | Нужно ли вернуть общее количество записей `total`.

Возможные значения:

- `true` — ответ содержит `total`
- `false` — ответ без `total`

По умолчанию: `true` ||
|| **createdFrom**
[`datetime`](../../data-types.md) | Записи, созданные в этот момент или позже. Формат ISO 8601 со смещением, например `2026-12-15T00:00:00+03:00` ||
|| **createdTo**
[`datetime`](../../data-types.md) | Записи, созданные раньше этого момента. Формат ISO 8601 со смещением ||
|#

### Параметр filter {#filter}

Фильтр — массив условий. Метод соединяет условия массива логикой И. Условие записывается в формате `["поле", "оператор", значение]`, например `["id", "=", 597]`.

Фильтровать можно только по полю `id`. Операторы `=`, `!=`, `>`, `>=`, `<`, `<=`, `in` и `between` описаны в [обзоре REST 3.0](../../rest-v3.md#operators). Оператора `like` нет.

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

Сортировать можно только по полю `id`. Если в `order` нет `id`, метод добавляет сортировку по возрастанию `id`. Сортировка по другому полю вызывает ошибку валидации.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Количество записей на странице. Ноль вызывает [ошибку](#pagination-error).

По умолчанию: `50` ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit` ||
|| **offset**
[`integer`](../../data-types.md) | Количество записей, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.waitlist.list`

{% endnote %}

Примеры получают записи, созданные 15 декабря 2026 года и позже, по убыванию `id`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"createdFrom":"2026-12-15T00:00:00+03:00","select":["id","note"],"order":{"id":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"createdFrom":"2026-12-15T00:00:00+03:00","select":["id","note"],"order":{"id":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        id: number
        note: string
      }>
      total?: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.waitlist.list',
        params: {
          createdFrom: '2026-12-15T00:00:00+03:00',
          select: ['id', 'note'],
          order: {
            id: 'DESC',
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
      async function callWaitlistList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.list',
            params: {
              createdFrom: '2026-12-15T00:00:00+03:00',
              select: ['id', 'note'],
              order: {
                id: 'DESC',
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

      document.addEventListener('DOMContentLoaded', callWaitlistList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "createdFrom": "2026-12-15T00:00:00+03:00",
                "select": ["id", "note"],
                "order": {
                    "id": "DESC",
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
                'booking.waitlist.list',
                [
                    'createdFrom' => '2026-12-15T00:00:00+03:00',
                    'select' => ['id', 'note'],
                    'order' => [
                        'id' => 'DESC',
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
        'booking.waitlist.list',
        {
            createdFrom: '2026-12-15T00:00:00+03:00',
            select: ['id', 'note'],
            order: {
                id: 'DESC',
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
        'booking.waitlist.list',
        [
            'createdFrom' => '2026-12-15T00:00:00+03:00',
            'select' => ['id', 'note'],
            'order' => [
                'id' => 'DESC',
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
    res, err := client.Core().Call(ctx, "booking.waitlist.list", b24.Params{
    	"createdFrom": "2026-12-15T00:00:00+03:00",
    	"select":      []string{"id", "note"},
    	"order":       b24.Params{
    		"id": "DESC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.waitlist.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID   int    `json:"id"`
    	Note string `json:"note"`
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
        "createdFrom": "2026-12-15T00:00:00+03:00",
        "select": ["id", "note"],
        "order": {"id": "DESC"}
    });
    let result: Value = client.call_json("booking.waitlist.list", &params).await?;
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
                "id": 597,
                "note": "W-test v3 Перезвонить после 15:00"
            }
        ]
    },
    "time": {
        "start": 1797328592.535235,
        "finish": 1797328592.556029,
        "duration": 0.020794153213500977,
        "processing": 0.006952047348022461,
        "date_start": "2026-12-15T12:56:32+03:00",
        "date_finish": "2026-12-15T12:56:32+03:00",
        "operating_reset_at": 1797329160,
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
[`array`](../../data-types.md) | Массив записей. [Поля записи](./booking-waitlist-get-rest-v3.md#item) ||
|| **result.total**
[`integer`](../../data-types.md) | Количество записей, которые подходят под условия, без учета `pagination`. Нет в ответе, если передан `count: false` ||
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
                "message": "В DTO `WaitListDto` в поле `note` требуется наличие атрибута `Filterable` для такого запроса",
                "field": "note"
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
|| `note` | В DTO `WaitListDto` в поле `note` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по полям из описания параметра [order](#order) ||
|| `note` | В DTO `WaitListDto` в поле `note` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям из описания параметра [filter](#filter) ||
|| `count` | A boolean is required. | Передайте `count` значением `true` или `false` ||
|| `createdFrom` | An ISO 8601 moment with an offset is required. | Передайте время со смещением, например `2026-12-15T00:00:00+03:00` ||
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
|| `-` | Неизвестное поле `foo` для сущности `WaitListDto` | Передайте в `select` только `id` и `note` ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.waitlist.List` не найден | Напишите имя метода в нижнем регистре: `booking.waitlist.list` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-waitlist-get-rest-v3.md)
- [{#T}](./booking-waitlist-add-rest-v3.md)
- [{#T}](./booking-waitlist-field-list-rest-v3.md)
- [{#T}](./index.md)
