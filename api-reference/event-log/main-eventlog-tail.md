# Получить новые записи журнала main.eventlog.tail

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`main`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../rest-v3.md).

{% endnote %}

Метод `main.eventlog.tail` возвращает новые записи журнала, которые появились после заданной точки отсчета `cursor`, с учетом фильтра.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../data-types.md) | Список полей, которые нужно вернуть в ответе.

Доступные поля:
- `id` — идентификатор записи журнала
- `timestampX` — дата и время события
- `severity` — уровень важности события
- `auditTypeId` — тип события
- `moduleId` — идентификатор модуля
- `itemId` — идентификатор объекта
- `remoteAddr` — IP-адрес
- `userAgent` — User-Agent запроса
- `requestUri` — URI запроса
- `siteId` — идентификатор сайта
- `userId` — идентификатор пользователя
- `guestId` — идентификатор гостя
- `description` — описание события ||
|| **filter**
[`array`](../data-types.md) | Условия фильтрации записей в формате: 
- `["field", "operator", value]`
- `["field", value]`, оператор по умолчанию `=`

Доступные поля аналогичны полям в `select`.
  
[Подробнее о работе фильтрации в REST 3.0](../rest-v3.md#filter) ||
|| **cursor**
[`object`](../data-types.md) | Точка отсчета для получения новых записей: 

- `field` — поле сортировки, по умолчанию `id`
- `order` — направление сортировки `ASC` или `DESC`, по умолчанию `ASC`
- `value` — стартовое значение, по умолчанию `0`
- `limit` — лимит записей, по умолчанию `50`, максимальное значение `1000`
||
|#

### Цикл дочитывания

Метод возвращает не поток, а одну порцию записей и не отдает курсор следующей порции в ответе. Чтобы получить следующую порцию, вызовите метод еще раз и передайте в `cursor.value` значение поля `cursor.field` из последней полученной записи.

1. Отправьте первый запрос с `cursor.value`, равным известной границе: `0` для `ASC` или максимальному `id` для `DESC`
2. Возьмите из ответа `result.items`. Если массив пуст, новых записей пока нет — повторите запрос с тем же `cursor.value` позже
3. Если записи пришли, возьмите значение поля `cursor.field` в последней записи `result.items` и передайте его в `cursor.value` следующего запроса
4. Повторяйте шаги 2–3. Записи, полученные в предыдущих порциях, повторно не придут: метод отбирает записи строго больше `cursor.value` при `order = ASC` и строго меньше при `order = DESC`

Ограничения цикла:

- `cursor.limit` — от `1` до `1000` записей за запрос, по умолчанию `50`
- поле из `cursor.field` нельзя одновременно передавать в `filter`, иначе вернется `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`
- `cursor.field` должно поддерживать сортировку (признак `sortable`): `id`, `timestampX`, `auditTypeId`, `userId`, `guestId`. Полный список с признаками возвращает [main.eventlog.field.list](./main-eventlog-field-list.md)
- остальные условия выборки передавайте в `filter`, они применяются вместе с условием по курсору

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/main.eventlog.tail`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","timestampX","severity","auditTypeId","moduleId","itemId","userId","description"],"filter":[],"cursor":{"field":"id","value":446313,"order":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/main.eventlog.tail
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","timestampX","severity","auditTypeId","moduleId","itemId","userId","description"],"filter":[],"cursor":{"field":"id","value":446313,"order":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/main.eventlog.tail
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type EventLogEntry = {
      id: number
      timestampX: ISODate
      severity: string
      auditTypeId: string
      moduleId: string
      itemId: string
      remoteAddr: string
      userAgent: string
      requestUri: string
      siteId: string
      userId: number
      guestId: number
      description: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EventLogTailResult = {
      items: EventLogEntry[]
    }

    try {
      const response = await $b24.actions.v3.call.make<EventLogTailResult>({
        method: 'main.eventlog.tail',
        params: {
          select: [
            'id',
            'timestampX',
            'severity',
            'auditTypeId',
            'moduleId',
            'itemId',
            'userId',
            'description',
          ],
          filter: [],
          cursor: {
            field: 'id',
            value: 446313,
            order: 'ASC',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Received entries:', result.items.length, result.items[0]?.id)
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
      async function fetchEventLogTail() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'main.eventlog.tail',
            params: {
              select: [
                'id',
                'timestampX',
                'severity',
                'auditTypeId',
                'moduleId',
                'itemId',
                'userId',
                'description',
              ],
              filter: [],
              cursor: {
                field: 'id',
                value: 446313,
                order: 'ASC',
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
          console.info('Received entries:', result.items.length, result.items[0]?.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchEventLogTail)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "id",
        "timestampX",
        "severity",
        "auditTypeId",
        "moduleId",
        "itemId",
        "userId",
        "description",
    ]

    filter = []

    cursor = {
        "field": "id",
        "value": 446313,
        "order": "ASC",
    }

    try:
        bitrix_response = client.main.eventlog.tail(
            select=select,
            filter=filter,
            cursor=cursor,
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
                'main.eventlog.tail',
                [
                    'select' => [
                        'id',
                        'timestampX',
                        'severity',
                        'auditTypeId',
                        'moduleId',
                        'itemId',
                        'userId',
                        'description'
                    ],
                    'filter' => [],
                    'cursor' => [
                        'field' => 'id',
                        'value' => 446313,
                        'order' => 'ASC'
                    ]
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'main.eventlog.tail',
        {
            select: [
                'id',
                'timestampX',
                'severity',
                'auditTypeId',
                'moduleId',
                'itemId',
                'userId',
                'description'
            ],
            filter: [],
            cursor: {
                field: 'id',
                value: 446313,
                order: 'ASC'
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'main.eventlog.tail',
        [
            'select' => [
                'id',
                'timestampX',
                'severity',
                'auditTypeId',
                'moduleId',
                'itemId',
                'userId',
                'description'
            ],
            'filter' => [],
            'cursor' => [
                'field' => 'id',
                'value' => 446313,
                'order' => 'ASC'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "main.eventlog.tail", b24.Params{
    	"select": []string{"id", "timestampX", "severity", "auditTypeId", "moduleId", "itemId", "userId", "description"},
    	"filter": []any{},
    	"cursor": b24.Params{
    		"field": "id",
    		"value": 446313,
    		"order": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("main.eventlog.tail: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID          b24.ID `json:"id"`
    	TimestampX  string `json:"timestampX"`
    	Severity    string `json:"severity"`
    	AuditTypeID string `json:"auditTypeId"`
    	ModuleID    string `json:"moduleId"`
    	ItemID      b24.ID `json:"itemId"`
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
        "select": [
            "id",
            "timestampX",
            "severity",
            "auditTypeId",
            "moduleId",
            "itemId",
            "userId",
            "description"
        ],
        "filter": [],
        "cursor": {"field": "id", "value": 446313, "order": "ASC"}
    });
    let result: Value = client.call_json("main.eventlog.tail", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 446315,
                "timestampX": "2026-01-30T14:05:38+03:00",
                "severity": "SECURITY",
                "auditTypeId": "USER_AUTHORIZE",
                "moduleId": "main",
                "itemId": "1463",
                "userId": 1463,
                "description": "{\"userId\":1463,\"applicationId\":\"mobile\",\"applicationPasswordId\":977,\"requestId\":\"1649cc2c8540e12c1f3aeb1e670c13f8-0\",\"method\":\"appPassword\"}"
            },
            {
                "id": 446325,
                "timestampX": "2026-01-30T15:03:02+03:00",
                "severity": "SECURITY",
                "auditTypeId": "USER_AUTHORIZE",
                "moduleId": "rest",
                "itemId": "971",
                "userId": 971,
                "description": "{\"userId\":971,\"method\":\"rest\",\"applicationType\":\"apauth\",\"applicationId\":383,\"timePeriod\":\"2026-01-30 15\"}"
            }
        ]
    },
    "time": {
        "start": 1769774582,
        "finish": 1769774583.014603,
        "duration": 1.0146028995513916,
        "processing": 0,
        "date_start": "2026-01-30T15:03:02+03:00",
        "date_finish": "2026-01-30T15:03:03+03:00",
        "operating_reset_at": 1769775183,
        "operating": 0
    }
}
```

### Возвращаемые данные

Записи в `items` содержат те же поля, что и записи метода [main.eventlog.list](./main-eventlog-list.md).

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с данными ответа ||
|| **items**
[`array`](../data-types.md) | Массив объектов записей журнала ||
|| **items[]**
[`object`](../data-types.md) | Объект записи журнала ||
|| **id**
[`integer`](../data-types.md) | Идентификатор записи журнала ||
|| **timestampX**
[`datetime`](../data-types.md#standart-types) | Дата и время события ||
|| **severity**
[`string`](../data-types.md) | Уровень важности события ||
|| **auditTypeId**
[`string`](../data-types.md) | Тип события ||
|| **moduleId**
[`string`](../data-types.md) | Идентификатор модуля ||
|| **itemId**
[`string`](../data-types.md) | Идентификатор объекта ||
|| **remoteAddr**
[`string`](../data-types.md) | IP-адрес ||
|| **userAgent**
[`string`](../data-types.md) | User-Agent запроса ||
|| **requestUri**
[`string`](../data-types.md) | URI запроса ||
|| **siteId**
[`string`](../data-types.md) | Идентификатор сайта ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор пользователя ||
|| **guestId**
[`integer`](../data-types.md) | Идентификатор гостя ||
|| **description**
[`string`](../data-types.md) | Описание события ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Не удается распознать выражение фильтра `Cursor field id cannot be used at filter.`"
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Нет права на просмотр журнала событий или не хватает scope `main` ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | В DTO `EventLogDto` в поле `#FIELD#` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только поля с признаком `filterable` ||
|| `cursor.field` | В DTO `EventLogDto` в поле `#FIELD#` требуется наличие атрибута `Sortable` для такого запроса | Для `cursor.field` используйте только поля с признаком `sortable` ||
|#

#### Ошибки в параметрах select и filter

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `#FIELD#` для сущности `EventLogDto` | Передайте только поля из списка в описании параметра `select` ||
|| `filter` | Неизвестное поле `#FIELD#` для сущности `EventLogDto` | Уберите из `filter` поле, которого нет у записи журнала ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `#SELECT#` | Передайте `select` как массив строк, например `["id","timestampX"]` ||
|#

#### Ошибки фильтрации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Не удается распознать выражение фильтра `#FILTER#` | Передайте условия в формате `["field", "operator", value]` и уберите из `filter` поле, указанное в `cursor.field` ||
|#

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `cursor.limit` | Не удается распознать параметр пагинации `#PAGE#` | Передайте числовой `limit` больше `0` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./main-eventlog-list.md)
- [{#T}](./main-eventlog-get.md)
- [{#T}](./index.md)
