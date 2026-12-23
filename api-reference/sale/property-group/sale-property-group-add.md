# Создать группу свойств sale.propertygroup.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.propertygroup.add` создает группу свойств для типа плательщика.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Поля новой группы свойств [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **personTypeId***
[`sale_person_type.id`](../data-types.md#sale_person_type) | Идентификатор типа плательщика, для которого создается группа. Получить идентификатор можно методом [sale.persontype.list](../person-type/sale-person-type-list.md).

Изменить тип плательщика после создания группы нельзя ||
|| **name***
[`string`](../../data-types.md) | Название группы, которое видит покупатель при оформлении заказа, например `Данные для доставки`. Пустая строка и строка из одних пробелов не принимаются ||
|| **sort**
[`integer`](../../data-types.md) | Порядок вывода группы среди групп типа плательщика. По умолчанию `100`.

Значение `0` и нечисловое значение сохраняются как `0`, а в ответах методов приходит `null` ||
|#

{% note tip "" %}

Имена полей передавайте в camelCase. Поле `id` назначается автоматически: переданное значение игнорируется. Поля, которых нет в таблице, игнорируются без ошибки.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"personTypeId":5,"name":"Новая группа свойств","sort":100}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertygroup.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"personTypeId":5,"name":"Новая группа свойств","sort":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertygroup.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyGroupAddResult = {
      propertyGroup: {
        id: number
        name: string
        personTypeId: number
        sort: number | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PropertyGroupAddResult>({
        method: 'sale.propertygroup.add',
        params: {
          fields: {
            personTypeId: 5,
            name: 'Новая группа свойств',
            sort: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyGroup)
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
      async function addPropertyGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertygroup.add',
            params: {
              fields: {
                personTypeId: 5,
                name: 'Новая группа свойств',
                sort: 100,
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
          console.info(result.propertyGroup)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPropertyGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "personTypeId": 5,
        "name": "Новая группа свойств",
        "sort": 100,
    }

    try:
        bitrix_response = client.sale.propertygroup.add(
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
                'sale.propertygroup.add',
                [
                    'fields' => [
                        'personTypeId' => 5,
                        'name'        => 'Новая группа свойств',
                        'sort'        => 100,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding property group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertygroup.add", {
            "fields": {
                "personTypeId": 5,
                "name": "Новая группа свойств",
                "sort": 100,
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
        'sale.propertygroup.add',
        [
            'fields' => [
                'personTypeId' => 5,
                'name' => 'Новая группа свойств',
                'sort' => 100,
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
    res, err := client.Core().Call(ctx, "sale.propertygroup.add", b24.Params{
    	"fields": b24.Params{
    		"personTypeId": 5,
    		"name":         "Новая группа свойств",
    		"sort":         100,
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.propertygroup.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "propertyGroup".
    raw, ok := b24.Unwrap(res.Result, "propertyGroup")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа propertyGroup")
    }

    var item struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	PersonTypeID b24.ID `json:"personTypeId"`
    	Sort         *int   `json:"sort"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "personTypeId": 5,
            "name": "Новая группа свойств",
            "sort": 100
        }
    });
    let result: Value = client.call_json("sale.propertygroup.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "propertyGroup": {
            "id": 16,
            "name": "Новая группа свойств",
            "personTypeId": 5,
            "sort": 100
        }
    },
    "time": {
        "start": 1796891233,
        "finish": 1796891235.104967,
        "duration": 2.1049671173095703,
        "processing": 2,
        "date_start": "2026-12-10T11:27:13+03:00",
        "date_finish": "2026-12-10T11:27:15+03:00",
        "operating_reset_at": 1796891820,
        "operating": 1.281113862991333
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **propertyGroup**
[`sale_order_property_group`](../data-types.md#sale_order_property_group) | Объект с данными созданной группы свойств:
- `id` — идентификатор созданной группы. Передавайте его в поле `propsGroupId` при создании свойств заказа ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_NO_PERSON_TYPE",
    "error_description": "Тип плательщика с кодом 99 не найден"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_NO_PERSON_TYPE` | Тип плательщика с кодом `ID` не найден | Тип плательщика с переданным `personTypeId` не существует ||
|| `400` | `200950000006` | Пустая строка `""` | Текста ошибки нет: `error_description` приходит пустой строкой. Причина — в `personTypeId` передано `0`, отрицательное или нечисловое значение, или `name` — пустая строка или строка из одних пробелов ||
|| `400` | `0` | Required fields: `список полей` | В `fields` нет `personTypeId` или `name`, в тексте перечислены пропущенные поля. Ошибка возникает и при передаче имен полей в верхнем регистре, например `PERSON_TYPE_ID` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `200040300020` | Access Denied | Нет права на изменение в модуле Интернет-магазин ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-property-group-update.md)
- [{#T}](./sale-property-group-get.md)
- [{#T}](./sale-property-group-list.md)
- [{#T}](./sale-property-group-delete.md)
- [{#T}](./sale-property-group-get-fields.md)
- [{#T}](../property/sale-property-add.md)
- [{#T}](../shipment-property/sale-shipment-property-add.md)
