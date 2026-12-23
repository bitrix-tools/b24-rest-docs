# Изменить значение списочного свойства catalog.productPropertyEnum.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр каталога товаров» и правом на изменение инфоблока свойства

Метод `catalog.productPropertyEnum.update` изменяет значение списочного свойства.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор значения списочного свойства.

Идентификатор можно получить методом [catalog.productPropertyEnum.list](./catalog-product-property-enum-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Объект с полями значения списка [(подробное описание)](#fields).

Поля `propertyId`, `value` и `xmlId` обязательны при каждом вызове: чтобы не менять поле, передайте его текущее значение из [catalog.productPropertyEnum.get](./catalog-product-property-enum-get.md). Необязательные `def` и `sort` сохраняют текущие значения, если их не передать ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **propertyId***
[`catalog_product_property.id`](../data-types.md#catalog_product_property) | Идентификатор свойства товара или вариации.

Идентификаторы свойств можно получить методом [catalog.productProperty.list](../product-property/catalog-product-property-list.md).

Перенести значение в другое свойство нельзя: если передать `propertyId` другого свойства, метод пропустит его без ошибки и значение останется у прежнего свойства ||
|| **value***
[`string`](../../data-types.md) | Значение элемента списка ||
|| **xmlId***
[`string`](../../data-types.md) | Внешний идентификатор значения списка. Должен быть уникальным в рамках свойства ||
|| **def**
[`char`](../../data-types.md) | Признак значения по умолчанию. Допустимые значения:
- `Y` — по умолчанию
- `N` — не по умолчанию

Другое значение вызывает ошибку `BX_INVALID_VALUE` ||
|| **sort**
[`integer`](../../data-types.md) | Индекс сортировки ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":1739,"fields":{"propertyId":431,"value":"Средний","xmlId":"M","def":"N","sort":110}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.productPropertyEnum.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":1739,"fields":{"propertyId":431,"value":"Средний","xmlId":"M","def":"N","sort":110},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/catalog.productPropertyEnum.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductPropertyEnumUpdateResult = {
      productPropertyEnum: {
        def: string,
        id: number,
        propertyId: number,
        sort: number,
        value: string,
        xmlId: string,
      },
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductPropertyEnumUpdateResult>({
        method: 'catalog.productPropertyEnum.update',
        params: {
          id: 1739,
          fields: {
            propertyId: 431,
            value: 'Medium',
            xmlId: 'M',
            def: 'N',
            sort: 110,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productPropertyEnum)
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
      async function updateProductPropertyEnum() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.productPropertyEnum.update',
            params: {
              id: 1739,
              fields: {
                propertyId: 431,
                value: 'Medium',
                xmlId: 'M',
                def: 'N',
                sort: 110,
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
          console.info(result.productPropertyEnum)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateProductPropertyEnum)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product_property_enum.update(
            bitrix_id=1739,
            fields={
                "propertyId": 431,
                "value": "Средний",
                "xmlId": "M",
                "sort": 110,
            },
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
                'catalog.productPropertyEnum.update',
                [
                    'id' => 1739,
                    'fields' => [
                        'propertyId' => 431,
                        'value' => 'Средний',
                        'xmlId' => 'M',
                        'def' => 'N',
                        'sort' => 110,
                    ],
                ]
            );

        print_r($response->getResponseData()->getResult());
    } catch (\Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.productPropertyEnum.update',
        {
            id: 1739,
            fields: {
                propertyId: 431,
                value: 'Средний',
                xmlId: 'M',
                def: 'N',
                sort: 110,
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.productPropertyEnum.update',
        [
            'id' => 1739,
            'fields' => [
                'propertyId' => 431,
                'value' => 'Средний',
                'xmlId' => 'M',
                'def' => 'N',
                'sort' => 110,
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "catalog.productPropertyEnum.update", b24.Params{
    	"id": 1739,
    	"fields": b24.Params{
    		"propertyId": 431,
    		"value":      "Средний",
    		"xmlId":      "M",
    		"def":        "N",
    		"sort":       110,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.productPropertyEnum.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "productPropertyEnum".
    raw, ok := b24.Unwrap(res.Result, "productPropertyEnum")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа productPropertyEnum")
    }

    var item struct {
    	Def        string `json:"def"`
    	ID         b24.ID `json:"id"`
    	PropertyID b24.ID `json:"propertyId"`
    	Sort       int    `json:"sort"`
    	Value      string `json:"value"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Def, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 1739,
        "fields": {
            "propertyId": 431,
            "value": "Средний",
            "xmlId": "M",
            "def": "N",
            "sort": 110
        }
    });
    let result: Value = client.call_json("catalog.productPropertyEnum.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "productPropertyEnum": {
        "def": "N",
        "id": 1739,
        "propertyId": 431,
        "sort": 110,
        "value": "Средний",
        "xmlId": "M"
        }
    },
    "time": {
        "start": 1774339029,
        "finish": 1774339030.119726,
        "duration": 1.1197259426116943,
        "processing": 1,
        "date_start": "2026-03-24T10:57:09+03:00",
        "date_finish": "2026-03-24T10:57:10+03:00",
        "operating_reset_at": 1774339629,
        "operating": 0.1804349422454834
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой объект ответа ||
|| **result.productPropertyEnum**
[`catalog_product_property_enum`](../data-types.md#catalog_product_property_enum) | Объект обновленного значения списочного свойства ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "productPropertyEnum does not exist."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Access Denied | У пользователя нет права «Просмотр каталога товаров» или права на изменение инфоблока свойства ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан обязательный параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `0` | Required fields: propertyId, value, xmlId | В `fields` нет обязательных полей. В тексте перечислены только непереданные поля ||
|| `400` | Пустое значение | productPropertyEnum does not exist. | Значение с переданным `id` не найдено, свойство из `propertyId` не найдено или они не относятся к торговому каталогу ||
|| `400` | `0` | The specified property does not belong to a product catalog | Свойство не относится к торговому каталогу ||
|| `400` | `BX_INVALID_VALUE` | Запись со значением "Внешний код", равным "...", уже есть в базе данных | У свойства уже есть значение с таким `xmlId` ||
|| `400` | `BX_INVALID_VALUE` | Неправильное значение для "По умолчанию" | В `def` передано значение, отличное от `Y` и `N` ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "Значение" | В `value` передана пустая строка ||
|| `400` | `0` | Internal error updating enumeration value. Try updating again. | Внутренняя ошибка при обновлении значения списка ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-product-property-enum-add.md)
- [{#T}](./catalog-product-property-enum-get.md)
- [{#T}](./catalog-product-property-enum-list.md)
- [{#T}](./catalog-product-property-enum-delete.md)
- [{#T}](./catalog-product-property-enum-get-fields.md)
