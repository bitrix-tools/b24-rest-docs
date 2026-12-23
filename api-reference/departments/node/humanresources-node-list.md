# Получить список отделов humanresources.node.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр отделов» или «Просмотр команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.list` возвращает список отделов или команд.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../data-types.md) | Тип элемента структуры.

Возможные значения:

- `DEPARTMENT` — отдел
- `TEAM` — команда ||
|| **select**
[`array`](../../data-types.md) | Список полей отдела или команды. Параметр не сокращает ответ: метод всегда возвращает все поля, а неизвестное имя вызовет ошибку.

Доступные поля:

- `id` — идентификатор элемента структуры
- `name` — название отдела или команды
- `type` — тип элемента структуры
- `structureId` — идентификатор структуры компании
- `parentId` — идентификатор родительского отдела или команды
- `description` — описание элемента структуры
- `accessCode` — код доступа элемента структуры
- `userCount` — количество пользователей в отделе или команде
- `colorName` — цвет команды
- `xmlId` — внешний идентификатор элемента структуры
- `createdAt` — дата и время создания
- `updatedAt` — дата и время последнего обновления ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации:
- `page` — номер страницы, начиная с `1`
- `limit` — количество записей на страницу, по умолчанию `50`, максимум `200`
- `offset` — смещение записей. Если передан `page`, метод не учитывает `offset` ||
|#

Чтобы получить весь список, увеличивайте `page` на единицу, пока в `items` не придет меньше записей, чем указано в `limit`. Без `limit` сравнивайте с `50`. Не передавайте в `limit` больше `200`: метод вернет не больше 200 записей, а следующая страница начнется с пропуском.

Метод возвращает элементы по порядку сортировки в структуре компании, при одинаковом порядке — по возрастанию `id`. Если между запросами структуру не меняли, метод не пропустит и не повторит элементы при листании.

Метод не фильтрует и не сортирует список: параметры `filter` и `order` не влияют на ответ, но неизвестное поле в них вызовет ошибку. Найти отдел или команду по названию поможет метод [humanresources.node.search](./humanresources-node-search.md), получить дочерние отделы и команды — метод [humanresources.node.children](./humanresources-node-children.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","select":["id","name","type","structureId","parentId","description","accessCode","userCount","colorName","xmlId","createdAt","updatedAt"],"pagination":{"page":1,"limit":20,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","select":["id","name","type","structureId","parentId","description","accessCode","userCount","colorName","xmlId","createdAt","updatedAt"],"pagination":{"page":1,"limit":20,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NodeItem = {
      id: number
      name: string
      type: string
      structureId: number
      parentId: number
      description: string
      accessCode: string
      userCount: number
      colorName: string | null
      xmlId: string | null
      createdAt: ISODate | null
      updatedAt: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeListResult = {
      items: NodeItem[]
    }

    try {
      // humanresources.node.list returns a single page (max 200 records). For the whole result set
      // repeat the call with the next pagination.page until items has fewer records than limit.
      const response = await $b24.actions.v3.call.make<NodeListResult>({
        method: 'humanresources.node.list',
        params: {
          type: 'DEPARTMENT',
          select: [
            'id',
            'name',
            'type',
            'structureId',
            'parentId',
            'description',
            'accessCode',
            'userCount',
            'colorName',
            'xmlId',
            'createdAt',
            'updatedAt',
          ],
          pagination: {
            page: 1,
            limit: 20,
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
        console.info('Nodes retrieved:', result.items.length, result.items)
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
      async function listNodes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // humanresources.node.list returns a single page (max 200 records). For the whole result set
          // repeat the call with the next pagination.page until items has fewer records than limit.
          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.list',
            params: {
              type: 'DEPARTMENT',
              select: [
                'id',
                'name',
                'type',
                'structureId',
                'parentId',
                'description',
                'accessCode',
                'userCount',
                'colorName',
                'xmlId',
                'createdAt',
                'updatedAt',
              ],
              pagination: {
                page: 1,
                limit: 20,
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
          console.info('Nodes retrieved:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listNodes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "id",
        "name",
        "type",
        "structureId",
        "parentId",
        "description",
        "accessCode",
        "userCount",
        "colorName",
        "xmlId",
        "createdAt",
        "updatedAt",
    ]

    pagination = {
        "page": 1,
        "limit": 20,
        "offset": 0,
    }

    try:
        bitrix_response = client.humanresources.node.list(
            type='DEPARTMENT',
            select=select,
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
                'humanresources.node.list',
                [
                    'type' => 'DEPARTMENT',
                    'select' => [
                        'id',
                        'name',
                        'type',
                        'structureId',
                        'parentId',
                        'description',
                        'accessCode',
                        'userCount',
                        'colorName',
                        'xmlId',
                        'createdAt',
                        'updatedAt'
                    ],
                    'pagination' => [
                        'page' => 1,
                        'limit' => 20,
                        'offset' => 0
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

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.list',
        {
            type: 'DEPARTMENT',
            select: [
                'id',
                'name',
                'type',
                'structureId',
                'parentId',
                'description',
                'accessCode',
                'userCount',
                'colorName',
                'xmlId',
                'createdAt',
                'updatedAt'
            ],
            pagination: {
                page: 1,
                limit: 20,
                offset: 0
            }
        },
        function(result){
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
        'humanresources.node.list',
        [
            'type' => 'DEPARTMENT',
            'select' => [
                'id',
                'name',
                'type',
                'structureId',
                'parentId',
                'description',
                'accessCode',
                'userCount',
                'colorName',
                'xmlId',
                'createdAt',
                'updatedAt'
            ],
            'pagination' => [
                'page' => 1,
                'limit' => 20,
                'offset' => 0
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
    res, err := client.Core().Call(ctx, "humanresources.node.list", b24.Params{
    	"type":   "DEPARTMENT",
    	"select": []string{"id", "name", "type", "structureId", "parentId", "description", "accessCode", "userCount", "colorName", "xmlId", "createdAt", "updatedAt"},
    	"pagination": b24.Params{
    		"page":   1,
    		"limit":  20,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	Description string `json:"description"`
    	AccessCode  string `json:"accessCode"`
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
        "type": "DEPARTMENT",
        "select": [
            "id",
            "name",
            "type",
            "structureId",
            "parentId",
            "description",
            "accessCode",
            "userCount",
            "colorName",
            "xmlId",
            "createdAt",
            "updatedAt"
        ],
        "pagination": {"page": 1, "limit": 20, "offset": 0}
    });
    let result: Value = client.call_json("humanresources.node.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
        "result": {
            "items": [
                {
                    "id": 1,
                    "name": "Отдел продаж",
                    "type": "DEPARTMENT",
                    "structureId": 1,
                    "parentId": 0,
                    "description": "Основной отдел продаж",
                    "accessCode": "D1",
                    "userCount": 18,
                    "colorName": null,
                    "xmlId": null,
                    "createdAt": null,
                    "updatedAt": null
                },
                {
                    "id": 2,
                    "name": "Отдел маркетинга",
                    "type": "DEPARTMENT",
                    "structureId": 1,
                    "parentId": 1,
                    "description": "Отдел отвечает за продвижение продуктов компании",
                    "accessCode": "SN2",
                    "userCount": 9,
                    "colorName": null,
                    "xmlId": null,
                    "createdAt": null,
                    "updatedAt": null
                }
            ]
        },
    "time": {
        "start": 1780403500,
        "finish": 1780403500.248911,
        "duration": 0.24891114234924316,
        "processing": 0.21900415420532227,
        "date_start": "2026-06-02T15:31:40+03:00",
        "date_finish": "2026-06-02T15:31:40+03:00",
        "operating_reset_at": 1780404100,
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
[`array`](../../data-types.md) | Отделы или команды, которые пользователь может просматривать [(подробное описание)](#items). Если таких нет или записи закончились — `[]`. Общего количества записей ответ не содержит ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор отдела или команды ||
|| **name**
[`string`](../../data-types.md) | Название отдела или команды ||
|| **type**
[`string`](../../data-types.md) | Тип элемента структуры: `DEPARTMENT` — отдел, `TEAM` — команда ||
|| **structureId**
[`integer`](../../data-types.md) | Идентификатор структуры компании ||
|| **parentId**
[`integer`](../../data-types.md) | Идентификатор родительского отдела или команды. У корневого отдела — `0` ||
|| **description**
[`string`](../../data-types.md) | Описание отдела или команды. Если не задано — пустая строка ||
|| **accessCode**
[`string`](../../data-types.md) | Код, которым отдел или команду обозначают при выдаче прав доступа, например `D1` или `SN2` ||
|| **userCount**
[`integer`](../../data-types.md) | Количество пользователей в отделе или команде без учета дочерних ||
|| **colorName**
[`string`](../../data-types.md) | Цвет команды. Если не задан — `null` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор. Метод всегда возвращает `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Дата и время создания. Метод всегда возвращает `null` ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата и время последнего обновления. Метод всегда возвращает `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION",
        "message": "Не удается распознать параметр пагинации `{\"limit\":\"abc\"}`"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `limit`
`offset`
`page` | Не удается распознать параметр пагинации `#PAGE#` | Передайте числа: `limit` — от `1` до `200`, `page` — от `1`, `offset` — от `0` ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_TYPE` | Parameter "type" is required. | Передайте `type` со значением `DEPARTMENT` или `TEAM` ||
|| `INVALID_TYPE` | Invalid "type" value. Allowed: DEPARTMENT, TEAM. | Используйте `DEPARTMENT` для отдела или `TEAM` для команды ||
|#

#### Ошибки в параметре `select`

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `#FIELD#` для сущности `NodeDto` | Передайте только поля из списка `select` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `#SELECT#` | Передайте `select` как массив строк, например `["id","name"]` ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте scope `humanresources` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-get.md)
- [{#T}](./humanresources-node-search.md)
- [{#T}](./index.md)
