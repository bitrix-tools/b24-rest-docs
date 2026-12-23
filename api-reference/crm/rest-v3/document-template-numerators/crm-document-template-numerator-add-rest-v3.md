# Создать нумератор v 3.0 crm.document.template.numerator.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.document.template.numerator.add` создает нумератор шаблонов документов и возвращает его идентификатор. Идентификатор передают как `numeratorId` в шаблон документа, чтобы документы получали номера по этому нумератору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Поля нового нумератора. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../data-types.md) | Название нумератора, до 255 символов ||
|| **template***
[`string`](../../../data-types.md) | Шаблон номера с метками, например `Д-{NUMBER}`, до 255 символов. Метки `{NUMBER}`, `{PREFIX}`, `{RANDOM}`, `{DAY}`, `{MONTH}`, `{YEAR}` описаны в [обзоре методов](./index.md) ||
|| **settings**
[`object`](../../../data-types.md) | Настройки меток шаблона: секции `sequence`, `prefix` и `random`. Передавайте только секции меток, которые есть в `template`. Если секция не передана, действуют настройки по умолчанию. [Описание объекта](./crm-document-template-numerator-get-rest-v3.md#settings) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.document.template.numerator.add`

{% endnote %}

Примеры создают нумератор «Номер договора» с шаблоном `Д-{NUMBER}`: счетчик начинается со `100`, номер дополняется нулями до пяти знаков и сбрасывается каждый год.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Номер договора","template":"Д-{NUMBER}","settings":{"sequence":{"start":100,"step":1,"length":5,"padString":"0","periodicBy":"year"}}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Номер договора","template":"Д-{NUMBER}","settings":{"sequence":{"start":100,"step":1,"length":5,"padString":"0","periodicBy":"year"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorAddResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorAddResult>({
        method: 'crm.document.template.numerator.add',
        params: {
          fields: {
            name: 'Номер договора',
            template: 'Д-{NUMBER}',
            settings: {
              sequence: {
                start: 100,
                step: 1,
                length: 5,
                padString: '0',
                periodicBy: 'year',
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Numerator created:', result.id)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function addNumerator() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.add',
            params: {
              fields: {
                name: 'Номер договора',
                template: 'Д-{NUMBER}',
                settings: {
                  sequence: {
                    start: 100,
                    step: 1,
                    length: 5,
                    padString: '0',
                    periodicBy: 'year',
                  },
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Numerator created:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addNumerator)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "name": "Номер договора",
                    "template": "Д-{NUMBER}",
                    "settings": {
                        "sequence": {
                            "start": 100,
                            "step": 1,
                            "length": 5,
                            "padString": "0",
                            "periodicBy": "year",
                        },
                    },
                },
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.document.template.numerator.add',
                [
                    'fields' => [
                        'name' => 'Номер договора',
                        'template' => 'Д-{NUMBER}',
                        'settings' => [
                            'sequence' => [
                                'start' => 100,
                                'step' => 1,
                                'length' => 5,
                                'padString' => '0',
                                'periodicBy' => 'year',
                            ],
                        ],
                    ],
                ],
                ApiVersion::v3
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'crm.document.template.numerator.add',
        {
            fields: {
                name: 'Номер договора',
                template: 'Д-{NUMBER}',
                settings: {
                    sequence: {
                        start: 100,
                        step: 1,
                        length: 5,
                        padString: '0',
                        periodicBy: 'year',
                    },
                },
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.document.template.numerator.add',
        [
            'fields' => [
                'name' => 'Номер договора',
                'template' => 'Д-{NUMBER}',
                'settings' => [
                    'sequence' => [
                        'start' => 100,
                        'step' => 1,
                        'length' => 5,
                        'padString' => '0',
                        'periodicBy' => 'year',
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
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.add", b24.Params{
    	"fields": b24.Params{
    		"name":     "Номер договора",
    		"template": "Д-{NUMBER}",
    		"settings": b24.Params{
    			"sequence": b24.Params{
    				"start":      100,
    				"step":       1,
    				"length":     5,
    				"padString":  "0",
    				"periodicBy": "year",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.add: %w", err)
    }

    var result struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "name": "Номер договора",
            "template": "Д-{NUMBER}",
            "settings": {
                "sequence": {
                    "start": 100,
                    "step": 1,
                    "length": 5,
                    "padString": "0",
                    "periodicBy": "year"
                }
            }
        }
    });
    let result: Value = client.call_json("crm.document.template.numerator.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 1107
    },
    "time": {
        "start": 1797332314.016382,
        "finish": 1797332314.057374,
        "duration": 0.040992021560668945,
        "processing": 0.02757883071899414,
        "date_start": "2026-12-15T13:58:34+03:00",
        "date_finish": "2026-12-15T13:58:34+03:00",
        "operating_reset_at": 1797332880,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.id**
[`integer`](../../../data-types.md) | Идентификатор созданного нумератора ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта",
        "validation": [
            {
                "message": "Не заполнено обязательное поле \"template\"",
                "field": "template"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте поля нумератора в `fields` ||
|| `settings.sequence.periodicBy` | В поле `settings.sequence.periodicBy` требуется тип данных `NumeratorPeriod` для такого запроса | Передайте `none`, `day`, `month` или `year` ||
|| `fields` | Ошибка при валидации объекта запроса | Проверьте секции `settings`: каждая нужна метке из `template`. Проверьте значения: шаг `step` не `0`, при длине `length` больше `0` нужен заполнитель `padString` ||
|#

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `name` | Не заполнено обязательное поле "name" | Передайте название нумератора ||
|| `template` | Не заполнено обязательное поле "template" | Передайте шаблон номера, например `{NUMBER}` ||
|| `name` | Длина строки должна быть не больше, чем 255 знаков | Сократите название до 255 символов ||
|| `settings.sequence.length` | Значение поля должно быть не больше, чем 255 | Передайте длину номера от `0` до `255` ||
|| `settings.random.length` | Значение поля должно быть не меньше, чем 1 | Передайте длину случайной части от `1` до `255` ||
|| `settings.sequence.timezone` | Значение поля не содержится в списке допустимых значений | Передайте часовой пояс в формате `Europe/Moscow` ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `NumeratorDto` | Передайте в `fields` только `name`, `template` и `settings` ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Выполните метод от имени пользователя с правом на изменение шаблонов генератора документов ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.document.template.numerator.Add` не найден | Напишите имя метода в нижнем регистре: `crm.document.template.numerator.add` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-update-rest-v3.md)
- [{#T}](../../document-generator/templates/crm-document-generator-template-add.md)
