# Обновить свойство позиции корзины sale.basketproperties.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.basketproperties.update` изменяет свойство позиции корзины в заказе.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_basket_item_property.id`](../data-types.md#sale_basket_item_property) | Идентификатор свойства позиции корзины. Его возвращает метод [sale.basketproperties.add](./sale-basket-properties-add.md), найти свойство можно методом [sale.basketproperties.list](./sale-basket-properties-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Новые значения полей свойства: `name`, `value`, `code`, `sort`, `xmlId` [(подробное описание)](#parametr-fields) ||
|#

### Параметр fields {#parametr-fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Название свойства, до 255 символов ||
|| **value***
[`string`](../../data-types.md) | Значение свойства, до 255 символов ||
|| **code***
[`string`](../../data-types.md) | Символьный код свойства, до 255 символов ||
|| **sort**
[`integer`](../../data-types.md) | Порядок сортировки свойства у позиции. Если не передать, значение не изменится. Нечисловое значение, например `"abc"`, сохранится как `0` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний код свойства, до 255 символов. Если не передать, значение не изменится ||
|#

{% note tip "" %}

Поля `name`, `value` и `code` передавайте при каждом вызове, даже если меняете только одно из них. Поля `sort` и `xmlId` можно не передавать: метод сохранит их прежние значения. Строки длиннее 255 символов Битрикс24 обрежет без ошибки, при этом в ответе метода значение придет полностью.

{% endnote %}

{% note warning "" %}

Перенести свойство на другую позицию корзины нельзя. Если передать в `fields` поле `basketId`, метод не вернет ошибку, но свойство останется у прежней позиции. Чтобы свойство появилось у нужной позиции, удалите его методом [sale.basketproperties.delete](./sale-basket-properties-delete.md) и создайте заново методом [sale.basketproperties.add](./sale-basket-properties-add.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17,"fields":{"name":"Артикул","value":"123-456-789","code":"ARTICUL"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketproperties.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17,"fields":{"name":"Артикул","value":"123-456-789","code":"ARTICUL"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketproperties.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketPropertyUpdateResult = {
      basketProperty: {
        basketId: number
        code: string
        id: number
        name: string
        sort: number
        value: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BasketPropertyUpdateResult>({
        method: 'sale.basketproperties.update',
        params: {
          id: 17,
          fields: {
            name: 'Артикул',
            value: '123-456-789',
            code: 'ARTICUL',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.basketProperty)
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
      async function updateBasketProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketproperties.update',
            params: {
              id: 17,
              fields: {
                name: 'Артикул',
                value: '123-456-789',
                code: 'ARTICUL',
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
          console.info(result.basketProperty)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBasketProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "Артикул",
        "value": "123-456-789",
        "code": "ARTICUL",
    }

    try:
        bitrix_response = client.sale.basketproperties.update(
            bitrix_id=17,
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
                'sale.basketproperties.update',
                [
                    'id' => 17,
                    'fields' => [
                        'name'  => 'Артикул',
                        'value' => '123-456-789',
                        'code'  => 'ARTICUL',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating basket properties: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketproperties.update",
        {
            id: 17,
            fields: {
                name: 'Артикул',
                value: '123-456-789',
                code: 'ARTICUL',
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
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.basketproperties.update',
        [
            'id' => 17,
            'fields' =>
            [
                'name' => 'Артикул',
                'value' => '123-456-789',
                'code' => 'ARTICUL',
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
    res, err := client.Core().Call(ctx, "sale.basketproperties.update", b24.Params{
    	"id": 17,
    	"fields": b24.Params{
    		"name":  "Артикул",
    		"value": "123-456-789",
    		"code":  "ARTICUL",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.basketproperties.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "basketProperty".
    raw, ok := b24.Unwrap(res.Result, "basketProperty")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа basketProperty")
    }

    var item struct {
    	BasketID b24.ID `json:"basketId"`
    	Code     string `json:"code"`
    	ID       b24.ID `json:"id"`
    	Name     string `json:"name"`
    	Sort     int    `json:"sort"`
    	Value    string `json:"value"`
    	XmlID    string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.BasketID, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 17,
        "fields": {
            "name": "Артикул",
            "value": "123-456-789",
            "code": "ARTICUL"
        }
    });
    let result: Value = client.call_json("sale.basketproperties.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "basketProperty": {
            "basketId": 6806,
            "code": "ARTICUL",
            "id": 17,
            "name": "Артикул",
            "sort": 100,
            "value": "123-456-789",
            "xmlId": "bx_6b1a627972130"
        }
    },
    "time": {
        "start": 1796891328,
        "finish": 1796891328.437055,
        "duration": 0.4370551109313965,
        "processing": 0,
        "date_start": "2026-12-10T11:28:48+03:00",
        "date_finish": "2026-12-10T11:28:48+03:00",
        "operating_reset_at": 1796891880,
        "operating": 0.2256031036376953
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит ключ `basketProperty` [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **basketProperty**
[`sale_basket_item_property`](../data-types.md#sale_basket_item_property) | Объект с данными свойства позиции корзины после изменения:
- `sort` — приходит всегда: переданное значение или сохраненное ранее ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: name, code"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Required fields: name, value, code | В `fields` нет обязательных полей. В тексте перечислены только пропущенные поля, например `Required fields: name, code` ||
|| `400` | `200240400003` | basket property is not exists | Свойства с таким `id` нет или в `id` передано не число ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `200040300020` | Access Denied | Нет права изменять данные Интернет-магазина ||
|| `400` | Код ошибки заказа, например `SALE_EVENT_ON_BEFORE_ORDER_SAVED_ERROR` | Текст ошибки сохранения заказа | Битрикс24 не смог сохранить заказ, в который входит позиция: например, сохранение отменил обработчик события. Описано по исходному коду метода ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-basket-properties-add.md)
- [{#T}](./sale-basket-properties-get.md)
- [{#T}](./sale-basket-properties-list.md)
- [{#T}](./sale-basket-properties-delete.md)
- [{#T}](./sale-basket-properties-get-fields.md)
