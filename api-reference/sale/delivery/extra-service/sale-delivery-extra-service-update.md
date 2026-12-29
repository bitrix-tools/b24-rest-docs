# Обновить услугу службы доставки sale.delivery.extra.service.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM

Метод `sale.delivery.extra.service.update` обновляет услугу службы доставки.

{% note info "" %}

Метод работает только с услугами служб и профилей, созданных на основе REST-обработчиков. Для услуг остальных служб метод возвращает ошибку `ACCESS_DENIED`.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_delivery_extra_service.ID`](../../data-types.md#sale_delivery_extra_service) | Идентификатор услуги.

Получить идентификатор можно методом [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) или из ответа [sale.delivery.extra.service.add](./sale-delivery-extra-service-add.md)
||
|| **NAME**
[`string`](../../../data-types.md) | Название услуги. Не может быть пустым ||
|| **ACTIVE**
[`string`](../../../data-types.md) | Признак активности услуги. Возможные значения:
- `Y` — активна
- `N` — неактивна

Любое значение, кроме `Y`, сохраняется как `N`
||
|| **CODE**
[`string`](../../../data-types.md) | Символьный код услуги. Должен быть уникальным в пределах службы доставки ||
|| **SORT**
[`integer`](../../../data-types.md) | Сортировка ||
|| **DESCRIPTION**
[`string`](../../../data-types.md) | Описание услуги ||
|| **PRICE**
[`double`](../../../data-types.md) | Стоимость услуги в валюте службы доставки.

Используется для типов `checkbox` и `quantity`. Для типа `enum` не применяется. Если передать `null`, стоимость сбрасывается в `null`, пустая строка сохраняется как `0`. Метод [sale.delivery.extra.service.get](./sale-delivery-extra-service-get.md) после сброса работает без ошибки и возвращает `PRICE: null`
||
|| **ITEMS**
[`sale_delivery_extra_service_enum_item[]`](../../data-types.md#sale_delivery_extra_service_enum_item) | Список вариантов для выбора [(подробное описание)](#items).

Используется для типа `enum` и заменяет весь список вариантов: варианты, которые не переданы, удаляются. Пустой список удаляет все варианты. Для типов `checkbox` и `quantity` не применяется
||
|#

Метод изменяет только переданные поля. Параметры `TYPE` и `DELIVERY_ID` метод не принимает: тип услуги и службу доставки после создания изменить нельзя.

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

Обновление единичной услуги `checkbox`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":128,"ACTIVE":"N","CODE":"door_delivery","NAME":"Door Delivery New Name","DESCRIPTION":"Door Delivery New Description","SORT":200,"PRICE":399.99}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":128,"ACTIVE":"N","CODE":"door_delivery","NAME":"Door Delivery New Name","DESCRIPTION":"Door Delivery New Description","SORT":200,"PRICE":399.99,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.update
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
        method: 'sale.delivery.extra.service.update',
        params: {
          ID: 128,
          ACTIVE: 'N',
          CODE: 'door_delivery',
          NAME: 'Door Delivery New Name',
          DESCRIPTION: 'Door Delivery New Description',
          SORT: 200,
          PRICE: 399.99,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated:', result)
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
      async function updateExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.update',
            params: {
              ID: 128,
              ACTIVE: 'N',
              CODE: 'door_delivery',
              NAME: 'Door Delivery New Name',
              DESCRIPTION: 'Door Delivery New Description',
              SORT: 200,
              PRICE: 399.99,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.update(
            bitrix_id=128,
            name='Door Delivery New Name',
            active=False,
            code='door_delivery',
            sort=200,
            description='Door Delivery New Description',
            price=399.99,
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
                'sale.delivery.extra.service.update',
                [
                    'ID'          => 128,
                    'ACTIVE'      => "N",
                    'CODE'        => "door_delivery",
                    'NAME'        => "Door Delivery New Name",
                    'DESCRIPTION' => "Door Delivery New Description",
                    'SORT'        => 200,
                    'PRICE'       => 399.99,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating delivery service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.update', {
            ID: 128,
            ACTIVE: "N",
            CODE: "door_delivery",
            NAME: "Door Delivery New Name",
            DESCRIPTION: "Door Delivery New Description",
            SORT: 200,
            PRICE: 399.99,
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
        'sale.delivery.extra.service.update',
        [
            'ID' => 128,
            'ACTIVE' => "N",
            'CODE' => "door_delivery",
            'NAME' => "Door Delivery New Name",
            'DESCRIPTION' => "Door Delivery New Description",
            'SORT' => 200,
            'PRICE' => 399.99,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.update", b24.Params{
    	"ID":          128,
    	"ACTIVE":      "N",
    	"CODE":        "door_delivery",
    	"NAME":        "Door Delivery New Name",
    	"DESCRIPTION": "Door Delivery New Description",
    	"SORT":        200,
    	"PRICE":       399.99,
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.update: %w", err)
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
        "ID": 128,
        "ACTIVE": "N",
        "CODE": "door_delivery",
        "NAME": "Door Delivery New Name",
        "DESCRIPTION": "Door Delivery New Description",
        "SORT": 200,
        "PRICE": 399.99
    });
    let result: Value = client.call_json("sale.delivery.extra.service.update", &params).await?;
    ```

{% endlist %}

Обновление услуги-списка `enum`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":129,"ACTIVE":"N","CODE":"cargo_type","NAME":"Cargo Type New Name","DESCRIPTION":"Cargo Type New Description","SORT":500,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99},{"TITLE":"Large Package(s)","CODE":"large_package","PRICE":1290.99}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":129,"ACTIVE":"N","CODE":"cargo_type","NAME":"Cargo Type New Name","DESCRIPTION":"Cargo Type New Description","SORT":500,"ITEMS":[{"TITLE":"Small Package(s)","CODE":"small_package","PRICE":129.99},{"TITLE":"Documents","CODE":"documents","PRICE":69.99},{"TITLE":"Large Package(s)","CODE":"large_package","PRICE":1290.99}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.update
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
        method: 'sale.delivery.extra.service.update',
        params: {
          ID: 129,
          ACTIVE: 'N',
          CODE: 'cargo_type',
          NAME: 'Cargo Type New Name',
          DESCRIPTION: 'Cargo Type New Description',
          SORT: 500,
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
            {
              TITLE: 'Large Package(s)',
              CODE: 'large_package',
              PRICE: 1290.99,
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
        console.info('Updated:', result)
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
      async function updateEnumExtraService() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.update',
            params: {
              ID: 129,
              ACTIVE: 'N',
              CODE: 'cargo_type',
              NAME: 'Cargo Type New Name',
              DESCRIPTION: 'Cargo Type New Description',
              SORT: 500,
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
                {
                  TITLE: 'Large Package(s)',
                  CODE: 'large_package',
                  PRICE: 1290.99,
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
          console.info('Updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEnumExtraService)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.update(
            bitrix_id=129,
            name="Cargo Type New Name",
            active=False,
            code="cargo_type",
            sort=500,
            description="Cargo Type New Description",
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
                {
                    "TITLE": "Large Package(s)",
                    "CODE": "large_package",
                    "PRICE": 1290.99,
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
                'sale.delivery.extra.service.update',
                [
                    'ID'          => 129,
                    'ACTIVE'      => "N",
                    'CODE'        => "cargo_type",
                    'NAME'        => "Cargo Type New Name",
                    'DESCRIPTION' => "Cargo Type New Description",
                    'SORT'        => 500,
                    'ITEMS'       => [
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
                        [
                            'TITLE' => "Large Package(s)",
                            'CODE'  => "large_package",
                            'PRICE' => 1290.99,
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
        echo 'Error updating delivery extra service: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.update', {
            ID: 129,
            ACTIVE: "N",
            CODE: "cargo_type",
            NAME: "Cargo Type New Name",
            DESCRIPTION: "Cargo Type New Description",
            SORT: 500,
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
                {
                    TITLE: "Large Package(s)",
                    CODE: "large_package",
                    PRICE: 1290.99,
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
        'sale.delivery.extra.service.update',
        [
            'ID' => 129,
            'ACTIVE' => "N",
            'CODE' => "cargo_type",
            'NAME' => "Cargo Type New Name",
            'DESCRIPTION' => "Cargo Type New Description",
            'SORT' => 500,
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
                [
                    'TITLE' => "Large Package(s)",
                    'CODE' => "large_package",
                    'PRICE' => 1290.99,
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
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.update", b24.Params{
    	"ID":          129,
    	"ACTIVE":      "N",
    	"CODE":        "cargo_type",
    	"NAME":        "Cargo Type New Name",
    	"DESCRIPTION": "Cargo Type New Description",
    	"SORT":        500,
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
    		{
    			"TITLE": "Large Package(s)",
    			"CODE":  "large_package",
    			"PRICE": 1290.99,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.update: %w", err)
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
        "ID": 129,
        "ACTIVE": "N",
        "CODE": "cargo_type",
        "NAME": "Cargo Type New Name",
        "DESCRIPTION": "Cargo Type New Description",
        "SORT": 500,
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
            },
            {
                "TITLE": "Large Package(s)",
                "CODE": "large_package",
                "PRICE": 1290.99
            }
        ]
    });
    let result: Value = client.call_json("sale.delivery.extra.service.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
   "result":true,
   "time":{
      "start":1714549724.272976,
      "finish":1714549724.479944,
      "duration":0.20696806907653809,
      "processing":0.02615499496459961,
      "date_start":"2024-05-01T10:48:44+03:00",
      "date_finish":"2024-05-01T10:48:44+03:00"
   }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Результат обновления услуги. При успешном обновлении `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_EXTRA_SERVICE_NOT_FOUND",
    "error_description": "Extra service not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | Не передан параметр `ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter NAME should not be empty | В `NAME` передана пустая строка ||
|| `400` | `ERROR_CHECK_FAILURE` | FIELDS[CODE] "door_delivery" already exists for this delivery | У службы доставки уже есть другая услуга с таким `CODE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Item title must be defined for enum item | У варианта в `ITEMS` не указан `TITLE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Item code must be defined for enum item | У варианта в `ITEMS` не указан `CODE` ||
|| `400` | `ERROR_CHECK_FAILURE` | Unknown type | Тип услуги не поддерживается методами REST. Поддерживаются типы `enum`, `checkbox`, `quantity` ||
|| `400` | `ERROR_EXTRA_SERVICE_NOT_FOUND` | Extra service not found | Услуга с указанным `ID` не найдена ||
|| `400` | `ERROR_EXTRA_SERVICE_UPDATE` | Текст ошибки ядра при сохранении, несколько сообщений разделены переводом строки | Не удалось сохранить изменения услуги в базе данных ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM, служба создана не на основе REST-обработчика или обработчик создан другим приложением ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-delivery-extra-service-add.md)
- [{#T}](./sale-delivery-extra-service-get.md)
- [{#T}](./sale-delivery-extra-service-delete.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
