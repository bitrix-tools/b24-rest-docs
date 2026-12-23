# Обновить пользовательское поле userfieldconfig.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`userfieldconfig`](../../../scopes/permissions.md), scope модуля из `moduleId` (например, [`crm`](../../../scopes/permissions.md))
>
> Кто может выполнять метод: пользователь с правом изменения настроек объекта в модуле `moduleId` (для `crm` — право «Разрешить изменять настройки»)

Метод `userfieldconfig.update` обновляет настройки существующего пользовательского поля.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../../../data-types.md) | Идентификатор модуля, в котором находится поле ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор настроек пользовательского поля ||
|| **field***
[`object`](../../../data-types.md) | Объект с новыми настройками поля [(подробное описание)](#field) ||
|#

### Параметр field {#field}

#|
|| **Название**
`тип` | **Описание** ||
|| **xmlId**
[`string`](../../../data-types.md) | Внешний идентификатор поля ||
|| **sort**
[`integer`](../../../data-types.md) | Индекс сортировки ||
|| **mandatory**
[`boolean`](../../../data-types.md) | Флаг обязательного поля (`Y`/`N`) ||
|| **showFilter**
[`boolean`](../../../data-types.md) | Флаг показа поля в фильтре (`Y`/`N`) ||
|| **isSearchable**
[`boolean`](../../../data-types.md) | Флаг участия поля в поиске (`Y`/`N`) ||
|| **editFormLabel**
[`lang_map`](../../data-types.md) | Подписи в форме редактирования по языкам ||
|| **helpMessage**
[`lang_map`](../../data-types.md) | Текст подсказки по языкам ||
|| **settings**
[`object`](../../../data-types.md) | Дополнительные настройки поля. Набор ключей зависит от типа поля [(подробное описание)](#settings) ||
|| **enum**
[`uf_enum_element[]`](#uf_enum_element) | Список вариантов значений для поля типа `enumeration`.

Чтобы изменения `enum` применились, в `field.userTypeId` нужно передать `enumeration` ||
|| **userTypeId**
[`string`](../../../data-types.md) | Тип поля.

Используется при обновлении `enum`, в этом случае передайте `enumeration` ||
|#

### Параметр settings {#settings}

У каждого типа поля существует свой набор ключей в `settings`.

{% list tabs %}

- string

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Значение по умолчанию ||
    || **ROWS**
    [`integer`](../../../data-types.md) | Количество строк в поле ввода, должно быть больше 0 ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Ширина поля ввода ||
    || **REGEXP**
    [`string`](../../../data-types.md) | Регулярное выражение для валидации ||
    || **MIN_LENGTH**
    [`integer`](../../../data-types.md) | Минимальная длина строки ||
    || **MAX_LENGTH**
    [`integer`](../../../data-types.md) | Максимальная длина строки ||
    |#

- integer

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`integer`](../../../data-types.md) | Значение по умолчанию ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Ширина поля ввода ||
    || **MIN_VALUE**
    [`integer`](../../../data-types.md) | Минимальное значение ||
    || **MAX_VALUE**
    [`integer`](../../../data-types.md) | Максимальное значение ||
    |#

- double

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`double`](../../../data-types.md) | Значение по умолчанию ||
    || **PRECISION**
    [`integer`](../../../data-types.md) | Точность числа, должна быть больше или равна 0 ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Ширина поля ввода ||
    || **MIN_VALUE**
    [`double`](../../../data-types.md) | Минимальное значение ||
    || **MAX_VALUE**
    [`double`](../../../data-types.md) | Максимальное значение ||
    |#

- boolean

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`integer`](../../../data-types.md) | Значение по умолчанию, где `1` = да и `0` = нет ||
    || **DISPLAY**
    [`string`](../../../data-types.md) | Внешний вид, возможные значения: `CHECKBOX`, `RADIO`, `DROPDOWN` ||
    || **LABEL**
    [`string`](../../../data-types.md) | Подпись значения Да ||
    || **LABEL_CHECKBOX**
    [`string`](../../../data-types.md) | Подпись для режима `CHECKBOX` ||
    |#

- date|datetime

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`object`](../../../data-types.md) | Значение по умолчанию в формате `{VALUE, TYPE}`, где `TYPE`: `NONE`, `NOW`, `FIXED` ||
    || **USE_SECOND**
    [`boolean`](../../../data-types.md) | Использовать секунды в поле `datetime` ||
    || **USE_TIMEZONE**
    [`boolean`](../../../data-types.md) | Использовать часовой пояс в поле `datetime` ||
    |#

- money

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Значение по умолчанию в формате ```{VALUE}|{CURRENCY}``` ||
    |#

- url

    #|
    || **Название**
    `тип` | **Описание** ||
    || **POPUP**
    [`boolean`](../../../data-types.md) | Открывать ссылку в новом окне ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Ширина поля ввода ||
    || **MIN_LENGTH**
    [`integer`](../../../data-types.md) | Минимальная длина значения ||
    || **MAX_LENGTH**
    [`integer`](../../../data-types.md) | Максимальная длина значения ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Значение по умолчанию ||
    || **ROWS**
    [`integer`](../../../data-types.md) | Количество строк в поле ввода ||
    |#

- address

    #|
    || **Название**
    `тип` | **Описание** ||
    || **SHOW_MAP**
    [`boolean`](../../../data-types.md) | Показывать карту для адреса ||
    |#

- file

    #|
    || **Название**
    `тип` | **Описание** ||
    || **SIZE**
    [`integer`](../../../data-types.md) | Ширина поля ввода ||
    || **LIST_WIDTH**
    [`integer`](../../../data-types.md) | Ширина превью в списке ||
    || **LIST_HEIGHT**
    [`integer`](../../../data-types.md) | Высота превью в списке ||
    || **MAX_SHOW_SIZE**
    [`integer`](../../../data-types.md) | Максимальный размер файла для показа ||
    || **MAX_ALLOWED_SIZE**
    [`integer`](../../../data-types.md) | Максимально допустимый размер файла ||
    || **EXTENSIONS**
    [`string[]`](../../../data-types.md) | Список разрешенных расширений ||
    || **TARGET_BLANK**
    [`boolean`](../../../data-types.md) | Открывать файл в новой вкладке ||
    |#

- enumeration

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DISPLAY**
    [`string`](../../../data-types.md) | Внешний вид, возможные значения: `LIST`, `UI`, `CHECKBOX`, `DIALOG` ||
    || **LIST_HEIGHT**
    [`integer`](../../../data-types.md) | Высота списка, должна быть больше 0 ||
    || **CAPTION_NO_VALUE**
    [`string`](../../../data-types.md) | Подпись пустого значения ||
    || **SHOW_NO_VALUE**
    [`boolean`](../../../data-types.md) | Показывать пустое значение ||
    |#

- iblock_section|iblock_element

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DISPLAY**
    [`string`](../../../data-types.md) | Внешний вид, возможные значения: `DIALOG`, `UI`, `LIST`, `CHECKBOX` ||
    || **LIST_HEIGHT**
    [`integer`](../../../data-types.md) | Высота списка, должна быть больше 0 ||
    || **IBLOCK_ID**
    [`integer`](../../../data-types.md) | Идентификатор инфоблока ||
    || **DEFAULT_VALUE**
    [`string`](../../../data-types.md) | Значение по умолчанию ||
    || **ACTIVE_FILTER**
    [`boolean`](../../../data-types.md) | Использовать только активные элементы ||
    |#

- crm_status

    #|
    || **Название**
    `тип` | **Описание** ||
|| **ENTITY_TYPE**
[`string`](../../../data-types.md) | Идентификатор типа справочника CRM. Возможные значения можно получить методом [`crm.status.entity.types`](../../status/crm-status-entity-types.md) ||
    |#

- crm

    #|
    || **Название**
    `тип` | **Описание** ||
    || **LEAD**
    [`boolean`](../../../data-types.md) | Включить привязку к лидам ||
    || **CONTACT**
    [`boolean`](../../../data-types.md) | Включить привязку к контактам ||
    || **COMPANY**
    [`boolean`](../../../data-types.md) | Включить привязку к компаниям ||
    || **DEAL**
    [`boolean`](../../../data-types.md) | Включить привязку к сделкам ||
    || **QUOTE**
    [`boolean`](../../../data-types.md) | Включить привязку к предложениям ||
    || **ORDER**
    [`boolean`](../../../data-types.md) | Включить привязку к заказам ||
    || **SMART_INVOICE**
    [`boolean`](../../../data-types.md) | Включить привязку к счетам ||
    || **DYNAMIC_***
    [`boolean`](../../../data-types.md) | Включить привязку к смарт-процессу с конкретным `typeId` ||
    |#

- employee

    Отдельные настройки в `settings` для типа `employee` не используются

- rest_*

    Настройки определяются обработчиком пользовательского типа поля

{% endlist %}

### Тип uf_enum_element {#uf_enum_element}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор существующего варианта. Используется для обновления или удаления ||
|| **value**
[`string`](../../../data-types.md) | Значение варианта ||
|| **def**
[`boolean`](../../../data-types.md) | Флаг значения по умолчанию (`Y`/`N`) ||
|| **sort**
[`integer`](../../../data-types.md) | Индекс сортировки ||
|| **xmlId**
[`string`](../../../data-types.md) | Внешний идентификатор варианта ||
|| **del**
[`boolean`](../../../data-types.md) | Флаг удаления существующего варианта (`Y`/`N`) ||
|#

{% note info "" %}

Код `fieldName`, тип `userTypeId`, объект `entityId` и множественность `multiple` после создания не меняются. Если передать их в `field`, метод вернет поле без этих изменений и без ошибки. Чтобы сменить тип или код, создайте новое поле методом [userfieldconfig.add](./userfieldconfig-add.md)

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","id":7095,"field":{"mandatory":"Y","editFormLabel":{"ru":"Список характеристик (обновлено)","en":"List of characteristics (updated)"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/userfieldconfig.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","id":7095,"field":{"mandatory":"Y","editFormLabel":{"ru":"Список характеристик (обновлено)","en":"List of characteristics (updated)"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/userfieldconfig.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserfieldconfigUpdateResult = {
      field: {
        id: string
        entityId: string
        fieldName: string
        userTypeId: string
        xmlId: string | null
        sort: string
        multiple: string
        mandatory: string
        showFilter: string
        showInList: string
        editInList: string
        isSearchable: string
        settings: Record<string, unknown>
        languageId: Record<string, string>
        editFormLabel: Record<string, string | null>
        listColumnLabel: Record<string, string | null>
        listFilterLabel: Record<string, string | null>
        errorMessage: Record<string, string | null>
        helpMessage: Record<string, string | null>
        enum?: Array<{
          id: string
          userFieldId: string
          value: string
          def: string
          sort: string
          xmlId: string
        }>
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<UserfieldconfigUpdateResult>({
        method: 'userfieldconfig.update',
        params: {
          moduleId: 'crm',
          id: 7095,
          field: {
            mandatory: 'Y',
            editFormLabel: {
              ru: 'Список характеристик (обновлено)',
              en: 'List of characteristics (updated)',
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
        console.info('Updated field:', result.field.id, result.field.fieldName, result.field.mandatory)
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
      async function updateUserfieldconfig() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'userfieldconfig.update',
            params: {
              moduleId: 'crm',
              id: 7095,
              field: {
                mandatory: 'Y',
                editFormLabel: {
                  ru: 'Список характеристик (обновлено)',
                  en: 'List of characteristics (updated)',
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
          console.info('Updated field:', result.field.id, result.field.fieldName, result.field.mandatory)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateUserfieldconfig)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.userfieldconfig.update(
            module_id="crm",
            bitrix_id=7095,
            field={
                "mandatory": "Y",
                "editFormLabel": {
                    "ru": "Список характеристик (обновлено)",
                    "en": "List of characteristics (updated)",
                },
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
                'userfieldconfig.update',
                [
                    'moduleId' => 'crm',
                    'id' => 7095,
                    'field' => [
                        'mandatory' => 'Y',
                        'editFormLabel' => [
                            'ru' => 'Список характеристик (обновлено)',
                            'en' => 'List of characteristics (updated)',
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Result: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'userfieldconfig.update',
        {
            moduleId: 'crm',
            id: 7095,
            field: {
                mandatory: 'Y',
                editFormLabel: {
                    ru: 'Список характеристик (обновлено)',
                    en: 'List of characteristics (updated)',
                },
            },
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'userfieldconfig.update',
        [
            'moduleId' => 'crm',
            'id' => 7095,
            'field' => [
                'mandatory' => 'Y',
                'editFormLabel' => [
                    'ru' => 'Список характеристик (обновлено)',
                    'en' => 'List of characteristics (updated)',
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "userfieldconfig.update", b24.Params{
    	"moduleId": "crm",
    	"id":       7095,
    	"field": b24.Params{
    		"mandatory": "Y",
    		"editFormLabel": b24.Params{
    			"ru": "Список характеристик (обновлено)",
    			"en": "List of characteristics (updated)",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("userfieldconfig.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "field".
    raw, ok := b24.Unwrap(res.Result, "field")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа field")
    }

    var item struct {
    	ID         b24.ID `json:"id"`
    	EntityID   string `json:"entityId"`
    	FieldName  string `json:"fieldName"`
    	UserTypeID string `json:"userTypeId"`
    	Sort       string `json:"sort"`
    	Multiple   string `json:"multiple"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "crm",
        "id": 7095,
        "field": {
            "mandatory": "Y",
            "editFormLabel": {
                "ru": "Список характеристик (обновлено)",
                "en": "List of characteristics (updated)"
            }
        }
    });
    let result: Value = client.call_json("userfieldconfig.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "field": {
            "id": "7095",
            "entityId": "CRM_7",
            "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
            "userTypeId": "enumeration",
            "xmlId": null,
            "sort": "100",
            "multiple": "Y",
            "mandatory": "Y",
            "showFilter": "N",
            "showInList": "Y",
            "editInList": "Y",
            "isSearchable": "N",
            "settings": {
                "DISPLAY": "LIST",
                "LIST_HEIGHT": 1,
                "CAPTION_NO_VALUE": "",
                "SHOW_NO_VALUE": "Y"
            },
            "languageId": {
                "en": "en",
                "ru": "ru"
            },
            "editFormLabel": {
                "en": "List of characteristics (updated)",
                "ru": "Список характеристик (обновлено)"
            },
            "listColumnLabel": {
                "en": null,
                "ru": null
            },
            "listFilterLabel": {
                "en": null,
                "ru": null
            },
            "errorMessage": {
                "en": null,
                "ru": null
            },
            "helpMessage": {
                "en": null,
                "ru": null
            },
            "enum": [
                {
                    "id": "3671",
                    "userFieldId": "7095",
                    "value": "Характеристика 1",
                    "def": "N",
                    "sort": "100",
                    "xmlId": "38a8c98a5de02f8ccdca2244e5065ecd"
                },
                {
                    "id": "3673",
                    "userFieldId": "7095",
                    "value": "Характеристика 2",
                    "def": "Y",
                    "sort": "200",
                    "xmlId": "9520e17b39f3525b820b809914b52207"
                }
            ]
        }
    },
    "time": {
        "start": 1774356026,
        "finish": 1774356026.949068,
        "duration": 0.9490680694580078,
        "processing": 0,
        "date_start": "2026-03-24T15:40:26+03:00",
        "date_finish": "2026-03-24T15:40:26+03:00",
        "operating_reset_at": 1774356626,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **field**
[`object`](../../../data-types.md) | Настройки обновленного пользовательского поля [(подробное описание)](#result_field) ||
|#

##### Объект field {#result_field}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор настроек поля ||
|| **entityId**
[`string`](../../../data-types.md) | Идентификатор объекта ||
|| **fieldName**
[`string`](../../../data-types.md) | Код поля ||
|| **userTypeId**
[`string`](../../../data-types.md) | Идентификатор типа поля ||
|| **xmlId**
[`string`](../../../data-types.md) | Внешний идентификатор поля ||
|| **sort**
[`integer`](../../../data-types.md) | Индекс сортировки ||
|| **multiple**
[`boolean`](../../../data-types.md) | Флаг множественного значения (`Y`/`N`) ||
|| **mandatory**
[`boolean`](../../../data-types.md) | Флаг обязательного поля (`Y`/`N`) ||
|| **showFilter**
[`boolean`](../../../data-types.md) | Флаг показа поля в фильтре ||
|| **showInList**
[`boolean`](../../../data-types.md) | Флаг показа поля в списке ||
|| **editInList**
[`boolean`](../../../data-types.md) | Флаг редактирования в списке ||
|| **isSearchable**
[`boolean`](../../../data-types.md) | Флаг участия в поиске ||
|| **settings**
[`object`](../../../data-types.md) | Дополнительные настройки поля. См. [Параметр settings](#settings).

Состав ключей зависит от `userTypeId` ||
|| **languageId**
[`object`](../../../data-types.md) | Языки, для которых заданы подписи поля ||
|| **editFormLabel**
[`lang_map`](../../data-types.md) | Подписи в форме редактирования ||
|| **listColumnLabel**
[`lang_map`](../../data-types.md) | Подписи колонки в списке ||
|| **listFilterLabel**
[`lang_map`](../../data-types.md) | Подписи в фильтре ||
|| **errorMessage**
[`lang_map`](../../data-types.md) | Текст сообщения об ошибке ||
|| **helpMessage**
[`lang_map`](../../data-types.md) | Подсказка по полю ||
|| **enum**
[`object[]`](../../../data-types.md) | Варианты значений.

Поле возвращается только для `userTypeId = enumeration` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Вы не можете изменить настройки пользовательского поля"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `0` | `Вы не можете изменить настройки пользовательского поля` | Нет права изменять поле, поля с таким `id` нет или оно принадлежит объекту другого модуля, чем `moduleId` ||
|| `0` | `Ошибка при попытке изменения настроек пользовательских полей` | Поле не изменено, причину система не вернула ||
|| `100` | `Could not find value for parameter {field}` | Не передан `field` ||
|| `100` | `Could not find value for parameter {id}` | Не передан `id` ||
|| `insufficient_scope` | `The current method required more scopes. (crm)` | У приложения или вебхука нет scope модуля из `moduleId`. В скобках — недостающий scope ||
|| `0` | `No settings for UserFieldAccess` | Модуль из `moduleId` не поддерживает методы `userfieldconfig.*` или не установлен ||
|| `100` | `Could not find value for parameter {moduleId}` | Не передан `moduleId` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./userfieldconfig-add.md)
- [{#T}](./userfieldconfig-get.md)
- [{#T}](./userfieldconfig-list.md)
- [{#T}](./userfieldconfig-delete.md)
- [{#T}](./userfieldconfig-get-types.md)
