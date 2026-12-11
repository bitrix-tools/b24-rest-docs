# Получить список настроек CRM v 3.0 crm.settings.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM. Пользователь с правом на чтение элементов CRM получает только настройку `crm.counter.activity_responsible.used`

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.settings.list` возвращает настройки CRM, доступные пользователю, с текущими значениями и схемой допустимых значений.

## Параметры метода

Без параметров.

Метод всегда возвращает все доступные пользователю настройки со всеми полями: параметры `select`, `filter` и `pagination` он пропускает без ошибки. Чтобы получить одну настройку, используйте метод [crm.settings.get](./crm-settings-get-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.settings.list`

{% endnote %}

Примеры получают все настройки и выводят идентификатор, тип схемы и текущее значение каждой.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.settings.list
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SettingSchema = {
      type: 'boolean' | 'integer' | 'string' | 'select' | 'multiSelect' | 'object'
      [key: string]: unknown
    }

    type SettingsListResult = {
      items: Array<{
        id: string
        value: unknown
        meta: {
          title: string
          description: string
          schema: SettingSchema
        }
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SettingsListResult>(
        'crm.settings.list',
        {},
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        for (const setting of response.getData()!.result.items) {
          console.info(setting.id, setting.meta.schema.type, setting.value)
        }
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
      async function listSettings() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.settings.list',
            {},
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          for (const setting of response.getData().result.items) {
            console.info(setting.id, setting.meta.schema.type, setting.value)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listSettings)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.settings.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={},
            prefer_version=3,
        )
        for setting in response["result"]["items"]:
            print(setting["id"], setting["meta"]["schema"]["type"], setting["value"])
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
                'crm.settings.list',
                []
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
        'crm.settings.list',
        {},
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
        'crm.settings.list',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.settings.list", b24.Params{}, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.settings.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		ID    string          `json:"id"`
    		Value json.RawMessage `json:"value"`
    		Meta  struct {
    			Title  string `json:"title"`
    			Schema struct {
    				Type string `json:"type"`
    			} `json:"schema"`
    		} `json:"meta"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, s := range out.Items {
    	fmt.Println(s.ID, s.Meta.Schema.Type, string(s.Value))
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Пример показывает настройки с разными типами схемы. Настоящий ответ содержит все настройки, доступные пользователю, а у настройки `crm.lead.conversion.completed_activity_provider_codes` в примере сокращены `value` и `options`.

```json
{
    "result": {
        "items": [
            {
                "id": "crm.deal.opened",
                "value": true,
                "meta": {
                    "title": "Делать новые сделки доступными для всех",
                    "description": "После создания сделка видна всем сотрудникам",
                    "schema": {
                        "type": "boolean"
                    }
                }
            },
            {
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
            },
            {
                "id": "crm.notifications.sender",
                "value": "bitrix24",
                "meta": {
                    "title": "Канал уведомлений для клиентов",
                    "description": "По выбранному каналу клиенты получают сообщения и напоминания из CRM",
                    "schema": {
                        "type": "select",
                        "options": [
                            {
                                "value": "auto",
                                "title": "Автоматический выбор",
                                "description": ""
                            },
                            {
                                "value": "bitrix24",
                                "title": "Битрикс24",
                                "description": ""
                            },
                            {
                                "value": "sms_provider",
                                "title": "СМС провайдер",
                                "description": ""
                            }
                        ]
                    }
                }
            },
            {
                "id": "crm.history.view_event_grouping_interval",
                "value": 60,
                "meta": {
                    "title": "Интервал группировки просмотров, минут",
                    "description": "Просмотры одной карточки за указанный интервал объединяются в одну запись истории",
                    "schema": {
                        "type": "integer",
                        "min": null,
                        "max": null,
                        "step": 1
                    }
                }
            },
            {
                "id": "crm.lead.conversion.completed_activity_provider_codes",
                "value": [
                    "CRM_TODO",
                    "CRM_MEETING"
                ],
                "meta": {
                    "title": "Автоматическое завершение дел",
                    "description": "При закрытии лида незавершенные дела завершаются и больше не учитываются в счетчиках",
                    "schema": {
                        "type": "multiSelect",
                        "options": [
                            {
                                "value": "CRM_TODO",
                                "title": "Дело",
                                "description": ""
                            },
                            {
                                "value": "CRM_MEETING",
                                "title": "Встреча",
                                "description": ""
                            },
                            {
                                "value": "VOXIMPLANT_CALL",
                                "title": "Звонок",
                                "description": ""
                            }
                        ]
                    }
                }
            },
            {
                "id": "crm.format.callto",
                "value": {
                    "format": 4,
                    "urlTemplate": "callto:[phone]",
                    "clickHandler": "",
                    "normalizeNumber": true
                },
                "meta": {
                    "title": "Формат вывода ссылок \"callto\"",
                    "description": "",
                    "schema": {
                        "type": "object",
                        "fields": [
                            {
                                "id": "format",
                                "title": "Формат ссылок callto",
                                "description": "Определяет, что происходит при нажатии на номер телефона в карточке CRM",
                                "required": true,
                                "schema": {
                                    "type": "select",
                                    "options": [
                                        {
                                            "value": 1,
                                            "title": "callto://74952128506",
                                            "description": ""
                                        },
                                        {
                                            "value": 2,
                                            "title": "callto:74952128506",
                                            "description": ""
                                        },
                                        {
                                            "value": 4,
                                            "title": "вызов через телефонию Битрикс24",
                                            "description": ""
                                        },
                                        {
                                            "value": 3,
                                            "title": "свой формат",
                                            "description": ""
                                        }
                                    ]
                                }
                            },
                            {
                                "id": "urlTemplate",
                                "title": "Шаблон URL callto",
                                "description": "По шаблону из номера телефона формируется ссылка для звонка",
                                "required": true,
                                "schema": {
                                    "type": "string",
                                    "minLength": null,
                                    "maxLength": null
                                }
                            },
                            {
                                "id": "clickHandler",
                                "title": "Обработчик onclick для ссылок callto",
                                "description": "При нажатии на номер выполняется заданный сценарий вместо обычного набора",
                                "required": true,
                                "schema": {
                                    "type": "string",
                                    "minLength": null,
                                    "maxLength": null
                                }
                            },
                            {
                                "id": "normalizeNumber",
                                "title": "Убирать скобки, пробелы и дефисы из номера",
                                "description": "Перед передачей номера в телефонию из него удаляются скобки, пробелы и дефисы",
                                "required": true,
                                "schema": {
                                    "type": "boolean"
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    "time": {
        "start": 1796972611,
        "finish": 1796972611.214537,
        "duration": 0.21453690528869629,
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
|| **result.items**
[`object[]`](../../../data-types.md) | Массив настроек, доступных пользователю. [Описание настройки](#item).

Если у пользователя нет доступа ни к одной настройке, массив пустой ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Настройка {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../../data-types.md) | Идентификатор настройки, например `crm.deal.default_list_view`. Пишется в нижнем регистре ||
|| **value**
`boolean`, `integer`, `string`, `array` или `object` | Текущее значение настройки. Тип значения задает схема `meta.schema` ||
|| **meta**
[`object`](../../../data-types.md) | Название, пояснение и схема значения. [Описание объекта](#meta) ||
|#

#### Объект meta {#meta}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../../data-types.md) | Название настройки, как в интерфейсе CRM ||
|| **description**
[`string`](../../../data-types.md) | Пояснение, на что влияет настройка. Если пояснения нет — пустая строка ||
|| **schema**
[`object`](../../../data-types.md) | Схема значения: тип и допустимые значения. [Описание схемы](#schema) ||
|#

#### Схема значения schema {#schema}

Ключ `type` есть в схеме любого типа. Остальные ключи зависят от `type`.

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../../../data-types.md) | Тип схемы.

Возможные значения:

- `boolean` — логическое значение `true` или `false`
- `integer` — целое число
- `string` — строка
- `select` — одно значение из списка `options`
- `multiSelect` — массив значений из списка `options` без повторов. Пустой массив допустим
- `object` — объект с полями из списка `fields` ||
|| **min**
[`integer`](../../../data-types.md) | Минимальное значение включительно. Только для `integer`. Если `null`, нижней границы нет ||
|| **max**
[`integer`](../../../data-types.md) | Максимальное значение включительно. Только для `integer`. Если `null`, верхней границы нет ||
|| **step**
[`integer`](../../../data-types.md) | Шаг значения. Только для `integer`. Шаг отсчитывается от `min`, а если `min` равно `null` — от нуля ||
|| **minLength**
[`integer`](../../../data-types.md) | Минимальная длина строки в символах. Только для `string`. Если `null`, ограничения нет ||
|| **maxLength**
[`integer`](../../../data-types.md) | Максимальная длина строки в символах. Только для `string`. Если `null`, ограничения нет ||
|| **options**
[`object[]`](../../../data-types.md) | Допустимые значения. Только для `select` и `multiSelect`. [Описание варианта](#option) ||
|| **fields**
[`object[]`](../../../data-types.md) | Поля объекта. Только для `object`. [Описание поля](#field) ||
|#

#### Вариант значения options {#option}

#|
|| **Название**
`тип` | **Описание** ||
|| **value**
`integer`, `string` или `boolean` | Значение, которое передают в `crm.settings.set`. Передавайте его того же типа, что в ответе: число `3`, а не строку `"3"` ||
|| **title**
[`string`](../../../data-types.md) | Название варианта ||
|| **description**
[`string`](../../../data-types.md) | Пояснение к варианту. Если пояснения нет — пустая строка ||
|#

#### Поле объекта fields {#field}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../../data-types.md) | Ключ поля в значении настройки, например `urlTemplate` ||
|| **title**
[`string`](../../../data-types.md) | Название поля ||
|| **description**
[`string`](../../../data-types.md) | Пояснение к полю. Если пояснения нет — пустая строка ||
|| **required**
[`boolean`](../../../data-types.md) | Обязательно ли поле.

Возможные значения:

- `true` — поле обязательно
- `false` — поле необязательно

Метод `crm.settings.set` требует все поля объекта независимо от этого признака ||
|| **schema**
[`object`](../../../data-types.md) | Схема значения поля в том же формате. [Описание схемы](#schema) ||
|#

## Обработка ошибок

HTTP-статус: **404**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION",
        "message": "Метод `crm.Settings.list` не найден"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Внутренняя ошибка {#internal}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INTERNAL_INTERNALEXCEPTION`, HTTP-статус **500**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Что-то пошло не так | Битрикс24 не смог прочитать настройки. Повторите запрос позже ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.Settings.list` не найден | Напишите имя метода в нижнем регистре: `crm.settings.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-settings-get-rest-v3.md)
- [{#T}](./crm-settings-set-rest-v3.md)
- [{#T}](./crm-settings-field-list-rest-v3.md)
