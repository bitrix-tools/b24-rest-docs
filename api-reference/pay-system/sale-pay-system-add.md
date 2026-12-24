# Добавить платежную систему sale.paysystem.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.paysystem.add` добавляет платежную систему, которая работает через REST-обработчик.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../data-types.md) | Название платежной системы. Это же значение сохраняется в поле `PSA_NAME` — заголовок платежной системы ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание платежной системы.

По умолчанию — пустое значение ||
|| **PERSON_TYPE_ID***
[`sale_person_type.id`](../sale/data-types.md#sale_person_type) | Идентификатор типа плательщика. Получить идентификаторы можно методом [sale.persontype.list](../sale/person-type/sale-person-type-list.md).

Тип плательщика должен относиться к типу привязки из `ENTITY_REGISTRY_TYPE`. Если параметр не передан или тип плательщика относится к другой привязке, метод вернет ошибку `ERROR_PERSON_TYPE_NOT_FOUND` ||
|| **BX_REST_HANDLER***
[`sale_paysystem_handler.CODE`](../sale/data-types.md#sale_paysystem_handler) | Код REST-обработчика — параметр `CODE` метода [sale.paysystem.handler.add](./sale-pay-system-handler-add.md).

Получить коды обработчиков можно методом [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) ||
|| **ACTIVE**
[`string`](../data-types.md) | Активность платежной системы. Возможные значения:
- `Y` — активна
- `N` — неактивна

Любое значение, кроме `Y`, сохраняется как `N`. Значение по умолчанию — `N` ||
|| **SETTINGS**
[`object`](../data-types.md) | Значения настроек обработчика в формате `{"код_настройки": {"TYPE": "источник", "VALUE": "значение"}}`, например `{"REST_SERVICE_ID": {"TYPE": "VALUE", "VALUE": "shop-001"}}`. Значения ключей описаны в таблицах [TYPE](#vozmozhnye-znacheniya-klyucha-type) и [VALUE](#vozmozhnye-znacheniya-klyucha-value) ниже.

Коды настроек задаются в ключе `CODES` параметра `SETTINGS` метода [sale.paysystem.handler.add](./sale-pay-system-handler-add.md). Метод приводит все ключи к верхнему регистру и не проверяет коды и значения `TYPE`.

По умолчанию настройки не заполняются, их можно задать позже методом [sale.paysystem.settings.update](./sale-pay-system-settings-update.md) ||
|| **ENTITY_REGISTRY_TYPE**
[`string`](../data-types.md) | Тип привязки — где будет доступна платежная система. Возможные значения:
- `ORDER` — заказы магазина, сделки, смарт-процессы
- `CRM_INVOICE` — счета CRM
- `CRM_QUOTE` — коммерческие предложения CRM

Значение по умолчанию — `CRM_INVOICE`. Изменить тип привязки после создания нельзя: метод [sale.paysystem.update](./sale-pay-system-update.md) его не меняет ||
|| **LOGOTYPE**
[`string`](../data-types.md) | Логотип платежной системы — содержимое изображения в Base64 без префикса `data:`. Вместо строки можно передать массив `["имя_файла.png", "содержимое в Base64"]`, чтобы задать имя файла.

Метод [sale.paysystem.list](./sale-pay-system-list.md) логотип не возвращает ||
|| **NEW_WINDOW**
[`string`](../data-types.md) | Настройка «Открывать в новом окне». Возможные значения:
- `Y` — да
- `N` — нет

Любое значение, кроме `Y`, сохраняется как `N`. Значение по умолчанию — `N` ||
|| **XML_ID**
[`string`](../data-types.md) | Внешний идентификатор платежной системы, например код в учетной системе. По нему можно искать платежную систему в фильтре метода [sale.paysystem.list](./sale-pay-system-list.md).

По умолчанию — пустое значение ||
|#

Ключи параметров можно передавать в любом регистре: метод приводит их к верхнему регистру.

### Возможные значения ключа TYPE

#|
|| **Название** | **Описание** ||
|| **ORDER** | Поле заказа. Код поля передается в `VALUE` ||
|| **PROPERTY** | Свойство заказа, для счетов — свойство счета. Идентификатор свойства передается в `VALUE`. Для свойства «Местоположение» можно передать `<ID>_COUNTRY`, `<ID>_REGION` или `<ID>_CITY` ||
|| **PAYMENT** | Поле оплаты. Код поля передается в `VALUE` ||
|| **USER** | Поле пользователя-покупателя. Код поля передается в `VALUE` ||
|| **VALUE** | Произвольное строковое значение из `VALUE`, например идентификатор магазина или секретный ключ ||
|| **INPUT** | Значение настройки, для которой в `CODES` обработчика задан ключ `INPUT`: для флажка `Y/N` — `Y` или `N`, для списка `ENUM` — ключ из `OPTIONS` ||
|#

### Возможные значения ключа VALUE

#|
|| **Название** | **Описание** ||
|| **ORDER** | 
- `ID` — идентификатор
- `ACCOUNT_NUMBER` — номер заказа
- `ORDER_TOPIC` — тема
- `DATE_INSERT` — дата заказа 
- `DATE_INSERT_DATE` — дата заказа без времени
- `DATE_BILL` — дата и время выставления
- `DATE_BILL_DATE` — дата выставления
- `DATE_PAY_BEFORE` — срок оплаты
- `SHOULD_PAY` — сумма счета
- `CURRENCY` — валюта
- `PRICE` — стоимость заказа
- `PRICE_DELIVERY` — стоимость доставки
- `DISCOUNT_VALUE` — величина скидки
- `USER_ID` — код покупателя
- `PAY_SYSTEM_ID` — код платежной системы
- `DELIVERY_ID` — код службы доставки
- `TAX_VALUE` — налог
- `USER_DESCRIPTION` — комментарий
||
|| **PAYMENT** | 
- `ID` — идентификатор
- `ACCOUNT_NUMBER` — номер оплаты
- `DATE_BILL` — дата и время выставления
- `DATE_BILL_DATE` — дата выставления без времени
- `SUM` — сумма счета
- `CURRENCY` — валюта
- `PAID` — оплачено
- `DATE_PAID` — дата оплаты
- `PAY_SYSTEM_ID` — код платежной системы
- `PAY_VOUCHER_NUM` — номер ваучера
- `PAY_VOUCHER_DATE` — дата ваучера
- `DATE_PAY_BEFORE` — оплатить до
- `XML_ID` — внешний идентификатор оплаты
- `PAY_SYSTEM_NAME` — название платежной системы
- `COMPANY_ID` — код компании
- `PAY_RETURN_NUM` — номер возврата
- `PAY_RETURN_DATE` — дата возврата
- `PAY_RETURN_COMMENT` — комментарий возврата
||
|| **USER** | 
- `ID` — код покупателя
- `LOGIN` — логин
- `NAME` — имя
- `SECOND_NAME` — отчество
- `LAST_NAME` — фамилия
- `EMAIL` — email
- `PERSONAL_PROFESSION` — профессия
- `PERSONAL_WWW` — персональный веб-сайт
- `PERSONAL_ICQ` — номер ICQ
- `PERSONAL_GENDER` — пол
- `PERSONAL_FAX` — номер факса
- `PERSONAL_MOBILE` — номер телефона
- `PERSONAL_STREET` — адрес
- `PERSONAL_MAILBOX` — почтовый ящик
- `PERSONAL_CITY` — город
- `PERSONAL_STATE` — штат
- `PERSONAL_ZIP` — индекс
- `PERSONAL_COUNTRY` — страна
- `WORK_COMPANY` — компания
- `WORK_DEPARTMENT` — отдел
- `WORK_POSITION` — должность
- `WORK_WWW` — сайт компании
- `WORK_PHONE` — рабочий телефон
- `WORK_FAX` — рабочий факс
- `WORK_STREET` — адрес компании
- `WORK_MAILBOX` — рабочий почтовый ящик
- `WORK_CITY` — город компании
- `WORK_STATE` — штат компании
- `WORK_ZIP` — индекс компании
- `WORK_COUNTRY` — страна компании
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
    -d '{"NAME":"Оплата картой","DESCRIPTION":"Оплата банковской картой на сайте","XML_ID":"my_ps_id","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","ENTITY_REGISTRY_TYPE":"ORDER","LOGOTYPE":"/* base64 image */","NEW_WINDOW":"N","SETTINGS":{"REST_SERVICE_ID":{"TYPE":"VALUE","VALUE":"shop-001"},"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"a1b2c3d4e5"},"PAYMENT_ID":{"TYPE":"PAYMENT","VALUE":"ACCOUNT_NUMBER"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"NAME":"Оплата картой","DESCRIPTION":"Оплата банковской картой на сайте","XML_ID":"my_ps_id","PERSON_TYPE_ID":1,"BX_REST_HANDLER":"resthandlerform","ACTIVE":"Y","ENTITY_REGISTRY_TYPE":"ORDER","LOGOTYPE":"/* base64 image */","NEW_WINDOW":"N","SETTINGS":{"REST_SERVICE_ID":{"TYPE":"VALUE","VALUE":"shop-001"},"REST_SERVICE_KEY":{"TYPE":"VALUE","VALUE":"a1b2c3d4e5"},"PAYMENT_ID":{"TYPE":"PAYMENT","VALUE":"ACCOUNT_NUMBER"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'sale.paysystem.add',
        params: {
          NAME: 'Оплата картой',
          DESCRIPTION: 'Оплата банковской картой на сайте',
          XML_ID: 'my_ps_id',
          PERSON_TYPE_ID: 1,
          BX_REST_HANDLER: 'resthandlerform',
          ACTIVE: 'Y',
          ENTITY_REGISTRY_TYPE: 'ORDER',
          LOGOTYPE: '/* base64 image */',
          NEW_WINDOW: 'N',
          SETTINGS: {
            REST_SERVICE_ID: {
              TYPE: 'VALUE',
              VALUE: 'shop-001',
            },
            REST_SERVICE_KEY: {
              TYPE: 'VALUE',
              VALUE: 'a1b2c3d4e5',
            },
            PAYMENT_ID: {
              TYPE: 'PAYMENT',
              VALUE: 'ACCOUNT_NUMBER',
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
        console.info('Added payment system ID:', result)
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
      async function addPaySystem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.add',
            params: {
              NAME: 'Оплата картой',
              DESCRIPTION: 'Оплата банковской картой на сайте',
              XML_ID: 'my_ps_id',
              PERSON_TYPE_ID: 1,
              BX_REST_HANDLER: 'resthandlerform',
              ACTIVE: 'Y',
              ENTITY_REGISTRY_TYPE: 'ORDER',
              LOGOTYPE: '/* base64 image */',
              NEW_WINDOW: 'N',
              SETTINGS: {
                REST_SERVICE_ID: {
                  TYPE: 'VALUE',
                  VALUE: 'shop-001',
                },
                REST_SERVICE_KEY: {
                  TYPE: 'VALUE',
                  VALUE: 'a1b2c3d4e5',
                },
                PAYMENT_ID: {
                  TYPE: 'PAYMENT',
                  VALUE: 'ACCOUNT_NUMBER',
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
          console.info('Added payment system ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaySystem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    settings = {
        "REST_SERVICE_ID": {
            "TYPE": "VALUE",
            "VALUE": "shop-001",
        },
        "REST_SERVICE_KEY": {
            "TYPE": "VALUE",
            "VALUE": "a1b2c3d4e5",
        },
        "PAYMENT_ID": {
            "TYPE": "PAYMENT",
            "VALUE": "ACCOUNT_NUMBER",
        },
    }

    try:
        bitrix_response = client.sale.paysystem.add(
            name="Оплата картой",
            description="Оплата банковской картой на сайте",
            xml_id="my_ps_id",
            person_type_id=1,
            bx_rest_handler="resthandlerform",
            active=True,
            entity_registry_type="ORDER",
            logotype="/* base64 image */",
            new_window=False,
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
                'sale.paysystem.add',
                [
                    'NAME'               => 'Оплата картой',
                    'DESCRIPTION'        => 'Оплата банковской картой на сайте',
                    'XML_ID'             => 'my_ps_id',
                    'PERSON_TYPE_ID'     => 1,
                    'BX_REST_HANDLER'    => 'resthandlerform',
                    'ACTIVE'             => 'Y',
                    'ENTITY_REGISTRY_TYPE' => 'ORDER',
                    'LOGOTYPE'           => '/* base64 image */',
                    'NEW_WINDOW'         => 'N',
                    'SETTINGS'           => [
                        'REST_SERVICE_ID' => [
                            'TYPE'  => 'VALUE',
                            'VALUE' => 'shop-001',
                        ],
                        'REST_SERVICE_KEY' => [
                            'TYPE'  => 'VALUE',
                            'VALUE' => 'a1b2c3d4e5',
                        ],
                        'PAYMENT_ID'      => [
                            'TYPE'  => 'PAYMENT',
                            'VALUE' => 'ACCOUNT_NUMBER',
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding payment system: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.add",
        {
            'NAME' : 'Оплата картой',
            'DESCRIPTION': 'Оплата банковской картой на сайте',
            'XML_ID': 'my_ps_id',
            'PERSON_TYPE_ID' : 1,
            'BX_REST_HANDLER' : 'resthandlerform',
            'ACTIVE' : 'Y',
            'ENTITY_REGISTRY_TYPE': 'ORDER',
            'LOGOTYPE': '/* base64 image */',
            'NEW_WINDOW': 'N',
            'SETTINGS' : {
                'REST_SERVICE_ID' : {
                    'TYPE' : 'VALUE',
                    'VALUE' : 'shop-001'
                },
                'REST_SERVICE_KEY' : {
                    'TYPE' : 'VALUE',
                    'VALUE' : 'a1b2c3d4e5'
                },
                'PAYMENT_ID': {
                    'TYPE': 'PAYMENT',
                    'VALUE': 'ACCOUNT_NUMBER',
                }
            }
        },
        function(result)
        {
            if (result.error())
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
        'sale.paysystem.add',
        [
            'NAME' => 'Оплата картой',
            'DESCRIPTION' => 'Оплата банковской картой на сайте',
            'XML_ID' => 'my_ps_id',
            'PERSON_TYPE_ID' => 1,
            'BX_REST_HANDLER' => 'resthandlerform',
            'ACTIVE' => 'Y',
            'ENTITY_REGISTRY_TYPE' => 'ORDER',
            'LOGOTYPE' => '/* base64 image */',
            'NEW_WINDOW' => 'N',
            'SETTINGS' => [
                'REST_SERVICE_ID' => [
                    'TYPE' => 'VALUE',
                    'VALUE' => 'shop-001'
                ],
                'REST_SERVICE_KEY' => [
                    'TYPE' => 'VALUE',
                    'VALUE' => 'a1b2c3d4e5'
                ],
                'PAYMENT_ID' => [
                    'TYPE' => 'PAYMENT',
                    'VALUE' => 'ACCOUNT_NUMBER',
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
    res, err := client.Core().Call(ctx, "sale.paysystem.add", b24.Params{
    	"NAME":                 "Оплата картой",
    	"DESCRIPTION":          "Оплата банковской картой на сайте",
    	"XML_ID":               "my_ps_id",
    	"PERSON_TYPE_ID":       1,
    	"BX_REST_HANDLER":      "resthandlerform",
    	"ACTIVE":               "Y",
    	"ENTITY_REGISTRY_TYPE": "ORDER",
    	"LOGOTYPE":             "/* base64 image */",
    	"NEW_WINDOW":           "N",
    	"SETTINGS": b24.Params{
    		"REST_SERVICE_ID": b24.Params{
    			"TYPE":  "VALUE",
    			"VALUE": "shop-001",
    		},
    		"REST_SERVICE_KEY": b24.Params{
    			"TYPE":  "VALUE",
    			"VALUE": "a1b2c3d4e5",
    		},
    		"PAYMENT_ID": b24.Params{
    			"TYPE":  "PAYMENT",
    			"VALUE": "ACCOUNT_NUMBER",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "NAME": "Оплата картой",
        "DESCRIPTION": "Оплата банковской картой на сайте",
        "XML_ID": "my_ps_id",
        "PERSON_TYPE_ID": 1,
        "BX_REST_HANDLER": "resthandlerform",
        "ACTIVE": "Y",
        "ENTITY_REGISTRY_TYPE": "ORDER",
        "LOGOTYPE": "/* base64 image */",
        "NEW_WINDOW": "N",
        "SETTINGS": {
            "REST_SERVICE_ID": {"TYPE": "VALUE", "VALUE": "shop-001"},
            "REST_SERVICE_KEY": {"TYPE": "VALUE", "VALUE": "a1b2c3d4e5"},
            "PAYMENT_ID": {"TYPE": "PAYMENT", "VALUE": "ACCOUNT_NUMBER"}
        }
    });
    let result: Value = client.call_json("sale.paysystem.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 45,
    "time": {
        "start": 1798120320.340386,
        "finish": 1798120320.643134,
        "duration": 0.3027482032775879,
        "processing": 0.277785062789917,
        "date_start": "2026-12-24T16:52:00+03:00",
        "date_finish": "2026-12-24T16:52:00+03:00",
        "operating_reset_at": 1798120920,
        "operating": 0.2775280475616455
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Идентификатор добавленной платежной системы. Передайте его в параметр `ID` методов [sale.paysystem.update](./sale-pay-system-update.md), [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) и [sale.paysystem.delete](./sale-pay-system-delete.md) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Parameter NAME is not defined"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter BX_REST_HANDLER is not defined | Не передан параметр `BX_REST_HANDLER` ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | Обработчик с кодом из `BX_REST_HANDLER` не найден ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter NAME is not defined | Не передан параметр `NAME` или передана пустая строка ||
|| `400` | `ERROR_PERSON_TYPE_NOT_FOUND` | Incorrect person type id! | Не передан `PERSON_TYPE_ID`, тип плательщика не найден или относится к другому типу привязки `ENTITY_REGISTRY_TYPE` ||
|| `400` | `ERROR_PAY_SYSTEM_ADD` | Текст ошибки сохранения | Не удалось сохранить платежную систему, текст ошибки — в `error_description` ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM или обработчик создан другим приложением ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
