# Изменить тип плательщика sale.persontype.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `sale.persontype.update` изменяет поля типа плательщика.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_person_type.id`](../data-types.md#sale_person_type) | Идентификатор типа плательщика, например `9`.

Получить идентификатор можно методом [sale.persontype.list](./sale-person-type-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для изменения типа плательщика [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Название типа плательщика. Передавайте в каждом вызове, даже если название не меняется. Пустая строка или строка из пробелов не принимается ||
|| **code**
[`string`](../../data-types.md) | Символьный код типа плательщика. Код должен быть уникальным среди всех типов плательщиков, включая системные `CRM_CONTACT` и `CRM_COMPANY` ||
|| **sort**
[`string`](../../data-types.md) | Сортировка — число, переданное строкой, например `"120"`. Значение, которое не является числом, сохраняется как `null` ||
|| **active**
[`string`](../../data-types.md) | Признак активности:
- `Y` — активен
- `N` — неактивен ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор для синхронизации типа плательщика с внешней системой ||
|#

Поля, которые не переданы в `fields`, сохраняют текущие значения. Поле `id` внутри `fields` игнорируется.

Чтобы очистить `code`, `sort` или `xmlId`, передайте пустую строку `""`: поле получит значение `null`. Значение `null` в этих полях игнорируется, и поле сохраняет прежнее значение.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9,"fields":{"name":"Оптовый клиент"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.persontype.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9,"fields":{"name":"Оптовый клиент"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.persontype.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PersonTypeUpdateResult = {
      personType: {
        active: string
        code: string | null
        id: number
        name: string
        sort: string | null
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PersonTypeUpdateResult>({
        method: 'sale.persontype.update',
        params: {
          id: 9,
          fields: {
            name: 'Оптовый клиент',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.personType.id, result.personType.name, result.personType.active)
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
      async function updatePersonType() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.persontype.update',
            params: {
              id: 9,
              fields: {
                name: 'Оптовый клиент',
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
          console.info(result.personType.id, result.personType.name, result.personType.active)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePersonType)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "Оптовый клиент",
    }

    try:
        bitrix_response = client.sale.persontype.update(
            bitrix_id=9,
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
                'sale.persontype.update',
                [
                    'id' => 9,
                    'fields' => [
                        'name' => 'Оптовый клиент'
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.persontype.update', 
        {
            id: 9,
            fields: {
                name: 'Оптовый клиент'
            }
        }, 
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.persontype.update',
        [
            'id' => 9,
            'fields' => [
                'name' => 'Оптовый клиент'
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
    res, err := client.Core().Call(ctx, "sale.persontype.update", b24.Params{
    	"id": 9,
    	"fields": b24.Params{
    		"name": "Оптовый клиент",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.persontype.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "personType".
    raw, ok := b24.Unwrap(res.Result, "personType")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа personType")
    }

    var item struct {
    	Active string `json:"active"`
    	Code   string `json:"code"`
    	ID     b24.ID `json:"id"`
    	Name   string `json:"name"`
    	Sort   string `json:"sort"`
    	XmlID  string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Active, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 9, "fields": {"name": "Оптовый клиент"}});
    let result: Value = client.call_json("sale.persontype.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "personType": {
            "active": "Y",
            "code": "WHOLESALE",
            "id": 9,
            "name": "Оптовый клиент",
            "sort": "200",
            "xmlId": "wholesale"
        }
    },
    "time": {
        "start": 1798537390.118737,
        "finish": 1798537390.1506,
        "duration": 0.03186297416687012,
        "processing": 0.00397801399230957,
        "date_start": "2026-12-29T12:43:10+03:00",
        "date_finish": "2026-12-29T12:43:10+03:00",
        "operating_reset_at": 1798537980,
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
|| **personType**
[`sale_person_type`](../data-types.md#sale_person_type) | Объект с информацией об измененном типе плательщика: все поля после изменения. Вложен в `result` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: name"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200740400001` | person type is not exists | Тип плательщика с переданным `id` не найден ||
|| `400` | `200750000005` | person type code exists | Тип плательщика с таким `code` уже существует, в том числе системный `CRM_CONTACT` или `CRM_COMPANY` ||
|| `400` | `200750000007` | Не установлено название типа плательщика | В `name` передана пустая строка или строка из пробелов ||
|| `400` | `200750000002` | update person type error | Не удалось изменить тип плательщика по другой причине ||
|| `400` | `200040300020` | Access Denied | Нет права на запись в модуль магазина ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `0` | Required fields: name | В `fields` не передано поле `name` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-person-type-add.md)
- [{#T}](./sale-person-type-get.md)
- [{#T}](./sale-person-type-list.md)
- [{#T}](./sale-person-type-delete.md)
- [{#T}](./sale-person-type-get-fields.md)
