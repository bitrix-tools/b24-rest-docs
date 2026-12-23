# Добавить пользовательское поле task.item.userfield.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `task.item.userfield.add` создает пользовательское поле задачи и возвращает его идентификатор.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **PARAMS***
[`object`](../../data-types.md) | Набор параметров создаваемого поля [(подробное описание)](#params).

Параметры, которых нет в таблице ниже, метод молча отбрасывает ||
|#

### Параметр PARAMS {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **USER_TYPE_ID***
[`string`](../../data-types.md) | Тип данных пользовательского поля.

Карточка задачи работает с типами:
- `string` — строка
- `double` — число
- `datetime` — дата и время
- `boolean` — да/нет

Метод создаст поле и другого типа из ответа [task.item.userfield.gettypes](./task-item-user-field-get-types.md), но в карточке задачи оно не отобразится. Тип поля после создания изменить нельзя ||
|| **FIELD_NAME***
[`string`](../../data-types.md) | Код пользовательского поля. Метод переводит код в верхний регистр и добавляет префикс `UF_`, если его нет.

Итоговый код с префиксом должен быть длиной от 4 до 50 символов и содержать только латинские буквы, цифры и `_`, например `UF_TASK_CLIENT_REQUEST`. Код должен быть уникальным среди полей задач и после создания не меняется ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний идентификатор ||
|| **LABEL**
[`string`](../../data-types.md) | Название поля по умолчанию. Метод подставляет его во все подписи `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, `LIST_FILTER_LABEL`, `ERROR_MESSAGE`, `HELP_MESSAGE` для языков, где не задано свое значение.

Передавайте строку, на массив метод вернет ошибку `INTERNAL_SERVER_ERROR`. Если `LABEL` не передан, вместо него используется код поля `FIELD_NAME` ||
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
[`integer`](../../data-types.md) | Порядок сортировки поля. По умолчанию — `100` ||
|| **MULTIPLE**
[`string`](../../data-types.md) | Множественное значение. Возможные значения:
- `Y` — множественное
- `N` — единственное

По умолчанию — `N`. Применяется для типов `string`, `double`, `datetime`. Для типа `boolean` всегда используется `N`. После создания поля изменить нельзя ||
|| **MANDATORY**
[`string`](../../data-types.md) | Обязательное значение. Возможные значения:
- `Y` — обязательное
- `N` — необязательное

По умолчанию — `N` ||
|| **SHOW_FILTER**
[`string`](../../data-types.md) | Показывать поле в фильтре списка задач. Возможные значения:
- `Y` — показывать
- `N` — не показывать

По умолчанию — `N` ||
|| **SHOW_IN_LIST**
[`string`](../../data-types.md) | Показывать поле в списке задач. Возможные значения:
- `Y` — показывать
- `N` — не показывать

По умолчанию — `Y` ||
|| **EDIT_IN_LIST**
[`string`](../../data-types.md) | Разрешить пользователю редактировать значение поля. Возможные значения:
- `Y` — разрешить
- `N` — запретить

По умолчанию — `Y` ||
|| **IS_SEARCHABLE**
[`string`](../../data-types.md) | Учитывать значения поля в поиске. Возможные значения:
- `Y` — учитывать
- `N` — не учитывать

По умолчанию — `N` ||
|| **SETTINGS**
[`object`](../../data-types.md) | Дополнительные настройки типа поля [(подробное описание)](#settings) ||
|#

### Параметр EDIT_FORM_LABEL {#edit_form_label}

#|
|| **Название**
`тип` | **Описание** ||
|| **ru**
[`string`](../../data-types.md) | Подпись на русском языке ||
|| **en**
[`string`](../../data-types.md) | Подпись на английском языке ||
|#

Ключи объекта — коды языков портала. Для языков, которые не переданы, метод подставляет значение `LABEL`. Вместо объекта можно передать строку — она станет подписью для всех языков

### Параметр SETTINGS {#settings}

Поля объекта `SETTINGS` зависят от типа `USER_TYPE_ID`.

{% list tabs %}

- string

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`string`](../../data-types.md) | Значение по умолчанию. По умолчанию — пустая строка ||
    || **ROWS**
    [`integer`](../../data-types.md) | Количество строк в поле ввода от `1` до `50`. Если не передано или меньше `1`, используется `1`, значение больше `50` метод заменяет на `50` ||
    |#

- double

    #|
    || **Название**
    `тип` | **Описание** ||
    || **DEFAULT_VALUE**
    [`double`](../../data-types.md) | Значение по умолчанию. По умолчанию не задано ||
    || **PRECISION**
    [`integer`](../../data-types.md) | Количество знаков после запятой. Если не передано или меньше `0`, используется `2` ||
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

        По умолчанию — `NONE`
    2. `VALUE` [`datetime`](../../data-types.md) — значение для типа `FIXED`

    Если передать строку вместо объекта, метод сохранит ее в `VALUE` с типом `NONE`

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
    - `1` — да

    По умолчанию — `0`. Любое число больше `0` сохраняется как `1` ||
    || **DISPLAY**
    [`string`](../../data-types.md) | Вариант отображения значения:
    - `CHECKBOX` — флажок
    - `RADIO` — радиокнопки
    - `DROPDOWN` — выпадающий список

    По умолчанию — `CHECKBOX` ||
    |#

{% endlist %}

Другие ключи настроек, например `SIZE`, `REGEXP`, `MIN_LENGTH`, `MAX_LENGTH`, `USE_SECOND`, метод не принимает: портал заполняет их значениями по умолчанию. Их видно в ответе [task.item.userfield.get](./task-item-user-field-get.md)

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "PARAMS": {
        "USER_TYPE_ID": "string",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "EDIT_FORM_LABEL": {
          "ru": "Запрос клиента",
          "en": "Client request"
        },
        "LABEL": "Запрос клиента",
        "SORT": 220,
        "MULTIPLE": "N",
        "MANDATORY": "Y",
        "SETTINGS": {
          "DEFAULT_VALUE": "Уточнить цель и ожидаемый результат",
          "ROWS": 10
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.item.userfield.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "PARAMS": {
        "USER_TYPE_ID": "string",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "EDIT_FORM_LABEL": {
          "ru": "Запрос клиента",
          "en": "Client request"
        },
        "LABEL": "Запрос клиента",
        "SORT": 220,
        "MULTIPLE": "N",
        "MANDATORY": "Y",
        "SETTINGS": {
          "DEFAULT_VALUE": "Уточнить цель и ожидаемый результат",
          "ROWS": 10
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/task.item.userfield.add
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
        method: 'task.item.userfield.add',
        params: {
          PARAMS: {
            USER_TYPE_ID: 'string',
            FIELD_NAME: 'UF_TASK_CLIENT_REQUEST',
            XML_ID: 'UF_TASK_CLIENT_REQUEST',
            EDIT_FORM_LABEL: {
              ru: 'Запрос клиента',
              en: 'Client request',
            },
            LABEL: 'Запрос клиента',
            SORT: 220,
            MULTIPLE: 'N',
            MANDATORY: 'Y',
            SETTINGS: {
              DEFAULT_VALUE: 'Уточнить цель и ожидаемый результат',
              ROWS: 10,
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
      async function addTaskUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'task.item.userfield.add',
            params: {
              PARAMS: {
                USER_TYPE_ID: 'string',
                FIELD_NAME: 'UF_TASK_CLIENT_REQUEST',
                XML_ID: 'UF_TASK_CLIENT_REQUEST',
                EDIT_FORM_LABEL: {
                  ru: 'Запрос клиента',
                  en: 'Client request',
                },
                LABEL: 'Запрос клиента',
                SORT: 220,
                MULTIPLE: 'N',
                MANDATORY: 'Y',
                SETTINGS: {
                  DEFAULT_VALUE: 'Уточнить цель и ожидаемый результат',
                  ROWS: 10,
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
          console.info('Created user field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTaskUserField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    params = {
        "USER_TYPE_ID": "string",
        "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
        "XML_ID": "UF_TASK_CLIENT_REQUEST",
        "EDIT_FORM_LABEL": {
            "ru": "Запрос клиента",
            "en": "Client request",
        },
        "LABEL": "Запрос клиента",
        "SORT": 220,
        "MULTIPLE": "N",
        "MANDATORY": "Y",
        "SETTINGS": {
            "DEFAULT_VALUE": "Уточнить цель и ожидаемый результат",
            "ROWS": 10,
        },
    }

    try:
        bitrix_response = client.task.item.userfield.add(
            params=params,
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
                'task.item.userfield.add',
                [
                    'PARAMS' => [
                        'USER_TYPE_ID' => 'string',
                        'FIELD_NAME' => 'UF_TASK_CLIENT_REQUEST',
                        'XML_ID' => 'UF_TASK_CLIENT_REQUEST',
                        'EDIT_FORM_LABEL' => [
                            'ru' => 'Запрос клиента',
                            'en' => 'Client request'
                        ],
                        'LABEL' => 'Запрос клиента',
                        'SORT' => 220,
                        'MULTIPLE' => 'N',
                        'MANDATORY' => 'Y',
                        'SETTINGS' => [
                            'DEFAULT_VALUE' => 'Уточнить цель и ожидаемый результат',
                            'ROWS' => 10
                        ]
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
        'task.item.userfield.add',
        {
            PARAMS: {
                USER_TYPE_ID: 'string',
                FIELD_NAME: 'UF_TASK_CLIENT_REQUEST',
                XML_ID: 'UF_TASK_CLIENT_REQUEST',
                LABEL: 'Запрос клиента',
                EDIT_FORM_LABEL: {
                    ru: 'Запрос клиента',
                    en: 'Client request'
                },
                SORT: 220,
                MULTIPLE: 'N',
                MANDATORY: 'Y',
                SETTINGS: {
                    DEFAULT_VALUE: 'Уточнить цель и ожидаемый результат',
                    ROWS: 10
                }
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
        'task.item.userfield.add',
        [
            'PARAMS' => [
                'USER_TYPE_ID' => 'string',
                'FIELD_NAME' => 'UF_TASK_CLIENT_REQUEST',
                'XML_ID' => 'UF_TASK_CLIENT_REQUEST',
                'EDIT_FORM_LABEL' => [
                    'ru' => 'Запрос клиента',
                    'en' => 'Client request'
                ],
                'LABEL' => 'Запрос клиента',
                'SORT' => 220,
                'MULTIPLE' => 'N',
                'MANDATORY' => 'Y',
                'SETTINGS' => [
                    'DEFAULT_VALUE' => 'Уточнить цель и ожидаемый результат',
                    'ROWS' => 10
                ]
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "task.item.userfield.add", b24.Params{
    	"PARAMS": b24.Params{
    		"USER_TYPE_ID": "string",
    		"FIELD_NAME":   "UF_TASK_CLIENT_REQUEST",
    		"XML_ID":       "UF_TASK_CLIENT_REQUEST",
    		"EDIT_FORM_LABEL": b24.Params{
    			"ru": "Запрос клиента",
    			"en": "Client request",
    		},
    		"LABEL":     "Запрос клиента",
    		"SORT":      220,
    		"MULTIPLE":  "N",
    		"MANDATORY": "Y",
    		"SETTINGS": b24.Params{
    			"DEFAULT_VALUE": "Уточнить цель и ожидаемый результат",
    			"ROWS":          10,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("task.item.userfield.add: %w", err)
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
        "PARAMS": {
            "USER_TYPE_ID": "string",
            "FIELD_NAME": "UF_TASK_CLIENT_REQUEST",
            "XML_ID": "UF_TASK_CLIENT_REQUEST",
            "EDIT_FORM_LABEL": {"ru": "Запрос клиента", "en": "Client request"},
            "LABEL": "Запрос клиента",
            "SORT": 220,
            "MULTIPLE": "N",
            "MANDATORY": "Y",
            "SETTINGS": {
                "DEFAULT_VALUE": "Уточнить цель и ожидаемый результат",
                "ROWS": 10
            }
        }
    });
    let result: Value = client.call_json("task.item.userfield.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 1325,
    "time": {
        "start": 1772711476,
        "finish": 1772711476.284127,
        "duration": 0.28412699699401855,
        "processing": 0,
        "date_start": "2026-03-05T14:51:16+03:00",
        "date_finish": "2026-03-05T14:51:16+03:00",
        "operating_reset_at": 1772712076,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного пользовательского поля ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "The 'USER_TYPE_ID' field is not found.<br>"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CORE` | The 'USER_TYPE_ID' field is not found.<br> | Не передан параметр `USER_TYPE_ID` или передано пустое значение ||
|| `400` | `ERROR_CORE` | Указан неверный пользовательский тип.<br><br> | В параметре `USER_TYPE_ID` указан неверный или несуществующий тип пользовательского поля ||
|| `400` | `ERROR_CORE` | The 'FIELD_NAME' field is not found.<br> | Не передан параметр `FIELD_NAME` или передано пустое значение ||
|| `400` | `ERROR_CORE` | Имя поля содержит недопустимые символы. Допустимыми являются: A-Z, 0-9 и _.<br><br> | В `FIELD_NAME` есть символы, кроме латинских букв, цифр и `_` ||
|| `400` | `ERROR_CORE` | Поле UF_TASK_CLIENT_REQUEST для объекта TASKS_TASK уже существует.<br><br> | В параметре `FIELD_NAME` указано название пользовательского поля, которое уже есть в системе ||
|| `400` | `ERROR_CORE` | Access denied.<br> | Недостаточно прав для создания пользовательского поля: метод доступен только администратору ||
|| `400` | `ERROR_CORE` | Action not allowed<br> | На тарифе Битрикс24 нет пользовательских полей в задачах ||
|| `500` | `INTERNAL_SERVER_ERROR` | Internal server error | В параметре `LABEL` передан массив вместо строки ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./task-item-user-field-update.md)
- [{#T}](./task-item-user-field-get.md)
- [{#T}](./task-item-user-field-get-list.md)
- [{#T}](./task-item-user-field-delete.md)
- [{#T}](./task-item-user-field-get-types.md)
- [{#T}](./task-item-user-field-get-fields.md)
