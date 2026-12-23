# Получить неоплаченные товарные позиции объекта CRM crm.item.productrow.getAvailableForPayment

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: требуется право на чтение объекта CRM, товарные позиции которого выбираются

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.productrow.getavailableforpayment](../../rest-v3/product-rows/crm-entity-product-row-get-available-for-payment-rest-v3.md).

{% endnote %}

Метод `crm.item.productrow.getAvailableForPayment` получает товарные позиции объекта CRM, по которым клиенту еще не была выставлена оплата.

Метод сравнивает количество товара в позиции с количеством, которое уже попало в оплаты объекта CRM, и возвращает остаток. Позиции, полностью попавшие в оплаты, в ответ не войдут. Если нужны все позиции объекта CRM без учета оплат, вызовите [crm.item.productrow.list](./crm-item-productrow-list.md).

Метод возвращает все подходящие позиции сразу, без постраничной навигации, в порядке возрастания значения `sort`. Если все позиции объекта CRM уже попали в оплаты, метод вернет пустой массив `"productRows":[]`.

Вызывайте метод, когда собираете новую оплату: он показывает, какие позиции клиенту еще можно выставить. Саму оплату создают методы раздела [Оплаты и доставки](../payment/index.md), а позиции в нее добавляют методы раздела [Товарные позиции в оплате](../payment/products-in-payment/index.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор объекта CRM.
Получить его можно методом [crm.item.list](../crm-item-list.md) или из ответа метода [crm.item.add](../crm-item-add.md) ||
|| **ownerType***
[`string`](../../../data-types.md) | Краткий символьный код [типа объекта CRM](../../data-types.md#object_type): `L` — лид, `D` — сделка, `Q` — предложение, `SI` — новый счет, `T` и шестнадцатеричный идентификатор типа — смарт-процесс. Например, для типа с `entityTypeId: 128` код — `T80` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerType":"D","ownerId":13144}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.productrow.getAvailableForPayment
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerType":"D","ownerId":13144,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.productrow.getAvailableForPayment
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetAvailableForPaymentResult = {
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
      const response = await $b24.actions.v2.call.make<GetAvailableForPaymentResult>({
        method: 'crm.item.productrow.getAvailableForPayment',
        params: {
          ownerType: 'D',
          ownerId: 13144,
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
      async function getAvailableForPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.productrow.getAvailableForPayment',
            params: {
              ownerType: 'D',
              ownerId: 13144,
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

      document.addEventListener('DOMContentLoaded', getAvailableForPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.productrow.get_available_for_payment(
            owner_type="D",
            owner_id=13144,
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
                'crm.item.productrow.getAvailableForPayment',
                [
                    'ownerType' => 'D',
                    'ownerId'   => 13144,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting available product rows for payment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.item.productrow.getAvailableForPayment', {
            ownerType: 'D',
            ownerId: 13144,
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
        'crm.item.productrow.getAvailableForPayment',
        [
            'ownerType' => 'D',
            'ownerId' => 13144
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.item.productrow.getAvailableForPayment", b24.Params{
    	"ownerType": "D",
    	"ownerId":   13144,
    })
    if err != nil {
    	return fmt.Errorf("crm.item.productrow.getAvailableForPayment: %w", err)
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
    let params = json!({"ownerType": "D", "ownerId": 13144});
    let result: Value = client.call_json("crm.item.productrow.getAvailableForPayment", &params).await?;
    ```

{% endlist %}

## Ответ в случае успеха

HTTP-статус: **200**

```json
{
   "result":{
      "productRows":[
         {
            "id":17657,
            "ownerId":13144,
            "ownerType":"D",
            "productId":9621,
            "productName":"iphone 14",
            "price":79999,
            "priceAccount":79999,
            "priceExclusive":79999,
            "priceNetto":79999,
            "priceBrutto":79999,
            "quantity":3,
            "discountTypeId":2,
            "discountRate":0,
            "discountSum":0,
            "taxRate":null,
            "taxIncluded":"Y",
            "taxName":"Без НДС",
            "customized":"Y",
            "measureCode":796,
            "measureName":"шт",
            "sort":10,
            "xmlId":"sale_basket_8149",
            "type":4
         },
         {
            "id":17658,
            "ownerId":13144,
            "ownerType":"D",
            "productId":9623,
            "productName":"iphone 10xs",
            "price":5550,
            "priceAccount":5550,
            "priceExclusive":5550,
            "priceNetto":5550,
            "priceBrutto":5550,
            "quantity":3,
            "discountTypeId":2,
            "discountRate":0,
            "discountSum":0,
            "taxRate":null,
            "taxIncluded":"Y",
            "taxName":"Без НДС",
            "customized":"Y",
            "measureCode":796,
            "measureName":"шт",
            "sort":20,
            "xmlId":"sale_basket_8150",
            "type":4
         }
      ]
   },
   "time":{
      "start":1716966560.3205,
      "finish":1716966560.742781,
      "duration":0.42228102684020996,
      "processing":0.17676782608032227,
      "date_start":"2024-05-29T10:09:20+03:00",
      "date_finish":"2024-05-29T10:09:20+03:00"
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
[`crm_item_product_row[]`](../../data-types.md#crm_item_product_row) | Массив объектов с информацией о выбранных товарных позициях.
В поле `quantity` каждой позиции — остаток, который еще не попал в оплаты, а не исходное количество товара ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
   "error":"ACCESS_DENIED",
   "error_description":"Доступ запрещен"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `ENTITY_TYPE_NOT_SUPPORTED` | Этот тип объектов CRM не поддерживает товарные позиции ||
|| `ACCESS_DENIED` | У пользователя нет права на чтение объекта CRM ||
|| `OWNER_NOT_FOUND` | Переданный объект CRM не найден ||
|| `100` | Не переданы обязательные параметры ||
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
- [{#T}](./crm-item-productrow-set.md)
- [{#T}](./crm-item-productrow-fields.md)
