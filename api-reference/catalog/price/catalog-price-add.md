# Добавить цену товара catalog.price.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Изменение цены продажи товара» и правом изменять цены товара в инфоблоке каталога

Метод `catalog.price.add` добавляет новую цену товара.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md)| Значения полей для создания новой цены товара ([подробное описание](#fields)) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **productId***
[`catalog_product.id`](../data-types.md#catalog_product) | Идентификатор товара, можно получить методами [catalog.product.list](../product/catalog-product-list.md), [catalog.product.offer.list](../product/offer/catalog-product-offer-list.md), [catalog.product.service.list](../product/service/catalog-product-service-list.md), [catalog.product.sku.list](../product/sku/catalog-product-sku-list.md) ||
|| **catalogGroupId***
[`catalog_price_type.id`](../data-types.md#catalog_price_type) | Идентификатор типа цены, можно получить методом [catalog.priceType.list](../price-type/catalog-price-type-list.md).

Без диапазонов количества у товара может быть только одна цена каждого типа. Чтобы изменить существующую цену, используйте метод [catalog.price.update](./catalog-price-update.md) ||
|| **price***
[`double`](../../data-types.md) | Значение цены. Отрицательное значение вызывает ошибку, строка, которая не является числом, сохраняется как `0` ||
|| **currency***
[`string`](../../data-types.md) | Код валюты, например `RUB`. Коды валют можно получить методом [crm.currency.list](../../crm/currency/crm-currency-list.md) ||
|| **extraId**
[`catalog_extra.id`](../data-types.md#catalog_extra) | Идентификатор наценки. Идентификатор можно получить методом [catalog.extra.list](../extra/catalog-extra-list.md).

Наценка сохраняется в цене, но цену не пересчитывает: значение `price` передавайте сами. У цены базового типа наценка не сохраняется. Несуществующий идентификатор метод пропускает без ошибки ||
|| **quantityFrom**
[`integer`](../../data-types.md) | Нижняя граница диапазона количества товара, для которого действует цена.

Диапазоны работают, только если в Битрикс24 включены диапазоны цен. Диапазоны у всех типов цен товара должны совпадать с диапазонами базовой цены ||
|| **quantityTo**
[`integer`](../../data-types.md) | Верхняя граница диапазона количества товара, для которого действует цена ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":1,"currency":"RUB","price":2000,"productId":1}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.price.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":1,"currency":"RUB","price":2000,"productId":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.price.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CatalogPriceAddResult = {
      price: {
        catalogGroupId: number
        currency: string
        extraId: number | null
        id: number
        price: number
        priceScale: number
        productId: number
        quantityFrom: number | null
        quantityTo: number | null
        timestampX: ISODate
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CatalogPriceAddResult>({
        method: 'catalog.price.add',
        params: {
          fields: {
            catalogGroupId: 1,
            currency: 'RUB',
            price: 2000,
            productId: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.price.id, result.price.price, result.price.currency)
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
      async function addCatalogPrice() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.price.add',
            params: {
              fields: {
                catalogGroupId: 1,
                currency: 'RUB',
                price: 2000,
                productId: 1,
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
          console.info(result.price.id, result.price.price, result.price.currency)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCatalogPrice)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price.add(
            fields={
                "catalogGroupId": 1,
                "currency": "RUB",
                "price": 2000,
                "productId": 1,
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
                'catalog.price.add',
                [
                    'fields' => [
                        'catalogGroupId' => 1,
                        'currency'       => "RUB",
                        'price'          => 2000,
                        'productId'      => 1
                    ]
                ]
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

    ```js
    BX24.callMethod(
        'catalog.price.add',
        {
            fields: {
                catalogGroupId: 1,
                currency: "RUB",
                price: 2000,
                productId: 1
            }
        },
        function(result) {
            if (result.error())
                console.error(result.error().ex);
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.price.add',
        [
            'fields' => [
                'catalogGroupId' => 1,
                'currency' => 'RUB',
                'price' => 2000,
                'productId' => 1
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
    res, err := client.Core().Call(ctx, "catalog.price.add", b24.Params{
    	"fields": b24.Params{
    		"catalogGroupId": 1,
    		"currency":       "RUB",
    		"price":          2000,
    		"productId":      1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.price.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "price".
    raw, ok := b24.Unwrap(res.Result, "price")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа price")
    }

    var item struct {
    	CatalogGroupID b24.ID  `json:"catalogGroupId"`
    	Currency       string  `json:"currency"`
    	ID             b24.ID  `json:"id"`
    	Price          float64 `json:"price"`
    	ProductID      b24.ID  `json:"productId"`
    	TimestampX     string  `json:"timestampX"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.CatalogGroupID, item.Currency)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "catalogGroupId": 1,
            "currency": "RUB",
            "price": 2000,
            "productId": 1
        }
    });
    let result: Value = client.call_json("catalog.price.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "price": {
            "catalogGroupId": 1,
            "currency": "USD",
            "extraId": null,
            "id": 3,
            "price": 100.5,
            "priceScale": 100.5,
            "productId": 1,
            "quantityFrom": null,
            "quantityTo": null,
            "timestampX": "2024-05-27T15:49:44+02:00"
        }
    },
    "time": {
        "start": 1716552521.40908,
        "finish": 1716552521.69852,
        "duration": 0.289434909820557,
        "processing": 0.011207103729248,
        "date_start": "2024-05-27T15:49:44+02:00",
        "date_finish": "2024-05-27T15:49:44+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **result.price**
[`catalog_price`](../data-types.md#catalog_price) | Объект с информацией о созданной цене товара ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: productId, catalogGroupId, price, currency"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300020` | Access Denied | Нет права «Изменение цены продажи товара» ||
|| `400` | `200040300030` | Access Denied | Нет права изменять цены этого товара в инфоблоке каталога или товара с указанным `productId` нет ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `0` | Required fields: productId, catalogGroupId, price, currency | Не переданы обязательные поля. В тексте ошибки перечислены только непереданные поля ||
|| `400` | `0` | Validate price error. Catalog price group is wrong | Типа цены с указанным `catalogGroupId` нет ||
|| `400` | `0` | Validate price error. Catalog product is allowed has only single price without ranges in price group. | У товара уже есть цена этого типа ||
|| `400` | `0` | Validate price error. Ranges of base price are not equal to another price group range | Переданы `quantityFrom` и `quantityTo`, а у базовой цены товара нет такого же диапазона количества ||
|| `400` | `BX_ERROR` | Неверная цена | В `price` передано отрицательное число ||
|| `400` | `BX_ERROR` | Неверная валюта | Валюты с кодом из `currency` нет ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-price-update.md)
- [{#T}](./catalog-price-get.md)
- [{#T}](./catalog-price-list.md)
- [{#T}](../../../tutorials/catalog/index.md)
- [{#T}](./catalog-price-delete.md)
- [{#T}](./catalog-price-get-fields.md)
- [{#T}](./catalog-price-modify.md)

