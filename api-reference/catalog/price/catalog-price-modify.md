# Обновить коллекцию цен товара catalog.price.modify

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Изменение цены продажи товара» и правом изменять цены товара в инфоблоке каталога

Метод `catalog.price.modify` изменяет коллекцию цен товара. Позволяет добавлять, обновлять и удалять разные цены товара за один запрос.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md)| Объект с данными для модификации цен ([подробное описание](#fields)) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **product***
[`object`](../../data-types.md)| Данные товара и его цен ([подробное описание](#product)) ||
|#

### Параметр product {#product}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`catalog_product.id`](../data-types.md#catalog_product) | Идентификатор товара, можно получить методами [catalog.product.list](../product/catalog-product-list.md), [catalog.product.offer.list](../product/offer/catalog-product-offer-list.md), [catalog.product.service.list](../product/service/catalog-product-service-list.md), [catalog.product.sku.list](../product/sku/catalog-product-sku-list.md) ||
|| **prices***
[`array`](../../data-types.md) | Массив цен товара ([подробное описание](#prices)) ||
|#

### Параметр prices {#prices}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`catalog_price.id`](../data-types.md#catalog_price) | Идентификатор цены. Если указан, то цена будет обновлена. Если не указан, то будет создана новая цена. Цена, идентификатор которой не был передан, будет удалена. Получить идентификаторы цен можно методом [catalog.price.list](./catalog-price-list.md).

Сейчас передача `id` приводит к ошибке, подробнее в предупреждении под таблицей ||
|| **catalogGroupId***
[`catalog_price_type.id`](../data-types.md#catalog_price_type) | Идентификатор типа цены, можно получить методом [catalog.priceType.list](../price-type/catalog-price-type-list.md) ||
|| **price***
[`double`](../../data-types.md) | Значение цены ||
|| **currency***
[`string`](../../data-types.md) | Идентификатор валюты, можно получить методом [crm.currency.list](../../crm/currency/crm-currency-list.md) ||
|#

{% note warning "" %}

Сейчас метод не обновляет существующие цены. Если передать в `prices` цену с `id`, метод вернет ошибку `Validate price error. Catalog price group is wrong`, и цены товара не изменятся.

Передавайте все цены товара без `id`. Метод удалит текущие цены товара и создаст новые с переданными значениями, поэтому идентификаторы цен изменятся. Чтобы изменить одну цену и сохранить ее идентификатор, используйте метод [catalog.price.update](./catalog-price-update.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"product":{"id":8,"prices":[{"catalogGroupId":1,"currency":"RUB","price":2001},{"catalogGroupId":3,"currency":"RUB","price":2001},{"catalogGroupId":5,"currency":"RUB","price":2001}]}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.price.modify
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"product":{"id":8,"prices":[{"catalogGroupId":1,"currency":"RUB","price":2001},{"catalogGroupId":3,"currency":"RUB","price":2001},{"catalogGroupId":5,"currency":"RUB","price":2001}]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.price.modify
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ModifyPricesResult = {
      prices: {
        catalogGroupId: number
        currency: string
        extraId: string | null
        id: number
        price: number
        priceScale: number
        productId: number
        quantityFrom: number | null
        quantityTo: number | null
        timestampX: ISODate | null
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ModifyPricesResult>({
        method: 'catalog.price.modify',
        params: {
          fields: {
            product: {
              id: 8,
              prices: [
                {
                  catalogGroupId: 1,
                  currency: 'RUB',
                  price: 2001,
                },
                {
                  catalogGroupId: 3,
                  currency: 'RUB',
                  price: 2001,
                },
                {
                  catalogGroupId: 5,
                  currency: 'RUB',
                  price: 2001,
                },
              ],
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Modified prices:', result.prices)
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
      async function modifyPrices() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.price.modify',
            params: {
              fields: {
                product: {
                  id: 8,
                  prices: [
                    {
                      catalogGroupId: 1,
                      currency: 'RUB',
                      price: 2001,
                    },
                    {
                      catalogGroupId: 3,
                      currency: 'RUB',
                      price: 2001,
                    },
                    {
                      catalogGroupId: 5,
                      currency: 'RUB',
                      price: 2001,
                    },
                  ],
                },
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
          console.info('Modified prices:', result.prices)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', modifyPrices)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price.modify(
            fields={
                "product": {
                    "id": 8,
                    "prices": [
                        {
                            "catalogGroupId": 1,
                            "currency": "RUB",
                            "price": 2001,
                        },
                        {
                            "catalogGroupId": 3,
                            "currency": "RUB",
                            "price": 2001,
                        },
                        {
                            "catalogGroupId": 5,
                            "currency": "RUB",
                            "price": 2001,
                        },
                    ],
                },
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
                'catalog.price.modify',
                [
                    'fields' => [
                        'product' => [
                            'id' => 8,
                            'prices' => [
                                [
                                    'catalogGroupId' => 1,
                                    'currency' => 'RUB',
                                    'price' => 2001
                                ],
                                [
                                    'catalogGroupId' => 3,
                                    'currency' => 'RUB',
                                    'price' => 2001
                                ],
                                [
                                    'catalogGroupId' => 5,
                                    'currency' => 'RUB',
                                    'price' => 2001,
                                ]
                            ]
                        ]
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
        'catalog.price.modify',
        {
            fields: {
                product: {
                    id: 8,
                    prices: [
                        {
                            catalogGroupId: 1,
                            currency: 'RUB',
                            price: 2001
                        },
                        {
                            catalogGroupId: 3,
                            currency: 'RUB',
                            price: 2001
                        },
                        {
                            catalogGroupId: 5,
                            currency: 'RUB',
                            price: 2001,
                        },
                    ]
                },
            }
        },
        function(result)
        {
            if(result.error())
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
        'catalog.price.modify',
        [
            'fields' => [
                'product' => [
                    'id' => 8,
                    'prices' => [
                        [
                            'catalogGroupId' => 1,
                            'currency' => 'RUB',
                            'price' => 2001
                        ],
                        [
                            'catalogGroupId' => 3,
                            'currency' => 'RUB',
                            'price' => 2001
                        ],
                        [
                            'catalogGroupId' => 5,
                            'currency' => 'RUB',
                            'price' => 2001,
                        ],
                    ]
                ],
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
    res, err := client.Core().Call(ctx, "catalog.price.modify", b24.Params{
    	"fields": b24.Params{
    		"product": b24.Params{
    			"id": 8,
    			"prices": []b24.Params{
    				{
    					"catalogGroupId": 1,
    					"currency":       "RUB",
    					"price":          2001,
    				},
    				{
    					"catalogGroupId": 3,
    					"currency":       "RUB",
    					"price":          2001,
    				},
    				{
    					"catalogGroupId": 5,
    					"currency":       "RUB",
    					"price":          2001,
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.price.modify: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "prices".
    raw, ok := b24.Unwrap(res.Result, "prices")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа prices")
    }

    var items []struct {
    	CatalogGroupID b24.ID `json:"catalogGroupId"`
    	Currency       string `json:"currency"`
    	ID             b24.ID `json:"id"`
    	Price          int    `json:"price"`
    	PriceScale     int    `json:"priceScale"`
    	ProductID      b24.ID `json:"productId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.CatalogGroupID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "product": {
                "id": 8,
                "prices": [
                    {
                        "catalogGroupId": 1,
                        "currency": "RUB",
                        "price": 2001
                    },
                    {
                        "catalogGroupId": 3,
                        "currency": "RUB",
                        "price": 2001
                    },
                    {
                        "catalogGroupId": 5,
                        "currency": "RUB",
                        "price": 2001
                    }
                ]
            }
        }
    });
    let result: Value = client.call_json("catalog.price.modify", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "prices": [
            {
                "catalogGroupId": 1,
                "currency": "RUB",
                "extraId": null,
                "id": 123,
                "price": 2001,
                "priceScale": 2001,
                "productId": 8,
                "quantityFrom": null,
                "quantityTo": null,
                "timestampX": "2024-05-27T16:29:35+02:00"
            },
            {
                "catalogGroupId": 3,
                "currency": "RUB",
                "extraId": null,
                "id": 124,
                "price": 2001,
                "priceScale": 2001,
                "productId": 8,
                "quantityFrom": null,
                "quantityTo": null,
                "timestampX": "2024-05-27T16:29:35+02:00"
            },
            {
                "catalogGroupId": 5,
                "currency": "RUB",
                "extraId": null,
                "id": 122,
                "price": 2001,
                "priceScale": 2001,
                "productId": 8,
                "quantityFrom": null,
                "quantityTo": null,
                "timestampX": "2024-05-27T16:29:35+02:00"
            }
        ]
    },
    "time": {
        "start": 1712327086.69665,
        "finish": 1712327086.95303,
        "duration": 0.256376028060913,
        "processing": 0.0112268924713135,
        "date_start": "2024-05-27T16:29:35+02:00",
        "date_finish": "2024-05-27T16:29:35+02:00",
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
|| **result.prices**
[`catalog_price[]`](../data-types.md#catalog_price) | Массив объектов с информацией о ценах товара ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Product prices are empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300020` | Access Denied | Нет права «Изменение цены продажи товара» ||
|| `400` | `200040300030` | Access Denied | Нет права изменять цены этого товара в инфоблоке каталога или товара с указанным `id` нет ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `0` | Required fields: [product][id], [product][prices][] | В `fields` нет объекта `product` с полями `id` и `prices` ||
|| `400` | `0` | Product prices are empty | В `prices` передан пустой массив ||
|| `400` | `0` | Validate price error. Catalog price group is wrong | Типа цены с указанным `catalogGroupId` нет или в `prices` передан `id` цены ||
|| `400` | `0` | Validate price error. Catalog product is allowed has only single price without ranges in price group. | В `prices` передано несколько цен одного типа без диапазонов количества ||
|| `400` | `0` | Validate price error. Ranges of base price are not equal to another price group range | Переданы `quantityFrom` и `quantityTo`, а у базовой цены товара нет такого же диапазона количества ||
|| `400` | `BX_ERROR` | Неверная цена | В `price` передано отрицательное число ||
|| `400` | `BX_ERROR` | Неверная валюта | Валюты с кодом из `currency` нет ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-price-add.md)
- [{#T}](./catalog-price-update.md)
- [{#T}](./catalog-price-get.md)
- [{#T}](./catalog-price-list.md)
- [{#T}](./catalog-price-delete.md)
- [{#T}](./catalog-price-get-fields.md)