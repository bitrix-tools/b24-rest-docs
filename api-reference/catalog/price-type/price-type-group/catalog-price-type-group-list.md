# Получить список привязок типов цен к группам покупателей catalog.priceTypeGroup.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр каталога товаров» или «Управление типами цен»

Метод `catalog.priceTypeGroup.list` возвращает список привязок типов цен к группам покупателей.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md)| Массив со списком полей [catalog_price_type_group](../../data-types.md#catalog_price_type_group), которые необходимо выбрать.

Если массив не передан или же передан пустой массив, то будут выбраны все доступные поля привязки
||
|| **filter**
[`object`](../../../data-types.md)| Объект для фильтрации выбранных привязок в формате `{"field_1": "value_1", ..., "field_N": "value_N"}`.

Возможные значения для `field` соответствуют полям объекта [catalog_price_type_group](../../data-types.md#catalog_price_type_group).

Ключу может быть задан дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении
- `%=` — LIKE (аналогично `=%`)
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении
- `!%=` — NOT LIKE (аналогично `!=%`)
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно

Если условия фильтра не соответствуют ни одной записи, метод вернет пустой список
||
|| **order**
[`object`](../../../data-types.md)| Объект для сортировки выбранных привязок в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Возможные значения для `field` соответствуют полям объекта [catalog_price_type_group](../../data-types.md#catalog_price_type_group).

Возможные значения для `order`:

- `asc` — в порядке возрастания
- `desc` — в порядке убывания
||
|| **start**
[`integer`](../../../data-types.md)| Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","catalogGroupId","groupId","access"],"filter":{"catalogGroupId":9,"groupId":23},"order":{"id":"ASC"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.priceTypeGroup.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","catalogGroupId","groupId","access"],"filter":{"catalogGroupId":9,"groupId":23},"order":{"id":"ASC"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.priceTypeGroup.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PriceTypeGroupsResult = {
      priceTypeGroups: {
        id: number
        catalogGroupId: number
        groupId: number
        access: string
      }[]
    }

    try {
      // catalog.priceTypeGroup.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PriceTypeGroupsResult>({
        method: 'catalog.priceTypeGroup.list',
        params: {
          select: ['id', 'catalogGroupId', 'groupId', 'access'],
          filter: { catalogGroupId: 9, groupId: 23 },
          order: { id: 'ASC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Price type groups:', result.priceTypeGroups, 'Count:', result.priceTypeGroups.length)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchPriceTypeGroupList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // catalog.priceTypeGroup.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'catalog.priceTypeGroup.list',
            params: {
              select: ['id', 'catalogGroupId', 'groupId', 'access'],
              filter: { catalogGroupId: 9, groupId: 23 },
              order: { id: 'ASC' },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Price type groups:', result.priceTypeGroups, 'Count:', result.priceTypeGroups.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPriceTypeGroupList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price_type_group.list(
            select=[
                "id",
                "catalogGroupId",
                "groupId",
                "access",
            ],
            filter={
                "catalogGroupId": 9,
                "groupId": 23,
            },
            order={
                "id": "ASC",
            },
            start=0,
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'catalog.priceTypeGroup.list',
                [
                    'select' => ['id', 'catalogGroupId', 'groupId', 'access'],
                    'filter' => [
                        'catalogGroupId' => 9,
                        'groupId' => 23
                    ],
                    'order' => [
                        'id' => 'ASC'
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing price type groups: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.priceTypeGroup.list',
        {
            select: ['id', 'catalogGroupId', 'groupId', 'access'],
            filter: {
                catalogGroupId: 9,
                groupId: 23
            },
            order: {
                id: 'ASC'
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
            result.next();
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.priceTypeGroup.list',
        [
            'select' => ['id', 'catalogGroupId', 'groupId', 'access'],
            'filter' => [
                'catalogGroupId' => 9,
                'groupId' => 23
            ],
            'order' => [
                'id' => 'ASC'
            ],
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "catalog.priceTypeGroup.list", b24.Params{
    	"select": []string{"id", "catalogGroupId", "groupId", "access"},
    	"filter": b24.Params{
    		"catalogGroupId": 9,
    		"groupId":        23,
    	},
    	"order": b24.Params{
    		"id": "ASC",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.priceTypeGroup.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "priceTypeGroups".
    raw, ok := b24.Unwrap(res.Result, "priceTypeGroups")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа priceTypeGroups")
    }

    var items []struct {
    	Access         string `json:"access"`
    	CatalogGroupID b24.ID `json:"catalogGroupId"`
    	GroupID        b24.ID `json:"groupId"`
    	ID             b24.ID `json:"id"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Access)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "catalogGroupId", "groupId", "access"],
        "filter": {"catalogGroupId": 9, "groupId": 23},
        "order": {"id": "ASC"},
        "start": 0
    });
    let page = client.call("catalog.priceTypeGroup.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "priceTypeGroups": [
            {
                "access": "Y",
                "catalogGroupId": 9,
                "groupId": 23,
                "id": 109
            },
            {
                "access": "N",
                "catalogGroupId": 9,
                "groupId": 23,
                "id": 111
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1774259997,
        "finish": 1774259997.152525,
        "duration": 0.1525249481201172,
        "processing": 0,
        "date_start": "2026-03-23T12:59:57+03:00",
        "date_finish": "2026-03-23T12:59:57+03:00",
        "operating_reset_at": 1774260597,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа ||
|| **result.priceTypeGroups**
[`catalog_price_type_group[]`](../../data-types.md#catalog_price_type_group) | Массив объектов с информацией о выбранных привязках типов цен к группам покупателей, структура зависит от параметра `select` ||
|| **total**
[`integer`](../../../data-types.md) | Общее количество найденных записей ||
|| **next**
[`integer`](../../../data-types.md) | Значение параметра `start` для получения следующей страницы. Поле отсутствует, если получена последняя страница ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200040300010",
    "error_description": "Access Denied"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300010` | Access Denied | Недостаточно прав на просмотр каталога ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-price-type-group-add.md)
- [{#T}](./catalog-price-type-group-delete.md)
- [{#T}](./catalog-price-type-group-get-fields.md)

