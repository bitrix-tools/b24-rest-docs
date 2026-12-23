# Обновить поля группы свойств sale.propertygroup.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.propertygroup.update` изменяет название и порядок вывода группы свойств.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_order_property_group.id`](../data-types.md#sale_order_property_group) | Идентификатор группы свойств. Получить его можно методом [sale.propertygroup.list](./sale-property-group-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Поля группы свойств [(подробное описание)](#fields).

Поля `personTypeId` и `name` передавайте в каждом вызове, даже если меняете только `sort`. Непереданное поле `sort` сохраняет текущее значение ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **personTypeId***
[`sale_person_type.id`](../data-types.md#sale_person_type) | Идентификатор типа плательщика. Поле обязательно, но его значение не проверяется и не сохраняется: тип плательщика группы изменить нельзя, даже `0` или несуществующий идентификатор принимается без ошибки. Передайте текущее значение из [sale.propertygroup.get](./sale-property-group-get.md) ||
|| **name***
[`string`](../../data-types.md) | Название группы. Передайте текущее название, если не меняете его. Пустая строка не принимается, строка из одних пробелов сохраняется без ошибки ||
|| **sort**
[`integer`](../../data-types.md) | Порядок вывода группы среди групп типа плательщика. Значение `0` и нечисловое значение сохраняются как `0`, а в ответах методов приходит `null` ||
|#

{% note tip "" %}

Имена полей передавайте в camelCase. Чтобы получить такую же группу для другого типа плательщика, создайте новую группу методом [sale.propertygroup.add](./sale-property-group-add.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"personTypeId":5,"name":"Обновленная группа свойств","sort":100}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertygroup.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"personTypeId":5,"name":"Обновленная группа свойств","sort":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertygroup.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyGroupUpdateResult = {
      propertyGroup: {
        id: number
        name: string
        personTypeId: number
        sort: number | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PropertyGroupUpdateResult>({
        method: 'sale.propertygroup.update',
        params: {
          id: 10,
          fields: {
            personTypeId: 5,
            name: 'Обновленная группа свойств',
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
      async function updatePropertyGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertygroup.update',
            params: {
              id: 10,
              fields: {
                personTypeId: 5,
                name: 'Обновленная группа свойств',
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

      document.addEventListener('DOMContentLoaded', updatePropertyGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "personTypeId": 5,
        "name": "Обновленная группа свойств",
        "sort": 100,
    }

    try:
        bitrix_response = client.sale.propertygroup.update(
            bitrix_id=10,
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
                'sale.propertygroup.update',
                [
                    'id' => 10,
                    'fields' => [
                        'personTypeId' => 5,
                        'name' => 'Обновленная группа свойств',
                        'sort' => 100,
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
        echo 'Error updating property group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertygroup.update", {
            "id": 10,
            "fields": {
                "personTypeId": 5,
                "name": "Обновленная группа свойств",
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
        'sale.propertygroup.update',
        [
            'id' => 10,
            'fields' => [
                'personTypeId' => 5,
                'name' => 'Обновленная группа свойств',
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
    res, err := client.Core().Call(ctx, "sale.propertygroup.update", b24.Params{
    	"id": 10,
    	"fields": b24.Params{
    		"personTypeId": 5,
    		"name":         "Обновленная группа свойств",
    		"sort":         100,
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.propertygroup.update: %w", err)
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
        "id": 10,
        "fields": {
            "personTypeId": 5,
            "name": "Обновленная группа свойств",
            "sort": 100
        }
    });
    let result: Value = client.call_json("sale.propertygroup.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "propertyGroup": {
            "id": 10,
            "name": "Обновленная группа свойств",
            "personTypeId": 5,
            "sort": 100
        }
    },
    "time": {
        "start": 1796891303,
        "finish": 1796891303.525992,
        "duration": 0.5259919166564941,
        "processing": 0,
        "date_start": "2026-12-10T11:28:23+03:00",
        "date_finish": "2026-12-10T11:28:23+03:00",
        "operating_reset_at": 1796891880,
        "operating": 0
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
[`sale_order_property_group`](../data-types.md#sale_order_property_group) | Объект с данными группы свойств после изменения ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: personTypeId"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Required fields: `список полей` | В `fields` нет `personTypeId` или `name`. Оба поля обязательны в каждом вызове. Проверка полей выполняется раньше проверки `id`, поэтому при несуществующем `id` и неполных `fields` приходит эта ошибка ||
|| `400` | `200950000008` | Не установлено название группы свойств | В `name` передана пустая строка ||
|| `400` | `200940400001` | property group is not exists | Группа свойств с переданным `id` не найдена или в `id` передано нечисловое значение ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `200040300020` | Access Denied | Нет права на изменение в модуле Интернет-магазин ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-property-group-add.md)
- [{#T}](./sale-property-group-get.md)
- [{#T}](./sale-property-group-list.md)
- [{#T}](./sale-property-group-delete.md)
- [{#T}](./sale-property-group-get-fields.md)
