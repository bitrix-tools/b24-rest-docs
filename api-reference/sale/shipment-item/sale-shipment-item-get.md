# Получить элемент табличной части отгрузки sale.shipmentitem.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: менеджер магазина

Метод `sale.shipmentitem.get` возвращает элемент табличной части отгрузки по идентификатору: позицию корзины, отгрузку и количество товара. Для элемента системной отгрузки, в которой числится нераспределенный товар заказа, метод возвращает пустой массив без ошибки — состав системной отгрузки получайте методом [sale.shipmentitem.list](./sale-shipment-item-list.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_order_shipment_item.id`](../data-types.md#sale_order_shipment_item) | Идентификатор элемента табличной части отгрузки.

Можно получить методом [sale.shipmentitem.list](./sale-shipment-item-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentitem.get
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentitem.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentItemGetResult = {
      shipmentItem: {
        basketId: number,
        dateInsert: ISODate,
        id: number,
        orderDeliveryId: number,
        quantity: number,
        reservedQuantity: number,
        xmlId: string,
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentItemGetResult>({
        method: 'sale.shipmentitem.get',
        params: {
          id: 7,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.shipmentItem.id, result.shipmentItem.basketId, result.shipmentItem.quantity)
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
      async function getShipmentItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentitem.get',
            params: {
              id: 7,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.shipmentItem.id, result.shipmentItem.basketId, result.shipmentItem.quantity)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getShipmentItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentitem.get(
            bitrix_id=7,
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
                'sale.shipmentitem.get',
                [
                    'id' => 7
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Data: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting shipment item: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentitem.get", {
            "id": 7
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
        'sale.shipmentitem.get',
        [
            'id' => 7
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.shipmentitem.get", b24.Params{
    	"id": 7,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentitem.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "shipmentItem".
    raw, ok := b24.Unwrap(res.Result, "shipmentItem")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа shipmentItem")
    }

    var item struct {
    	BasketID         b24.ID `json:"basketId"`
    	DateInsert       string `json:"dateInsert"`
    	ID               b24.ID `json:"id"`
    	OrderDeliveryID  b24.ID `json:"orderDeliveryId"`
    	Quantity         float64 `json:"quantity"`
    	ReservedQuantity float64 `json:"reservedQuantity"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.BasketID, item.DateInsert)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 7});
    let result: Value = client.call_json("sale.shipmentitem.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "shipmentItem":{
            "basketId":2716,
            "dateInsert":"2024-04-11T09:10:34+03:00",
            "id":7,
            "orderDeliveryId":2431,
            "quantity":5,
            "reservedQuantity":0,
            "xmlId":"myNewXmlId"
        }
    },
    "time":{
        "start":1712819691.140072,
        "finish":1712819691.534972,
        "duration":0.394899845123291,
        "processing":0.21921396255493164,
        "date_start":"2024-04-11T10:14:51+03:00",
        "date_finish":"2024-04-11T10:14:51+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **shipmentItem**
[`sale_order_shipment_item`](../data-types.md#sale_order_shipment_item) | Элемент табличной части отгрузки. Поля:
- `id` — идентификатор элемента табличной части отгрузки, `integer`
- `orderDeliveryId` — идентификатор отгрузки, `integer`
- `basketId` — идентификатор позиции корзины, `integer`
- `quantity` — количество товара в отгрузке, `double`
- `reservedQuantity` — зарезервированное количество, `double`
- `xmlId` — внешний идентификатор, `string`
- `dateInsert` — дата добавления элемента, `datetime`

Для элемента системной отгрузки возвращается пустой массив ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"201240400001",
    "error_description":"shipment item is not exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `201240400001` | `shipment item is not exists`

Элемент табличной части отгрузки с указанным `id` не найден ||
|| `200040300010` | `Access Denied`

Недостаточно прав для чтения элемента табличной части отгрузки ||
|| `100` | `Bitrix\Sale\ShipmentItem constructor must be is public`

Не указан параметр `id` ||
|| `0` | Другие ошибки (например, фатальные ошибки) ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-item-add.md)
- [{#T}](./sale-shipment-item-update.md)
- [{#T}](./sale-shipment-item-list.md)
- [{#T}](./sale-shipment-item-delete.md)
- [{#T}](./sale-shipment-item-get-fields.md)