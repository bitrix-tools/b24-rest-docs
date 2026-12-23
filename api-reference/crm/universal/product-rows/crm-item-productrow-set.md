# Сохранить товарные позиции объекта CRM crm.item.productrow.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: требуется право на изменение объекта CRM, товарные позиции которого сохраняются

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.productrow.replace](../../rest-v3/product-rows/crm-entity-product-row-replace-rest-v3.md).

{% endnote %}

Метод `crm.item.productrow.set` сохраняет набор товарных позиций объекта CRM.

{% note warning "" %}

Метод заменяет все товарные позиции объекта CRM на переданный набор. Позиции, которых нет в `productRows`, удаляются вместе со своими строками в [оплатах](../payment/products-in-payment/index.md), а сумма объекта CRM пересчитывается. Если передать пустой массив, объект CRM останется без товарных позиций.

Чтобы добавить одну позицию, не изменяя остальные, используйте метод [crm.item.productrow.add](./crm-item-productrow-add.md).

{% endnote %}

Набор сохраняется целиком: если хотя бы одна позиция не прошла проверку, метод вернет ошибку `INVALID_ARG_VALUE` и не изменит товарные позиции объекта CRM.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор объекта CRM ||
|| **ownerType***
[`string`](../../../data-types.md) | Краткий символьный код [типа объекта CRM](../../data-types.md#object_type): `L` — лид, `D` — сделка, `Q` — предложение, `SI` — новый счет, `T` и шестнадцатеричный идентификатор типа — смарт-процесс ||
|| **productRows***
[`object[]`](../../../data-types.md) | Массив объектов с информацией о товарных позициях, которые нужно сохранить в объекте [(подробное описание)](#productRows).

Каждая позиция сохраняется отдельно: одинаковые позиции не объединяются в одну ||
|#

### Параметр productRows {#productRows}

Передайте в каждой позиции `productId` (идентификатор товара из каталога) или `productName` (название произвольной позиции).

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`crm_item_product_row.id`](../../data-types.md#crm_item_product_row) | Идентификатор существующей товарной позиции. Получить его можно методом [crm.item.productrow.list](./crm-item-productrow-list.md).
Передайте `id`, чтобы сохранить позицию с тем же идентификатором. Позиция без `id`, которая совпадает с текущей по всем полям, тоже сохраняет свой идентификатор. Остальные позиции без `id` создаются заново.
Если передать `id` несуществующей позиции или позиции другого объекта CRM, метод создаст новую позицию и не вернет ошибку ||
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

Поля `priceAccount`, `priceExclusive`, `priceNetto`, `priceBrutto`, `measureName`, `type`, `customized`, `xmlId` и `storeId` метод рассчитывает сам. Переданные значения этих полей метод игнорирует без ошибки: обратная отправка позиции, полученной методом [crm.item.productrow.list](./crm-item-productrow-list.md), их не изменит.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerType":"D","ownerId":13143,"productRows":[{"productId":9621,"price":99999.99,"quantity":1,"sort":10},{"productId":9623,"price":15900,"quantity":2,"sort":10}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.productrow.set
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerType":"D","ownerId":13143,"productRows":[{"productId":9621,"price":99999.99,"quantity":1,"sort":10},{"productId":9623,"price":15900,"quantity":2,"sort":10}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.productrow.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductRowsResult = {
      productRows: {
        id: number
        ownerId: number
        ownerType: string
        productId: number
        productName: string
        price: number
        priceAccount: number
        priceExclusive: number
        priceNetto: number
        priceBrutto: number
        quantity: number
        discountTypeId: number
        discountRate: number
        discountSum: number
        taxRate: number | null
        taxIncluded: string
        taxName: string
        customized: string
        measureCode: number
        measureName: string
        sort: number
        xmlId: string
        type: number
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductRowsResult>({
        method: 'crm.item.productrow.set',
        params: {
          ownerType: 'D',
          ownerId: 13143,
          productRows: [
            {
              productId: 9621,
              price: 99999.99,
              quantity: 1,
              sort: 10,
            },
            {
              productId: 9623,
              price: 15900,
              quantity: 2,
              sort: 10,
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productRows)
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
      async function setProductRows() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.productrow.set',
            params: {
              ownerType: 'D',
              ownerId: 13143,
              productRows: [
                {
                  productId: 9621,
                  price: 99999.99,
                  quantity: 1,
                  sort: 10,
                },
                {
                  productId: 9623,
                  price: 15900,
                  quantity: 2,
                  sort: 10,
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.productRows)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setProductRows)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.productrow.set(
            owner_type="D",
            owner_id=13143,
            product_rows=[
                {
                    "productId": 9621,
                    "price": 99999.99,
                    "quantity": 1,
                    "sort": 10,
                },
                {
                    "productId": 9623,
                    "price": 15900,
                    "quantity": 2,
                    "sort": 10,
                },
            ],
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
                'crm.item.productrow.set',
                [
                    'ownerType'   => 'D',
                    'ownerId'     => 13143,
                    'productRows' => [
                        [
                            'productId' => 9621,
                            'price'     => 99999.99,
                            'quantity'  => 1,
                            'sort'      => 10,
                        ],
                        [
                            'productId' => 9623,
                            'price'     => 15900,
                            'quantity'  => 2,
                            'sort'      => 10,
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting product rows: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.item.productrow.set', {
            ownerType: 'D',
            ownerId: 13143,
            productRows: [{
                    productId: 9621,
                    price: 99999.99,
                    quantity: 1,
                    sort: 10,
                },
                {
                    productId: 9623,
                    price: 15900,
                    quantity: 2,
                    sort: 10,
                },

            ],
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
        'crm.item.productrow.set',
        [
            'ownerType' => 'D',
            'ownerId' => 13143,
            'productRows' => [
                [
                    'productId' => 9621,
                    'price' => 99999.99,
                    'quantity' => 1,
                    'sort' => 10,
                ],
                [
                    'productId' => 9623,
                    'price' => 15900,
                    'quantity' => 2,
                    'sort' => 10,
                ]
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
    res, err := client.Core().Call(ctx, "crm.item.productrow.set", b24.Params{
    	"ownerType": "D",
    	"ownerId":   13143,
    	"productRows": []b24.Params{
    		{
    			"productId": 9621,
    			"price":     99999.99,
    			"quantity":  1,
    			"sort":      10,
    		},
    		{
    			"productId": 9623,
    			"price":     15900,
    			"quantity":  2,
    			"sort":      10,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.item.productrow.set: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "productRows".
    raw, ok := b24.Unwrap(res.Result, "productRows")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа productRows")
    }

    var items []struct {
    	ID          b24.ID  `json:"id"`
    	OwnerID     b24.ID  `json:"ownerId"`
    	OwnerType   string  `json:"ownerType"`
    	ProductID   b24.ID  `json:"productId"`
    	ProductName string  `json:"productName"`
    	Price       float64 `json:"price"`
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
    // REST v1
    let params = json!({
        "ownerType": "D",
        "ownerId": 13143,
        "productRows": [
            {
                "productId": 9621,
                "price": 99999.99,
                "quantity": 1,
                "sort": 10
            },
            {
                "productId": 9623,
                "price": 15900,
                "quantity": 2,
                "sort": 10
            }
        ]
    });
    let result: Value = client.call_json("crm.item.productrow.set", &params).await?;
    ```

{% endlist %}

## Ответ в случае успеха

HTTP-статус: **200**

```json
{
   "result":{
      "productRows":[
         {
            "id":17654,
            "ownerId":13143,
            "ownerType":"D",
            "productId":9621,
            "productName":"iphone 14",
            "price":99999.99,
            "priceAccount":99999.99,
            "priceExclusive":99999.99,
            "priceNetto":99999.99,
            "priceBrutto":99999.99,
            "quantity":1,
            "discountTypeId":2,
            "discountRate":0,
            "discountSum":0,
            "taxRate":null,
            "taxIncluded":"N",
            "taxName":"Без НДС",
            "customized":"Y",
            "measureCode":796,
            "measureName":"шт",
            "sort":10,
            "xmlId":"",
            "type":4
         },
         {
            "id":17655,
            "ownerId":13143,
            "ownerType":"D",
            "productId":9623,
            "productName":"iphone 10xs",
            "price":15900,
            "priceAccount":15900,
            "priceExclusive":15900,
            "priceNetto":15900,
            "priceBrutto":15900,
            "quantity":2,
            "discountTypeId":2,
            "discountRate":0,
            "discountSum":0,
            "taxRate":null,
            "taxIncluded":"N",
            "taxName":"Без НДС",
            "customized":"Y",
            "measureCode":796,
            "measureName":"шт",
            "sort":10,
            "xmlId":"",
            "type":4
         }
      ]
   },
   "time":{
      "start":1716895718.887229,
      "finish":1716895719.316293,
      "duration":0.4290640354156494,
      "processing":0.20114707946777344,
      "date_start":"2024-05-28T14:28:38+03:00",
      "date_finish":"2024-05-28T14:28:39+03:00"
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
|| **productRows**
[`crm_item_product_row[]`](../../data-types.md#crm_item_product_row) | Массив объектов с информацией о всех товарных позициях объекта CRM после сохранения. Метод возвращает их сразу, без постраничной навигации ||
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
|| `ACCESS_DENIED` | У пользователя нет права на изменение объекта CRM ||
|| `OWNER_NOT_FOUND` | Переданный объект CRM не найден ||
|| `INVALID_ARG_VALUE` | Товар с переданным `productId` не найден в каталоге ||
|| `CRM_PRODUCTROW_TAX_RATE_INVALID` | `Неверное значение поля "Налог"` — в `taxRate` передана ставка, которой нет среди ставок НДС каталога ||
|| `CRM_ORDER_DEAL_NEGATIVE_DEAL_TOTAL` | `Сумма сделки с привязанным заказом не может быть меньше нуля. Измените товары` — к сделке привязан заказ, а сумма переданных позиций меньше нуля. Товары сделки не меняются ||
|| `100` | Не переданы обязательные параметры ||
|| `0` | `Недостаточно прав для изменения цены товара` — у пользователя нет права Торгового каталога на изменение цены товара, а переданная цена отличается от цены в каталоге или от текущей цены позиции ||
|| `0` | `Недостаточно прав для изменения скидки товара` — у пользователя нет права Торгового каталога на установку скидки, а переданная скидка отличается от текущей ||
|| `0` | Другие ошибки (например, фатальные ошибки) ||
|#

{% include notitle [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-item-productrow-add.md)
- [{#T}](./crm-item-productrow-update.md)
- [{#T}](./crm-item-productrow-get.md)
- [{#T}](./crm-item-productrow-list.md)
- [{#T}](./crm-item-productrow-delete.md)
- [{#T}](./crm-item-productrow-get-available-for-payment.md)
- [{#T}](./crm-item-productrow-fields.md)
