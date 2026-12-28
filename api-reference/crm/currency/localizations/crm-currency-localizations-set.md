# Установить локализации для валюты crm.currency.localizations.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Разрешить изменять настройки» в CRM

Метод `crm.currency.localizations.set` изменяет локализации валюты для переданных языков и добавляет их, если для языка локализации еще нет.

{% note warning %}

Метод не проверяет, есть ли валюта с переданным кодом, и может создать локализацию для несуществующей валюты. Берите код из ответа метода [crm.currency.list](../crm-currency-list.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
||  **Название** /
`тип`| **Описание** ||
|| **id***
[`string`](../../../data-types.md) | Идентификатор валюты.

Соответствует стандарту ISO 4217. Регистр не важен: `usd` и `USD` обозначают одну валюту.

Идентификатор можно получить методом [crm.currency.list](../crm-currency-list.md)
 ||
|| **localizations***
[`object`](../../../data-types.md) | Параметры локализации валюты.
Объект в формате `{"lang_1": "value_1", ... "lang_N": "value_N"}`, где `lang_N` — код языка, для которого нужно добавить или изменить локализацию, а `value` — объект типа [crm_currency_localization](../../data-types.md#crm_currency_localization).

Код языка передается в нижнем регистре, например `ru` или `en`. Языки с кодом, которого нет в Битрикс24, например `RU` или `zz`, метод пропускает без ошибки. Неизвестные поля в объекте локализации игнорируются.

Чтобы добавить локализацию для нового языка, передайте `FORMAT_STRING`, остальные поля получат значения по умолчанию. В существующей локализации меняются только переданные поля.

Локализации языков, которых нет в объекте, не изменяются
  ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"CLF","localizations":{"en":{"FULL_NAME":"Unidad de Fomento","FORMAT_STRING":"CLF #","DEC_POINT":".","THOUSANDS_VARIANT":"C","DECIMALS":4},"ru":{"FULL_NAME":"Единица развития","FORMAT_STRING":"# CLF","DEC_POINT":".","THOUSANDS_VARIANT":"B","DECIMALS":4}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.currency.localizations.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"CLF","localizations":{"en":{"FULL_NAME":"Unidad de Fomento","FORMAT_STRING":"CLF #","DEC_POINT":".","THOUSANDS_VARIANT":"C","DECIMALS":4},"ru":{"FULL_NAME":"Единица развития","FORMAT_STRING":"# CLF","DEC_POINT":".","THOUSANDS_VARIANT":"B","DECIMALS":4}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.currency.localizations.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.currency.localizations.set',
        params: {
          id: 'CLF',
          localizations: {
            en: {
              FULL_NAME: 'Unidad de Fomento',
              FORMAT_STRING: 'CLF #',
              DEC_POINT: '.',
              THOUSANDS_VARIANT: 'C',
              DECIMALS: 4,
            },
            ru: {
              FULL_NAME: 'Единица развития',
              FORMAT_STRING: '# CLF',
              DEC_POINT: '.',
              THOUSANDS_VARIANT: 'B',
              DECIMALS: 4,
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
        console.info('Localizations set:', result)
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
      async function setCurrencyLocalizations() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.currency.localizations.set',
            params: {
              id: 'CLF',
              localizations: {
                en: {
                  FULL_NAME: 'Unidad de Fomento',
                  FORMAT_STRING: 'CLF #',
                  DEC_POINT: '.',
                  THOUSANDS_VARIANT: 'C',
                  DECIMALS: 4,
                },
                ru: {
                  FULL_NAME: 'Единица развития',
                  FORMAT_STRING: '# CLF',
                  DEC_POINT: '.',
                  THOUSANDS_VARIANT: 'B',
                  DECIMALS: 4,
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
          console.info('Localizations set:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setCurrencyLocalizations)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.currency.localizations.set(
            bitrix_id="CLF",
            localizations={
                "en": {
                    "FULL_NAME": "Unidad de Fomento",
                    "FORMAT_STRING": "CLF #",
                    "DEC_POINT": ".",
                    "THOUSANDS_VARIANT": "C",
                    "DECIMALS": 4,
                },
                "ru": {
                    "FULL_NAME": "Единица развития",
                    "FORMAT_STRING": "# CLF",
                    "DEC_POINT": ".",
                    "THOUSANDS_VARIANT": "B",
                    "DECIMALS": 4,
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
                'crm.currency.localizations.set',
                [
                    'id' => 'CLF',
                    'localizations' => [
                        'en' => [
                            'FULL_NAME'        => 'Unidad de Fomento',
                            'FORMAT_STRING'    => 'CLF #',
                            'DEC_POINT'        => '.',
                            'THOUSANDS_VARIANT' => 'C',
                            'DECIMALS'         => 4,
                        ],
                        'ru' => [
                            'FULL_NAME'        => 'Единица развития',
                            'FORMAT_STRING'    => '# CLF',
                            'DEC_POINT'        => '.',
                            'THOUSANDS_VARIANT' => 'B',
                            'DECIMALS'         => 4,
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting currency localizations: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.currency.localizations.set",
        {
            id: 'CLF',
            localizations: {
                en: {
                    FULL_NAME: 'Unidad de Fomento',
                    FORMAT_STRING: 'CLF #',
                    DEC_POINT: '.',
                    THOUSANDS_VARIANT: 'C',
                    DECIMALS: 4,
                },
                ru: {
                    FULL_NAME: 'Единица развития',
                    FORMAT_STRING: '# CLF',
                    DEC_POINT: '.',
                    THOUSANDS_VARIANT: 'B',
                    DECIMALS: 4,
                }
            }
        },
    )
    .then(
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result);
            }
        },
        function(error)
        {
            console.info(error);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.currency.localizations.set',
        [
            'id' => 'CLF',
            'localizations' => [
                'en' => [
                    'FULL_NAME' => 'Unidad de Fomento',
                    'FORMAT_STRING' => 'CLF #',
                    'DEC_POINT' => '.',
                    'THOUSANDS_VARIANT' => 'C',
                    'DECIMALS' => 4,
                ],
                'ru' => [
                    'FULL_NAME' => 'Единица развития',
                    'FORMAT_STRING' => '# CLF',
                    'DEC_POINT' => '.',
                    'THOUSANDS_VARIANT' => 'B',
                    'DECIMALS' => 4,
                ]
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
    res, err := client.Core().Call(ctx, "crm.currency.localizations.set", b24.Params{
    	"id": "CLF",
    	"localizations": b24.Params{
    		"en": b24.Params{
    			"FULL_NAME":         "Unidad de Fomento",
    			"FORMAT_STRING":     "CLF #",
    			"DEC_POINT":         ".",
    			"THOUSANDS_VARIANT": "C",
    			"DECIMALS":          4,
    		},
    		"ru": b24.Params{
    			"FULL_NAME":         "Единица развития",
    			"FORMAT_STRING":     "# CLF",
    			"DEC_POINT":         ".",
    			"THOUSANDS_VARIANT": "B",
    			"DECIMALS":          4,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.currency.localizations.set: %w", err)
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
        "id": "CLF",
        "localizations": {
            "en": {
                "FULL_NAME": "Unidad de Fomento",
                "FORMAT_STRING": "CLF #",
                "DEC_POINT": ".",
                "THOUSANDS_VARIANT": "C",
                "DECIMALS": 4
            },
            "ru": {
                "FULL_NAME": "Единица развития",
                "FORMAT_STRING": "# CLF",
                "DEC_POINT": ".",
                "THOUSANDS_VARIANT": "B",
                "DECIMALS": 4
            }
        }
    });
    let result: Value = client.call_json("crm.currency.localizations.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1718122481.837301,
        "finish": 1718122483.141736,
        "duration": 1.3044350147247314,
        "processing": 0.08866286277770996,
        "date_start": "2024-06-11T18:14:41+02:00",
        "date_finish": "2024-06-11T18:14:43+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | `true` — хотя бы для одного языка из Битрикс24 переданы поля локализации.

`true` не гарантирует, что значения сохранены. Значения, которые не прошли проверку, метод не записывает и ошибку не возвращает. Например, локализация не изменится, если для нового языка не передан `FORMAT_STRING`, передан пустой `FORMAT_STRING` или разделитель дробной части совпадает с разделителем триад. Проверьте результат методом [crm.currency.localizations.get](./crm-currency-localizations-get.md).

`false` — ничего не изменено. Метод вернет `false` без ошибки, если:
- параметр `localizations` не передан, пустой или не объект
- ни один код языка не совпал с кодами языков Битрикс24
- в объектах локализации нет известных полей
- модуль валют не установлен
 ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The parameter id is invalid or not defined."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `The parameter id is invalid or not defined.` | Не передан параметр `id` ||
|| `400` | Пустое значение | `The parameter id is not string.` | Параметр `id` передан не строкой, например массивом ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права «Разрешить изменять настройки» в CRM ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-currency-localizations-get.md)
- [{#T}](./crm-currency-localizations-delete.md)
- [{#T}](./crm-currency-localizations-fields.md)