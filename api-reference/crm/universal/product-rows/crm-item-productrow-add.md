# Добавить товарную позицию в объект CRM crm.item.productrow.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: требуется право на изменение объекта CRM, в который добавляется товарная позиция

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.productrow.add](../../rest-v3/product-rows/crm-entity-product-row-add-rest-v3.md).

{% endnote %}

Метод `crm.item.productrow.add` добавляет товарную позицию в объект CRM.

Метод добавляет одну позицию и не изменяет остальные. Чтобы заменить весь набор товарных позиций объекта CRM, используйте метод [crm.item.productrow.set](./crm-item-productrow-set.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Объект, содержащий значения полей для добавления товарной позиции в объект CRM [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

Передайте `productId` (идентификатор товара из каталога) или `productName` (название произвольной позиции). Полный список полей с типами и признаком доступности для записи возвращает метод [crm.item.productrow.fields](./crm-item-productrow-fields.md).

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор объекта CRM ||
|| **ownerType***
[`string`](../../../data-types.md) | Краткий символьный код [типа объекта CRM](../../data-types.md#object_type): `L` — лид, `D` — сделка, `Q` — предложение, `SI` — новый счет, `T` и шестнадцатеричный идентификатор типа — смарт-процесс ||
|| **productId**
[`catalog_product.id`](../../../catalog/data-types.md#catalog_product) | Идентификатор товара из каталога.
Если не передан, создается позиция без привязки к каталогу ||
|| **productName**
[`string`](../../../data-types.md) | Название товара в товарной позиции.
Если не передано, но передано значение `productId`, то используется название товара из каталога товаров ||
|| **price**
[`double`](../../../data-types.md) | Цена за единицу товарной позиции с учетом скидок и налогов. Указывается в валюте объекта CRM.
Если не передана, цена будет равна `0` — даже когда передан `productId` с ценой в каталоге ||
|| **quantity**
[`double`](../../../data-types.md) | Количество товара.
По умолчанию — `1` ||
|| **discountTypeId**
[`integer`](../../../data-types.md) | Тип скидки.
Возможные значения:
- `1` — абсолютное значение
- `2` — процентное значение
По умолчанию — `2` ||
|| **discountRate**
[`double`](../../../data-types.md) | Значение скидки в процентах (если используется тип скидки с процентным значением) ||
|| **discountSum**
[`double`](../../../data-types.md) | Абсолютное значение скидки (если используется тип скидки с абсолютным значением) ||
|| **taxRate**
[`double`](../../../data-types.md) | Ставка налога в процентах. Значение должно совпадать со ставкой НДС из каталога, список ставок вернет метод [catalog.vat.list](../../../catalog/vat/catalog-vat-list.md). Можно передать `0`, `null` или пустое значение: `0` означает нулевую ставку, `null` и пустое значение — отсутствие налога ||
|| **taxIncluded**
[`string`](../../../data-types.md) | Индикатор того, включен ли налог в стоимость.
Возможные значения:
- `Y` — налог включен
- `N` — налог не включен
По умолчанию — `N` ||
|| **taxName**
[`string`](../../../data-types.md) | Название налоговой ставки. Например, `НДС 20`.
Это только подпись: в расчете участвует значение `taxRate`, а `taxName` метод сохраняет как есть. Если не передать `taxName`, при `taxRate: 0` название будет пустым, а при `taxRate: null` — `Без НДС` ||
|| **measureCode**
[`catalog_measure.code`](../../../catalog/data-types.md#catalog_measure) | Код единицы измерения.
Если не передано, но передано значение `productId`, то используется единица измерения из каталога товаров ||
|| **sort**
[`integer`](../../../data-types.md) | Сортировка ||
|#

Поля `id`, `priceAccount`, `priceExclusive`, `priceNetto`, `priceBrutto`, `measureName`, `type`, `customized`, `xmlId` и `storeId` метод рассчитывает сам. Переданные значения этих полей метод игнорирует без ошибки.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":13142,"ownerType":"D","productId":9621,"price":80000,"quantity":2,"discountTypeId":2,"discountRate":20,"taxRate":20,"taxIncluded":"Y","measureCode":796,"sort":10}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.productrow.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":13142,"ownerType":"D","productId":9621,"price":80000,"quantity":2,"discountTypeId":2,"discountRate":20,"taxRate":20,"taxIncluded":"Y","measureCode":796,"sort":10},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.productrow.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductRowAddResult = {
      productRow: {
        id: number
        ownerId: number
        ownerType: string
        productId: number
        price: number
        quantity: number
        discountTypeId: number
        discountRate: number
        taxRate: number | null
        taxIncluded: string
        measureCode: number
        sort: number
        type: number
        productName: string
        priceAccount: number
        priceExclusive: number
        priceNetto: number
        priceBrutto: number
        discountSum: number
        customized: string
        measureName: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductRowAddResult>({
        method: 'crm.item.productrow.add',
        params: {
          fields: {
            ownerId: 13142,
            ownerType: 'D',
            productId: 9621,
            price: 80000,
            quantity: 2,
            discountTypeId: 2,
            discountRate: 20,
            taxRate: 20,
            taxIncluded: 'Y',
            measureCode: 796,
            sort: 10,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productRow.id, result.productRow.productName, result.productRow.price)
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
      async function addProductRow() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.productrow.add',
            params: {
              fields: {
                ownerId: 13142,
                ownerType: 'D',
                productId: 9621,
                price: 80000,
                quantity: 2,
                discountTypeId: 2,
                discountRate: 20,
                taxRate: 20,
                taxIncluded: 'Y',
                measureCode: 796,
                sort: 10,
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
          console.info(result.productRow.id, result.productRow.productName, result.productRow.price)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addProductRow)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.productrow.add(
            fields={
                "ownerId": 13142,
                "ownerType": "D",
                "productId": 9621,
                "price": 80000,
                "quantity": 2,
                "discountTypeId": 2,
                "discountRate": 20,
                "taxRate": 20,
                "taxIncluded": "Y",
                "measureCode": 796,
                "sort": 10,
            },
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
                'crm.item.productrow.add',
                [
                    'fields' => [
                        'ownerId'        => 13142,
                        'ownerType'      => 'D',
                        'productId'      => 9621,
                        'price'          => 80000,
                        'quantity'       => 2,
                        'discountTypeId' => 2,
                        'discountRate'   => 20,
                        'taxRate'        => 20,
                        'taxIncluded'    => 'Y',
                        'measureCode'    => 796,
                        'sort'           => 10,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding product row: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.item.productrow.add', {
            fields: {
                ownerId: 13142,
                ownerType: 'D',
                productId: 9621,
                price: 80000,
                quantity: 2,
                discountTypeId: 2,
                discountRate: 20,
                taxRate: 20,
                taxIncluded: 'Y',
                measureCode: 796,
                sort: 10,
            },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.productrow.add',
        [
            'fields' => [
                'ownerId' => 13142,
                'ownerType' => 'D',
                'productId' => 9621,
                'price' => 80000,
                'quantity' => 2,
                'discountTypeId' => 2,
                'discountRate' => 20,
                'taxRate' => 20,
                'taxIncluded' => 'Y',
                'measureCode' => 796,
                'sort' => 10,
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.item.productrow.add", b24.Params{
    	"fields": b24.Params{
    		"ownerId":        13142,
    		"ownerType":      "D",
    		"productId":      9621,
    		"price":          80000,
    		"quantity":       2,
    		"discountTypeId": 2,
    		"discountRate":   20,
    		"taxRate":        20,
    		"taxIncluded":    "Y",
    		"measureCode":    796,
    		"sort":           10,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.item.productrow.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "productRow".
    raw, ok := b24.Unwrap(res.Result, "productRow")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа productRow")
    }

    var item struct {
    	ID        b24.ID  `json:"id"`
    	OwnerID   b24.ID  `json:"ownerId"`
    	OwnerType string  `json:"ownerType"`
    	ProductID b24.ID  `json:"productId"`
    	Price     float64 `json:"price"`
    	Quantity  float64 `json:"quantity"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.OwnerID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "ownerId": 13142,
            "ownerType": "D",
            "productId": 9621,
            "price": 80000,
            "quantity": 2,
            "discountTypeId": 2,
            "discountRate": 20,
            "taxRate": 20,
            "taxIncluded": "Y",
            "measureCode": 796,
            "sort": 10
        }
    });
    let result: Value = client.call_json("crm.item.productrow.add", &params).await?;
    ```

{% endlist %}

## Ответ в случае успеха

HTTP-статус: **200**

```json
{
   "result":{
      "productRow":{
         "id":17647,
         "ownerId":13142,
         "ownerType":"D",
         "productId":9621,
         "price":80000,
         "quantity":2,
         "discountTypeId":2,
         "discountRate":20,
         "taxRate":20,
         "taxIncluded":"Y",
         "measureCode":796,
         "sort":10,
         "type":4,
         "productName":"iphone 14",
         "priceAccount":80000,
         "priceExclusive":66666.66666667,
         "priceNetto":83333.33333333,
         "priceBrutto":100000,
         "discountSum":16666.66666667,
         "customized":"Y",
         "measureName":"шт",
         "xmlId":""
      }
   },
   "time":{
      "start":1716887721.77879,
      "finish":1716887723.259695,
      "duration":1.4809050559997559,
      "processing":1.2986550331115723,
      "date_start":"2024-05-28T12:15:21+03:00",
      "date_finish":"2024-05-28T12:15:23+03:00"
   }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **productRow**
[`crm_item_product_row`](../../data-types.md#crm_item_product_row) | Объект с информацией о добавленной товарной позиции ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
   "error":"OWNER_NOT_FOUND",
   "error_description":"Owner was not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `ENTITY_TYPE_NOT_SUPPORTED` | Этот тип объектов CRM не поддерживает товарные позиции ||
|| `ACCESS_DENIED` | У пользователя нет права на изменение объекта CRM, в который добавляется позиция ||
|| `OWNER_NOT_FOUND` | Переданный объект CRM не найден ||
|| `INVALID_ARG_VALUE` | Товар с переданным `productId` не найден в каталоге ||
|| `CRM_PRODUCTROW_TAX_RATE_INVALID` | `Неверное значение поля "Налог"` — в `taxRate` передана ставка, которой нет среди ставок НДС каталога ||
|| `CRM_ORDER_DEAL_NEGATIVE_DEAL_TOTAL` | `Сумма сделки с привязанным заказом не может быть меньше нуля. Измените товары` — к сделке привязан заказ, и после добавления позиции сумма сделки стала бы меньше нуля ||
|| `100` | Не переданы обязательные параметры ||
|| `0` | `Недостаточно прав для изменения цены товара` — у пользователя нет права Торгового каталога на изменение цены товара, а переданная цена отличается от цены в каталоге или от текущей цены позиции ||
|| `0` | `Недостаточно прав для изменения скидки товара` — у пользователя нет права Торгового каталога на установку скидки, а переданная скидка отличается от текущей ||
|| `0` | Другие ошибки (например, фатальные ошибки) ||
|#

{% include notitle [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-item-productrow-update.md)
- [{#T}](./crm-item-productrow-get.md)
- [{#T}](./crm-item-productrow-list.md)
- [{#T}](./crm-item-productrow-delete.md)
- [{#T}](./crm-item-productrow-set.md)
- [{#T}](./crm-item-productrow-get-available-for-payment.md)
- [{#T}](./crm-item-productrow-fields.md)
