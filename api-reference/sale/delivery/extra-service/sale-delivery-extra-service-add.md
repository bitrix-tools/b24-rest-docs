# Добавить услугу службы доставки sale.delivery.extra.service.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM

Метод `sale.delivery.extra.service.add` добавляет услугу службе доставки или ее профилю.

{% note info "" %}

Метод работает только со службами и профилями, созданными на основе REST-обработчиков. Для остальных служб метод возвращает ошибку `ACCESS_DENIED`.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **DELIVERY_ID***
[`sale_delivery_service.ID`](../../data-types.md#sale_delivery_service) | Идентификатор службы доставки или профиля, к которому привязывается услуга.

Получить идентификатор можно методом [sale.delivery.getlist](../delivery/sale-delivery-get-list.md) или из ответа [sale.delivery.add](../delivery/sale-delivery-add.md)
||
|| **TYPE***
[`string`](../../../data-types.md) | Тип услуги. Возможные значения:
- `enum` — список, покупатель выбирает один вариант из `ITEMS`
- `checkbox` — единичная услуга, например доставка до двери
- `quantity` — количественная услуга, например количество грузчиков. Стоимость равна `PRICE`, умноженной на количество

Тип нельзя изменить после создания
||
|| **NAME***
[`string`](../../../data-types.md) | Название услуги ||
|| **ACTIVE**
[`string`](../../../data-types.md) | Признак активности услуги. Возможные значения:
- `Y` — активна
- `N` — неактивна

По умолчанию `N`. Любое значение, кроме `Y`, сохраняется как `N`
||
|| **CODE**
[`string`](../../../data-types.md) | Символьный код услуги. Должен быть уникальным в пределах службы доставки.

По умолчанию пустая строка
||
|| **SORT**
[`integer`](../../../data-types.md) | Сортировка. По умолчанию `100` ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Описание услуги. По умолчанию пустая строка ||
|| **PRICE**
[`double`](../../../data-types.md) | Стоимость услуги в валюте службы доставки.

Используется для типов `checkbox` и `quantity`. Для типа `enum` не применяется.

Для типа `checkbox` по умолчанию `0`. Для типа `quantity` передавайте `PRICE` обязательно: если услуга создана без стоимости, метод [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) для этой службы возвращает ошибку `INTERNAL_SERVER_ERROR`
||
|| **ITEMS**
[`sale_delivery_extra_service_enum_item[]`](../../data-types.md#sale_delivery_extra_service_enum_item) | Список вариантов для выбора [(подробное описание)](#items).

Обязателен для типа `enum`, список не может быть пустым. Для типов `checkbox` и `quantity` не применяется
||
|#

### Параметр ITEMS {#items}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE***
[`string`](../../../data-types.md) | Название варианта ||
|| **CODE***
[`string`](../../../data-types.md) | Символьный код варианта ||
|| **PRICE**
[`double`](../../../data-types.md) | Стоимость услуги при выборе этого варианта в валюте службы доставки. Если не передана, сохраняется `null` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Добавление единичной услуги `checkbox`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"ACTIVE":"Y","CODE":"door_delivery","NAME":"Door Delivery","DESCRIPTION":"Door Delivery Description","TYPE":"checkbox","SORT":100,"PRICE":99.99}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"ACTIVE":"Y","CODE":"door_delivery","NAME":"Door Delivery","DESCRIPTION":"Door Delivery Description","TYPE":"checkbox","SORT":100,"PRICE":99.99,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.add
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
        method: 'sale.delivery.extra.service.add',
        params: {
          DELIVERY_ID: 198,
          ACTIVE: 'Y',
          CODE: 'door_delivery',
          NAME: 'Door Delivery',
          DESCRIPTION: 'Door Delivery Description',
          TYPE: 'checkbox',
          SORT: 100,
          PRICE: 99.99,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added extra service ID:', result)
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
      async function addExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.add',
            params: {
              DELIVERY_ID: 198,
              ACTIVE: 'Y',
              CODE: 'door_delivery',
              NAME: 'Door Delivery',
              DESCRIPTION: 'Door Delivery Description',
              TYPE: 'checkbox',
              SORT: 100,
              PRICE: 99.99,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Added extra service ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.add(
            delivery_id=198,
            type='checkbox',
            name='Door Delivery',
            active=True,
            code='door_delivery',
            sort=100,
            description='Door Delivery Description',
            price=99.99,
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
                'sale.delivery.extra.service.add',
                [
                    'DELIVERY_ID'  => 198,
                    'ACTIVE'       => "Y",
                    'CODE'         => "door_delivery",
                    'NAME'         => "Door Delivery",
                    'DESCRIPTION'  => "Door Delivery Description",
                    'TYPE'         => "checkbox",
                    'SORT'         => 100,
                    'PRICE'        => 99.99,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding extra service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.add', {
            DELIVERY_ID: 198,
            ACTIVE: "Y",
            CODE: "door_delivery",
            NAME: "Door Delivery",
            DESCRIPTION: "Door Delivery Description",
            TYPE: "checkbox",
            SORT: 100,
            PRICE: 99.99,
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

    $params = [
        'DELIVERY_ID' => 198,
        'ACTIVE' => 'Y',
        'CODE' => 'door_delivery',
        'NAME' => 'Door Delivery',
        'DESCRIPTION' => 'Door Delivery Description',
        'TYPE' => 'checkbox',
        'SORT' => 100,
        'PRICE' => 99.99
    ];

    $result = CRest::call(
        'sale.delivery.extra.service.add',
        $params
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.add", b24.Params{
    	"DELIVERY_ID": 198,
    	"ACTIVE":      "Y",
    	"CODE":        "door_delivery",
    	"NAME":        "Door Delivery",
    	"DESCRIPTION": "Door Delivery Description",
    	"TYPE":        "checkbox",
    	"SORT":        100,
    	"PRICE":       99.99,
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.add: %w", err)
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
        "DELIVERY_ID": 198,
        "ACTIVE": "Y",
        "CODE": "door_delivery",
        "NAME": "Door Delivery",
        "DESCRIPTION": "Door Delivery Description",
        "TYPE": "checkbox",
        "SORT": 100,
        "PRICE": 99.99
    });
    let result: Value = client.call_json("sale.delivery.extra.service.add", &params).await?;
    ```

{% endlist %}

Добавление услуги-списка `enum`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"ACTIVE":"Y","CODE":"cargo_type","NAME":"Cargo Type","DESCRIPTION":"Cargo Type Description","TYPE":"enum","SORT":100,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"ACTIVE":"Y","CODE":"cargo_type","NAME":"Cargo Type","DESCRIPTION":"Cargo Type Description","TYPE":"enum","SORT":100,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.add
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
        method: 'sale.delivery.extra.service.add',
        params: {
          DELIVERY_ID: 198,
          ACTIVE: 'Y',
          CODE: 'cargo_type',
          NAME: 'Cargo Type',
          DESCRIPTION: 'Cargo Type Description',
          TYPE: 'enum',
          SORT: 100,
          ITEMS: [
            {
              TITLE: 'Small Package(s)',
              CODE: 'small_package',
              PRICE: 129.99,
            },
            {
              TITLE: 'Documents',
              CODE: 'documents',
              PRICE: 69.99,
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added extra service ID:', result)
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
      async function addExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.add',
            params: {
              DELIVERY_ID: 198,
              ACTIVE: 'Y',
              CODE: 'cargo_type',
              NAME: 'Cargo Type',
              DESCRIPTION: 'Cargo Type Description',
              TYPE: 'enum',
              SORT: 100,
              ITEMS: [
                {
                  TITLE: 'Small Package(s)',
                  CODE: 'small_package',
                  PRICE: 129.99,
                },
                {
                  TITLE: 'Documents',
                  CODE: 'documents',
                  PRICE: 69.99,
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Added extra service ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.add(
            delivery_id=198,
            type="enum",
            name="Cargo Type",
            active=True,
            code="cargo_type",
            sort=100,
            description="Cargo Type Description",
            items=[
                {
                    "TITLE": "Small Package(s)",
                    "CODE": "small_package",
                    "PRICE": 129.99,
                },
                {
                    "TITLE": "Documents",
                    "CODE": "documents",
                    "PRICE": 69.99,
                },
            ],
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
                'sale.delivery.extra.service.add',
                [
                    'DELIVERY_ID'  => 198,
                    'ACTIVE'       => "Y",
                    'CODE'         => "cargo_type",
                    'NAME'         => "Cargo Type",
                    'DESCRIPTION'  => "Cargo Type Description",
                    'TYPE'         => "enum",
                    'SORT'         => 100,
                    'ITEMS'        => [
                        [
                            'TITLE' => "Small Package(s)",
                            'CODE'  => "small_package",
                            'PRICE' => 129.99,
                        ],
                        [
                            'TITLE' => "Documents",
                            'CODE'  => "documents",
                            'PRICE' => 69.99,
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
        echo 'Error adding extra service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.add', {
            DELIVERY_ID: 198,
            ACTIVE: "Y",
            CODE: "cargo_type",
            NAME: "Cargo Type",
            DESCRIPTION: "Cargo Type Description",
            TYPE: "enum",
            SORT: 100,
            ITEMS: [{
                    TITLE: "Small Package(s)",
                    CODE: "small_package",
                    PRICE: 129.99,
                },
                {
                    TITLE: "Documents",
                    CODE: "documents",
                    PRICE: 69.99,
                },
            ],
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
        'sale.delivery.extra.service.add',
        [
            'DELIVERY_ID' => 198,
            'ACTIVE' => "Y",
            'CODE' => "cargo_type",
            'NAME' => "Cargo Type",
            'DESCRIPTION' => "Cargo Type Description",
            'TYPE' => "enum",
            'SORT' => 100,
            'ITEMS' => [
                [
                    'TITLE' => "Small Package(s)",
                    'CODE' => "small_package",
                    'PRICE' => 129.99,
                ],
                [
                    'TITLE' => "Documents",
                    'CODE' => "documents",
                    'PRICE' => 69.99,
                ],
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
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.add", b24.Params{
    	"DELIVERY_ID": 198,
    	"ACTIVE":      "Y",
    	"CODE":        "cargo_type",
    	"NAME":        "Cargo Type",
    	"DESCRIPTION": "Cargo Type Description",
    	"TYPE":        "enum",
    	"SORT":        100,
    	"ITEMS": []b24.Params{
    		{
    			"TITLE": "Small Package(s)",
    			"CODE":  "small_package",
    			"PRICE": 129.99,
    		},
    		{
    			"TITLE": "Documents",
    			"CODE":  "documents",
    			"PRICE": 69.99,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.add: %w", err)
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
        "DELIVERY_ID": 198,
        "ACTIVE": "Y",
        "CODE": "cargo_type",
        "NAME": "Cargo Type",
        "DESCRIPTION": "Cargo Type Description",
        "TYPE": "enum",
        "SORT": 100,
        "ITEMS": [
            {
                "TITLE": "Small Package(s)",
                "CODE": "small_package",
                "PRICE": 129.99
            },
            {
                "TITLE": "Documents",
                "CODE": "documents",
                "PRICE": 69.99
            }
        ]
    });
    let result: Value = client.call_json("sale.delivery.extra.service.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 128,
    "time": {
        "start": 1714204589.717545,
        "finish": 1714204589.95374,
        "duration": 0.23619484901428223,
        "processing": 0.031846046447753906,
        "date_start": "2024-04-27T10:56:29+03:00",
        "date_finish": "2024-04-27T10:56:29+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`sale_delivery_extra_service.ID`](../../data-types.md#sale_delivery_extra_service) | Идентификатор добавленной услуги ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Parameter DELIVERY_ID is not defined"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter DELIVERY_ID is not defined | Не передан параметр `DELIVERY_ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter NAME is not defined | Не передан параметр `NAME` или передана пустая строка ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter TYPE is not defined | Не передан параметр `TYPE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter TYPE is unknown | В `TYPE` передано значение не из списка `enum`, `checkbox`, `quantity`. Значение чувствительно к регистру ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ITEMS must be defined for enum type | Для типа `enum` не передан `ITEMS` или передан пустой список ||
|| `400` | `ERROR_CHECK_FAILURE` | Item title must be defined for enum item | У варианта в `ITEMS` не указан `TITLE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Item code must be defined for enum item | У варианта в `ITEMS` не указан `CODE` ||
|| `400` | `ERROR_CHECK_FAILURE` | CODE "door_delivery" already exists for this delivery | У службы доставки уже есть услуга с таким `CODE` ||
|| `400` | `ERROR_DELIVERY_NOT_FOUND` | Delivery not found | Служба доставки с указанным `DELIVERY_ID` не найдена ||
|| `400` | `ERROR_CORE` | deliveryId | В `DELIVERY_ID` передано нечисловое значение ||
|| `400` | `ERROR_EXTRA_SERVICE_ADD` | Текст ошибки ядра при сохранении, несколько сообщений разделены переводом строки | Не удалось сохранить услугу в базе данных ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM, служба создана не на основе REST-обработчика или обработчик создан другим приложением ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-delivery-extra-service-update.md)
- [{#T}](./sale-delivery-extra-service-get.md)
- [{#T}](./sale-delivery-extra-service-delete.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
