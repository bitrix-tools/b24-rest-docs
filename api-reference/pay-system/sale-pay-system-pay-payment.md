# Оплатить заказ через конкретную платежную систему sale.paysystem.pay.payment

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на создание или изменение заказов в CRM

Метод `sale.paysystem.pay.payment` отмечает оплату заказа оплаченной после того, как платежный сервис подтвердил платеж.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **PAYMENT_ID***
[`sale_order_payment.id`](../sale/data-types.md#sale_order_payment) | Идентификатор оплаты, которую нужно отметить оплаченной. Получить идентификатор можно методом [sale.payment.list](../sale/payment/sale-payment-list.md).

Оплата должна быть привязана к платежной системе из `PAY_SYSTEM_ID`: в поле `paySystemId` оплаты должен стоять этот идентификатор. Заказ оплаты не должен быть отменен
||
|| **PAY_SYSTEM_ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Идентификатор платежной системы, через которую прошла оплата. Получить идентификатор можно методом [sale.paysystem.list](./sale-pay-system-list.md)
||
|| **PS_INVOICE_ID**
[`string`](../data-types.md) | Идентификатор платежа в платежном сервисе. Сохраняется в поле `psInvoiceId` оплаты
||
|| **PS_STATUS_CODE**
[`string`](../data-types.md) | Код статуса платежа в платежном сервисе, например `succeeded`. Сохраняется в поле `psStatusCode` оплаты. По умолчанию `Y`
||
|| **PS_STATUS_DESCRIPTION**
[`string`](../data-types.md) | Описание статуса платежа. Сохраняется в поле `psStatusDescription` оплаты
||
|| **PS_STATUS_MESSAGE**
[`string`](../data-types.md) | Сообщение платежного сервиса о платеже. Сохраняется в поле `psStatusMessage` оплаты
||
|| **PS_SUM**
[`double`](../data-types.md) | Сумма, которую подтвердил платежный сервис. Сохраняется в поле `psSum` оплаты. Сумму оплаты `sum` параметр не меняет
||
|| **PS_CURRENCY**
[`string`](../data-types.md) | Валюта суммы `PS_SUM`, например `RUB`. Сохраняется в поле `psCurrency` оплаты
||
|| **PS_CARD_NUMBER**
[`string`](../data-types.md) | Маскированный номер карты, которой оплатил покупатель, например `220220******4242`
||
|| **PS_RECURRING_TOKEN**
[`string`](../data-types.md) | Токен платежного сервиса для повторных списаний без участия покупателя
||
|#

Параметры с префиксом `PS_` необязательны. Метод сохраняет их в оплате вместе с признаком `psStatus` = `Y`, датой ответа платежного сервиса `psResponseDate` и датой оплаты `payVoucherDate`. Проверить сохраненные данные можно методом [sale.payment.get](../sale/payment/sale-payment-get.md).

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45,"PS_INVOICE_ID":"txn_20261224_0042","PS_STATUS_CODE":"succeeded","PS_SUM":100,"PS_CURRENCY":"RUB"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.pay.payment
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45,"PS_INVOICE_ID":"txn_20261224_0042","PS_STATUS_CODE":"succeeded","PS_SUM":100,"PS_CURRENCY":"RUB","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.pay.payment
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'sale.paysystem.pay.payment',
        params: {
          PAYMENT_ID: 673,
          PAY_SYSTEM_ID: 45,
          PS_INVOICE_ID: 'txn_20261224_0042',
          PS_STATUS_CODE: 'succeeded',
          PS_SUM: 100,
          PS_CURRENCY: 'RUB',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Payment processed:', result)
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
      async function payPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.pay.payment',
            params: {
              PAYMENT_ID: 673,
              PAY_SYSTEM_ID: 45,
              PS_INVOICE_ID: 'txn_20261224_0042',
              PS_STATUS_CODE: 'succeeded',
              PS_SUM: 100,
              PS_CURRENCY: 'RUB',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Payment processed:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', payPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.pay.payment(
            payment_id=673,
            paysystem_id=45,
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
                'sale.paysystem.pay.payment',
                [
                    'PAYMENT_ID'     => 673,
                    'PAY_SYSTEM_ID'  => 45,
                    'PS_INVOICE_ID'  => 'txn_20261224_0042',
                    'PS_STATUS_CODE' => 'succeeded',
                    'PS_SUM'         => 100,
                    'PS_CURRENCY'    => 'RUB',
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
    BX24.callMethod('sale.paysystem.pay.payment', {
            "PAYMENT_ID": 673,
            "PAY_SYSTEM_ID": 45,
            "PS_INVOICE_ID": "txn_20261224_0042",
            "PS_STATUS_CODE": "succeeded",
            "PS_SUM": 100,
            "PS_CURRENCY": "RUB",
        }, 
        function(result) 
        { 
            if (result.error()) 
            {
                console.error(result.error()); 
            }
            else 
            { 
                console.dir(result.data()); 
            } 
        } 
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.pay.payment',
        [
            'PAYMENT_ID' => 673,
            'PAY_SYSTEM_ID' => 45,
            'PS_INVOICE_ID' => 'txn_20261224_0042',
            'PS_STATUS_CODE' => 'succeeded',
            'PS_SUM' => 100,
            'PS_CURRENCY' => 'RUB'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.paysystem.pay.payment", b24.Params{
    	"PAYMENT_ID":     673,
    	"PAY_SYSTEM_ID":  45,
    	"PS_INVOICE_ID":  "txn_20261224_0042",
    	"PS_STATUS_CODE": "succeeded",
    	"PS_SUM":         100,
    	"PS_CURRENCY":    "RUB",
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.pay.payment: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "PAYMENT_ID": 673,
        "PAY_SYSTEM_ID": 45,
        "PS_INVOICE_ID": "txn_20261224_0042",
        "PS_STATUS_CODE": "succeeded",
        "PS_SUM": 100,
        "PS_CURRENCY": "RUB"
    });
    let result: Value = client.call_json("sale.paysystem.pay.payment", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712135335.026931,
        "finish": 1712135335.407762,
        "duration": 0.3808310031890869,
        "processing": 0.0336611270904541,
        "date_start": "2024-04-03T11:08:55+02:00",
        "date_finish": "2024-04-03T11:08:55+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | `true` — оплата отмечена оплаченной: поле `paid` оплаты принимает значение `Y`, в `datePaid` записывается время вызова.

Повторный вызов для уже оплаченной оплаты тоже возвращает `true`. Снять отметку об оплате можно методом [sale.payment.update](../sale/payment/sale-payment-update.md) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_PROCESS_REQUEST_RESULT",
    "error_description": "Заказ №1203 отменен"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! | Нет права на создание или изменение заказов ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAY_SYSTEM_ID! | Не передан параметр `PAY_SYSTEM_ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | Платежная система с указанным `PAY_SYSTEM_ID` не найдена. Методы `sale.paysystem.update` и `sale.paysystem.delete` в этом случае возвращают другой код — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAYMENT_ID | Не передан параметр `PAYMENT_ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Payment with ID=673 and PAY_SYSTEM_ID=45 not found | Оплата не найдена или привязана к другой платежной системе. В тексте ошибки указаны переданные идентификаторы ||
|| `400` | `ERROR_PROCESS_REQUEST_RESULT` | Заказ №1203 отменен | Заказ, к которому относится оплата, отменен. В тексте ошибки указан номер заказа ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
- [{#T}](../sale/payment/sale-payment-get.md)
