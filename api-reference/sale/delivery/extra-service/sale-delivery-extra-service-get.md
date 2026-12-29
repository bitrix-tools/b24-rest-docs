# Получить информацию обо всех услугах конкретной службы доставки sale.delivery.extra.service.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`delivery`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM

Метод `sale.delivery.extra.service.get` возвращает все услуги службы доставки или ее профиля.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **DELIVERY_ID***
[`sale_delivery_service.ID`](../../data-types.md#sale_delivery_service) | Идентификатор службы доставки или профиля.

Получить идентификатор можно методом [sale.delivery.getlist](../delivery/sale-delivery-get-list.md). Метод принимает идентификатор любой службы доставки, в том числе созданной не через REST
||
|#

Для родительской службы метод не возвращает услуги ее профилей. Чтобы получить услуги профиля, передайте в `DELIVERY_ID` идентификатор профиля.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.delivery.extra.service.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DELIVERY_ID":198,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.delivery.extra.service.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each ExtraService returned in result[]
    type ExtraService = {
      ID: string,
      CODE: string,
      NAME: string,
      DESCRIPTION: string,
      ACTIVE: string,
      SORT: string,
      TYPE: string,
      PRICE?: number | null,
      ITEMS?: Array<{
        TITLE: string,
        CODE: string,
        PRICE: number | null,
      }>,
    }

    try {
      const response = await $b24.actions.v2.call.make<ExtraService[]>({
        method: 'sale.delivery.extra.service.get',
        params: {
          DELIVERY_ID: 198,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Extra services count:', result.length, result)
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
      async function getDeliveryExtraServices() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.delivery.extra.service.get',
            params: {
              DELIVERY_ID: 198,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Extra services count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDeliveryExtraServices)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.delivery.extra.service.get(
            delivery_id=198,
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
                'sale.delivery.extra.service.get',
                [
                    'DELIVERY_ID' => 198,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting extra service for delivery: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.delivery.extra.service.get', {
            DELIVERY_ID: 198,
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
        'sale.delivery.extra.service.get',
        [
            'DELIVERY_ID' => 198,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.delivery.extra.service.get", b24.Params{
    	"DELIVERY_ID": 198,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.delivery.extra.service.get: %w", err)
    }

    var items []struct {
    	ID          b24.ID `json:"ID"`
    	Code        string `json:"CODE"`
    	Name        string `json:"NAME"`
    	Description string `json:"DESCRIPTION"`
    	Active      string `json:"ACTIVE"`
    	Sort        string `json:"SORT"`
    	Type        string `json:"TYPE"`
    	Price       *float64 `json:"PRICE"`
    	Items       []struct {
    		Title string   `json:"TITLE"`
    		Code  string   `json:"CODE"`
    		Price *float64 `json:"PRICE"`
    	} `json:"ITEMS"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Code, it.Type)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"DELIVERY_ID": 198});
    let result: Value = client.call_json("sale.delivery.extra.service.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "128",
            "CODE": "door_delivery",
            "NAME": "Door Delivery",
            "DESCRIPTION": "Door Delivery Description",
            "ACTIVE": "Y",
            "SORT": "100",
            "TYPE": "checkbox",
            "PRICE": 99.99
        },
        {
            "ID": "129",
            "CODE": "cargo_type",
            "NAME": "Cargo Type",
            "DESCRIPTION": "Cargo Type Description",
            "ACTIVE": "Y",
            "SORT": "100",
            "TYPE": "enum",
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
        }
    ],
    "time": {
        "start": 1714551728.295288,
        "finish": 1714551728.519896,
        "duration": 0.2246079444885254,
        "processing": 0.01918506622314453,
        "date_start": "2024-05-01T11:22:08+03:00",
        "date_finish": "2024-05-01T11:22:08+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`sale_delivery_extra_service[]`](../../data-types.md#sale_delivery_extra_service) | Список услуг службы доставки, отсортированный по полю `SORT`. В список попадают и неактивные услуги с `ACTIVE` = `N`. Поля `ID` и `SORT` приходят строками. Поле `PRICE` есть только у услуг типов `checkbox` и `quantity`, поле `ITEMS` — только у услуг типа `enum`.

Если у службы нет услуг, возвращается пустой массив
||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**, **500**

```json
{
    "error": "ERROR_DELIVERY_NOT_FOUND",
    "error_description": "Delivery not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter DELIVERY_ID is not defined | Не передан параметр `DELIVERY_ID` ||
|| `400` | `ERROR_DELIVERY_NOT_FOUND` | Delivery not found | Служба доставки с указанным `DELIVERY_ID` не найдена ||
|| `400` | `ERROR_CORE` | deliveryId | В `DELIVERY_ID` передано нечисловое значение ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM ||
|| `500` | `INTERNAL_SERVER_ERROR` | Internal server error | У службы есть услуга типа `quantity`, созданная без параметра `PRICE` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-delivery-extra-service-add.md)
- [{#T}](./sale-delivery-extra-service-update.md)
- [{#T}](./sale-delivery-extra-service-delete.md)
- [{#T}](../../../../tutorials/sale/delivery-in-crm.md)
