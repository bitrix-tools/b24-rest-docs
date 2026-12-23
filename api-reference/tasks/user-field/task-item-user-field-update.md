# Обновить пользовательское поле task.item.userfield.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `task.item.userfield.update` обновляет параметры пользовательского поля задачи. Метод меняет только переданные параметры, остальные сохраняют прежние значения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`integer`](../../data-types.md) | Идентификатор пользовательского поля.

Идентификатор пользовательского поля задачи можно получить при [создании поля](./task-item-user-field-add.md) или методом [получения списка полей](./task-item-user-field-get-list.md) ||
|| **DATA***
[`object`](../../data-types.md) | Набор обновляемых параметров поля [(подробное описание)](#data) ||
|#

Метод принимает параметры по порядку, а не по имени: первым передавайте `ID`, вторым — `DATA`

### Параметр DATA {#data}

#|
|| **Название**
`тип` | **Описание** ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний идентификатор ||
|| **EDIT_FORM_LABEL**
[`object`](../../data-types.md) | Подпись в форме редактирования [(подробное описание)](#edit_form_label) ||
|| **LIST_COLUMN_LABEL**
[`object`](../../data-types.md) | Заголовок колонки в списке задач. Формат как у `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`object`](../../data-types.md) | Подпись поля в фильтре списка. Формат как у `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`object`](../../data-types.md) | Текст ошибки при неверном значении поля. Формат как у `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`object`](../../data-types.md) | Подсказка к полю. Формат как у `EDIT_FORM_LABEL` ||
|| **SORT**
[`integer`](../../data-types.md) | Порядок сортировки поля ||
|| **MANDATORY**
[`string`](../../data-types.md) | Обязательное значение. Возможные значения:
- `Y` — обязательное
- `N` — необязательное ||
|| **SHOW_FILTER**
[`string`](../../data-types.md) | Показывать поле в фильтре списка задач. Возможные значения:
- `Y` — показывать
- `N` — не показывать ||
|| **SHOW_IN_LIST**
[`string`](../../data-types.md) | Показывать поле в списке задач. Возможные значения:
- `Y` — показывать
- `N` — не показывать ||
|| **EDIT_IN_LIST**
[`string`](../../data-types.md) | Разрешить пользователю редактировать значение поля. Возможные значения:
- `Y` — разрешить
- `N` — запретить ||
|| **IS_SEARCHABLE**
[`string`](../../data-types.md) | Учитывать значения поля в поиске. Возможные значения:
- `Y` — учитывать
- `N` — не учитывать ||
|| **SETTINGS**
[`object`](../../data-types.md) | Дополнительные настройки типа поля [(подробное описание)](#settings). Метод меняет только переданные ключи настроек ||
|#

Код `FIELD_NAME`, тип `USER_TYPE_ID` и множественность `MULTIPLE` после создания поля не меняются: если передать их в `DATA`, метод вернет `true`, но значения останутся прежними. Параметр `LABEL` метод не принимает — чтобы изменить название поля, передайте подписи `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL` и `LIST_FILTER_LABEL`

### Параметр EDIT_FORM_LABEL {#edit_form_label}

#|
|| **Название**
`тип` | **Описание** ||
|| **ru**
[`string`](../../data-types.md) | Подпись на русском языке ||
|| **en**
[`string`](../../data-types.md) | Подпись на английском языке ||
|#

Ключи объекта — коды языков портала. Подписи для языков, которых нет в объекте, метод очищает. Чтобы сохранить подписи на других языках, передайте их все или передайте строку — она станет подписью для всех языков

### Параметр SETTINGS {#settings}

Поля объекта `SETTINGS` зависят от типа `USER_TYPE_ID`.

{% list tabs %}

- string

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`string`](../../data-types.md) | Значение по умолчанию ||
    || **ROWS**
    [`integer`](../../data-types.md) | Количество строк в поле ввода от `1` до `50`. Значение вне диапазона метод приводит к ближайшей границе ||
    |#

- double

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`double`](../../data-types.md) | Значение по умолчанию ||
    || **PRECISION**
    [`integer`](../../data-types.md) | Количество знаков после запятой. Если передано значение меньше `0`, используется `2` ||
    |#

- datetime

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`object`](../../data-types.md) | Значение по умолчанию. Описывается как объект с двумя параметрами:
    1. `TYPE` [`string`](../../data-types.md) —  режим заполнения значения по умолчанию
        - `NONE` — значение по умолчанию не задается
        - `FIXED` — используется значение из `VALUE`
        - `NOW` — используется текущее время
    2. `VALUE` [`datetime`](../../data-types.md) — значение для типа `FIXED`

    Если не передать `TYPE`, метод сохранит `NONE`

    ```js
    DEFAULT_VALUE: {
        TYPE: 'NOW',
        VALUE: ''
    },
    ```

    ||
    |#

- boolean

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`integer`](../../data-types.md) | Значение по умолчанию:
    - `0` — нет
    - `1` — да ||
    || **DISPLAY**
    [`string`](../../data-types.md) | Вариант отображения значения:
    - `CHECKBOX` — флажок
    - `RADIO` — радиокнопки
    - `DROPDOWN` — выпадающий список ||
    |#

{% endlist %}

Другие ключи настроек, например `SIZE`, `REGEXP`, `MIN_LENGTH`, `MAX_LENGTH`, `USE_SECOND`, метод не меняет

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ID": 1325,
      "DATA": {
        "EDIT_FORM_LABEL": {
          "ru": "Описание запроса клиента",
          "en": "Description of client request"
        },
        "MANDATORY": "N"
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "ID": 1325,
      "DATA": {
        "EDIT_FORM_LABEL": {
          "ru": "Описание запроса клиента",
          "en": "Description of client request"
        },
        "MANDATORY": "N"
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UpdateUserFieldResult = boolean

    try {
      const response = await $b24.actions.v2.call.make<UpdateUserFieldResult>({
        method: 'task.item.userfield.update',
        params: {
          ID: 1325,
          DATA: {
            EDIT_FORM_LABEL: {
              ru: 'Описание запроса клиента',
              en: 'Description of client request',
            },
            MANDATORY: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Field updated successfully:', result)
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
      async function updateUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.update',
            params: {
              ID: 1325,
              DATA: {
                EDIT_FORM_LABEL: {
                  ru: 'Описание запроса клиента',
                  en: 'Description of client request',
                },
                MANDATORY: 'N',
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
          console.info('Field updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    data = {
        "EDIT_FORM_LABEL": {
            "ru": "Описание запроса клиента",
            "en": "Description of client request",
        },
        "MANDATORY": "N",
    }

    try:
        bitrix_response = client.task.item.userfield.update(
            bitrix_id=1325,
            data=data,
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
                'task.item.userfield.update',
                [
                    'ID' => 1325,
                    'DATA' => [
                        'EDIT_FORM_LABEL' => [
                            'ru' => 'Описание запроса клиента',
                            'en' => 'Description of client request'
                        ],
                        'MANDATORY' => 'N',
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
        'task.item.userfield.update',
        {
            ID: 1325,
            DATA: {
                EDIT_FORM_LABEL: {
                    ru: 'Описание запроса клиента',
                    en: 'Description of client request'
                },
                MANDATORY: 'N'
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
        'task.item.userfield.update',
        [
            'ID' => 1325,
            'DATA' => [
                'EDIT_FORM_LABEL' => [
                    'ru' => 'Описание запроса клиента',
                    'en' => 'Description of client request'
                ],
                'MANDATORY' => 'N',
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    // Метод принимает параметры по порядку, а b24.Params — это map,
    // ключи которой уходят в запрос по алфавиту. Ключи "0" и "1" сохраняют порядок ID, DATA
    res, err := client.Core().Call(ctx, "task.item.userfield.update", b24.Params{
    	"0": 1325,
    	"1": b24.Params{
    		"EDIT_FORM_LABEL": b24.Params{
    			"ru": "Описание запроса клиента",
    			"en": "Description of client request",
    		},
    		"MANDATORY": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("task.item.userfield.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "ID": 1325,
        "DATA": {
            "EDIT_FORM_LABEL": {
                "ru": "Описание запроса клиента",
                "en": "Description of client request"
            },
            "MANDATORY": "N"
        }
    });
    let result: Value = client.call_json("task.item.userfield.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1797938331.685461,
        "finish": 1797938331.735289,
        "duration": 0.04982805252075195,
        "processing": 0.01847696304321289,
        "date_start": "2026-12-22T14:18:51+03:00",
        "date_finish": "2026-12-22T14:18:51+03:00",
        "operating_reset_at": 1797938880,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если поле успешно обновлено ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "ID is not defined or invalid.<br>"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CORE` | TASKS_ERROR_EXCEPTION_#0; Invalid arguments for Bitrix\Tasks\Integration\Rest\Task\UserField::update; 0/TE<br> | Не передан обязательный параметр `ID` или `DATA` ||
|| `400` | `ERROR_CORE` | ID is not defined or invalid.<br> | В параметр `ID` передано нечисловое значение или значение `<= 0` ||
|| `400` | `ERROR_CORE` | The entity with ID '{ID}' is not found.<br> | Пользовательское поле с указанным `ID` не найдено ||
|| `400` | `ERROR_CORE` | Access denied.<br> | Поле с указанным `ID` не относится к задачам ||
|| `400` | `ERROR_CORE` | Access denied.<br> | Недостаточно прав для изменения пользовательского поля: метод доступен только администратору ||
|| `400` | `ERROR_CORE` | Action not allowed<br> | На тарифе Битрикс24 нет пользовательских полей в задачах ||

|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-add.md)
- [{#T}](./task-item-user-field-get.md)
- [{#T}](./task-item-user-field-get-list.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)
- [{#T}](./task-item-user-field-get-fields.md)
