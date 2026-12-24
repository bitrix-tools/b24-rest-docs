# Получить настройки платежной системы sale.paysystem.settings.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.paysystem.settings.get` возвращает настройки платежной системы, созданной на REST-обработчике, для указанного типа плательщика.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Идентификатор платежной системы, для которой нужно получить настройки. Получить идентификатор можно методом [sale.paysystem.list](./sale-pay-system-list.md).

Платежная система должна работать на REST-обработчике, добавленном методом [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). Для платежных систем на системных обработчиках, например `bill` или `cashondeliverycalc`, метод вернет ошибку `ACCESS_DENIED`. Если обработчик добавило приложение, настройки не получит другое приложение
||
|| **PERSON_TYPE_ID***
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Идентификатор типа плательщика, для которого нужно получить настройки. Получить идентификатор можно методом [sale.persontype.list](../sale/person-type/sale-person-type-list.md).

Передайте `0`, чтобы получить общие настройки, которые действуют для всех типов плательщиков. Если для указанного типа плательщика отдельные настройки не заданы, метод вернет общие настройки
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
    -d '{"ID":45,"PERSON_TYPE_ID":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaySystemSettingsResult = Record<string, { TYPE: string | null, VALUE: string | null }>

    try {
      const response = await $b24.actions.v2.call.make<PaySystemSettingsResult>({
        method: 'sale.paysystem.settings.get',
        params: {
          ID: 45,
          PERSON_TYPE_ID: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pay system settings retrieved:', result)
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
      async function getPaySystemSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.settings.get',
            params: {
              ID: 45,
              PERSON_TYPE_ID: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Pay system settings retrieved:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPaySystemSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.settings.get(
            sale_paysystem_id=45,
            person_type_id=1,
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
                'sale.paysystem.settings.get',
                [
                    'ID'            => 45,
                    'PERSON_TYPE_ID' => 1,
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
        echo 'Error getting payment system settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.settings.get', {
        'ID': 45,
        'PERSON_TYPE_ID': 1,
    }, 
        function(result) 
        { 
            if(result.error()) 
                console.error(result.error()); 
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
        'sale.paysystem.settings.get',
        [
            'ID' => 45,
            'PERSON_TYPE_ID' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.paysystem.settings.get", b24.Params{
    	"ID":             45,
    	"PERSON_TYPE_ID": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paysystem.settings.get: %w", err)
    }

    // ключи — коды из CODES обработчика, значения — источник и значение настройки
    var settings map[string]struct {
    	Type  *string `json:"TYPE"`
    	Value *string `json:"VALUE"`
    }
    if err := json.Unmarshal(res.Result, &settings); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    if s, ok := settings["REST_SERVICE_ID"]; ok && s.Value != nil {
    	fmt.Println("REST_SERVICE_ID:", *s.Value)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 45, "PERSON_TYPE_ID": 1});
    let result: Value = client.call_json("sale.paysystem.settings.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "REST_SERVICE_ID": {
            "TYPE": "VALUE",
            "VALUE": "shop-001"
        },
        "REST_SERVICE_KEY": {
            "TYPE": "VALUE",
            "VALUE": "sk_live_7f3a"
        },
        "PAYMENT_ID": {
            "TYPE": "PAYMENT",
            "VALUE": "ACCOUNT_NUMBER"
        },
        "PAYMENT_SHOULD_PAY": {
            "TYPE": "PAYMENT",
            "VALUE": "SUM"
        },
        "PS_WORK_MODE": {
            "TYPE": null,
            "VALUE": null
        }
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
[`object`](../data-types.md) | Настройки платежной системы. Ключи объекта — коды параметров из `CODES`, указанные при добавлении обработчика методом [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). Метод возвращает все коды из `CODES`, даже если значение для них не задано.

Значение каждого ключа — объект с двумя полями:
- `TYPE` — источник значения, например `VALUE` — значение задано строкой, `PAYMENT` — поле оплаты, `ORDER` — поле заказа. Все источники перечислены в [таблице значений TYPE](./sale-pay-system-add.md#vozmozhnye-znacheniya-klyucha-type)
- `VALUE` — само значение для источника `VALUE` или код поля для остальных источников, например `ACCOUNT_NUMBER` для `PAYMENT`. Коды полей перечислены в [таблице значений VALUE](./sale-pay-system-add.md#vozmozhnye-znacheniya-klyucha-value)

Если значение не задано, оба поля равны `null`. Значения задают вручную в настройках платежной системы, в параметре `SETTINGS` метода [sale.paysystem.add](./sale-pay-system-add.md), методом [sale.paysystem.settings.update](./sale-pay-system-settings-update.md) или в `DEFAULT` при добавлении обработчика.

Метод возвращает источники и коды полей, а не итоговые значения. Значения, подставленные для конкретной оплаты, возвращает метод [sale.paysystem.settings.payment.get](./sale-pay-system-settings-payment-get.md) ||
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
|| `403` | `ACCESS_DENIED` | Access denied! | Пользователь не администратор CRM, платежная система работает на системном обработчике или обработчик добавлен другим приложением ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter PERSON_TYPE_ID is not defined | Не передан параметр `PERSON_TYPE_ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | Не передан параметр `ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | Платежная система с указанным `ID` не найдена. Методы `sale.paysystem.update` и `sale.paysystem.delete` в этом случае возвращают другой код — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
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
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
- [{#T}](./sale-pay-system-pay-payment.md)
