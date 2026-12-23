# Получить список элементов табличной части отгрузки sale.shipmentitem.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: менеджер магазина

Метод `sale.shipmentitem.list` возвращает элементы табличных частей отгрузок: какие позиции корзины и в каком количестве входят в отгрузку.

В выборку попадают и элементы системной отгрузки, в которой числится нераспределенный товар заказа. Ее `orderDeliveryId` нет в ответе метода [sale.shipment.list](../shipment/sale-shipment-list.md). Подробнее — в [обзоре раздела](./index.md#quantity).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть. Доступные поля — в объекте [sale_order_shipment_item](../data-types.md#sale_order_shipment_item).

Если не передан или передан пустой массив, возвращаются все поля ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации выбранных элементов табличной части отгрузки в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Возможные значения для `field` соответствуют полям объекта [sale_order_shipment_item](../data-types.md#sale_order_shipment_item).

Чтобы получить состав одной отгрузки, фильтруйте по `orderDeliveryId`.

Неизвестные поля в `select`, `filter` и `order` метод игнорирует без ошибки. Если ошибиться в имени поля в `filter`, метод вернет все записи.

Ключу может быть задан дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `@` — IN (в качестве значения передается массив)
- `!@` — NOT IN (в качестве значения передается массив)
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Подстрока ищется в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - "мол%" — ищем значения, начинающиеся с «мол»
    - "%мол" — ищем значения, заканчивающиеся на «мол»
    - "%мол%" — ищем значения, где «мол» может быть в любой позиции

- `%=` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении, как для `=%`

- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Возвращаются значения, в которых подстроки нет ни в одной позиции

- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - "мол%" — ищем значения, не начинающиеся с «мол»
    - "%мол" — ищем значения, не заканчивающиеся на «мол»
    - "%мол%" — ищем значения, где подстроки «мол» нет в любой позиции

- `!%=` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении, как для `!=%`

- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно
 ||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки выбранных элементов табличной части отгрузки в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Возможные значения для `field` соответствуют полям объекта [sale_order_shipment_item](../data-types.md#sale_order_shipment_item).

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания

По умолчанию элементы сортируются по возрастанию `id` ||
|| **start**
[`integer`](../../data-types.md) | Смещение для постраничной навигации. Размер страницы — 50 записей. По умолчанию `0` — первая страница.

Для второй страницы передайте `50`, для третьей — `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы.

Значение для следующей страницы приходит в поле `next` ответа ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderDeliveryId","basketId","quantity","xmlId","dateInsert","reservedQuantity"],"filter":{"<id":10,"@orderDeliveryId":[2431,2430],"basketId":2716},"order":{"id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentitem.list
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderDeliveryId","basketId","quantity","xmlId","dateInsert","reservedQuantity"],"filter":{"<id":10,"@orderDeliveryId":[2431,2430],"basketId":2716},"order":{"id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentitem.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentItemListResult = {
      shipmentItems: {
        id: number
        orderDeliveryId: number
        basketId: number
        quantity: number
        xmlId: string
        dateInsert: ISODate | null
        reservedQuantity: number
      }[]
    }

    // sale.shipmentitem.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<ShipmentItemListResult>({
        method: 'sale.shipmentitem.list',
        params: {
          select: [
            'id',
            'orderDeliveryId',
            'basketId',
            'quantity',
            'xmlId',
            'dateInsert',
            'reservedQuantity',
          ],
          filter: {
            '<id': 10,
            '@orderDeliveryId': [2431, 2430],
            basketId: 2716,
          },
          order: {
            id: 'desc',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Shipment items count:', result.shipmentItems.length, result.shipmentItems)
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
      async function listShipmentItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.shipmentitem.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentitem.list',
            params: {
              select: [
                'id',
                'orderDeliveryId',
                'basketId',
                'quantity',
                'xmlId',
                'dateInsert',
                'reservedQuantity',
              ],
              filter: {
                '<id': 10,
                '@orderDeliveryId': [2431, 2430],
                basketId: 2716,
              },
              order: {
                id: 'desc',
              },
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
          console.info('Shipment items count:', result.shipmentItems.length, result.shipmentItems)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listShipmentItems)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentitem.list(
            select=[
                "id",
                "orderDeliveryId",
                "basketId",
                "quantity",
                "xmlId",
                "dateInsert",
                "reservedQuantity",
            ],
            filter={
                "<id": 10,
                "@orderDeliveryId": [
                    2431,
                    2430,
                ],
                "basketId": 2716,
            },
            order={
                "id": "desc",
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
                'sale.shipmentitem.list',
                [
                    'select' => [
                        'id',
                        'orderDeliveryId',
                        'basketId',
                        'quantity',
                        'xmlId',
                        'dateInsert',
                        'reservedQuantity',
                    ],
                    'filter' => [
                        '<id'            => 10,
                        '@orderDeliveryId' => [2431, 2430],
                        'basketId'       => 2716,
                    ],
                    'order' => [
                        'id' => 'desc',
                    ],
                    'start' => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching shipment items: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentitem.list", {
            "select": [
                "id",
                "orderDeliveryId",
                "basketId",
                "quantity",
                "xmlId",
                "dateInsert",
                "reservedQuantity",
            ],
            "filter": {
                "<id": 10,
                "@orderDeliveryId": [2431, 2430],
                "basketId": 2716,
            },
            "order": {
                "id": "desc",
            },
            "start": 0
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.shipmentitem.list',
        [
            'select' => [
                "id",
                "orderDeliveryId",
                "basketId",
                "quantity",
                "xmlId",
                "dateInsert",
                "reservedQuantity",
            ],
            'filter' => [
                "<id" => 10,
                "@orderDeliveryId" => [2431, 2430],
                "basketId" => 2716,
            ],
            'order' => [
                "id" => "desc",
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
    res, err := client.Core().Call(ctx, "sale.shipmentitem.list", b24.Params{
    	"select": []string{"id", "orderDeliveryId", "basketId", "quantity", "xmlId", "dateInsert", "reservedQuantity"},
    	"filter": b24.Params{
    		"<id":              10,
    		"@orderDeliveryId": []int{2431, 2430},
    		"basketId":         2716,
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentitem.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "shipmentItems".
    raw, ok := b24.Unwrap(res.Result, "shipmentItems")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа shipmentItems")
    }

    var items []struct {
    	BasketID         b24.ID `json:"basketId"`
    	DateInsert       string `json:"dateInsert"`
    	ID               b24.ID `json:"id"`
    	OrderDeliveryID  b24.ID `json:"orderDeliveryId"`
    	Quantity         float64 `json:"quantity"`
    	ReservedQuantity float64 `json:"reservedQuantity"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.BasketID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "id",
            "orderDeliveryId",
            "basketId",
            "quantity",
            "xmlId",
            "dateInsert",
            "reservedQuantity"
        ],
        "filter": {
            "<id": 10,
            "@orderDeliveryId": [2431, 2430],
            "basketId": 2716
        },
        "order": {"id": "desc"},
        "start": 0
    });
    let page = client.call("sale.shipmentitem.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "shipmentItems":[
            {
                "basketId":2716,
                "dateInsert":"2024-04-11T09:10:34+03:00",
                "id":7,
                "orderDeliveryId":2431,
                "quantity":5,
                "reservedQuantity":0,
                "xmlId":"myNewXmlId"
            },
            {
                "basketId":2716,
                "dateInsert":"2024-04-08T10:36:24+03:00",
                "id":1,
                "orderDeliveryId":2430,
                "quantity":5,
                "reservedQuantity":0,
                "xmlId":"myXmlId2"
            }
        ]
    },
    "total":2,
    "time":{
        "start":1712819741.592596,
        "finish":1712819741.796288,
        "duration":0.20369195938110352,
        "processing":0.01679706573486328,
        "date_start":"2024-04-11T10:15:41+03:00",
        "date_finish":"2024-04-11T10:15:41+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Возвращается, если найдено больше записей, чем уместилось на текущей странице ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных записей ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **shipmentItems**
[`sale_order_shipment_item[]`](../data-types.md#sale_order_shipment_item) | Массив элементов табличной части отгрузки. Набор полей в каждом элементе задает параметр `select`. Если ничего не найдено, массив пустой ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"200040300010",
    "error_description":"Access Denied"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `200040300010` | `Access Denied`

Недостаточно прав для чтения элементов табличной части отгрузки ||
|| `100` | `Invalid order "<VALUE>"`

В `order` передано направление сортировки, отличное от `asc` и `desc` ||
|| `100` | `Order must be a string`

Направление сортировки в `order` передано не строкой ||
|| `0` | Другие ошибки (например, фатальные ошибки) ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-item-add.md)
- [{#T}](./sale-shipment-item-update.md)
- [{#T}](./sale-shipment-item-get.md)
- [{#T}](./sale-shipment-item-delete.md)
- [{#T}](./sale-shipment-item-get-fields.md)
