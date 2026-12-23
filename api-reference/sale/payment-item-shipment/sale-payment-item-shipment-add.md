# Добавить привязку оплаты к отгрузке sale.paymentitemshipment.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.paymentitemshipment.add` добавляет привязку оплаты к отгрузке.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для создания привязки оплаты к отгрузке [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **shipmentId***
[`sale_order_shipment.id`](../data-types.md#sale_order_shipment) | Идентификатор отгрузки. Получить идентификатор можно методом [sale.shipment.list](../shipment/sale-shipment-list.md) ||
|| **paymentId***
[`sale_order_payment.id`](../data-types.md#sale_order_payment) | Идентификатор оплаты того же заказа, что и отгрузка. Получить идентификатор можно методом [sale.payment.list](../payment/sale-payment-list.md) ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор привязки, например код записи во внешней учетной системе. Если не передан, генерируется автоматически в формате `bx_6b1a62a4c0417` ||
|#

{% note info "" %}

Если у новой оплаты нет своих привязок, метод [sale.payment.add](../payment/sale-payment-add.md) сам привязывает ее ко всем несистемным отгрузкам заказа, которые уже есть. Проверьте привязки методом [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md): повторная привязка той же пары вернет ошибку `201250000001`. Отгрузку, добавленную позже оплаты, нужно привязать этим методом.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipmentId":2471,"paymentId":1025,"xmlId":"1c-shipment-2471"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitemshipment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipmentId":2471,"paymentId":1025,"xmlId":"1c-shipment-2471"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitemshipment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaymentItemShipmentAddResult = {
      paymentItemShipment: {
        dateInsert: ISODate | null
        id: number
        paymentId: number
        shipmentId: number
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PaymentItemShipmentAddResult>({
        method: 'sale.paymentitemshipment.add',
        params: {
          fields: {
            shipmentId: 2471,
            paymentId: 1025,
            xmlId: '1c-shipment-2471',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.paymentItemShipment)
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
      async function addPaymentItemShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitemshipment.add',
            params: {
              fields: {
                shipmentId: 2471,
                paymentId: 1025,
                xmlId: '1c-shipment-2471',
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
          console.info(result.paymentItemShipment)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaymentItemShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "shipmentId": 2471,
        "paymentId": 1025,
        "xmlId": "1c-shipment-2471",
    }

    try:
        bitrix_response = client.sale.paymentitemshipment.add(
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
                'sale.paymentitemshipment.add',
                [
                    'fields' => [
                        'shipmentId' => 2471,
                        'paymentId' => 1025,
                        'xmlId'     => '1c-shipment-2471',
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
        echo 'Error adding payment item shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paymentitemshipment.add', {
            fields: {
                shipmentId: 2471,
                paymentId: 1025,
                xmlId: '1c-shipment-2471',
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
        'sale.paymentitemshipment.add',
        [
            'fields' => [
                'shipmentId' => 2471,
                'paymentId' => 1025,
                'xmlId' => '1c-shipment-2471',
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
    res, err := client.Core().Call(ctx, "sale.paymentitemshipment.add", b24.Params{
    	"fields": b24.Params{
    		"shipmentId": 2471,
    		"paymentId":  1025,
    		"xmlId":      "1c-shipment-2471",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paymentitemshipment.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "paymentItemShipment".
    raw, ok := b24.Unwrap(res.Result, "paymentItemShipment")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа paymentItemShipment")
    }

    var item struct {
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	ShipmentID b24.ID `json:"shipmentId"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.DateInsert, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "shipmentId": 2471,
            "paymentId": 1025,
            "xmlId": "1c-shipment-2471"
        }
    });
    let result: Value = client.call_json("sale.paymentitemshipment.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "paymentItemShipment":{
            "dateInsert":"2026-12-10T11:27:56+03:00",
            "id":1181,
            "paymentId":1025,
            "shipmentId":2471,
            "xmlId":"1c-shipment-2471"
        }
    },
    "time":{
        "start":1796891276.418251,
        "finish":1796891276.987504,
        "duration":0.5692529678344727,
        "processing":0,
        "date_start":"2026-12-10T11:27:56+03:00",
        "date_finish":"2026-12-10T11:27:56+03:00",
        "operating_reset_at":1796891876,
        "operating":0.3105630874633789
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **paymentItemShipment**
[`sale_payment_item_shipment`](../data-types.md#sale_payment_item_shipment) | Объект с данными созданной привязки оплаты к отгрузке. Идентификатор `id` передавайте в методы [sale.paymentitemshipment.get](./sale-payment-item-shipment-get.md), [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md) и [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"201250000001",
    "error_description":"Duplicate entry for key [shipmentId, paymentId]"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `201250000001` | Duplicate entry for key [shipmentId, paymentId] | Оплата уже привязана к этой отгрузке. Чтобы изменить `xmlId` существующей привязки, используйте метод [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md) ||
|| `400` | `201240400002` | payment not exists | Оплата не найдена, относится к другому заказу, чем отгрузка, или в `paymentId` передано нечисловое значение ||
|| `400` | `201240400003` | shipment not exists | Отгрузка не найдена или в `shipmentId` передано нечисловое значение ||
|| `400` | `0` | Required fields: paymentId, shipmentId | Не переданы обязательные поля. В тексте перечислены пропущенные поля, например `Required fields: paymentId` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | В `fields` передан не объект. В тексте указано переданное значение ||
|| `400` | `200040300020` | Access Denied | Нет права на изменение в Интернет-магазине ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-shipment-update.md)
- [{#T}](./sale-payment-item-shipment-get.md)
- [{#T}](./sale-payment-item-shipment-list.md)
- [{#T}](./sale-payment-item-shipment-delete.md)
- [{#T}](./sale-payment-item-shipment-get-fields.md)
