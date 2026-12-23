# Изменить нумератор v 3.0 crm.document.template.numerator.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM с правом на изменение шаблонов генератора документов

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.document.template.numerator.update` изменяет название, шаблон номера и настройки нумератора шаблонов документов.

Метод меняет только переданные поля. В `settings` достаточно передать изменяемые поля секции, остальные сохраняются. Значение `null` у поля секции возвращает настройку по умолчанию.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор нумератора.

Идентификаторы нумераторов можно получить методом [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) ||
|| **fields***
[`object`](../../../data-types.md) | Поля, которые нужно изменить: `name`, `template`, `settings`. Нужно хотя бы одно поле. Описание полей — в разделе [Поля нумератора](./crm-document-template-numerator-get-rest-v3.md#item) метода [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md) ||
|#

Секцию `settings` можно передать, только если в шаблоне есть ее метка: `sequence` — для `{NUMBER}`, `prefix` — для `{PREFIX}`, `random` — для `{RANDOM}`. Чтобы добавить префикс, передайте в одном запросе новый шаблон с меткой `{PREFIX}` и секцию `prefix`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.document.template.numerator.update`

{% endnote %}

Примеры меняют шаблон номера нумератора `1107` на `{PREFIX}-{NUMBER}/{YEAR}` и задают префикс `МСК`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"fields":{"template":"{PREFIX}-{NUMBER}/{YEAR}","settings":{"prefix":{"prefix":"МСК"}}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"fields":{"template":"{PREFIX}-{NUMBER}/{YEAR}","settings":{"prefix":{"prefix":"МСК"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorUpdateResult>({
        method: 'crm.document.template.numerator.update',
        params: {
          id: 1107,
          fields: {
            template: '{PREFIX}-{NUMBER}/{YEAR}',
            settings: {
              prefix: {
                prefix: 'МСК',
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
        console.info('Numerator updated:', result.result)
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
      async function updateNumerator() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.update',
            params: {
              id: 1107,
              fields: {
                template: '{PREFIX}-{NUMBER}/{YEAR}',
                settings: {
                  prefix: {
                    prefix: 'МСК',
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
          console.info('Numerator updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateNumerator)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1107,
                "fields": {
                    "template": "{PREFIX}-{NUMBER}/{YEAR}",
                    "settings": {
                        "prefix": {
                            "prefix": "МСК",
                        },
                    },
                },
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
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
                'crm.document.template.numerator.update',
                [
                    'id' => 1107,
                    'fields' => [
                        'template' => '{PREFIX}-{NUMBER}/{YEAR}',
                        'settings' => [
                            'prefix' => [
                                'prefix' => 'МСК',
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
        'crm.document.template.numerator.update',
        {
            id: 1107,
            fields: {
                template: '{PREFIX}-{NUMBER}/{YEAR}',
                settings: {
                    prefix: {
                        prefix: 'МСК',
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
        'crm.document.template.numerator.update',
        [
            'id' => 1107,
            'fields' => [
                'template' => '{PREFIX}-{NUMBER}/{YEAR}',
                'settings' => [
                    'prefix' => [
                        'prefix' => 'МСК',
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
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.update", b24.Params{
    	"id": 1107,
    	"fields": b24.Params{
    		"template": "{PREFIX}-{NUMBER}/{YEAR}",
    		"settings": b24.Params{
    			"prefix": b24.Params{
    				"prefix": "МСК",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.update: %w", err)
    }

    var result struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1107,
        "fields": {
            "template": "{PREFIX}-{NUMBER}/{YEAR}",
            "settings": {"prefix": {"prefix": "МСК"}}
        }
    });
    let result: Value = client.call_json("crm.document.template.numerator.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797332376.868177,
        "finish": 1797332376.905028,
        "duration": 0.03685116767883301,
        "processing": 0.013941049575805664,
        "date_start": "2026-12-15T13:59:36+03:00",
        "date_finish": "2026-12-15T13:59:36+03:00",
        "operating_reset_at": 1797332940,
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
|| **result.result**
[`boolean`](../../../data-types.md) | `true`, если нумератор изменен ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Новые значения возвращает метод [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Ошибка при валидации объекта запроса",
                "field": "fields"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Нумератор не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Проверьте `id`. Идентификаторы нумераторов возвращает метод [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` нумератора ||
|| `fields` | Ошибка при валидации объекта запроса | Передайте хотя бы одно поле. Проверьте, что в шаблоне есть метки переданных секций `settings`, шаблон и название не пустые, шаг `step` не `0`, а при длине `length` больше `0` задан заполнитель `padString` ||
|#

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `settings.sequence.timezone` | Значение поля не содержится в списке допустимых значений | Передайте часовой пояс в формате `Europe/Moscow` ||
|| `name` | Длина строки должна быть не больше, чем 255 знаков | Сократите название до 255 символов ||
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
|| `-` | Доступ запрещен | Выполните метод от имени администратора CRM с правом на изменение шаблонов генератора документов ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.document.template.numerator.Update` не найден | Напишите имя метода в нижнем регистре: `crm.document.template.numerator.update` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-add-rest-v3.md)
- [{#T}](./crm-document-template-numerator-delete-rest-v3.md)
