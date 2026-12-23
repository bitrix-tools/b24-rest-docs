# Получить список документов складского учета v 3.0 catalog.document.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр и выбор склада» или «Просмотр каталога товаров»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `catalog.document.list` возвращает список документов складского учета по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей документа, которые нужно вернуть в ответе.

Доступные поля:

- `id` — идентификатор документа
- `docType` — тип документа
- `siteId` — идентификатор сайта
- `responsibleId` — идентификатор ответственного
- `dateModify` — дата изменения
- `dateCreate` — дата создания
- `createdBy` — кто создал
- `modifiedBy` — кто изменил
- `currency` — валюта
- `status` — статус проведения
- `dateStatus` — дата изменения статуса
- `dateDocument` — дата документа
- `statusBy` — кто изменил статус
- `total` — сумма
- `commentary` — комментарий
- `title` — название
- `docNumber` — номер входящего документа
- `contractorId` — идентификатор поставщика

Поле `id` возвращается всегда, даже если его нет в `select`. Значение `["*"]` и имена в верхнем регистре, например `ID`, вызывают ошибку неизвестного поля.

По умолчанию: все поля ||
|| **filter**
[`array`](../../data-types.md) | Фильтр списка в формате REST 3.0: массив условий вида `["поле", "оператор", "значение"]`, например `[["docType", "=", "A"]]`. Синтаксис фильтра описан в [обзоре REST 3.0](../../rest-v3.md#filter).

Фильтровать можно по всем полям из описания параметра `select`.

Поддерживаемые операторы: `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `between`. Оператор `like` не поддерживается.

Статус проведения `status` в фильтре передавайте логическим значением: `true` — проведен, `false` — не проведен. Строки `Y` и `N` вызывают ошибку.

Если поставщики ведутся в CRM, фильтр по `contractorId` вызывает ошибку — используйте метод [catalog.document.contractor.list](../documentcontractor/catalog-documentcontractor-list-rest-v3.md).

Без провайдера CRM для `contractorId` поддерживаются только операторы `=`, `in`, `!=`; другие операторы и несуществующий идентификатор поставщика вызывают ошибку.

Метод возвращает только документы тех типов, на которые у пользователя есть право «Просмотр» ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`, например `{"id": "desc"}`.

Возможные значения направления:

- `asc` — по возрастанию
- `desc` — по убыванию

Сортировать можно по всем полям из описания параметра `select`, кроме `contractorId`, если поставщики ведутся в CRM ||
|| **pagination**
[`object`](../../data-types.md) | Постраничная навигация. [Описание параметра](#pagination) ||
|#

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Количество документов на странице. Значение `0` вызывает ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Страница за пределами списка возвращает пустой массив ||
|| **offset**
[`integer`](../../data-types.md) | Количество документов, которые нужно пропустить от начала списка ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/catalog.document.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","docType","title","status","total"],"filter":[["docType","=","A"],["status","=",false]],"order":{"id":"desc"},"pagination":{"limit":2}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.document.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","docType","title","status","total"],"filter":[["docType","=","A"],["status","=",false]],"order":{"id":"desc"},"pagination":{"limit":2},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.document.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DocumentListResult = {
      items: Array<{
        id: number
        docType: string
        status: boolean
        total: number
        title: string
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<DocumentListResult>({
        method: 'catalog.document.list',
        params: {
          select: ['id', 'docType', 'title', 'status', 'total'],
          filter: [
            ['docType', '=', 'A'],
            ['status', '=', false],
          ],
          order: {
            id: 'desc',
          },
          pagination: {
            limit: 2,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Documents:', result.items.length)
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
      async function callDocumentList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.document.list',
            params: {
              select: ['id', 'docType', 'title', 'status', 'total'],
              filter: [
                ['docType', '=', 'A'],
                ['status', '=', false],
              ],
              order: {
                id: 'desc',
              },
              pagination: {
                limit: 2,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Documents:', result.items.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callDocumentList)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.document.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "docType", "title", "status", "total"],
                "filter": [
                    ["docType", "=", "A"],
                    ["status", "=", False],
                ],
                "order": {
                    "id": "desc",
                },
                "pagination": {
                    "limit": 2,
                },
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
                'catalog.document.list',
                [
                    'select' => ['id', 'docType', 'title', 'status', 'total'],
                    'filter' => [
                        ['docType', '=', 'A'],
                        ['status', '=', false],
                    ],
                    'order' => [
                        'id' => 'desc',
                    ],
                    'pagination' => [
                        'limit' => 2,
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
        'catalog.document.list',
        {
            select: ['id', 'docType', 'title', 'status', 'total'],
            filter: [
                ['docType', '=', 'A'],
                ['status', '=', false],
            ],
            order: {
                id: 'desc',
            },
            pagination: {
                limit: 2,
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
        'catalog.document.list',
        [
            'select' => ['id', 'docType', 'title', 'status', 'total'],
            'filter' => [
                ['docType', '=', 'A'],
                ['status', '=', false],
            ],
            'order' => [
                'id' => 'desc',
            ],
            'pagination' => [
                'limit' => 2,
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
    res, err := client.Core().Call(ctx, "catalog.document.list", b24.Params{
    	"select":     []string{"id", "docType", "title", "status", "total"},
    	"filter":     []any{
    		[]string{"docType", "=", "A"},
    		[]any{"status", "=", false},
    	},
    	"order":      b24.Params{
    		"id": "desc",
    	},
    	"pagination": b24.Params{
    		"limit": 2,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.document.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID      int     `json:"id"`
    		DocType string  `json:"docType"`
    		Title   string  `json:"title"`
    		Status  bool    `json:"status"`
    		Total   float64 `json:"total"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, item := range result.Items {
    	fmt.Println(item.ID, item.Title, item.Status)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": ["id", "docType", "title", "status", "total"],
        "filter": [["docType", "=", "A"], ["status", "=", false]],
        "order": {"id": "desc"},
        "pagination": {"limit": 2}
    });
    let result: Value = client.call_json("catalog.document.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 343,
                "docType": "A",
                "status": false,
                "total": 15000,
                "title": "Приход от поставщика ООО Альфа"
            },
            {
                "id": 319,
                "docType": "A",
                "status": false,
                "total": 8200,
                "title": "Приход от поставщика ООО Бета"
            }
        ]
    },
    "time": {
        "start": 1792665268,
        "finish": 1792665268.074479,
        "duration": 0.0744791030883789,
        "processing": 0,
        "date_start": "2026-10-22T13:34:28+03:00",
        "date_finish": "2026-10-22T13:34:28+03:00",
        "operating_reset_at": 1792665840,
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
[`array`](../../data-types.md) | Массив документов. Состав полей каждого документа зависит от `select`. [Описание полей](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент items {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор документа ||
|| **docType**
[`string`](../../data-types.md) | Тип документа: `A` — приход, `S` — оприходование, `M` — перемещение, `R` — возврат, `D` — списание ||
|| **siteId**
[`string`](../../data-types.md) | Идентификатор сайта, например `s1` ||
|| **responsibleId**
[`integer`](../../data-types.md) | Идентификатор ответственного ||
|| **dateModify**
[`datetime`](../../data-types.md) | Дата и время последнего изменения ||
|| **dateCreate**
[`datetime`](../../data-types.md) | Дата и время создания ||
|| **createdBy**
[`integer`](../../data-types.md) | Идентификатор пользователя, который создал документ ||
|| **modifiedBy**
[`integer`](../../data-types.md) | Идентификатор пользователя, который последним изменил документ ||
|| **currency**
[`string`](../../data-types.md) | Код валюты документа, например `RUB` ||
|| **status**
[`boolean`](../../data-types.md) | Статус проведения: `true` — документ проведен, `false` — не проведен ||
|| **dateStatus**
[`datetime`](../../data-types.md) | Дата и время последнего изменения статуса ||
|| **dateDocument**
[`datetime`](../../data-types.md) или `null` | Дата документа. `null`, если дата не задана ||
|| **statusBy**
[`integer`](../../data-types.md) или `null` | Идентификатор пользователя, который последним изменил статус. `null`, если статус не менялся ||
|| **total**
[`double`](../../data-types.md) | Сумма документа. `0`, если сумма не задана ||
|| **commentary**
[`string`](../../data-types.md) или `null` | Комментарий. `null`, если комментарий не задан ||
|| **title**
[`string`](../../data-types.md) | Название документа ||
|| **docNumber**
[`string`](../../data-types.md) или `null` | Номер входящего документа. `null` или пустая строка, если номер не задан ||
|| **contractorId**
[`integer`](../../data-types.md) или `null` | Идентификатор поставщика из справочника каталога. `null`, если поставщик не указан или поставщики ведутся в CRM ||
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
                "message": "В поле `status` требуется тип данных `bool` для такого запроса",
                "field": "status"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `status` | В поле `status` требуется тип данных `bool` для такого запроса | Передайте статус значением `true` или `false`. Такая же ошибка с другим типом приходит, если значение условия не подходит полю, например строка `"abc"` для `id` ||
|| — | Field contractorId is unavailable while a contractor provider is active; use catalog.document.contractor.list | Поставщики ведутся в CRM, фильтр и сортировка по `contractorId` недоступны. Используйте метод [catalog.document.contractor.list](../documentcontractor/catalog-documentcontractor-list-rest-v3.md) ||
|| — | Operator "…" is not supported for field contractorId | Без провайдера CRM используйте для `contractorId` только операторы `=`, `in`, `!=` ||
|| — | Contractor not found: … | Укажите существующий идентификатор поставщика ||
|#

#### Ошибка формата фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Не удается распознать выражение фильтра `Unknown filter condition` | Передайте `filter` массивом условий, например `[["docType","=","A"]]` ||
|#

#### Ошибка оператора фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Неизвестный оператор фильтра `like` | Используйте операторы из [обзора REST 3.0](../../rest-v3.md#operators) ||
|#

#### Ошибка пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `pagination` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` положительное число ||
|#

#### Ошибка сортировки

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `order` | Не удается распознать выражение сортировки `bad` | Передайте направление `asc` или `desc`. Регистр не важен ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select`, `filter`, `order` | Неизвестное поле `foo` для сущности `DocumentDto` | Укажите только поля из описания параметра `select`. Имена полей пишите в camelCase: `DOC_TYPE` и `*` тоже вызывают эту ошибку ||
|#

#### Ошибка формата select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `["title"]` | В `select` передан вложенный массив. Передайте `select` массивом строк, например `["id","title"]` ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у пользователя есть право «Просмотр и выбор склада» или «Просмотр каталога товаров» ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-document-add-rest-v3.md)
- [{#T}](./catalog-document-update-rest-v3.md)
- [{#T}](./catalog-document-get.md)
- [{#T}](./catalog-document-delete-rest-v3.md)
- [{#T}](./catalog-document-delete-list-rest-v3.md)
- [{#T}](./catalog-document-field-list.md)
- [{#T}](./catalog-document-field-get.md)
