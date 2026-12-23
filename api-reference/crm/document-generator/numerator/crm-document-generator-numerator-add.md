# Добавить новый нумератор crm.documentgenerator.numerator.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом "изменения" шаблонов генератора документов

Метод `crm.documentgenerator.numerator.add` создает новый нумератор.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Объект с параметрами нумератора формата:

```json
{
    "field_1": "value_1",
    "field_2": "value_2",
    "...": "..."
}
```

где:
- `field_n` — название поля
- `value_n` — значение поля

Список полей — [ниже](#parameter-fields) ||
|#

### Параметр fields {#parameter-fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../data-types.md) | Название нумератора ||
|| **template***
[`string`](../../../data-types.md) | Шаблон номера, например `{NUMBER}` ||
|| **settings**
[`object`](../../../data-types.md) | Настройки генераторов. Описание параметров — [ниже](#parameter-settings). ||
|#

### Параметр settings {#parameter-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../../data-types.md) | Настройки последовательной нумерации. Описание параметров — [ниже](#parameter-sequent-settings) ||
|#

#### Параметры Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#parameter-sequent-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **start**
[`integer`](../../../data-types.md) | Начальное значение счетчика. По умолчанию `1` ||
|| **step**
[`integer`](../../../data-types.md) | Шаг увеличения счетчика. По умолчанию `1` ||
|| **length**
[`integer`](../../../data-types.md) | Минимальная длина номера. По умолчанию `0` ||
|| **padString**
[`string`](../../../data-types.md) | Символ добивки слева при `length > 0`. По умолчанию `'0'` ||
|| **periodicBy**
[`string`](../../../data-types.md) | Период сброса счетчика:
- `''` — без сброса
- `day` — ежедневно
- `month` — ежемесячно
- `year` — ежегодно ||
|| **timezone**
[`string`](../../../data-types.md) | Идентификатор часового пояса для периодического сброса, например `Europe/Moscow` ||
|| **isDirectNumeration**
[`boolean`](../../../data-types.md) | Признак прямой нумерации. По умолчанию `false` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Пример создания нумератора:
- название — `Нумератор из REST`
- шаблон — `{NUMBER}`
- стартовая нумерация — с `1`, шаг `1`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Нумератор из REST","template":"{NUMBER}","settings":{"Bitrix_Main_Numerator_Generator_SequentNumberGenerator":{"start":1,"step":1,"length":6,"padString":"0","periodicBy":"","timezone":"","isDirectNumeration":false}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.numerator.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Нумератор из REST","template":"{NUMBER}","settings":{"Bitrix_Main_Numerator_Generator_SequentNumberGenerator":{"start":1,"step":1,"length":6,"padString":"0","periodicBy":"","timezone":"","isDirectNumeration":false}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.numerator.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NumeratorAddResult = {
      numerator: {
        id: number
        name: string
        template: string
        code: string | null
        settings: {
          Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
            start: number
            step: number
            length: number
            padString: string
            periodicBy: string | null
            timezone: string | null
            isDirectNumeration: boolean
          }
        }
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<NumeratorAddResult>({
        method: 'crm.documentgenerator.numerator.add',
        params: {
          fields: {
            name: 'Numerator from REST',
            template: '{NUMBER}',
            settings: {
              Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                start: 1,
                step: 1,
                length: 6,
                padString: '0',
                periodicBy: '',
                timezone: '',
                isDirectNumeration: false,
              },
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
        console.info('New numerator created:', result.numerator.id, result.numerator.name)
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
      async function addNumerator() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.numerator.add',
            params: {
              fields: {
                name: 'Numerator from REST',
                template: '{NUMBER}',
                settings: {
                  Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                    start: 1,
                    step: 1,
                    length: 6,
                    padString: '0',
                    periodicBy: '',
                    timezone: '',
                    isDirectNumeration: false,
                  },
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
          console.info('New numerator created:', result.numerator.id, result.numerator.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addNumerator)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.numerator.add(
            fields={
                "name": "Нумератор из REST",
                "template": "{NUMBER}",
                "settings": {
                    "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                        "start": 1,
                        "step": 1,
                        "length": 6,
                        "padString": "0",
                        "periodicBy": "",
                        "timezone": "",
                        "isDirectNumeration": False,
                    },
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
                'crm.documentgenerator.numerator.add',
                [
                    'fields' => [
                        'name' => 'Нумератор из REST',
                        'template' => '{NUMBER}',
                        'settings' => [
                            'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                                'start' => 1,
                                'step' => 1,
                                'length' => 6,
                                'padString' => '0',
                                'periodicBy' => '',
                                'timezone' => '',
                                'isDirectNumeration' => false,
                            ],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding numerator: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.numerator.add',
        {
            fields: {
                name: 'Нумератор из REST',
                template: '{NUMBER}',
                settings: {
                    Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                        start: 1,
                        step: 1,
                        length: 6,
                        padString: '0',
                        periodicBy: '',
                        timezone: '',
                        isDirectNumeration: false,
                    },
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
        'crm.documentgenerator.numerator.add',
        [
            'fields' => [
                'name' => 'Нумератор из REST',
                'template' => '{NUMBER}',
                'settings' => [
                    'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                        'start' => 1,
                        'step' => 1,
                        'length' => 6,
                        'padString' => '0',
                        'periodicBy' => '',
                        'timezone' => '',
                        'isDirectNumeration' => false,
                    ],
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
    res, err := client.Core().Call(ctx, "crm.documentgenerator.numerator.add", b24.Params{
    	"fields": b24.Params{
    		"name":     "Нумератор из REST",
    		"template": "{NUMBER}",
    		"settings": b24.Params{
    			"Bitrix_Main_Numerator_Generator_SequentNumberGenerator": b24.Params{
    				"start":              1,
    				"step":               1,
    				"length":             6,
    				"padString":          "0",
    				"periodicBy":         "",
    				"timezone":           "",
    				"isDirectNumeration": false,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.numerator.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "numerator".
    raw, ok := b24.Unwrap(res.Result, "numerator")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа numerator")
    }

    var item struct {
    	Name     string `json:"name"`
    	Template string `json:"template"`
    	ID       b24.ID `json:"id"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Name, item.Template)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Нумератор из REST",
            "template": "{NUMBER}",
            "settings": {
                "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                    "start": 1,
                    "step": 1,
                    "length": 6,
                    "padString": "0",
                    "periodicBy": "",
                    "timezone": "",
                    "isDirectNumeration": false
                }
            }
        }
    });
    let result: Value = client.call_json("crm.documentgenerator.numerator.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "numerator": {
            "name": "Нумератор из REST",
            "template": "{NUMBER}",
            "id": 45,
            "code": null,
            "settings": {
                "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                    "start": 1,
                    "step": 1,
                    "length": 0,
                    "padString": "0",
                    "periodicBy": null,
                    "timezone": null,
                    "isDirectNumeration": false
                }
            }
        }
    },
    "time": {
        "start": 1773734957,
        "finish": 1773734957.389446,
        "duration": 0.3894460201263428,
        "processing": 0,
        "date_start": "2026-03-17T11:09:17+03:00",
        "date_finish": "2026-03-17T11:09:17+03:00",
        "operating_reset_at": 1773735557,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит объект [`numerator`](#numerator) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип numerator {#numerator}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор нумератора ||
|| **name**
[`string`](../../../data-types.md) | Название нумератора ||
|| **template**
[`string`](../../../data-types.md) | Шаблон номера ||
|| **code**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | Символьный код нумератора. Возвращается `null`, если код не задан ||
|| **settings**
[`object`](../../../data-types.md) | Сохраненные настройки последовательной нумерации типа [`settings`](#settings) ||
|#

#### Тип settings {#settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../../data-types.md) | Настройки генератора последовательных номеров [(подробное описание)](#sequent-number-generator) ||
|#

#### Тип Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#sequent-number-generator}

#|
|| **Название**
`тип` | **Описание** ||
|| **start**
[`integer`](../../../data-types.md) | Начальное значение счетчика ||
|| **step**
[`integer`](../../../data-types.md) | Шаг увеличения счетчика ||
|| **length**
[`integer`](../../../data-types.md) | Минимальная длина номера ||
|| **padString**
[`string`](../../../data-types.md) | Символ добивки слева ||
|| **periodicBy**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | Период сброса счетчика: `day`, `month`, `year` или `null`, если сброс выключен ||
|| **timezone**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | Идентификатор часового пояса для периодического сброса. Возвращается `null`, если часовой пояс не задан ||
|| **isDirectNumeration**
[`boolean`](../../../data-types.md) | Признак прямой нумерации ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Empty required fields: template"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `100` | `Could not find value for parameter {fields}` | Не передан обязательный параметр `fields` ||
|| `100` | Invalid value {...} to match with parameter {fields}. Should be value of type array. | Параметр `fields` передан не как массив/объект ||
|| `0` | `Empty required fields: ...` | Не переданы обязательные поля ||
|| `Пустое значение` | `You do not have permissions to modify templates` | Недостаточно прав для изменения шаблонов генератора документов ||
|| `Пустое значение` | `Module documentgenerator is not installed` | Модуль `documentgenerator` недоступен ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-document-generator-numerator-update.md)
- [{#T}](./crm-document-generator-numerator-get.md)
- [{#T}](./crm-document-generator-numerator-list.md)
- [{#T}](./crm-document-generator-numerator-delete.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)

