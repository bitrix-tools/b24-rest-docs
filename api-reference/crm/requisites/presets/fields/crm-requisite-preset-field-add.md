# Добавить настраиваемое поле в шаблон реквизитов crm.requisite.preset.field.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на добавление и контактов, и компаний

Метод `crm.requisite.preset.field.add` добавляет настраиваемое поле в шаблон реквизитов.

Прежде чем добавить пользовательское поле `UF_...` в шаблон, его нужно создать при помощи метода [crm.requisite.userfield.add](../../user-fields/crm-requisite-userfield-add.md) или убедиться, что оно существует.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **[preset](#preset)***
[`object`](../../../../data-types.md) | Объект, содержащий значение идентификатора шаблона, в который добавляется настраиваемое поле (например, `{"ID": 27}`) ||
|| **[fields](#fields)***
[`object`](../../../../data-types.md) | Набор полей — объект вида `{"поле": "значение"[, ...]}` для добавления настраиваемого поля шаблона ||
|#

### Параметр preset {#preset}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`integer`](../../../../data-types.md) | Идентификатор шаблона реквизитов. Положительное целое число.

Идентификаторы шаблонов можно получить с помощью метода [crm.requisite.preset.list](../crm-requisite-preset-list.md) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
||  **Название**
`тип` | **Описание** ||
|| **FIELD_NAME***
[`string`](../../../../data-types.md) | Код предустановленного или пользовательского поля. Доступные для этого шаблона значения возвращает метод [crm.requisite.preset.field.availabletoadd](./crm-requisite-preset-field-available-to-add.md) ||
|| **FIELD_TITLE**
[`string`](../../../../data-types.md) | Альтернативное название поля для реквизита. По умолчанию — пустая строка. Если альтернативное название совпадает со стандартным названием поля, при сохранении метод запишет пустую строку.

Альтернативное название отображается в различных формах для заполнения реквизитов. В зависимости от конкретной формы альтернативное название может использоваться или нет
||
|| **SORT**
[`integer`](../../../../data-types.md) | Сортировка. Порядок в списке полей шаблона. По умолчанию — `500` ||
|| **IN_SHORT_LIST**
[`char`](../../../../data-types.md) | Показывать в кратком списке. Устаревшее поле, сейчас не используется. Оставлено для обратной совместимости. Может принимать значения `Y` или `N`. По умолчанию — `N` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"preset":{"ID":27},"fields":{"FIELD_NAME":"RQ_NAME","FIELD_TITLE":"TEST","IN_SHORT_LIST":"N","SORT":580}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.preset.field.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"preset":{"ID":27},"fields":{"FIELD_NAME":"RQ_NAME","FIELD_TITLE":"TEST","IN_SHORT_LIST":"N","SORT":580},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.preset.field.add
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
        method: 'crm.requisite.preset.field.add',
        params: {
          preset: {
            ID: 27, // Template ID
          },
          fields: {
            FIELD_NAME: 'RQ_NAME',
            FIELD_TITLE: 'TEST',
            IN_SHORT_LIST: 'N',
            SORT: 580,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added field ID:', result)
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
      async function addPresetField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.preset.field.add',
            params: {
              preset: {
                ID: 27, // Template ID
              },
              fields: {
                FIELD_NAME: 'RQ_NAME',
                FIELD_TITLE: 'TEST',
                IN_SHORT_LIST: 'N',
                SORT: 580,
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
          console.info('Added field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPresetField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.preset.field.add(
            preset={
                "ID": 27,
            },
            fields={
                "FIELD_NAME": "RQ_NAME",
                "FIELD_TITLE": "TEST",
                "IN_SHORT_LIST": "N",
                "SORT": 580,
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
                'crm.requisite.preset.field.add',
                [
                    'preset' => [
                        'ID' => 27, // Идентификатор шаблона
                    ],
                    'fields' => [ // Объект с описанием настраиваемого поля
                        'FIELD_NAME'    => 'RQ_NAME',
                        'FIELD_TITLE'   => 'TEST',
                        'IN_SHORT_LIST' => 'N',
                        'SORT'          => 580,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'В шаблон добавлено настраиваемое поле с ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Ошибка при добавлении настраиваемого поля: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.preset.field.add",
        {
            preset:
            {
                "ID": 27    // Идентификатор шаблона
            },
            fields:        // Объект с описанием настраиваемого поля
            {
                "FIELD_NAME": "RQ_NAME",
                "FIELD_TITLE": "TEST",
                "IN_SHORT_LIST": "N",
                "SORT": 580
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("В шаблон добавлено настраиваемое поле с ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.preset.field.add',
        [
            'preset' => ['ID' => 27],
            'fields' => [
                'FIELD_NAME' => 'RQ_NAME',
                'FIELD_TITLE' => 'TEST',
                'IN_SHORT_LIST' => 'N',
                'SORT' => 580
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
    res, err := client.Core().Call(ctx, "crm.requisite.preset.field.add", b24.Params{
    	"preset": b24.Params{
    		"ID": 27,
    	},
    	"fields": b24.Params{
    		"FIELD_NAME":    "RQ_NAME",
    		"FIELD_TITLE":   "TEST",
    		"IN_SHORT_LIST": "N",
    		"SORT":          580,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.preset.field.add: %w", err)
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
        "preset": {"ID": 27},
        "fields": {
            "FIELD_NAME": "RQ_NAME",
            "FIELD_TITLE": "TEST",
            "IN_SHORT_LIST": "N",
            "SORT": 580
        }
    });
    let result: Value = client.call_json("crm.requisite.preset.field.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 3,
    "time": {
        "start": 1716811635.108203,
        "finish": 1716811635.503093,
        "duration": 0.39489006996154785,
        "processing": 0.043524980545043945,
        "date_start": "2024-05-27T14:07:15+02:00",
        "date_finish": "2024-05-27T14:07:15+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../../../data-types.md) | Идентификатор добавленного поля ||
|| **time**
[`time`](../../../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The field 'RQ_NAME' can not be added."
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Parameter 'PRESET' is not specified or incorrect.` | Значение параметра `preset` не является объектом ||
|| `400` | Пустое значение | `PRESET[ID] is not defined or invalid.` | Параметр `preset` не передан, в нем нет `ID` или `preset.ID` не является положительным целым числом ||
|| `400` | Пустое значение | `FIELD_NAME is not specified.` | Не передан код поля ||
|| `400` | Пустое значение | `The field 'RQ_NAME' can not be added.` | Поле уже есть в шаблоне или недоступно для страны шаблона ||
|| `400` | Пустое значение | `The Preset with ID '27' is not found` | Шаблон не найден ||
|| `400` | Пустое значение | `Access denied.` | Нет права на добавление контактов и компаний ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-preset-field-update.md)
- [{#T}](./crm-requisite-preset-field-available-to-add.md)
- [{#T}](./crm-requisite-preset-field-get.md)
- [{#T}](./crm-requisite-preset-field-list.md)
- [{#T}](./crm-requisite-preset-field-delete.md)
- [{#T}](./crm-requisite-preset-field-fields.md)
- [{#T}](./index.md)