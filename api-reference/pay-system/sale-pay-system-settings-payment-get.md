# Получить настройки платежной системы для конкретной оплаты sale.paysystem.settings.payment.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на создание или изменение заказов в CRM и правом чтения платежа `PAYMENT_ID`

Метод `sale.paysystem.settings.payment.get` возвращает значения настроек платежной системы, подставленные для конкретной оплаты.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **PAYMENT_ID***
[`sale_order_payment.id`](../sale/data-types.md#sale_order_payment) | Идентификатор оплаты. Получить идентификатор можно методом [sale.payment.list](../sale/payment/sale-payment-list.md).

Оплата должна быть привязана к платежной системе из `PAY_SYSTEM_ID`: в поле `paySystemId` оплаты должен стоять этот идентификатор
||
|| **PAY_SYSTEM_ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Идентификатор платежной системы. Получить идентификатор можно методом [sale.paysystem.list](./sale-pay-system-list.md).

Платежная система должна работать на REST-обработчике, добавленном методом [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). Для платежных систем на системных обработчиках метод вернет ошибку `ACCESS_DENIED`. Если обработчик добавило приложение, настройки не получит другое приложение
||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.settings.payment.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.settings.payment.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaySystemSettingsResult = Record<string, string | number | null>

    try {
      const response = await $b24.actions.v2.call.make<PaySystemSettingsResult>({
        method: 'sale.paysystem.settings.payment.get',
        params: {
          PAYMENT_ID: 673,
          PAY_SYSTEM_ID: 45,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pay system settings:', result)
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
      async function getPaySystemSettingsForPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.settings.payment.get',
            params: {
              PAYMENT_ID: 673,
              PAY_SYSTEM_ID: 45,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Pay system settings:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPaySystemSettingsForPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.settings.payment.get(
            payment_id=673,
            pay_system_id=45,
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
                'sale.paysystem.settings.payment.get',
                [
                    'PAYMENT_ID'    => 673,
                    'PAY_SYSTEM_ID' => 45,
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
        echo 'Error getting payment settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.settings.payment.get', {
            "PAYMENT_ID": 673,
            "PAY_SYSTEM_ID": 45
        }, 
        function(result) 
        { 
            if(result.error()) 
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
        'sale.paysystem.settings.payment.get',
        [
            'PAYMENT_ID' => 673,
            'PAY_SYSTEM_ID' => 45
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.paysystem.settings.payment.get", b24.Params{
    	"PAYMENT_ID":    673,
    	"PAY_SYSTEM_ID": 45,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paysystem.settings.payment.get: %w", err)
    }

    // ключи — коды из CODES обработчика; значения — строки, числа или null
    var settings map[string]any
    if err := json.Unmarshal(res.Result, &settings); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(settings["REST_SERVICE_ID"], settings["PAYMENT_SHOULD_PAY"])
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"PAYMENT_ID": 673, "PAY_SYSTEM_ID": 45});
    let result: Value = client.call_json("sale.paysystem.settings.payment.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "REST_SERVICE_ID": "shop-001",
        "REST_SERVICE_KEY": "sk_live_7f3a",
        "PAYMENT_ID": "1203/1",
        "PAYMENT_SHOULD_PAY": 100,
        "PS_WORK_MODE": "REGULAR"
    },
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
[`object`](../data-types.md) | Настройки платежной системы для оплаты. Ключи объекта — коды параметров из `CODES`, указанные при добавлении обработчика методом [sale.paysystem.handler.add](./sale-pay-system-handler-add.md).

Значения — итоговые значения параметров для этой оплаты:
- для источника `VALUE` — значение из настроек платежной системы, например `shop-001`
- для остальных источников, например `PAYMENT` или `ORDER`, — значение поля оплаты или заказа: номер оплаты `1203/1`, сумма `100`
- `null` — значение не задано или у заказа нет такого поля

Значение может быть строкой или числом. Метод берет настройки для типа плательщика заказа, а если для него отдельных настроек нет — общие настройки. Источники и коды полей без подстановки возвращает метод [sale.paysystem.settings.get](./sale-pay-system-settings-get.md)
||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Pay system not found"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! | Недостаточно прав: нет права на создание или изменение заказов, нет права на чтение оплаты, платежная система работает на системном обработчике или обработчик добавлен другим приложением ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAY_SYSTEM_ID! | Не передан параметр `PAY_SYSTEM_ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAYMENT_ID | Не передан параметр `PAYMENT_ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | Платежная система с указанным `PAY_SYSTEM_ID` не найдена. Методы `sale.paysystem.update` и `sale.paysystem.delete` в этом случае возвращают другой код — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
|| `400` | `ERROR_CHECK_FAILURE` | Payment with ID=673 and PAY_SYSTEM_ID=45 not found | Оплата не найдена или привязана к другой платежной системе. В тексте ошибки указаны переданные идентификаторы ||
|| `400` | `ERROR_INTERNAL_ORDER_NOT_FOUND` | Order #1203 not found | Не найден заказ, к которому привязана оплата. В тексте ошибки указан идентификатор заказа ||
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
- [{#T}](./sale-pay-system-pay-payment.md)
