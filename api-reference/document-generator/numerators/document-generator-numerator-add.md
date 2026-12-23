# Добавить нумератор documentgenerator.numerator.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

Метод `documentgenerator.numerator.add` создает нумератор документов.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Набор параметров нумератора [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Название нумератора ||
|| **template***
[`string`](../../data-types.md) | Шаблон номера с плейсхолдером `{NUMBER}`.

Плейсхолдер `{NUMBER}` нужно указывать в фигурных скобках. При генерации документа плейсхолдер заменяется на следующее значение счетчика по настройкам `settings`.

Примеры шаблонов:
- `{NUMBER}` → `1000`
- `INV-{NUMBER}` → `INV-1000`
- `DG/{NUMBER}/2026` → `DG/1000/2026` 
||
|| **settings**
[`object`](../../data-types.md) | Настройки генераторов нумератора [(подробное описание)](#fields-settings) ||
|#

#### Параметр settings {#fields-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../data-types.md) | Настройки последовательной нумерации [(подробное описание)](#fields-settings-sequent) ||
|#

#### Параметры Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#fields-settings-sequent}

#|
|| **Название**
`тип` | **Описание** ||
|| **start**
[`integer`](../../data-types.md) | Начальное значение счетчика.

По умолчанию `1` ||
|| **step**
[`integer`](../../data-types.md) | Шаг увеличения счетчика.

По умолчанию `1` ||
|| **length**
[`integer`](../../data-types.md) | Минимальная длина номера.

По умолчанию `0` ||
|| **padString**
[`string`](../../data-types.md) | Символ добивки слева при `length > 0`.

По умолчанию `0` ||
|| **periodicBy**
[`string`](../../data-types.md) | Период сброса счетчика:
- `''` — без сброса
- `day` — ежедневно
- `month` — ежемесячно
- `year` — ежегодно

По умолчанию периодический сброс выключен ||
|| **timezone**
[`string`](../../data-types.md) | Идентификатор часового пояса для периодического сброса, например `Europe/Moscow` ||
|| **isDirectNumeration**
[`boolean`](../../data-types.md) | Признак прямой нумерации.

Возможные значения:
- `false` — выключена
- `true` — включена

По умолчанию `false` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример создания нумератора:
- название — `REST Invoice Numerator`
- шаблон — `INV-{NUMBER}`
- стартовое значение — `1000`
- шаг — `5`
- минимальная длина номера — `8`
- символ добивки — `0`
- сброс номера — ежегодно `year`
- часовой пояс — `Europe/Moscow`
- прямая нумерация — `0`

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "fields": {
        "name": "REST Invoice Numerator",
        "template": "INV-{NUMBER}",
        "settings": {
          "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
            "start": 1000,
            "step": 5,
            "length": 8,
            "padString": "0",
            "periodicBy": "year",
            "timezone": "Europe/Moscow",
            "isDirectNumeration": false
          }
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.numerator.add
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "fields": {
        "name": "REST Invoice Numerator",
        "template": "INV-{NUMBER}",
        "settings": {
          "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
            "start": 1000,
            "step": 5,
            "length": 8,
            "padString": "0",
            "periodicBy": "year",
            "timezone": "Europe/Moscow",
            "isDirectNumeration": false
          }
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.numerator.add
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
        method: 'documentgenerator.numerator.add',
        params: {
          fields: {
            name: 'REST Invoice Numerator',
            template: 'INV-{NUMBER}',
            settings: {
              Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                start: 1000,
                step: 5,
                length: 8,
                padString: '0',
                periodicBy: 'year',
                timezone: 'Europe/Moscow',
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
        console.info(result.numerator.id, result.numerator.name, result.numerator.template)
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
            method: 'documentgenerator.numerator.add',
            params: {
              fields: {
                name: 'REST Invoice Numerator',
                template: 'INV-{NUMBER}',
                settings: {
                  Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                    start: 1000,
                    step: 5,
                    length: 8,
                    padString: '0',
                    periodicBy: 'year',
                    timezone: 'Europe/Moscow',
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
          console.info(result.numerator.id, result.numerator.name, result.numerator.template)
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
      bitrix_response = client.documentgenerator.numerator.add(
          fields={
              "name": "REST Invoice Numerator",
              "template": "INV-{NUMBER}",
              "settings": {
                  "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                      "start": 1000,
                      "step": 5,
                      "length": 8,
                      "padString": "0",
                      "periodicBy": "",
                      "timezone": "Europe/Moscow",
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
      $response = $b24Service->core->call(
          'documentgenerator.numerator.add',
          [
              'fields' => [
                  'name' => 'REST Invoice Numerator',
                  'template' => 'INV-{NUMBER}',
                  'settings' => [
                      'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                          'start' => 1000,
                          'step' => 5,
                          'length' => 8,
                          'padString' => '0',
                          'periodicBy' => 'year',
                          'timezone' => 'Europe/Moscow',
                          'isDirectNumeration' => false,
                      ],
                  ],
              ],
          ]
      );

      $result = $response->getResponseData()->getResult();
      print_r($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.numerator.add',
      {
          fields: {
              name: 'REST Invoice Numerator',
              template: 'INV-{NUMBER}',
              settings: {
                  Bitrix_Main_Numerator_Generator_SequentNumberGenerator: {
                      start: 1000,
                      step: 5,
                      length: 8,
                      padString: '0',
                      periodicBy: 'year',
                      timezone: 'Europe/Moscow',
                      isDirectNumeration: false
                  }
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
      'documentgenerator.numerator.add',
      [
          'fields' => [
              'name' => 'REST Invoice Numerator',
              'template' => 'INV-{NUMBER}',
              'settings' => [
                  'Bitrix_Main_Numerator_Generator_SequentNumberGenerator' => [
                      'start' => 1000,
                      'step' => 5,
                      'length' => 8,
                      'padString' => '0',
                      'periodicBy' => 'year',
                      'timezone' => 'Europe/Moscow',
                      'isDirectNumeration' => false,
                  ],
              ],
          ],
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "documentgenerator.numerator.add", b24.Params{
    	"fields": b24.Params{
    		"name":     "REST Invoice Numerator",
    		"template": "INV-{NUMBER}",
    		"settings": b24.Params{
    			"Bitrix_Main_Numerator_Generator_SequentNumberGenerator": b24.Params{
    				"start":              1000,
    				"step":               5,
    				"length":             8,
    				"padString":          "0",
    				"periodicBy":         "year",
    				"timezone":           "Europe/Moscow",
                    "isDirectNumeration": false,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.numerator.add: %w", err)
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
            "name": "REST Invoice Numerator",
            "template": "INV-{NUMBER}",
            "settings": {
                "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                    "start": 1000,
                    "step": 5,
                    "length": 8,
                    "padString": "0",
                    "periodicBy": "year",
                    "timezone": "Europe/Moscow",
                    "isDirectNumeration": false
                }
            }
        }
    });
    let result: Value = client.call_json("documentgenerator.numerator.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "numerator": {
            "name": "REST Invoice Numerator",
            "template": "INV-{NUMBER}",
            "id": 55,
            "code": null,
            "settings": {
                "Bitrix_Main_Numerator_Generator_SequentNumberGenerator": {
                    "start": 1000,
                    "step": 5,
                    "length": 8,
                    "padString": "0",
                    "periodicBy": "year",
                    "timezone": "Europe/Moscow",
                    "isDirectNumeration": false
                }
            }
        }
    },
    "time": {
        "start": 1774360939,
        "finish": 1774360939.968711,
        "duration": 0.9687108993530273,
        "processing": 0,
        "date_start": "2026-03-24T17:02:19+03:00",
        "date_finish": "2026-03-24T17:02:19+03:00",
        "operating_reset_at": 1774361539,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **numerator**
[`object`](../../data-types.md) | Созданный нумератор [(подробное описание)](#result-numerator) ||
|#

#### Объект numerator {#result-numerator}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор нумератора ||
|| **name**
[`string`](../../data-types.md) | Название нумератора ||
|| **template**
[`string`](../../data-types.md) | Шаблон номера ||
|| **code**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Символьный код нумератора. Для нумератора, созданного методом, возвращается `null` ||
|| **settings**
[`object`](../../data-types.md) | Настройки генераторов нумератора [(подробное описание)](#result-numerator-settings) ||
|#

#### Объект settings {#result-numerator-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **Bitrix_Main_Numerator_Generator_SequentNumberGenerator**
[`object`](../../data-types.md) | Настройки последовательной нумерации [(подробное описание)](#result-numerator-settings-sequent) ||
|#

#### Объект Bitrix_Main_Numerator_Generator_SequentNumberGenerator {#result-numerator-settings-sequent}

#|
|| **Название**
`тип` | **Описание** ||
|| **start**
[`integer`](../../data-types.md) | Начальное значение счетчика ||
|| **step**
[`integer`](../../data-types.md) | Шаг увеличения счетчика ||
|| **length**
[`integer`](../../data-types.md) | Минимальная длина номера ||
|| **padString**
[`string`](../../data-types.md) | Символ добивки слева при `length > 0` ||
|| **periodicBy**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Период сброса счетчика. Возвращается `null`, если периодический сброс выключен ||
|| **timezone**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Идентификатор часового пояса для периодического сброса. Возвращается `null`, если часовой пояс не задан ||
|| **isDirectNumeration**
[`boolean`](../../data-types.md) | Признак прямой нумерации ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Empty required fields: name, template"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `0` | Empty required fields: name, template | Не переданы обязательные поля `name` и `template` внутри `fields` ||
|| `400` | `0` | You do not have permissions to modify templates | Недостаточно прав на изменение шаблонов генератора документов ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./document-generator-numerator-update.md)
- [{#T}](./document-generator-numerator-get.md)
- [{#T}](./document-generator-numerator-list.md)
- [{#T}](./document-generator-numerator-delete.md)
