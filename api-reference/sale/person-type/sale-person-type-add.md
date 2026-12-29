# Добавить тип плательщика sale.persontype.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `sale.persontype.add` добавляет новый тип плательщика.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для создания типа плательщика [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Название типа плательщика, например `Оптовый покупатель`. Пустая строка или строка из пробелов не принимается ||
|| **code**
[`string`](../../data-types.md) | Символьный код типа плательщика, например `WHOLESALE`.

Код должен быть уникальным среди всех типов плательщиков, включая системные `CRM_CONTACT` и `CRM_COMPANY`. Если код не передан, сохраняется `null` ||
|| **sort**
[`string`](../../data-types.md) | Сортировка — число, переданное строкой, например `"200"`. Значение, которое не является числом, сохраняется как `null`.

По умолчанию `"150"` ||
|| **active**
[`string`](../../data-types.md) | Признак активности:
- `Y` — активен
- `N` — неактивен

По умолчанию `Y` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор для синхронизации типа плательщика с внешней системой, например `wholesale`. Если не передан, сохраняется `null` ||
|#

Метод не задает, к какому лицу относится тип плательщика: физическому или юридическому. Чтобы задать это, после создания вызовите метод [sale.businessValuePersonDomain.add](../business-value-person-domain/sale-business-value-person-domain-add.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Оптовый покупатель","sort":"200","active":"Y","code":"WHOLESALE","xmlId":"wholesale"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.persontype.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Оптовый покупатель","sort":"200","active":"Y","code":"WHOLESALE","xmlId":"wholesale"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.persontype.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PersonTypeAddResult = {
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
      const response = await $b24.actions.v2.call.make<PersonTypeAddResult>({
        method: 'sale.persontype.add',
        params: {
          fields: {
            name: 'Оптовый покупатель',
            sort: '200',
            active: 'Y',
            code: 'WHOLESALE',
            xmlId: 'wholesale',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.personType)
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
      async function addPersonType() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.persontype.add',
            params: {
              fields: {
                name: 'Оптовый покупатель',
                sort: '200',
                active: 'Y',
                code: 'WHOLESALE',
                xmlId: 'wholesale',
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
          console.info(result.personType)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPersonType)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "Оптовый покупатель",
        "sort": "200",
        "active": "Y",
        "code": "WHOLESALE",
        "xmlId": "wholesale",
    }

    try:
        bitrix_response = client.sale.persontype.add(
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
                'sale.persontype.add',
                [
                    'fields' => [
                        'name'   => 'Оптовый покупатель',
                        'sort'   => '200',
                        'active' => 'Y',
                        'code'   => 'WHOLESALE',
                        'xmlId'  => 'wholesale',
                    ],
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
        'sale.persontype.add', 
        {
            fields: {
                name: 'Оптовый покупатель',
                sort: '200',
                active: 'Y',
                code: 'WHOLESALE',
                xmlId: 'wholesale'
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
        'sale.persontype.add',
        [
            'fields' => [
                'name' => 'Оптовый покупатель',
                'sort' => '200',
                'active' => 'Y',
                'code' => 'WHOLESALE',
                'xmlId' => 'wholesale'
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
    res, err := client.Core().Call(ctx, "sale.persontype.add", b24.Params{
    	"fields": b24.Params{
    		"name":   "Оптовый покупатель",
    		"sort":   "200",
    		"active": "Y",
    		"code":   "WHOLESALE",
    		"xmlId":  "wholesale",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.persontype.add: %w", err)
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
    let params = json!({
        "fields": {
            "name": "Оптовый покупатель",
            "sort": "200",
            "active": "Y",
            "code": "WHOLESALE",
            "xmlId": "wholesale"
        }
    });
    let result: Value = client.call_json("sale.persontype.add", &params).await?;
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
            "name": "Оптовый покупатель",
            "sort": "200",
            "xmlId": "wholesale"
        }
    },
    "time": {
        "start": 1798537270.065141,
        "finish": 1798537270.0984,
        "duration": 0.03325915336608887,
        "processing": 0.006776094436645508,
        "date_start": "2026-12-29T12:41:10+03:00",
        "date_finish": "2026-12-29T12:41:10+03:00",
        "operating_reset_at": 1798537860,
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
[`sale_person_type`](../data-types.md#sale_person_type) | Объект с информацией о добавленном типе плательщика. Вложен в `result`. Поля, которые не переданы, возвращаются со значениями по умолчанию ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200750000005",
    "error_description": "person type code exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200750000005` | person type code exists | Тип плательщика с таким `code` уже существует, в том числе системный `CRM_CONTACT` или `CRM_COMPANY` ||
|| `400` | `200750000006` | Не установлено название типа плательщика | В `name` передана пустая строка или строка из пробелов ||
|| `400` | `200750000001` | add person type error | Не удалось создать тип плательщика по другой причине ||
|| `400` | `200040300020` | Access Denied | Нет права на запись в модуль магазина ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `0` | Required fields: name | Не передано поле `name` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-person-type-update.md)
- [{#T}](./sale-person-type-get.md)
- [{#T}](./sale-person-type-list.md)
- [{#T}](./sale-person-type-delete.md)
- [{#T}](./sale-person-type-get-fields.md)
