# Получить пользовательское поле по id crm.requisite.userfield.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение реквизитов

Метод `crm.requisite.userfield.get` возвращает пользовательское поле реквизита по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля реквизита. Получить идентификатор можно методом [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RequisiteUserFieldGetResult = {
      ID: string
      ENTITY_ID: string
      FIELD_NAME: string
      USER_TYPE_ID: string
      XML_ID: string | null
      SORT: string
      MULTIPLE: string
      MANDATORY: string
      SHOW_FILTER: string
      SHOW_IN_LIST: string
      EDIT_IN_LIST: string
      IS_SEARCHABLE: string
      EDIT_FORM_LABEL: Record<string, string>
      LIST_COLUMN_LABEL: Record<string, string>
      LIST_FILTER_LABEL: Record<string, string>
      ERROR_MESSAGE: Record<string, string>
      HELP_MESSAGE: Record<string, string>
      SETTINGS: Record<string, unknown>
    }

    try {
      const response = await $b24.actions.v2.call.make<RequisiteUserFieldGetResult>({
        method: 'crm.requisite.userfield.get',
        params: {
          id: 235,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.FIELD_NAME, result.USER_TYPE_ID)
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
      async function getRequisiteUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.get',
            params: {
              id: 235,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.FIELD_NAME, result.USER_TYPE_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRequisiteUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.get(
            bitrix_id=235,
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
                'crm.requisite.userfield.get',
                [
                    'id' => 235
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
        "crm.requisite.userfield.get",
        {
            id: 235
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.userfield.get',
        [
            'id' => 235
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.get", b24.Params{
    	"id": 235,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.get: %w", err)
    }

    var item struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   string `json:"ENTITY_ID"`
    	FieldName  string `json:"FIELD_NAME"`
    	UserTypeID string `json:"USER_TYPE_ID"`
    	Sort       string `json:"SORT"`
    	Multiple   string `json:"MULTIPLE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 235});
    let result: Value = client.call_json("crm.requisite.userfield.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "235",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CONTRACT_NUMBER",
        "USER_TYPE_ID": "string",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "SIZE": 20,
            "ROWS": 1,
            "REGEXP": "",
            "MIN_LENGTH": 0,
            "MAX_LENGTH": 0,
            "DEFAULT_VALUE": ""
        },
        "EDIT_FORM_LABEL": {
            "en": "Contract number",
            "ru": "Номер договора"
        },
        "LIST_COLUMN_LABEL": {
            "en": "Contract number",
            "ru": "Номер договора"
        },
        "LIST_FILTER_LABEL": {
            "en": "Contract number",
            "ru": "Номер договора"
        },
        "ERROR_MESSAGE": {
            "en": "UF_CRM_CONTRACT_NUMBER",
            "ru": "UF_CRM_CONTRACT_NUMBER"
        },
        "HELP_MESSAGE": {
            "en": "UF_CRM_CONTRACT_NUMBER",
            "ru": "UF_CRM_CONTRACT_NUMBER"
        }
    },
    "time": {
        "start": 1717686921.82579,
        "finish": 1717686922.874864,
        "duration": 1.0490741729736328,
        "processing": 0.05396890640258789,
        "date_start": "2024-06-06T17:15:21+02:00",
        "date_finish": "2024-06-06T17:15:22+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Описание пользовательского поля реквизита [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

Числовые значения `ID` и `SORT` метод возвращает строками.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Идентификатор объекта, к которому относится пользовательское поле. Для реквизитов всегда `CRM_REQUISITE` ||
|| **FIELD_NAME**
[`string`](../../../data-types.md) | Символьный код поля с префиксом `UF_CRM_`. Под этим ключом значение поля передается и возвращается в методах реквизитов [crm.requisite.*](../universal/index.md) ||
|| **USER_TYPE_ID**
[`string`](../../../data-types.md) | Тип данных, например `string`, `boolean`, `double`, `datetime`. Список типов — в описании [типов пользовательских полей](../../universal/user-defined-fields/crm-userfield-types.md) ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний код поля. Если не задан — `null` ||
|| **SORT**
[`integer`](../../../data-types.md) | Порядок сортировки поля ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Признак множественного поля. Возможные значения:
- `Y` — поле хранит несколько значений
- `N` — поле хранит одно значение
||
|| **MANDATORY**
[`char`](../../../data-types.md) | Признак обязательного поля. Возможные значения:
- `Y` — обязательное
- `N` — необязательное
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Режим поля в фильтре списка. Возможные значения:
- `N` — не показывать
- `I` — точное совпадение
- `E` — поиск по маске
- `S` — поиск по подстроке
||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Показывать ли поле в списке. Возможные значения:
- `Y` — показывать
- `N` — не показывать
||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Разрешать ли пользователю редактировать значение. Возможные значения:
- `Y` — разрешать
- `N` — не разрешать
||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения:
- `Y` — участвуют
- `N` — не участвуют
||
|| **EDIT_FORM_LABEL**
[`object`](../../../data-types.md) | Подпись в форме редактирования. Объект вида `{"ru": "Номер договора", "en": "Contract number"}`: ключ — код языка, значение — подпись. Метод возвращает подписи для всех языков Битрикс24 ||
|| **LIST_COLUMN_LABEL**
[`object`](../../../data-types.md) | Заголовок колонки в списке. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`object`](../../../data-types.md) | Подпись поля в фильтре. Формат как у `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`object`](../../../data-types.md) | Сообщение об ошибке при заполнении. Формат как у `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`object`](../../../data-types.md) | Подсказка к полю. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Варианты значений. Возвращается только для поля типа `enumeration`. Каждый элемент содержит ключи:
- `ID` — идентификатор варианта
- `SORT` — порядок сортировки
- `VALUE` — текст варианта
- `DEF` — вариант по умолчанию: `Y` или `N`

Внешний код варианта `XML_ID` метод не возвращает, его отдает метод [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Настройки поля, набор ключей зависит от типа. Ключи описаны в [параметре SETTINGS метода crm.requisite.userfield.add](./crm-requisite-userfield-add.md#settings) и в методе [crm.userfield.settings.fields](../../universal/user-defined-fields/crm-userfield-settings-fields.md) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_NOT_FOUND",
    "error_description": "The entity with ID '235' is not found."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Параметр `id` не передан или не является положительным целым числом ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права на чтение реквизитов или поле с указанным `id` относится не к реквизитам ||
|| `400` | `ERROR_NOT_FOUND` | `The entity with ID '235' is not found.` | Пользовательское поле с указанным `id` не найдено ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-userfield-add.md)
- [{#T}](./crm-requisite-userfield-update.md)
- [{#T}](./crm-requisite-userfield-list.md)
- [{#T}](./crm-requisite-userfield-delete.md)
