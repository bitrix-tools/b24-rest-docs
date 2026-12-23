# Изменить привязку оплаты к отгрузке sale.paymentitemshipment.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.paymentitemshipment.update` изменяет внешний идентификатор привязки оплаты к отгрузке.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_payment_item_shipment.id`](../data-types.md#sale_payment_item_shipment) | Идентификатор привязки оплаты к отгрузке. Получить идентификатор можно методом [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для изменения привязки [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **xmlId**
[`string`](../../data-types.md) | Новый внешний идентификатор привязки. Пустая строка очищает значение: в ответе `xmlId` станет `null` ||
|#

{% note info "" %}

Оплату и отгрузку в существующей привязке изменить нельзя: переданные `paymentId` и `shipmentId` молча игнорируются, метод вернет привязку без изменений. Чтобы перепривязать оплату, удалите привязку методом [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) и создайте новую методом [sale.paymentitemshipment.add](./sale-payment-item-shipment-add.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1181,"fields":{"xmlId":"1c-shipment-2471-v2"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitemshipment.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1181,"fields":{"xmlId":"1c-shipment-2471-v2"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitemshipment.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UpdatePaymentItemShipmentResult = {
      paymentItemShipment: {
        dateInsert: ISODate | null
        id: number
        paymentId: number
        shipmentId: number
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<UpdatePaymentItemShipmentResult>({
        method: 'sale.paymentitemshipment.update',
        params: {
          id: 1181,
          fields: {
            xmlId: '1c-shipment-2471-v2',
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
      async function updatePaymentItemShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitemshipment.update',
            params: {
              id: 1181,
              fields: {
                xmlId: '1c-shipment-2471-v2',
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

      document.addEventListener('DOMContentLoaded', updatePaymentItemShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "xmlId": "1c-shipment-2471-v2",
    }

    try:
        bitrix_response = client.sale.paymentitemshipment.update(
            bitrix_id=1181,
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
                'sale.paymentitemshipment.update',
                [
                    'id' => 1181,
                    'fields' => [
                        'xmlId' => '1c-shipment-2471-v2',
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
        echo 'Error updating payment item shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paymentitemshipment.update', {
            id: 1181,
            fields: {
                xmlId: '1c-shipment-2471-v2',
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
        'sale.paymentitemshipment.update',
        [
            'id' => 1181,
            'fields' => [
                'xmlId' => '1c-shipment-2471-v2',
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
    res, err := client.Core().Call(ctx, "sale.paymentitemshipment.update", b24.Params{
    	"id": 1181,
    	"fields": b24.Params{
    		"xmlId": "1c-shipment-2471-v2",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paymentitemshipment.update: %w", err)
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
    let params = json!({"id": 1181, "fields": {"xmlId": "1c-shipment-2471-v2"}});
    let result: Value = client.call_json("sale.paymentitemshipment.update", &params).await?;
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
            "xmlId":"1c-shipment-2471-v2"
        }
    },
    "time":{
        "start":1796891311.205317,
        "finish":1796891311.702843,
        "duration":0.4975259304046631,
        "processing":0,
        "date_start":"2026-12-10T11:28:31+03:00",
        "date_finish":"2026-12-10T11:28:31+03:00",
        "operating_reset_at":1796891911,
        "operating":0.2617049217224121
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
[`sale_payment_item_shipment`](../data-types.md#sale_payment_item_shipment) | Объект с данными привязки оплаты к отгрузке после изменения ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"201240400001",
    "error_description":"payment item is not exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `201240400001` | payment item is not exists | Привязка с переданным `id` не найдена. Ошибка возвращается и для нечислового `id`, и для идентификатора привязки элемента корзины к оплате ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | В `fields` передан не объект. В тексте указано переданное значение ||
|| `400` | `200040300020` | Access Denied | Нет права на изменение в Интернет-магазине ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-shipment-add.md)
- [{#T}](./sale-payment-item-shipment-get.md)
- [{#T}](./sale-payment-item-shipment-list.md)
- [{#T}](./sale-payment-item-shipment-delete.md)
- [{#T}](./sale-payment-item-shipment-get-fields.md)
