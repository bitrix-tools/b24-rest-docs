# Обновить значения свойств отгрузки sale.shipmentpropertyvalue.modify

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.shipmentpropertyvalue.modify` обновляет значения свойств одной отгрузки и возвращает все значения свойств этой отгрузки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Корневой элемент запроса. Содержит один ключ `shipment` [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **shipment***
[`object`](../../data-types.md) | Отгрузка и значения ее свойств [(подробное описание)](#shipment) ||
|#

### Параметр shipment {#shipment}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_order_shipment.id`](../data-types.md#sale_order_shipment) | Идентификатор отгрузки, целое число.

Получить идентификатор можно методом [sale.shipment.list](../shipment/sale-shipment-list.md) с фильтром по `orderId` ||
|| **propertyValues**
[`object[]`](../../data-types.md) | Массив значений свойств [(подробное описание)](#propertyvalues).

Если массив не передан или пустой, метод ничего не меняет и возвращает текущие значения свойств отгрузки ||
|#

### Параметр propertyValues {#propertyvalues}

#|
|| **Название**
`тип` | **Описание** ||
|| **shipmentPropsId***
[`sale_shipment_property.id`](../data-types.md#sale_shipment_property) | Идентификатор свойства отгрузки, целое число.

Получить идентификатор можно методом [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) или из поля `shipmentPropsId` в ответе [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md).

Если свойства нет у этой отгрузки, элемент молча пропускается ||
|| **value***
[`string`](../../data-types.md) или [`array`](../../data-types.md) | Новое значение свойства. Формат зависит от типа свойства [(подробное описание)](#value).

Пустая строка `""` очищает значение — в ответе придет `null` ||
|#

### Формат value {#value}

Тип свойства возвращают методы [sale.shipmentproperty.get](../shipment-property/sale-shipment-property-get.md) и [sale.shipmentproperty.list](../shipment-property/sale-shipment-property-list.md) в поле `type`, множественность — в поле `multiple`.

#|
|| **Тип свойства** | **Что передать в value** ||
|| `STRING` | Строку, например `"Позвонить за час до доставки"` ||
|| `NUMBER` | Число строкой, например `"12.5"` ||
|| `Y/N` | `"Y"` — да, `"N"` — нет ||
|| `ENUM` | Код варианта — поле `value` варианта из [sale.propertyvariant.list](../property-variant/sale-property-variant-list.md), например `"LIFT"` ||
|| `DATE` | Дату строкой, например `"2026-12-15"` ||
|| `LOCATION` | Код местоположения, например `"0000073738"` ||
|| `ADDRESS` | Адрес одной строкой, например `"Москва, Тверская улица, 1"`. Объект в `value` передавать нельзя: значение очистится до `null` ||
|| `FILE` | Файл через этот метод загрузить нельзя: объект `{"fileData": [...]}` не сохраняется, значение остается `null`. Работайте с файлом свойства в интерфейсе Битрикс24 ||
|| Множественное свойство, `multiple: "Y"` | Массив значений, например `["Подъезд 2", "Код домофона 15"]` ||
|#

Метод не проверяет значение на соответствие типу: строка `"abc"` сохранится и в свойство `NUMBER`, и в `DATE`, а несуществующий код — в `ENUM` и `LOCATION`. Проверяйте значения до вызова.

{% note tip "" %}

- значения свойств, которые не переданы в `propertyValues`, не меняются
- ключи `name` и `code` в элементах `propertyValues` метод игнорирует: название и символьный код берутся из свойства отгрузки
- если значение свойства было удалено методом [sale.shipmentpropertyvalue.delete](./sale-shipment-propertyvalue-delete.md), `modify` создаст его заново с новым `id`
- метод сохраняет заказ, к которому относится отгрузка

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipment":{"id":4120,"propertyValues":[{"shipmentPropsId":105,"value":"Позвонить за час до доставки"},{"shipmentPropsId":106,"value":"5"}]}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentpropertyvalue.modify
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipment":{"id":4120,"propertyValues":[{"shipmentPropsId":105,"value":"Позвонить за час до доставки"},{"shipmentPropsId":106,"value":"5"}]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentpropertyvalue.modify
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ModifyResult = {
      propertyValues: {
        code?: string | null
        id: number
        name: string
        value: string | string[] | Record<string, unknown> | null
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ModifyResult>({
        method: 'sale.shipmentpropertyvalue.modify',
        params: {
          fields: {
            shipment: {
              id: 4120,
              propertyValues: [
                {
                  shipmentPropsId: 105,
                  value: 'Позвонить за час до доставки',
                },
                {
                  shipmentPropsId: 106,
                  value: '5',
                },
              ],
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
        console.info(result.propertyValues)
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
      async function modifyShipmentPropertyValues() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentpropertyvalue.modify',
            params: {
              fields: {
                shipment: {
                  id: 4120,
                  propertyValues: [
                    {
                      shipmentPropsId: 105,
                      value: 'Позвонить за час до доставки',
                    },
                    {
                      shipmentPropsId: 106,
                      value: '5',
                    },
                  ],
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
          console.info(result.propertyValues)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', modifyShipmentPropertyValues)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "shipment": {
            "id": 4120,
            "propertyValues": [
                {
                    "shipmentPropsId": 105,
                    "value": "Позвонить за час до доставки",
                },
                {
                    "shipmentPropsId": 106,
                    "value": "5",
                },
            ],
        },
    }

    try:
        bitrix_response = client.sale.shipmentpropertyvalue.modify(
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
                'sale.shipmentpropertyvalue.modify',
                [
                    'fields' => [
                        'shipment' => [
                            'id'            => 4120,
                            'propertyValues' => [
                                [
                                    'shipmentPropsId' => 105,
                                    'value'           => 'Позвонить за час до доставки'
                                ],
                                [
                                    'shipmentPropsId' => 106,
                                    'value'           => '5'
                                ],
                            ],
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
        echo 'Error modifying shipment property value: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipmentpropertyvalue.modify', {
            fields: {
                shipment: {
                    id: 4120,
                    propertyValues: [{
                            shipmentPropsId: 105,
                            value: 'Позвонить за час до доставки'
                        },
                        {
                            shipmentPropsId: 106,
                            value: '5'
                        },
                    ],
                },
            }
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
        'sale.shipmentpropertyvalue.modify',
        [
            'fields' => [
                'shipment' => [
                    'id' => 4120,
                    'propertyValues' => [
                        [
                            'shipmentPropsId' => 105,
                            'value' => 'Позвонить за час до доставки'
                        ],
                        [
                            'shipmentPropsId' => 106,
                            'value' => '5'
                        ],
                    ],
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
    res, err := client.Core().Call(ctx, "sale.shipmentpropertyvalue.modify", b24.Params{
    	"fields": b24.Params{
    		"shipment": b24.Params{
    			"id": 4120,
    			"propertyValues": []b24.Params{
    				{
    					"shipmentPropsId": 105,
    					"value":           "Позвонить за час до доставки",
    				},
    				{
    					"shipmentPropsId": 106,
    					"value":           "5",
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipmentpropertyvalue.modify: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "propertyValues".
    raw, ok := b24.Unwrap(res.Result, "propertyValues")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа propertyValues")
    }

    var items []struct {
    	ID    b24.ID `json:"id"`
    	Name  string `json:"name"`
    	Value json.RawMessage `json:"value"` // строка, массив или объект — зависит от типа свойства
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "shipment": {
                "id": 4120,
                "propertyValues": [
                    {
                        "shipmentPropsId": 105,
                        "value": "Позвонить за час до доставки"
                    },
                    {"shipmentPropsId": 106, "value": "5"}
                ]
            }
        }
    });
    let result: Value = client.call_json("sale.shipmentpropertyvalue.modify", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "propertyValues":[
            {
                "code":"COURIER_COMMENT",
                "id":38164,
                "name":"Комментарий для курьера",
                "value":"Позвонить за час до доставки"
            },
            {
                "code":null,
                "id":38165,
                "name":"Этаж",
                "value":"5"
            }
        ]
    },
    "time":{
        "start":1796891376,
        "finish":1796891376.701013,
        "duration":0.7010130882263184,
        "processing":0,
        "date_start":"2026-12-10T11:29:36+03:00",
        "date_finish":"2026-12-10T11:29:36+03:00",
        "operating_reset_at":1796891940,
        "operating":0.1289510726928711
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **propertyValues**
[`sale_shipment_property_value[]`](../data-types.md#sale_shipment_property_value) | Все значения свойств отгрузки после сохранения, включая непереданные. Особенности ответа метода:
- приходят ключи `code`, `id`, `name`, `value`
- у значения, которое метод только что создал заново, ключа `code` нет
- для свойства типа `ADDRESS` переданная в запросе строка адреса придет в `fieldcollection`
- идентификатор свойства `shipmentPropsId` не приходит. Чтобы сопоставить значения со свойствами, вызовите [sale.shipmentpropertyvalue.list](./sale-shipment-property-value-list.md) с фильтром по `shipmentId`

Описание всех полей — в типе [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"201040400007",
    "error_description":"Shipment has not been found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `100` | Invalid value {4120} to match with parameter {fields}. Should be value of type array. | В `fields` передан не объект, например `"4120"` вместо `{"shipment": {"id": 4120}}` ||
|| `400` | `200040300020` | Access Denied | Нет права на изменение в модуле Интернет-магазин ||
|| `400` | `201040400006` | Shipment identifier is not specified | Не передан `shipment` или `shipment.id`, либо в `id` передан `0` или не число ||
|| `400` | `201040400007` | Shipment has not been found | Отгрузка с таким `id` не найдена ||
|| `400` | `201040400008` | Order save error | Не удалось сохранить заказ, к которому относится отгрузка ||
|| `400` | `0` | Required fields: [propertyValues][0] - value. | В элементе `propertyValues` не передан `value`. В тексте указаны номер элемента и пропущенное поле ||
|| `400` | `0` | Required fields: [propertyValues][0] - shipmentPropsId. | В элементе `propertyValues` не передан `shipmentPropsId` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-value-get.md)
- [{#T}](./sale-shipment-property-value-list.md)
- [{#T}](./sale-shipment-propertyvalue-delete.md)
- [{#T}](./sale-shipment-property-value-get-fields.md)
