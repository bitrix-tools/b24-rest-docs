# Обновить настройки платежной системы sale.paysystem.settings.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.paysystem.settings.update` обновляет настройки платежной системы, созданной на REST-обработчике.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Идентификатор платежной системы, настройки которой нужно обновить. Получить идентификатор можно методом [sale.paysystem.list](./sale-pay-system-list.md).

Платежная система должна работать на REST-обработчике, добавленном методом [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). Для платежных систем на системных обработчиках метод вернет ошибку `ACCESS_DENIED`. Если обработчик добавило приложение, настройки не изменит другое приложение
||
|| **PERSON_TYPE_ID**
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Идентификатор типа плательщика, для которого нужно сохранить настройки. Получить идентификатор можно методом [sale.persontype.list](../sale/person-type/sale-person-type-list.md).

Если параметр не передан или равен `0`, метод обновит общие настройки. Они действуют для всех типов плательщиков, у которых нет отдельных настроек. Метод не проверяет, существует ли тип плательщика
||
|| **SETTINGS***
[`object`](../data-types.md) | Настройки, которые нужно обновить, в формате `{"код": {"TYPE": "...", "VALUE": "..."}}`. Ключи — коды параметров из `CODES`, указанные при добавлении обработчика. Коды обработчика возвращает метод [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) в поле `SETTINGS.CODES`.

Метод меняет только переданные коды, остальные настройки сохраняются. Структура значения описана [ниже](#parametr-settings)
||
|#

### Параметр SETTINGS

#|
|| **Название**
`тип` | **Описание** ||
|| **TYPE**
[`string`](../data-types.md) | Источник значения параметра, например:
- `VALUE` — значение задано строкой в поле `VALUE`
- `PAYMENT` — значение берется из поля оплаты
- `ORDER` — значение берется из поля заказа

Все источники перечислены на странице [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) в описании параметра `DEFAULT` ||
|| **VALUE**
[`string`](../data-types.md) | Значение параметра для `TYPE` = `VALUE` или код поля источника для остальных источников, например `ACCOUNT_NUMBER` или `SUM` для `PAYMENT` ||
|#

Метод не проверяет коды и источники: значение с кодом, которого нет в `CODES`, или с несуществующим `TYPE` сохраняется без ошибки, и метод возвращает `true`. Проверить результат можно методом [sale.paysystem.settings.get](./sale-pay-system-settings-get.md).

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1,"SETTINGS":{"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"sk_live_7f3a"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.settings.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"PERSON_TYPE_ID":1,"SETTINGS":{"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"sk_live_7f3a"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.settings.update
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
        method: 'sale.paysystem.settings.update',
        params: {
          ID: 45,
          PERSON_TYPE_ID: 1,
          SETTINGS: {
            REST_SERVICE_KEY: {
              TYPE: 'VALUE',
              VALUE: 'sk_live_7f3a',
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
        console.info('Settings updated:', result)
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
      async function updatePaySystemSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.settings.update',
            params: {
              ID: 45,
              PERSON_TYPE_ID: 1,
              SETTINGS: {
                REST_SERVICE_KEY: {
                  TYPE: 'VALUE',
                  VALUE: 'sk_live_7f3a',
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
          console.info('Settings updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePaySystemSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "REST_SERVICE_KEY": {
            "TYPE": "VALUE",
            "VALUE": "sk_live_7f3a",
        },
    }

    try:
        bitrix_response = client.sale.paysystem.settings.update(
            sale_payment_id=45,
            person_type_id=1,
            settings=settings,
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
                'sale.paysystem.settings.update',
                [
                    'ID'            => 45,
                    'PERSON_TYPE_ID' => 1,
                    'SETTINGS'      => [
                        'REST_SERVICE_KEY' => [
                            'TYPE'  => 'VALUE',
                            'VALUE' => 'sk_live_7f3a',
                        ],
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
        echo 'Error updating payment system settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.settings.update', {
        'ID': 45,
        'PERSON_TYPE_ID': 1,
        'SETTINGS': {
            'REST_SERVICE_KEY': {
                'TYPE': 'VALUE',
                'VALUE': 'sk_live_7f3a',
            }
        }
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
        'sale.paysystem.settings.update',
        [
            'ID' => 45,
            'PERSON_TYPE_ID' => 1,
            'SETTINGS' => [
                'REST_SERVICE_KEY' => [
                    'TYPE' => 'VALUE',
                    'VALUE' => 'sk_live_7f3a',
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
    res, err := client.Core().Call(ctx, "sale.paysystem.settings.update", b24.Params{
    	"ID":             45,
    	"PERSON_TYPE_ID": 1,
    	"SETTINGS": b24.Params{
    		"REST_SERVICE_KEY": b24.Params{
    			"TYPE":  "VALUE",
    			"VALUE": "sk_live_7f3a",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.settings.update: %w", err)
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
        "ID": 45,
        "PERSON_TYPE_ID": 1,
        "SETTINGS": {
            "REST_SERVICE_KEY": {"TYPE": "VALUE", "VALUE": "sk_live_7f3a"}
        }
    });
    let result: Value = client.call_json("sale.paysystem.settings.update", &params).await?;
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
[`boolean`](../data-types.md) | Результат обновления настроек:
- `true` — настройки сохранены
- `false` — одну из настроек сохранить не удалось. Настройки, переданные в `SETTINGS` до нее, уже сохранены

Сохраненные настройки возвращает метод [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) ||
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
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | Не передан параметр `ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | Платежная система с указанным `ID` не найдена. Методы `sale.paysystem.update` и `sale.paysystem.delete` в этом случае возвращают другой код — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
|| `400` | `ERROR_CHECK_FAILURE` | The value of SETTINGS[REST_SERVICE_ID] is not valid | Значение кода в `SETTINGS` передано не объектом с полями `TYPE` и `VALUE`, а строкой или числом. В тексте ошибки указан код настройки ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Parameter SETTINGS is not defined or empty | Не передан параметр `SETTINGS` или передан пустой объект. Несмотря на название, код не связан с обработчиком: проверьте, что в запросе передан непустой `SETTINGS` ||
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
- [{#T}](./sale-pay-system-settings-payment-get.md)
- [{#T}](./sale-pay-system-pay-payment.md)
