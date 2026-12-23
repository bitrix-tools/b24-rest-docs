# Получить список Follow-up звонков call.followup.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`call`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `call.followup.list` возвращает список Follow-up звонков за указанный период. Follow-up — итоги звонка, которые готовит AI, например тема встречи и действия по ее итогам. В список попадают звонки Битрикс24 и звонки [Битрикс24 Синк](./index.md#sync). Отличить их можно по полю `source`, если передать его в `select`, или по `callId`: у звонков Синка он равен `10000000000` плюс идентификатор страницы подробного разбора.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`object`](../../data-types.md) | Условия выборки [(подробное описание)](#filter) ||
|| **select**
[`array`](../../data-types.md) | Поля, которые нужно вернуть в элементах списка.

Без `select` или с пустым массивом метод вернет только `callId`, `callType`, `initiatorId`, `startDate`, `endDate`, `durationSeconds`. Поле `source` приходит, только если указать его в `select`.

Можно передать корневое поле Follow-up, AI-блок или вложенный путь через точку, например `overview.topic`. Все поля и пути — в статье [Поля Follow-up звонков](./fields.md#select-paths).

Блоки `transcription`, `overview`, `insights` целиком и путь `transcription.segments` тяжелые: если они есть в `select`, сервер уменьшит переданный `pagination.limit` до `20`. Остальные пути через точку, например `overview.topic`, лимит не уменьшают ||
|| **order**
[`object`](../../data-types.md) | Параметры сортировки [(подробное описание)](#order).

По умолчанию: `{ "startDate": "desc" }` ||
|| **pagination**
[`object`](../../data-types.md) | Параметры курсорной постраничной навигации [(подробное описание)](#pagination) ||
|| **mentionFormat**
[`string`](../../data-types.md) | Формат упоминаний пользователей в текстовых AI-полях.

Возможные значения:

- `bb` — BBCode-формат
- `html` — HTML-формат
- `none` — текст без разметки упоминаний

По умолчанию: `bb` ||
|#

### Параметр filter {#filter}

#|
|| **Название**
`тип` | **Описание** ||
|| **startDate***
[`object`](../../data-types.md) | Период начала звонка [(подробное описание)](#startdate) ||
|| **participantId**
[`integer`](../../data-types.md) | Идентификатор сотрудника. Администратор с этим параметром получает Follow-up звонков указанного сотрудника и встреч Синка, где сотрудник говорил или состоит в чате встречи. Без параметра администратор получает все Follow-up за указанный период. Для обычного пользователя фильтр всегда равен его идентификатору: он получает только свои Follow-up ||
|| **chatId**
[`integer`](../../data-types.md) | Идентификатор чата звонка. Метод вернет Follow-up только звонков и встреч Синка из этого чата.

Передайте значение числом, строка `"123"` вернет ошибку валидации. Если передать `0` или отрицательное число, метод вернет пустой список.

Фильтр работает вместе с `startDate` и `participantId` ||
|#

#### Параметр filter.startDate {#startdate}

#|
|| **Название**
`тип` | **Описание** ||
|| **from***
[`string`](../../data-types.md) | Начало периода в формате ISO 8601. Например: `2026-01-01T00:00:00Z` ||
|| **to***
[`string`](../../data-types.md) | Конец периода в формате ISO 8601. Значение должно быть больше или равно `from` ||
|#

### Параметр order {#order}

#|
|| **Название**
`тип` | **Описание** ||
|| **startDate**
[`string`](../../data-types.md) | Направление сортировки по дате начала звонка.

Возможные значения:

- `asc` — по возрастанию
- `desc` — по убыванию

По умолчанию: `desc` ||
|#

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Размер страницы.

Если параметр не передан — `50`. Если передан, максимум — `200`, а с тяжелыми AI-полями в `select` — `20`. Если передать больше, сервер применит максимум ||
|| **afterCursor**
[`object`](../../data-types.md) | Курсор следующей страницы. Передайте объект `afterCursor` из предыдущего ответа целиком и без изменений [(подробное описание)](#aftercursor) ||
|#

#### Параметр pagination.afterCursor {#aftercursor}

Чтобы получить все страницы:

1. Отправьте первый запрос без `pagination.afterCursor`
2. Если в ответе `hasMore` равен `true`, скопируйте объект `afterCursor` из ответа в `pagination.afterCursor` следующего запроса
3. Повторяйте запросы, пока `hasMore` не станет равен `false`

Страница может прийти короче `limit` или пустой, даже если `hasMore` равен `true`: метод собирает ее из звонков Битрикс24 и звонков Синка. Не останавливайтесь на такой странице.

#|
|| **Название**
`тип` | **Описание** ||
|| **startDate***
[`string`](../../data-types.md) | Дата начала последнего элемента предыдущей страницы ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор последнего элемента предыдущей страницы ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/call.followup.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"startDate":{"from":"2026-01-01T00:00:00Z","to":"2026-01-31T23:59:59Z"}},"select":["callId","startDate","participants","overview.topic","overview.actionItems"],"order":{"startDate":"desc"},"pagination":{"limit":20},"mentionFormat":"html"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/call.followup.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"startDate":{"from":"2026-01-01T00:00:00Z","to":"2026-01-31T23:59:59Z"}},"select":["callId","startDate","participants","overview.topic","overview.actionItems"],"order":{"startDate":"desc"},"pagination":{"limit":20},"mentionFormat":"html","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/call.followup.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FollowUpListResult = {
      items: Array<{
        callId: number
        startDate: string
        participants?: unknown[]
        overview?: { topic?: string, actionItems?: unknown[] }
      }>
      hasMore: boolean
      afterCursor: { startDate: string, id: number } | null
    }

    try {
      const response = await $b24.actions.v3.call.make<FollowUpListResult>({
        method: 'call.followup.list',
        params: {
          filter: {
            startDate: {
              from: '2026-01-01T00:00:00Z',
              to: '2026-01-31T23:59:59Z',
            },
          },
          select: ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
          order: { startDate: 'desc' },
          pagination: { limit: 20 },
          mentionFormat: 'html',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.items, result.afterCursor)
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
      async function getFollowUpList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'call.followup.list',
            params: {
              filter: {
                startDate: {
                  from: '2026-01-01T00:00:00Z',
                  to: '2026-01-31T23:59:59Z',
                },
              },
              select: ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
              order: { startDate: 'desc' },
              pagination: { limit: 20 },
              mentionFormat: 'html',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Follow-ups found:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFollowUpList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "call.followup.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": {
                    "startDate": {
                        "from": "2026-01-01T00:00:00Z",
                        "to": "2026-01-31T23:59:59Z",
                    },
                },
                "select": [
                    "callId",
                    "startDate",
                    "participants",
                    "overview.topic",
                    "overview.actionItems",
                ],
                "order": {
                    "startDate": "desc",
                },
                "pagination": {
                    "limit": 20,
                },
                "mentionFormat": "html",
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'call.followup.list',
                [
                    'filter' => [
                        'startDate' => [
                            'from' => '2026-01-01T00:00:00Z',
                            'to' => '2026-01-31T23:59:59Z',
                        ],
                    ],
                    'select' => ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
                    'order' => ['startDate' => 'desc'],
                    'pagination' => ['limit' => 20],
                    'mentionFormat' => 'html',
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'call.followup.list',
        {
            filter: {
                startDate: {
                    from: '2026-01-01T00:00:00Z',
                    to: '2026-01-31T23:59:59Z'
                }
            },
            select: ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
            order: { startDate: 'desc' },
            pagination: { limit: 20 },
            mentionFormat: 'html'
        },
        function(result) {
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'call.followup.list',
        [
            'filter' => [
                'startDate' => [
                    'from' => '2026-01-01T00:00:00Z',
                    'to' => '2026-01-31T23:59:59Z',
                ],
            ],
            'select' => ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
            'order' => ['startDate' => 'desc'],
            'pagination' => ['limit' => 20],
            'mentionFormat' => 'html',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "call.followup.list", b24.Params{
    	"filter": b24.Params{
    		"startDate": b24.Params{
    			"from": "2026-01-01T00:00:00Z",
    			"to":   "2026-01-31T23:59:59Z",
    		},
    	},
    	"select": []string{"callId", "startDate", "participants", "overview.topic", "overview.actionItems"},
    	"order": b24.Params{
    		"startDate": "desc",
    	},
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    	"mentionFormat": "html",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("call.followup.list: %w", err)
    }

    var item struct {
    	HasMore bool `json:"hasMore"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.HasMore)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": {
            "startDate": {
                "from": "2026-01-01T00:00:00Z",
                "to": "2026-01-31T23:59:59Z"
            }
        },
        "select": [
            "callId",
            "startDate",
            "participants",
            "overview.topic",
            "overview.actionItems"
        ],
        "order": {"startDate": "desc"},
        "pagination": {"limit": 20},
        "mentionFormat": "html"
    });
    let result: Value = client.call_json("call.followup.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "callId": 12345,
                "startDate": "2026-01-15T10:00:00+00:00",
                "participants": [
                    { "userId": 7, "name": "Иван Петров", "avatar": "https://...", "talkedSeconds": 600 },
                    { "userId": 42, "name": "Мария Иванова", "talkedSeconds": 1200 }
                ],
                "overview": {
                    "topic": "Планирование спринта",
                    "actionItems": [
                        { "actionItem": "Выкатить MVP к пятнице", "quote": "...", "quoteAuthorId": 7, "quoteAuthorName": "Иван Петров", "quoteStart": "00:12:41" }
                    ]
                }
            }
        ],
        "hasMore": true,
        "afterCursor": { "startDate": "2026-01-12T14:30:00.000000+00:00", "id": 12330 }
    },
    "time": {
        "start": 1784017027,
        "finish": 1784017027.356922,
        "duration": 0.356921911239624,
        "processing": 0,
        "date_start": "2026-07-14T11:17:07+03:00",
        "date_finish": "2026-07-14T11:17:07+03:00",
        "operating_reset_at": 1784017627,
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
[`array`](../../data-types.md) | Массив объектов Follow-up. Состав полей зависит от `select`.

Если подходящих Follow-up нет, вернется пустой массив `[]` ||
|| **hasMore**
[`boolean`](../../data-types.md) | Признак наличия следующей страницы ||
|| **afterCursor**
[`object`](../../data-types.md) | Курсор для получения следующей страницы.

Если следующей страницы нет, возвращается `null` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "invalid_date_range",
        "message": "Некорректный диапазон дат: both from and to are required"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте, что у приложения или вебхука есть scope `call` ||
|#

#### Ошибки фильтра

Код ошибки: `invalid_date_range`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.startDate` | Некорректный диапазон дат | Передайте `from` и `to` в формате ISO 8601. Значение `from` должно быть меньше или равно `to` ||
|#

#### Ошибки в параметре `select`

Код ошибки: `invalid_select_field`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Недопустимое поле в `select` | Передайте поле из списка доступных значений `select` ||
|#

#### Ошибки сортировки

Код ошибки: `invalid_order`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `order` | Некорректный параметр `order` | Передайте `{ "startDate": "asc" }` или `{ "startDate": "desc" }` ||
|#

#### Ошибки постраничной навигации

Код ошибки: `invalid_pagination`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `pagination` | Некорректный параметр `pagination` | Передайте положительный целочисленный `limit` и курсор из предыдущего ответа ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.participantId` | Передан неверный тип идентификатора участника | Передайте `filter.participantId` как целое число ||
|| `filter.chatId` | Передан неверный тип идентификатора чата | Передайте `filter.chatId` как целое число ||
|| `mentionFormat` | Передано значение не из списка допустимых форматов | Передайте `bb`, `html` или `none` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./call-followup-get.md)
- [{#T}](./fields.md)
- [{#T}](./call-followup-field-list.md)
- [{#T}](./call-followup-field-get.md)
- [{#T}](./index.md)

<!-- Generated by skill-1-gen-docs from source: api-reference/telephony/doc.md, C:\Users\g.m.tagirova\original-bitrix\modules\call\lib\Controller\FollowUp.php -->
<!-- Generated: 2026-07-14 -->
<!-- Требуется проверка: нет -->
