# Добавить свойство позиции корзины sale.basketproperties.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.basketproperties.add` добавляет свойство к позиции корзины в заказе.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей нового свойства позиции корзины: `basketId`, `name`, `value`, `code`, `sort`, `xmlId` [(подробное описание)](#parametr-fields) ||
|#

### Параметр fields {#parametr-fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **basketId***
[`sale_basket_item.id`](../data-types.md#sale_basket_item) | Идентификатор позиции корзины заказа. Целое число больше `0`. Позиция должна входить в заказ: у нее заполнено поле `orderId`.

Получить идентификатор можно методами [sale.basketitem.get](../basket-item/sale-basket-item-get.md) или [sale.basketitem.list](../basket-item/sale-basket-item-list.md) ||
|| **name***
[`string`](../../data-types.md) | Название свойства, до 255 символов ||
|| **value***
[`string`](../../data-types.md) | Значение свойства, до 255 символов ||
|| **code***
[`string`](../../data-types.md) | Символьный код свойства, до 255 символов. Битрикс24 не проверяет уникальность кода: повторный вызов с тем же `code` создаст у позиции второе свойство ||
|| **sort**
[`integer`](../../data-types.md) | Порядок сортировки свойства у позиции. По умолчанию `100` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний код свойства, до 255 символов. Если не передать, Битрикс24 создаст код вида `bx_6b1a627972130` ||
|#

{% note tip "" %}

Поля `name`, `value` и `code` должны быть в запросе, но метод принимает в них пустую строку. Строки длиннее 255 символов Битрикс24 обрежет без ошибки, при этом в ответе метода значение придет полностью. Сохраненное значение возвращает метод [sale.basketproperties.get](./sale-basket-properties-get.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"basketId":6806,"name":"Артикул","value":"4653-4877","code":"ARTICUL"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketproperties.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"basketId":6806,"name":"Артикул","value":"4653-4877","code":"ARTICUL"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketproperties.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketPropertyAddResult = {
      basketProperty: {
        basketId: number
        code: string
        id: number
        name: string
        value: string
        sort?: number
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BasketPropertyAddResult>({
        method: 'sale.basketproperties.add',
        params: {
          fields: {
            basketId: 6806,
            name: 'Артикул',
            value: '4653-4877',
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
      async function addBasketProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketproperties.add',
            params: {
              fields: {
                basketId: 6806,
                name: 'Артикул',
                value: '4653-4877',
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

      document.addEventListener('DOMContentLoaded', addBasketProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "basketId": 6806,
        "name": "Артикул",
        "value": "4653-4877",
        "code": "ARTICUL",
    }

    try:
        bitrix_response = client.sale.basketproperties.add(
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
                'sale.basketproperties.add',
                [
                    'fields' => [
                        'basketId' => 6806,
                        'name'     => 'Артикул',
                        'value'    => '4653-4877',
                        'code'     => 'ARTICUL',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding basket property: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketproperties.add",
        {
            fields: {
                basketId: 6806,
                name: 'Артикул',
                value: '4653-4877',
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
        'sale.basketproperties.add',
        [
            'fields' =>
            [
                'basketId' => 6806,
                'name' => 'Артикул',
                'value' => '4653-4877',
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
    res, err := client.Core().Call(ctx, "sale.basketproperties.add", b24.Params{
    	"fields": b24.Params{
    		"basketId": 6806,
    		"name":     "Артикул",
    		"value":    "4653-4877",
    		"code":     "ARTICUL",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.basketproperties.add: %w", err)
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
    	Value    string `json:"value"`
    	Sort     int    `json:"sort,omitempty"`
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
        "fields": {
            "basketId": 6806,
            "name": "Артикул",
            "value": "4653-4877",
            "code": "ARTICUL"
        }
    });
    let result: Value = client.call_json("sale.basketproperties.add", &params).await?;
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
            "value": "4653-4877",
            "xmlId": "bx_6b1a627972130"
        }
    },
    "time": {
        "start": 1796891257,
        "finish": 1796891257.645466,
        "duration": 0.6454660892486572,
        "processing": 0,
        "date_start": "2026-12-10T11:27:37+03:00",
        "date_finish": "2026-12-10T11:27:37+03:00",
        "operating_reset_at": 1796891820,
        "operating": 0.4421689510345459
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
[`sale_basket_item_property`](../data-types.md#sale_basket_item_property) | Объект с данными созданного свойства позиции корзины:
- `id` — идентификатор свойства, нужен для методов [sale.basketproperties.update](./sale-basket-properties-update.md), [sale.basketproperties.get](./sale-basket-properties-get.md) и [sale.basketproperties.delete](./sale-basket-properties-delete.md)
- `sort` — приходит, только если передан в запросе. Значение по умолчанию `100` возвращает метод [sale.basketproperties.get](./sale-basket-properties-get.md)
- `xmlId` — переданный в запросе или созданный Битрикс24 код ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200240400002",
    "error_description": "Basket item not exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Required fields: basketId, name, value, code | В `fields` нет обязательных полей. В тексте перечислены только пропущенные поля, например `Required fields: value, code` ||
|| `400` | `200240400004` | Basket item id is absent | В `basketId` передан `null` ||
|| `400` | `200240400005` | Basket item id is bad | В `basketId` передано не число или число меньше 1, например `"abc"` или `0` ||
|| `400` | `200240400002` | Basket item not exists | Позиции корзины с таким `basketId` нет ||
|| `400` | `200240400001` | Basket item not exists | Позиция найдена, но не загрузилась из заказа. На Битрикс24 не воспроизводится, код ошибки взят из исходного кода метода ||
|| `400` | `MAIN_CONTROLLER_22001` | Argument 'id' is null or empty | Позиция корзины не входит в заказ, ее поле `orderId` пустое ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `200040300020` | Access Denied | Нет права изменять данные Интернет-магазина ||
|| `400` | Код ошибки заказа, например `SALE_EVENT_ON_BEFORE_ORDER_SAVED_ERROR` | Текст ошибки сохранения заказа | Битрикс24 не смог сохранить заказ, в который входит позиция: например, сохранение отменил обработчик события. Описано по исходному коду метода ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-basket-properties-update.md)
- [{#T}](./sale-basket-properties-get.md)
- [{#T}](./sale-basket-properties-list.md)
- [{#T}](./sale-basket-properties-delete.md)
- [{#T}](./sale-basket-properties-get-fields.md)
