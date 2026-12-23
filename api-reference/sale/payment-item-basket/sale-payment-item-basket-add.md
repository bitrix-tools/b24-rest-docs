# Добавить привязку элемента корзины к оплате sale.paymentitembasket.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `sale.paymentitembasket.add` добавляет привязку элемента корзины к оплате.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для создания привязки элемента корзины к оплате ||
|#

### Параметр fields

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **paymentId***
[`sale_order_payment.id`](../data-types.md#sale_order_payment) | Идентификатор оплаты. Получить идентификатор можно методом [sale.payment.list](../payment/sale-payment-list.md) ||
|| **basketId***
[`sale_basket_item.id`](../data-types.md#sale_basket_item) | Идентификатор элемента корзины того же заказа, что и оплата. Получить идентификатор можно методом [sale.basketitem.list](../basket-item/sale-basket-item-list.md) ||
|| **quantity***
[`double`](../../data-types.md) | Количество товара в оплате. Не больше количества элемента в корзине ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор привязки. Если не передан, генерируется автоматически в формате `bx_6b0805611d92c` ||
|#

{% note info "" %}

При добавлении оплаты методом [sale.payment.add](../payment/sale-payment-add.md) Битрикс24 может сам привязать к ней элементы корзины. Проверьте привязки методом [sale.paymentitembasket.list](./sale-payment-item-basket-list.md): повторная привязка той же пары вернет ошибку `201250000001`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"quantity":3,"basketId":2722,"paymentId":1025,"xmlId":"myXmlId"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitembasket.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"quantity":3,"basketId":2722,"paymentId":1025,"xmlId":"myXmlId"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitembasket.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AddPaymentItemBasketResult = {
      paymentItemBasket: {
        basketId: number
        dateInsert: ISODate | null
        id: number
        paymentId: number
        quantity: number
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AddPaymentItemBasketResult>({
        method: 'sale.paymentitembasket.add',
        params: {
          fields: {
            quantity: 3,
            basketId: 2722,
            paymentId: 1025,
            xmlId: 'myXmlId',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.paymentItemBasket)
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
      async function addPaymentItemBasket() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitembasket.add',
            params: {
              fields: {
                quantity: 3,
                basketId: 2722,
                paymentId: 1025,
                xmlId: 'myXmlId',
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
          console.info(result.paymentItemBasket)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaymentItemBasket)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "quantity": 3,
        "basketId": 2722,
        "paymentId": 1025,
        "xmlId": "myXmlId",
    }

    try:
        bitrix_response = client.sale.paymentitembasket.add(
            fields=fields,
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
                'sale.paymentitembasket.add',
                [
                    'fields' => [
                        'quantity'  => 3,
                        'basketId'  => 2722,
                        'paymentId' => 1025,
                        'xmlId'     => 'myXmlId',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding payment item to basket: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paymentitembasket.add', {
            fields: {
                quantity: 3,
                basketId: 2722,
                paymentId: 1025,
                xmlId: 'myXmlId',
            }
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
        'sale.paymentitembasket.add',
        [
            'fields' =>
            [
                'quantity' => 3,
                'basketId' => 2722,
                'paymentId' => 1025,
                'xmlId' => 'myXmlId',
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
    res, err := client.Core().Call(ctx, "sale.paymentitembasket.add", b24.Params{
    	"fields": b24.Params{
    		"quantity":  3,
    		"basketId":  2722,
    		"paymentId": 1025,
    		"xmlId":     "myXmlId",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paymentitembasket.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "paymentItemBasket".
    raw, ok := b24.Unwrap(res.Result, "paymentItemBasket")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа paymentItemBasket")
    }

    var item struct {
    	BasketID   b24.ID `json:"basketId"`
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	Quantity   int    `json:"quantity"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.BasketID, item.DateInsert)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "quantity": 3,
            "basketId": 2722,
            "paymentId": 1025,
            "xmlId": "myXmlId"
        }
    });
    let result: Value = client.call_json("sale.paymentitembasket.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "paymentItemBasket":{
            "basketId":2722,
            "dateInsert":"2024-04-17T09:37:45+03:00",
            "id":1186,
            "paymentId":1025,
            "quantity":3,
            "xmlId":"myXmlId"
        }
    },
    "time":{
        "start":1713339465.349855,
        "finish":1713339465.968993,
        "duration":0.6191380023956299,
        "processing":0.38312196731567383,
        "date_start":"2024-04-17T10:37:45+03:00",
        "date_finish":"2024-04-17T10:37:45+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит ключ `paymentItemBasket` — созданную привязку [(подробное описание)](#paymentitembasket) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект paymentItemBasket {#paymentitembasket}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор привязки ||
|| **paymentId**
[`integer`](../../data-types.md) | Идентификатор оплаты ||
|| **basketId**
[`integer`](../../data-types.md) | Идентификатор элемента корзины ||
|| **quantity**
[`double`](../../data-types.md) | Количество товара в оплате ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор привязки ||
|| **dateInsert**
[`datetime`](../../data-types.md) | Дата создания привязки ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":201240400002,
    "error_description":"payment not exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `201250000001` | Duplicate entry for key [basketId, paymentId] | Элемент корзины уже привязан к этой оплате ||
|| `400` | `201240400002` | payment not exists | Оплата не найдена или относится к другому заказу ||
|| `400` | `201240400003` | basket item not exists | Элемент корзины не найден ||
|| `400` | `201240400004` | basket item is not linked to the order | Элемент корзины не привязан к заказу ||
|| `400` | `0` | Required fields: paymentId, basketId, quantity | Не переданы обязательные поля, в тексте перечислены пропущенные ||
|| `400` | `0` | Недостаточное количество товара в корзине | `quantity` больше количества элемента в корзине ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `200040300020` | Access Denied | Нет права на изменение в модуле Интернет-магазин ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-basket-update.md)
- [{#T}](./sale-payment-item-basket-get.md)
- [{#T}](./sale-payment-item-basket-list.md)
- [{#T}](./sale-payment-item-basket-delete.md)
- [{#T}](./sale-payment-item-basket-get-fields.md)
