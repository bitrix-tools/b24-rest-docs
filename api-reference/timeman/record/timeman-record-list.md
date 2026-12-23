# Получить список записей о рабочем времени v 3.0 timeman.record.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой сотрудник компании — свои записи. Записи других сотрудников — пользователь с правом «Чтение в соответствии с настройками субординации» или «Чтение всех записей», [подробнее о доступе](../index.md#access)

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `timeman.record.list` возвращает список записей о рабочем времени сотрудника.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../data-types.md) | Условия фильтрации записей в формате:
- `["field", "operator", value]`
- `["field", value]`, оператор по умолчанию `=`

Условие по `userId` обязательно, например `["userId", 1]`. Для `userId` подходит только оператор `=` и один идентификатор сотрудника: на `in`, `>` и другие операторы метод вернет ошибку `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`. Идентификатор можно получить методом [user.get](../../user/user-get.md).

Доступные поля:
- `userId` — идентификатор сотрудника
- `startTime` — время начала рабочего интервала

Для `startTime` поддерживаются операторы `=`, `!=`, `>`, `>=`, `<`, `<=`, `between`. Значение передавайте в формате ISO 8601, например `2026-06-01T00:00:00+03:00`. У `between` обе границы входят в период.

Условия на верхнем уровне объединяются через `И`. Условия по `startTime` можно собрать в группу `{"logic": "or", "conditions": [...]}`, чтобы объединить их через `ИЛИ`. Группа с `"negative": true` исключает записи, которые подходят под ее условия. Условие по `userId` передавайте на верхнем уровне, вне группы.

[Подробнее о работе фильтрации в REST 3.0](../../rest-v3.md#filter) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть в ответе. Если параметр не передан, метод возвращает все поля, кроме `comments`.

Доступные поля:
- `id` — идентификатор записи
- `userId` — идентификатор сотрудника
- `startTime` — время начала рабочего интервала
- `endTime` — время завершения рабочего интервала
- `duration` — длительность рабочего интервала в секундах
- `breakLength` — длительность перерывов в секундах
- `isApproved` — признак подтверждения записи
- `comments` — комментарии к рабочему дню. Можно указать конкретные поля комментария через точку, например `comments.textPlain`, `comments.authorId`. Набор полей описан в методе [timeman.record.comment.list](./timeman-record-comment-list.md#item)

Состояние записи `state` через `select` не получить: оно приходит, только если `select` не передан. Если указать `state` в `select`, метод не вернет поле и не вернет ошибку. Поле `comments` приходит, только если указано в `select` ||
|| **order**
[`object`](../../data-types.md) | Сортировка результатов в формате `{ "field": "value" }`. Без параметра метод возвращает записи от новых к старым — по `startTime` по убыванию.

Доступные значения:
- `ASC` — по возрастанию
- `DESC` — по убыванию

Доступные поля для сортировки:
- `id` — идентификатор записи
- `userId` — идентификатор сотрудника
- `startTime` — время начала рабочего интервала
- `endTime` — время завершения рабочего интервала
- `duration` — длительность рабочего интервала в секундах ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации:
- `page` — номер страницы
- `limit` — количество записей на страницу, по умолчанию `50`, максимум `1000`
- `offset` — смещение записей. Если переданы `page` и `limit`, смещение вычисляется автоматически ||
|#

{% note info "" %}

Комментарии через поле `comments` вернутся, только если у приложения или вебхука есть доступ к методу [timeman.record.comment.list](./timeman-record-comment-list.md). Без него весь запрос завершится ошибкой доступа.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/timeman.record.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["startTime","between",["2026-06-01T00:00:00+03:00","2026-06-30T23:59:59+03:00"]]],"select":["id","startTime","endTime","duration"],"order":{"startTime":"DESC"},"pagination":{"page":1,"limit":50,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.record.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["startTime","between",["2026-06-01T00:00:00+03:00","2026-06-30T23:59:59+03:00"]]],"select":["id","startTime","endTime","duration"],"order":{"startTime":"DESC"},"pagination":{"page":1,"limit":50,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.record.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TimemanRecordItem = {
      id: number
      startTime: ISODate
      endTime: ISODate | null
      duration: number
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimemanRecordListResult = {
      items: TimemanRecordItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<TimemanRecordListResult>({
        method: 'timeman.record.list',
        params: {
          filter: [
            ['userId', 1],
            ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
          ],
          select: [
            'id',
            'startTime',
            'endTime',
            'duration',
          ],
          order: {
            startTime: 'DESC',
          },
          pagination: {
            page: 1,
            limit: 50,
            offset: 0,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Records fetched:', result.items.length, result.items)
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
      async function fetchTimemanRecordList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'timeman.record.list',
            params: {
              filter: [
                ['userId', 1],
                ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
              ],
              select: [
                'id',
                'startTime',
                'endTime',
                'duration',
              ],
              order: {
                startTime: 'DESC',
              },
              pagination: {
                page: 1,
                limit: 50,
                offset: 0,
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
          console.info('Records fetched:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchTimemanRecordList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    filter = [
        [
            "userId",
            1,
        ],
        [
            "startTime",
            "between",
            [
                "2026-06-01T00:00:00+03:00",
                "2026-06-30T23:59:59+03:00",
            ],
        ],
    ]

    select = [
        "id",
        "startTime",
        "endTime",
        "duration",
    ]

    order = {
        "startTime": "DESC",
    }

    pagination = {
        "page": 1,
        "limit": 50,
        "offset": 0,
    }

    try:
        bitrix_response = client.timeman.record.list(
            filter=filter,
            select=select,
            order=order,
            pagination=pagination,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.record.list',
                [
                    'filter' => [
                        ['userId', 1],
                        ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
                    ],
                    'select' => [
                        'id',
                        'startTime',
                        'endTime',
                        'duration',
                    ],
                    'order' => [
                        'startTime' => 'DESC',
                    ],
                    'pagination' => [
                        'page' => 1,
                        'limit' => 50,
                        'offset' => 0,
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
        'timeman.record.list',
        {
            filter: [
                ['userId', 1],
                ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
            ],
            select: [
                'id',
                'startTime',
                'endTime',
                'duration',
            ],
            order: {
                startTime: 'DESC',
            },
            pagination: {
                page: 1,
                limit: 50,
                offset: 0,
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
        'timeman.record.list',
        [
            'filter' => [
                ['userId', 1],
                ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
            ],
            'select' => [
                'id',
                'startTime',
                'endTime',
                'duration',
            ],
            'order' => [
                'startTime' => 'DESC',
            ],
            'pagination' => [
                'page' => 1,
                'limit' => 50,
                'offset' => 0,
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
    res, err := client.Core().Call(ctx, "timeman.record.list", b24.Params{
    	"filter": []any{
    		[]any{"userId", 1},
    		[]any{
    			"startTime",
    			"between",
    			[]string{"2026-06-01T00:00:00+03:00", "2026-06-30T23:59:59+03:00"},
    		},
    	},
    	"select": []string{"id", "startTime", "endTime", "duration"},
    	"order": b24.Params{
    		"startTime": "DESC",
    	},
    	"pagination": b24.Params{
    		"page":   1,
    		"limit":  50,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.record.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID        b24.ID `json:"id"`
    	StartTime string `json:"startTime"`
    	EndTime   string `json:"endTime"`
    	Duration  int    `json:"duration"`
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
    // REST 3.0
    let params = json!({
        "filter": [
            ["userId", 1],
            [
                "startTime",
                "between",
                [
                    "2026-06-01T00:00:00+03:00",
                    "2026-06-30T23:59:59+03:00"
                ]
            ]
        ],
        "select": ["id", "startTime", "endTime", "duration"],
        "order": {"startTime": "DESC"},
        "pagination": {"page": 1, "limit": 50, "offset": 0}
    });
    let result: Value = client.call_json("timeman.record.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 177,
                "startTime": "2026-06-02T17:38:24+03:00",
                "endTime": "2026-06-02T17:39:06+03:00",
                "duration": 28
            }
        ]
    },
    "time": {
        "start": 1780411219,
        "finish": 1780411219.167315,
        "duration": 0.16731500625610352,
        "processing": 0,
        "date_start": "2026-06-02T17:40:19+03:00",
        "date_finish": "2026-06-02T17:40:19+03:00",
        "operating_reset_at": 1780411819,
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
|| **items**
[`array`](../../data-types.md) | Массив [записей о рабочем времени](#item). Набор полей зависит от `select` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект записи {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор записи ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор сотрудника ||
|| **startTime**
[`string`](../../data-types.md) | Время начала рабочего интервала в формате ISO 8601 ||
|| **endTime**
[`string`](../../data-types.md) | Время завершения рабочего интервала в формате ISO 8601. `null`, если интервал еще не завершен ||
|| **duration**
[`integer`](../../data-types.md) | Длительность рабочего интервала в секундах ||
|| **breakLength**
[`integer`](../../data-types.md) | Длительность перерывов в секундах ||
|| **state**
[`object`](../../data-types.md) | Состояние записи [(подробное описание)](#state). Приходит, только если `select` не передан ||
|| **isApproved**
[`boolean`](../../data-types.md) | Подтверждена ли запись.

Возможные значения:
- `true` — запись подтверждена
- `false` — запись не подтверждена ||
|| **comments**
[`array`](../../data-types.md) | Комментарии к рабочему дню из ленты новостей и со страницы «Отчет за день» по возрастанию `id`. Приходит, только если поле указано в `select`. Формат элемента — [объект комментария](./timeman-record-comment-list.md#item).

Если в `select` указано `comments`, у комментария возвращаются все поля, если `comments.textPlain` и подобные — только указанные. В записи при этом всегда есть поле `id`, даже если его нет в `select`.

Если рабочий день никто не комментировал, список пуст ||
|#

#### Объект state {#state}

#|
|| **Название**
`тип` | **Описание** ||
|| **status**
[`string`](../../data-types.md) | Статус записи.

Возможные значения:
- `opened` — интервал открыт
- `paused` — на паузе
- `closed` — интервал завершен
- `unknown` — статус не определен ||
|| **recommendedCloseTime**
[`integer`](../../data-types.md) | Рекомендуемое время завершения интервала. В ответе этого метода всегда `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации фильтров объекта запроса",
        "validation": [
            {
                "message": "Требуется указать фильтр по обязательному полю `userId`",
                "field": "filter.userId"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Инструмент отключен

Код ошибки: `TIMEMAN_TOOL_DISABLED`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Учет рабочего времени отключен. | Включите инструмент Учет рабочего времени в настройках Битрикс24 ||
|#

#### Ошибки доступа

Код ошибки: `allowed_only_intranet_user`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Access denied. | Метод вызвал пользователь, который не является сотрудником компании, например экстранет-пользователь. Вызывайте метод от имени сотрудника компании ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Доступ запрещен | Пользователь запросил записи другого сотрудника, но у него нет права их читать. Свои записи доступны без отдельного права. Проверьте права на учет рабочего времени ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Недостаточно прав доступа: отсутствует необходимый scope. | Добавьте вебхуку или приложению scope `timeman` ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Значение поля не может быть пустым | Передайте параметр `filter` с условием по `userId` ||
|| `filter.userId` | Обязательное поле `filter.userId` не указано | В `userId` передан `0`. Передайте идентификатор сотрудника ||
|| `userId` | В поле `userId` требуется тип данных `int` для такого запроса | Передайте идентификатор сотрудника числом, а не строкой ||
|| `startTime` | В поле `startTime` требуется тип данных `DateTime` для такого запроса | Передайте дату и время в формате ISO 8601, например `2026-06-01T00:00:00+03:00` ||
|| `isApproved` | В DTO `RecordDto` в поле `isApproved` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям `userId` и `startTime` ||
|| `breakLength` | В DTO `RecordDto` в поле `breakLength` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по полям `id`, `userId`, `startTime`, `endTime`, `duration` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.userId` | Требуется указать фильтр по обязательному полю `userId` | Добавьте в `filter` условие `["userId", ID]` с оператором `=`. Ошибка возникает и при операторе `in` ||
|#

#### Ошибки фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Не удается распознать выражение фильтра `Multiple different values for filter.userId are not allowed.` | Передавайте в фильтре один идентификатор сотрудника ||
|#

#### Неизвестное поле

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Неизвестное поле `foo` для сущности `RecordDto` | Укажите в `select` только поля из списка параметра ||
|#

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `limit`
`offset`
`page` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте числовые значения. `limit` должен быть больше `0` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./timeman-worktimerecord-list.md)
- [{#T}](./timeman-record-comment-list.md)
- [{#T}](./timeman-record-field-list.md)
- [{#T}](./timeman-record-field-get.md)
- [{#T}](./index.md)
