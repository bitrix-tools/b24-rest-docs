# Получить значение свойства отгрузки по id sale.shipmentpropertyvalue.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к Интернет-магазину

Метод `sale.shipmentpropertyvalue.get` возвращает значение свойства отгрузки по его идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_shipment_property_value.id`](../data-types.md#sale_shipment_property_value) | Идентификатор значения свойства отгрузки, целое число.

Получить идентификаторы можно методом [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) с фильтром `{"@shipmentId": [4120]}`, где `4120` — идентификатор отгрузки, или из ответа метода [sale.shipmentpropertyvalue.modify](./sale-shipment-property-value-modify.md).

Идентификатор значения свойства заказа метод не принимает и возвращает ошибку `201040400001` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":38164}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentpropertyvalue.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":38164,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentpropertyvalue.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentPropertyValueGetResult = {
      propertyValue: {
        code: string | null
        id: number
        name: string
        shipmentPropsId: number
        value: string | string[] | Record<string, unknown> | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentPropertyValueGetResult>({
        method: 'sale.shipmentpropertyvalue.get',
        params: {
          id: 38164,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyValue.id, result.propertyValue.name, result.propertyValue.value)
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
      async function getShipmentPropertyValue() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentpropertyvalue.get',
            params: {
              id: 38164,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.propertyValue.id, result.propertyValue.name, result.propertyValue.value)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getShipmentPropertyValue)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentpropertyvalue.get(
            bitrix_id=38164,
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
                'sale.shipmentpropertyvalue.get',
                [
                    'id' => 38164,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting shipment property value: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentpropertyvalue.get", {
            "id": 38164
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
        'sale.shipmentpropertyvalue.get',
        [
            'id' => 38164
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.shipmentpropertyvalue.get", b24.Params{
    	"id": 38164,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentpropertyvalue.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "propertyValue".
    raw, ok := b24.Unwrap(res.Result, "propertyValue")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа propertyValue")
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	Name            string `json:"name"`
    	ShipmentPropsID b24.ID `json:"shipmentPropsId"`
    	Value           json.RawMessage `json:"value"` // строка, массив или объект — зависит от типа свойства
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 38164});
    let result: Value = client.call_json("sale.shipmentpropertyvalue.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "propertyValue":{
            "code":"COURIER_COMMENT",
            "id":38164,
            "name":"Комментарий для курьера",
            "shipmentPropsId":105,
            "value":"Позвонить за час до доставки"
        }
    },
    "time":{
        "start":1796892557,
        "finish":1796892557.845233,
        "duration":0.8452329635620117,
        "processing":0,
        "date_start":"2026-12-10T11:49:17+03:00",
        "date_finish":"2026-12-10T11:49:17+03:00",
        "operating_reset_at":1796893140,
        "operating":0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **propertyValue**
[`sale_shipment_property_value`](../data-types.md#sale_shipment_property_value) | Объект с данными значения свойства отгрузки. Особенности ответа метода:
- приходят ключи `code`, `id`, `name`, `shipmentPropsId`, `value`
- идентификатор отгрузки `shipmentId` и внешний код свойства `shipmentPropsXmlId` метод не возвращает. Чтобы получить их, вызовите [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) с фильтром `{"id": 38164}`

Описание всех полей — в типе [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"201040400001",
    "error_description":"Property value has not been found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {id}. Should be value of type int. | В `id` передано не целое число ||
|| `400` | `200040300010` | Access Denied | Нет права на чтение в модуле Интернет-магазин ||
|| `400` | `201040400001` | Property value has not been found | Значение свойства отгрузки с таким `id` не найдено. Ошибка возвращается и для `id`, равного `0`, и для идентификатора значения свойства заказа ||
|| `400` | `20104040002` | Shipment has not been found | Отгрузка, к которой относится значение, не найдена. Код состоит из 11 цифр — именно такой его возвращает метод ||
|| `400` | `201040400003` | Property value has not been found | Значение есть в базе, но его нет среди свойств загруженной отгрузки ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-value-modify.md)
- [{#T}](./sale-shipment-property-value-list.md)
- [{#T}](./sale-shipment-propertyvalue-delete.md)
- [{#T}](./sale-shipment-property-value-get-fields.md)
