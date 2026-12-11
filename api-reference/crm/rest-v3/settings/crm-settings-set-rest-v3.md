# Изменить настройку CRM v 3.0 crm.settings.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM. Для части настроек нужны дополнительные права, они описаны в [обзоре методов](./index.md#permissions)

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.settings.set` изменяет значение одной настройки CRM и возвращает настройку с новым значением.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`string`](../../../data-types.md) | Идентификатор настройки, например `crm.deal.default_list_view`. Идентификатор пишется в нижнем регистре.

Идентификаторы доступных настроек можно получить методом [crm.settings.list](./crm-settings-list-rest-v3.md) ||
|| **value***
`boolean`, `integer`, `string`, `array` или `object` | Новое значение настройки. Формат значения задает схема `meta.schema` настройки, ее возвращают методы [crm.settings.get](./crm-settings-get-rest-v3.md) и [crm.settings.list](./crm-settings-list-rest-v3.md).

Значение по типу схемы:

- `boolean` — `true` или `false`
- `integer` — целое число от `min` до `max` с шагом `step`
- `string` — строка длиной от `minLength` до `maxLength`
- `select` — одно значение `value` из `options`
- `multiSelect` — массив значений `value` из `options` без повторов, допустим пустой массив `[]`
- `object` — объект со всеми полями из `fields`. [Подробное описание схемы](./crm-settings-list-rest-v3.md#schema) ||
|#

Значение проверяется строго по типу: строка `"3"` вместо числа `3`, `1` или `"Y"` вместо `true` и `null` вызывают [ошибку валидации](#validation).

Значение настройки-объекта заменяется целиком. Передайте все поля из `meta.schema.fields`, даже те, которые не меняете: без них метод вернет ошибку `Required object field is missing.`

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.settings.set`

{% endnote %}

Примеры делают канбан видом раздела сделок по умолчанию: настройке `crm.deal.default_list_view` передается значение `3` из `options`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view","value":3}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view","value":3,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.settings.set
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SettingSetResult = {
      item: {
        id: string
        value: unknown
        meta: {
          title: string
          description: string
          schema: Record<string, unknown>
        }
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SettingSetResult>(
        'crm.settings.set',
        {
          id: 'crm.deal.default_list_view',
          value: 3,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Saved:', item.id, item.value)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function setSetting() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.settings.set',
            {
              id: 'crm.deal.default_list_view',
              value: 3,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Saved:', item.id, item.value)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setSetting)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.settings.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": "crm.deal.default_list_view",
                "value": 3,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print("Saved:", item["id"], item["value"])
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.settings.set',
                [
                    'id' => 'crm.deal.default_list_view',
                    'value' => 3,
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'crm.settings.set',
        {
            id: 'crm.deal.default_list_view',
            value: 3,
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
        'crm.settings.set',
        [
            'id' => 'crm.deal.default_list_view',
            'value' => 3,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.settings.set", b24.Params{
    	"id":    "crm.deal.default_list_view",
    	"value": 3,
    })
    if err != nil {
    	return fmt.Errorf("crm.settings.set: %w", err)
    }

    var out struct {
    	Item struct {
    		ID    string          `json:"id"`
    		Value json.RawMessage `json:"value"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("Saved:", out.Item.ID, string(out.Item.Value))
    ```

{% endlist %}

### Пример изменения настройки-объекта

Настройка `crm.format.callto` — объект из четырех полей. Передайте их все, даже если меняете одно:

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"id":"crm.format.callto","value":{"format":4,"urlTemplate":"callto:[phone]","clickHandler":"","normalizeNumber":true}}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.set
```

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": "crm.deal.default_list_view",
            "value": 3,
            "meta": {
                "title": "Вид раздела сделок по умолчанию",
                "description": "Определяет, как отображается раздел сделок при первом открытии",
                "schema": {
                    "type": "select",
                    "options": [
                        {
                            "value": 1,
                            "title": "Список",
                            "description": ""
                        },
                        {
                            "value": 3,
                            "title": "Канбан сделок",
                            "description": ""
                        }
                    ]
                }
            }
        }
    },
    "time": {
        "start": 1796972611,
        "finish": 1796972611.187344,
        "duration": 0.18734407424926758,
        "processing": 0,
        "date_start": "2026-12-11T10:43:31+03:00",
        "date_finish": "2026-12-11T10:43:31+03:00",
        "operating_reset_at": 1796973211,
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
|| **result.item**
[`object`](../../../data-types.md) | Настройка после изменения. Структура такая же, как в ответе [crm.settings.get](./crm-settings-get-rest-v3.md) ||
|| **result.item.id**
[`string`](../../../data-types.md) | Идентификатор настройки ||
|| **result.item.value**
`boolean`, `integer`, `string`, `array` или `object` | Новое значение настройки ||
|| **result.item.meta**
[`object`](../../../data-types.md) | Название `title`, пояснение `description` и схема значения `schema`. [Описание объекта meta](./crm-settings-list-rest-v3.md#meta), [описание схемы](./crm-settings-list-rest-v3.md#schema) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

После записи метод заново читает настройку, чтобы вернуть ее в ответе. Если прочитать настройку не удалось, метод вернет ошибку [«Настройка CRM не найдена»](#not-found-after-set) или [внутреннюю ошибку](#internal), но новое значение уже сохранено и не откатывается. Не повторяйте запись при такой ошибке: проверьте значение методом [crm.settings.get](./crm-settings-get-rest-v3.md) или [crm.settings.list](./crm-settings-list-rest-v3.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Value is not one of the allowed options.",
                "field": "value"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса {#validation}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

Ошибки значения приходят на английском языке. В поле `field` — путь к ошибочному значению: `value` для всего значения или `value.<поле>` для поля настройки-объекта, например `value.urlTemplate`. Если ошибок несколько, массив `validation` содержит все. На `null` метод отвечает ошибкой типа значения, например `Value must be a boolean.` или `Value is not one of the allowed options.`

По коду метод также возвращает ошибки `String length is outside the allowed range.` — длина строки вне `minLength` и `maxLength` и `Value does not match the required step.` — число не попадает в шаг `step`. Настроек с такими ограничениями может не быть на вашем Битрикс24: проверьте `meta.schema`.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` настройки ||
|| `id` | Значение поля не может быть пустым | Передайте непустой идентификатор настройки ||
|| `id` | В поле `id` требуется тип данных `string` для такого запроса | Передайте один идентификатор строкой, а не массивом ||
|| `value` | Обязательное поле `value` не указано | Передайте `value`, даже если значение — пустой массив ||
|| `value` | Value must be a boolean. | Передайте `true` или `false`, а не `1` или `"Y"` ||
|| `value` | Value must be an integer. | Передайте целое число, а не строку или дробное число ||
|| `value` | Value is outside the allowed range. | Передайте число в пределах `min` и `max` из `meta.schema` ||
|| `value` | Value is not one of the allowed options. | Передайте одно из значений `options[].value` из `meta.schema` того же типа: число `3`, а не строку `"3"` ||
|| `value` | Value must be a list. | Для схемы `multiSelect` передайте массив, например `["CRM_TODO"]` ||
|| `value` | Value contains an item that is not one of the allowed options. | Оставьте в массиве только значения из `options[].value` ||
|| `value` | Value must not contain duplicate items. | Уберите повторы из массива ||
|| `value` | Value must be an object. | Для схемы `object` передайте JSON-объект ||
|| `value.urlTemplate` | Value must be a string. | Передайте строку. Пустая строка `""` допустима, если в схеме нет `minLength` ||
|| `value.urlTemplate` | Required object field is missing. | Передайте все поля из `meta.schema.fields`, а не только изменяемые ||
|| `value.foo` | Object contains an unknown field. | Уберите поля, которых нет в `meta.schema.fields` ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права изменять эту настройку или настройки с таким `id` нет на Битрикс24. Проверьте `id` методом [crm.settings.list](./crm-settings-list-rest-v3.md) и выполните метод от имени администратора CRM ||
|#

#### Настройка не найдена после записи {#not-found-after-set}

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_SETTINGS_SETTINGNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Настройка CRM не найдена | Значение сохранено, но после записи настройка стала недоступна пользователю для чтения. Проверьте результат методом [crm.settings.list](./crm-settings-list-rest-v3.md) ||
|#

#### Внутренняя ошибка {#internal}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INTERNAL_INTERNALEXCEPTION`, HTTP-статус **500**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Что-то пошло не так | Не удалось сохранить значение или прочитать настройку после записи. Проверьте текущее значение методом [crm.settings.get](./crm-settings-get-rest-v3.md) и повторите запись, только если значение не изменилось ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.Settings.set` не найден | Напишите имя метода в нижнем регистре: `crm.settings.set` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-settings-get-rest-v3.md)
- [{#T}](./crm-settings-list-rest-v3.md)
- [{#T}](./crm-settings-field-list-rest-v3.md)
