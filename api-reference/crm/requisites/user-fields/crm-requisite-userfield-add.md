# Создать новое пользовательское поле реквизита crm.requisite.userfield.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор, пользователь с правом «Разрешить изменять настройки» в CRM

Метод `crm.requisite.userfield.add` создает пользовательское поле реквизита.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Объект с полями нового пользовательского поля. [Описание полей](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **FIELD_NAME***
[`string`](../../../data-types.md) | Символьный код поля. Допустимые символы: `A-Z`, `0-9` и `_`, строчные буквы метод переводит в верхний регистр.

Метод сам добавляет префикс `UF_CRM_`: из `CONTRACT_NUMBER` получится `UF_CRM_CONTRACT_NUMBER`. Если код уже начинается с `UF_CRM_`, префикс не дублируется, а префикс `UF_` метод заменяет на `UF_CRM_`.

Длина кода вместе с префиксом — не больше 50 символов. Код должен быть уникальным среди пользовательских полей реквизитов ||
|| **USER_TYPE_ID***
[`string`](../../../data-types.md) | Тип данных. Для реквизитов используйте `string`, `boolean`, `double` или `datetime`: только эти типы доступны в настройках шаблона реквизитов. Метод принимает и другие типы, ограничения таких полей описаны в разделе [Типы данных](./index.md#types).

Тип нельзя изменить после создания поля ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Идентификатор объекта, к которому относится пользовательское поле. Метод всегда записывает значение `CRM_REQUISITE`, переданное значение не учитывается ||
|| **LABEL**
[`string`](../../../data-types.md) | Название поля по умолчанию. Метод подставляет его во все подписи `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, `LIST_FILTER_LABEL`, `ERROR_MESSAGE` и `HELP_MESSAGE` на всех языках, для которых подпись не передана.

Если `LABEL` не передан, во все незаполненные подписи записывается символьный код `FIELD_NAME` ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний код поля для обмена с внешними системами. По умолчанию `null` ||
|| **SORT**
[`integer`](../../../data-types.md) | Порядок сортировки поля. По умолчанию `100` ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Признак множественного поля. Возможные значения:
- `Y` — поле хранит несколько значений
- `N` — поле хранит одно значение

По умолчанию `N`. Для типа `boolean` метод всегда сохраняет `N`. Изменить признак после создания поля нельзя ||
|| **MANDATORY**
[`char`](../../../data-types.md) | Признак обязательного поля. Возможные значения:
- `Y` — обязательное
- `N` — необязательное

По умолчанию `N` ||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Показывать ли поле в фильтре списка. Возможные значения:
- `Y` — показывать, метод сохраняет режим фильтра `E` — поиск по маске
- `N` — не показывать

Любое другое значение, включая `I`, `E` и `S`, метод сохраняет как `N`. По умолчанию `N` ||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Показывать ли поле в списке. Возможные значения:
- `Y` — показывать
- `N` — не показывать

По умолчанию `Y` ||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Разрешать ли пользователю редактировать значение. Возможные значения:
- `Y` — разрешать
- `N` — не разрешать

По умолчанию `Y` ||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения:
- `Y` — участвуют
- `N` — не участвуют

По умолчанию `N` ||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подпись в форме редактирования. Передайте строку, чтобы задать одну подпись для всех языков, или объект вида `{"ru": "Номер договора", "en": "Contract number"}`, чтобы задать подписи по языкам.

Для языков, которых нет в объекте, метод записывает значение `LABEL` или `FIELD_NAME` ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Заголовок колонки в списке. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подпись поля в фильтре. Формат как у `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Сообщение об ошибке при заполнении. Формат как у `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) или [`object`](../../../data-types.md) | Подсказка к полю. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Варианты значений для поля типа `enumeration`. Каждый элемент — объект с ключами:
- `VALUE` — текст варианта, обязательный. Элементы без `VALUE` пропускаются
- `SORT` — порядок сортировки, по умолчанию `500`
- `DEF` — вариант по умолчанию: `Y` или `N`. В одиночном поле по умолчанию выбирается только первый вариант с `DEF: Y`
- `XML_ID` — внешний код варианта. Если не передан, Битрикс24 создает его автоматически

Подробнее в описании метода [crm.userfield.enumeration.fields](../../universal/user-defined-fields/crm-userfield-enumeration-fields.md) ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Настройки поля, зависят от типа. [Описание настроек](#settings) ||
|#

### Параметр SETTINGS {#settings}

Метод сохраняет только ключи, перечисленные для типа поля. Остальные ключи не учитываются, вместо них Битрикс24 записывает системные значения.

#|
|| **Тип поля** | **Ключи** ||
|| `string` | - `DEFAULT_VALUE` — значение по умолчанию, по умолчанию пустая строка
- `ROWS` — количество строк в поле ввода, по умолчанию `1`
||
|| `boolean` | - `DEFAULT_VALUE` — значение по умолчанию: `1` — да, `0` — нет. По умолчанию `0`
- `DISPLAY` — внешний вид: `CHECKBOX` — флажок, `RADIO` — переключатель, `DROPDOWN` — выпадающий список. По умолчанию `CHECKBOX`
||
|| `double` | - `DEFAULT_VALUE` — значение по умолчанию, по умолчанию пустая строка
- `PRECISION` — количество знаков после запятой, по умолчанию `2`
||
|| `datetime` | - `DEFAULT_VALUE` — объект вида `{"TYPE": "NOW", "VALUE": ""}`. Значения `TYPE`: `NONE` — без значения по умолчанию, `NOW` — текущие дата и время, `FIXED` — дата из `VALUE`. По умолчанию `NONE`
||
|| `enumeration` | - `DISPLAY` — внешний вид: `LIST` — список, `UI` — выпадающий список, `CHECKBOX` — флажки, `DIALOG` — диалог выбора. По умолчанию `LIST`
- `LIST_HEIGHT` — высота списка, по умолчанию `1`
||
|#

Настройки других типов описаны в методе [crm.userfield.settings.fields](../../universal/user-defined-fields/crm-userfield-settings-fields.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"USER_TYPE_ID":"string","ENTITY_ID":"CRM_REQUISITE","SORT":100,"MULTIPLE":"N","MANDATORY":"N","SHOW_FILTER":"Y","SHOW_IN_LIST":"Y","EDIT_FORM_LABEL":"Номер договора","LIST_COLUMN_LABEL":"Номер договора","LIST_FILTER_LABEL":"Номер договора","FIELD_NAME":"CONTRACT_NUMBER"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"USER_TYPE_ID":"string","ENTITY_ID":"CRM_REQUISITE","SORT":100,"MULTIPLE":"N","MANDATORY":"N","SHOW_FILTER":"Y","SHOW_IN_LIST":"Y","EDIT_FORM_LABEL":"Номер договора","LIST_COLUMN_LABEL":"Номер договора","LIST_FILTER_LABEL":"Номер договора","FIELD_NAME":"CONTRACT_NUMBER"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'crm.requisite.userfield.add',
        params: {
          fields: {
            USER_TYPE_ID: 'string',
            ENTITY_ID: 'CRM_REQUISITE',
            SORT: 100,
            MULTIPLE: 'N',
            MANDATORY: 'N',
            SHOW_FILTER: 'Y',
            SHOW_IN_LIST: 'Y',
            EDIT_FORM_LABEL: 'Contract number',
            LIST_COLUMN_LABEL: 'Contract number',
            LIST_FILTER_LABEL: 'Contract number',
            FIELD_NAME: 'CONTRACT_NUMBER',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created user field ID:', result)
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
      async function addRequisiteUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.add',
            params: {
              fields: {
                USER_TYPE_ID: 'string',
                ENTITY_ID: 'CRM_REQUISITE',
                SORT: 100,
                MULTIPLE: 'N',
                MANDATORY: 'N',
                SHOW_FILTER: 'Y',
                SHOW_IN_LIST: 'Y',
                EDIT_FORM_LABEL: 'Contract number',
                LIST_COLUMN_LABEL: 'Contract number',
                LIST_FILTER_LABEL: 'Contract number',
                FIELD_NAME: 'CONTRACT_NUMBER',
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
          console.info('Created user field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRequisiteUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.add(
            fields={
                "USER_TYPE_ID": "string",
                "ENTITY_ID": "CRM_REQUISITE",
                "SORT": 100,
                "MULTIPLE": "N",
                "MANDATORY": "N",
                "SHOW_FILTER": "Y",
                "SHOW_IN_LIST": "Y",
                "EDIT_FORM_LABEL": "Номер договора",
                "LIST_COLUMN_LABEL": "Номер договора",
                "LIST_FILTER_LABEL": "Номер договора",
                "FIELD_NAME": "CONTRACT_NUMBER",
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
                'crm.requisite.userfield.add',
                [
                    'fields' => [
                        'USER_TYPE_ID'      => 'string',
                        'ENTITY_ID'         => 'CRM_REQUISITE',
                        'SORT'              => 100,
                        'MULTIPLE'          => 'N',
                        'MANDATORY'         => 'N',
                        'SHOW_FILTER'       => 'Y',
                        'SHOW_IN_LIST'      => 'Y',
                        'EDIT_FORM_LABEL'   => 'Номер договора',
                        'LIST_COLUMN_LABEL' => 'Номер договора',
                        'LIST_FILTER_LABEL' => 'Номер договора',
                        'FIELD_NAME'        => 'CONTRACT_NUMBER',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding user field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.userfield.add",
        {
            fields:
            {
              "USER_TYPE_ID": "string",
              "ENTITY_ID": "CRM_REQUISITE",
              "SORT": 100,
              "MULTIPLE": "N",
              "MANDATORY": "N",
              "SHOW_FILTER": "Y",
              "SHOW_IN_LIST": "Y",
              "EDIT_FORM_LABEL": "Номер договора",
              "LIST_COLUMN_LABEL": "Номер договора",
              "LIST_FILTER_LABEL": "Номер договора",
              "FIELD_NAME": "CONTRACT_NUMBER"
          }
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
        'crm.requisite.userfield.add',
        [
            'fields' => [
                'USER_TYPE_ID' => 'string',
                'ENTITY_ID' => 'CRM_REQUISITE',
                'SORT' => 100,
                'MULTIPLE' => 'N',
                'MANDATORY' => 'N',
                'SHOW_FILTER' => 'Y',
                'SHOW_IN_LIST' => 'Y',
                'EDIT_FORM_LABEL' => 'Номер договора',
                'LIST_COLUMN_LABEL' => 'Номер договора',
                'LIST_FILTER_LABEL' => 'Номер договора',
                'FIELD_NAME' => 'CONTRACT_NUMBER'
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
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.add", b24.Params{
    	"fields": b24.Params{
    		"USER_TYPE_ID":      "string",
    		"ENTITY_ID":         "CRM_REQUISITE",
    		"SORT":              100,
    		"MULTIPLE":          "N",
    		"MANDATORY":         "N",
    		"SHOW_FILTER":       "Y",
    		"SHOW_IN_LIST":      "Y",
    		"EDIT_FORM_LABEL":   "Номер договора",
    		"LIST_COLUMN_LABEL": "Номер договора",
    		"LIST_FILTER_LABEL": "Номер договора",
    		"FIELD_NAME":        "CONTRACT_NUMBER",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "USER_TYPE_ID": "string",
            "ENTITY_ID": "CRM_REQUISITE",
            "SORT": 100,
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "Y",
            "SHOW_IN_LIST": "Y",
            "EDIT_FORM_LABEL": "Номер договора",
            "LIST_COLUMN_LABEL": "Номер договора",
            "LIST_FILTER_LABEL": "Номер договора",
            "FIELD_NAME": "CONTRACT_NUMBER"
        }
    });
    let result: Value = client.call_json("crm.requisite.userfield.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 235,
    "time": {
        "start": 1717681176.885836,
        "finish": 1717681177.353738,
        "duration": 0.46790218353271484,
        "processing": 0.084564208984375,
        "date_start": "2024-06-06T15:39:36+02:00",
        "date_finish": "2024-06-06T15:39:37+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../../data-types.md) | Идентификатор созданного пользовательского поля ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "Поле UF_CRM_CONTRACT_NUMBER для объекта CRM_REQUISITE уже существует.<br>"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

Тексты ошибок с кодом `ERROR_CORE` формирует ядро Битрикс24: они приходят на языке Битрикс24 и заканчиваются тегом `<br>`.

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `The 'USER_TYPE_ID' field is not found.` | Не передан тип данных `USER_TYPE_ID` ||
|| `400` | Пустое значение | `The 'FIELD_NAME' field is not found.` | Не передан символьный код `FIELD_NAME`. Если не переданы оба поля, метод возвращает оба сообщения через перевод строки ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права изменять настройки CRM ||
|| `400` | `ERROR_CORE` | `Поле UF_CRM_CONTRACT_NUMBER для объекта CRM_REQUISITE уже существует.<br>` | Пользовательское поле реквизита с таким символьным кодом уже есть ||
|| `400` | `ERROR_CORE` | `Имя поля содержит недопустимые символы. Допустимыми являются: A-Z, 0-9 и _.<br>` | В `FIELD_NAME` есть символы кроме латинских букв, цифр и `_` ||
|| `400` | `ERROR_CORE` | `Имя поля слишком длинное (больше 50-ти символов).<br>` | Код вместе с префиксом `UF_CRM_` длиннее 50 символов ||
|| `400` | `ERROR_CORE` | `Указан неверный пользовательский тип.<br>` | В `USER_TYPE_ID` передан несуществующий тип ||
|| `400` | `ERROR_CORE` | `Fail to create new user field.` | Поле не создано по другой причине ||
|| `400` | `ERROR_CORE` | `Fail to save enumeration field values.` | Поле создано, но варианты `LIST` не сохранены, например из-за повторяющегося `XML_ID` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-userfield-update.md)
- [{#T}](./crm-requisite-userfield-get.md)
- [{#T}](./crm-requisite-userfield-list.md)
- [{#T}](./crm-requisite-userfield-delete.md)
- [{#T}](../presets/fields/crm-requisite-preset-field-add.md)
