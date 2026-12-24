# Изменить платежную систему sale.paysystem.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.paysystem.update` изменяет платежную систему, которая работает через REST-обработчик.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Идентификатор платежной системы. Его возвращает метод [sale.paysystem.add](./sale-pay-system-add.md), получить идентификаторы существующих платежных систем можно методом [sale.paysystem.list](./sale-pay-system-list.md).

Метод изменяет только платежные системы с REST-обработчиком. Для системных платежных систем, например с обработчиком `bill` или `inner`, метод вернет ошибку `ACCESS_DENIED` ||
|| **FIELDS**
[`object`](../data-types.md) | Новые значения полей платежной системы [(подробное описание)](#parametr-fields).

Передавайте только поля, которые нужно изменить. Если параметр не передан, метод ничего не меняет и возвращает `true` ||
|#

### Параметр FIELDS

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME**
[`string`](../data-types.md) | Название платежной системы. Заголовок `PSA_NAME` при этом не меняется ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание платежной системы ||
|| **PERSON_TYPE_ID**
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Идентификатор типа плательщика. Получить идентификаторы можно методом [sale.persontype.list](../sale/person-type/sale-person-type-list.md).

Тип плательщика должен относиться к типу привязки `ENTITY_REGISTRY_TYPE` платежной системы, иначе метод вернет ошибку `ERROR_PERSON_TYPE_NOT_FOUND` ||
|| **BX_REST_HANDLER**
[`sale_paysystem_handler.CODE`](../sale/data-types.md#sale_paysystem_handler) | Код REST-обработчика — параметр `CODE` метода [sale.paysystem.handler.add](./sale-pay-system-handler-add.md).

Получить коды обработчиков можно методом [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) ||
|| **ACTIVE**
[`string`](../data-types.md) | Активность платежной системы. Возможные значения:
- `Y` — активна
- `N` — неактивна

С другим значением метод ничего не сохраняет и возвращает `false` без описания ошибки ||
|| **LOGOTYPE**
[`string`](../data-types.md) | Логотип платежной системы — содержимое изображения в Base64 без префикса `data:`. Вместо строки можно передать массив `["имя_файла.png", "содержимое в Base64"]`, чтобы задать имя файла ||
|| **NEW_WINDOW**
[`string`](../data-types.md) | Настройка «Открывать в новом окне». Возможные значения:
- `Y` — да
- `N` — нет

С другим значением метод ничего не сохраняет и возвращает `false` без описания ошибки ||
|| **XML_ID**
[`string`](../data-types.md) | Внешний идентификатор платежной системы, например код в учетной системе ||
|#

Тип привязки `ENTITY_REGISTRY_TYPE` и настройки обработчика метод не меняет: эти поля в `FIELDS` игнорируются. Настройки обработчика изменяет метод [sale.paysystem.settings.update](./sale-pay-system-settings-update.md).

Ключи параметров можно передавать в любом регистре: метод приводит их к верхнему регистру.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"FIELDS":{"NAME":"Оплата картой онлайн","DESCRIPTION":"Оплата банковской картой на сайте и в приложении","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","NEW_WINDOW":"N","LOGOTYPE":"/* base64 image */"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":45,"FIELDS":{"NAME":"Оплата картой онлайн","DESCRIPTION":"Оплата банковской картой на сайте и в приложении","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","NEW_WINDOW":"N","LOGOTYPE":"/* base64 image */"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.update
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
        method: 'sale.paysystem.update',
        params: {
          ID: 45,
          FIELDS: {
            NAME: 'Оплата картой онлайн',
            DESCRIPTION: 'Оплата банковской картой на сайте и в приложении',
            PERSON_TYPE_ID: 1,
            BX_REST_HANDLER: 'resthandlerform',
            ACTIVE: 'Y',
            NEW_WINDOW: 'N',
            LOGOTYPE: '/* base64 image */',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Payment system updated:', result)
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
      async function updatePaySystem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.update',
            params: {
              ID: 45,
              FIELDS: {
                NAME: 'Оплата картой онлайн',
                DESCRIPTION: 'Оплата банковской картой на сайте и в приложении',
                PERSON_TYPE_ID: 1,
                BX_REST_HANDLER: 'resthandlerform',
                ACTIVE: 'Y',
                NEW_WINDOW: 'N',
                LOGOTYPE: '/* base64 image */',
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
          console.info('Payment system updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePaySystem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Оплата картой онлайн",
        "DESCRIPTION": "Оплата банковской картой на сайте и в приложении",
        "PERSON_TYPE_ID": 1,
        "BX_REST_HANDLER": "resthandlerform",
        "ACTIVE": "Y",
        "NEW_WINDOW": "N",
        "LOGOTYPE": "/* base64 image */",
    }

    try:
        bitrix_response = client.sale.paysystem.update(
            bitrix_id=45,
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
                'sale.paysystem.update',
                [
                    'ID'          => 45,
                    'FIELDS'      => [
                        'NAME'           => 'Оплата картой онлайн',
                        'DESCRIPTION'    => 'Оплата банковской картой на сайте и в приложении',
                        'PERSON_TYPE_ID' => 1,
                        'BX_REST_HANDLER' => 'resthandlerform',
                        'ACTIVE'         => 'Y',
                        'NEW_WINDOW'     => 'N',
                        'LOGOTYPE'       => '/* base64 image */',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating payment system: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.update',
    {
        "ID": 45,
        "FIELDS": {
            "NAME": "Оплата картой онлайн",
            "DESCRIPTION": "Оплата банковской картой на сайте и в приложении",
            "PERSON_TYPE_ID": 1,
            "BX_REST_HANDLER": 'resthandlerform',
            "ACTIVE": 'Y',
            'NEW_WINDOW': 'N',
            'LOGOTYPE': '/* base64 image */',
        }
    }, 
        function(result) 
        { 
            if(result.error()) 
            { 
                console.error(result.error()); 
            } 
            else 
            { 
                console.info(result.data()); 
            } 
        } 
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.update',
        [
            'ID' => 45,
            'FIELDS' => [
                'NAME' => 'Оплата картой онлайн',
                'DESCRIPTION' => 'Оплата банковской картой на сайте и в приложении',
                'PERSON_TYPE_ID' => 1,
                'BX_REST_HANDLER' => 'resthandlerform',
                'ACTIVE' => 'Y',
                'NEW_WINDOW' => 'N',
                'LOGOTYPE' => '/* base64 image */',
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
    res, err := client.Core().Call(ctx, "sale.paysystem.update", b24.Params{
    	"ID": 45,
    	"FIELDS": b24.Params{
    		"NAME":            "Оплата картой онлайн",
    		"DESCRIPTION":     "Оплата банковской картой на сайте и в приложении",
    		"PERSON_TYPE_ID":  1,
    		"BX_REST_HANDLER": "resthandlerform",
    		"ACTIVE":          "Y",
    		"NEW_WINDOW":      "N",
    		"LOGOTYPE":        "/* base64 image */",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.update: %w", err)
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
        "FIELDS": {
            "NAME": "Оплата картой онлайн",
            "DESCRIPTION": "Оплата банковской картой на сайте и в приложении",
            "PERSON_TYPE_ID": 1,
            "BX_REST_HANDLER": "resthandlerform",
            "ACTIVE": "Y",
            "NEW_WINDOW": "N",
            "LOGOTYPE": "/* base64 image */"
        }
    });
    let result: Value = client.call_json("sale.paysystem.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1798120596.177908,
        "finish": 1798120596.403364,
        "duration": 0.22545599937438965,
        "processing": 0.1989898681640625,
        "date_start": "2026-12-24T16:56:36+03:00",
        "date_finish": "2026-12-24T16:56:36+03:00",
        "operating_reset_at": 1798120920,
        "operating": 0.4447958469390869
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | Результат обновления:
- `true` — изменения сохранены
- `false` — изменения не сохранены, например из-за недопустимого значения `ACTIVE` или `NEW_WINDOW`

Проверить новые значения можно методом [sale.paysystem.list](./sale-pay-system-list.md) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_PAY_SYSTEM_NOT_FOUND",
    "error_description": "Pay system not found"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | Обработчик с кодом из `FIELDS.BX_REST_HANDLER` не найден ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | Не передан параметр `ID` или передано нечисловое значение ||
|| `400` | `ERROR_PAY_SYSTEM_NOT_FOUND` | Pay system not found | Платежная система с указанным `ID` не найдена ||
|| `400` | `ERROR_PERSON_TYPE_NOT_FOUND` | Incorrect person type id! | Тип плательщика из `FIELDS.PERSON_TYPE_ID` не найден или относится к другому типу привязки ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM, платежная система системная или ее обработчик создан другим приложением ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
