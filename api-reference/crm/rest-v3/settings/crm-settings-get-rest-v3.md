# Получить настройку CRM по id v 3.0 crm.settings.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM. Настройку `crm.counter.activity_responsible.used` может получить и пользователь с правом на чтение элементов CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.settings.get` возвращает настройку CRM по идентификатору `id`: текущее значение и схему допустимых значений.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`string`](../../../data-types.md) | Идентификатор настройки, например `crm.deal.default_list_view`. Идентификатор пишется в нижнем регистре.

Идентификаторы доступных настроек можно получить методом [crm.settings.list](./crm-settings-list-rest-v3.md). Группы настроек описаны в [обзоре методов](./index.md#groups) ||
|#

Метод всегда возвращает все поля настройки: параметр `select` он пропускает без ошибки.

Если настройки с таким `id` нет на Битрикс24 или у пользователя нет права ее читать, метод отвечает одинаково — ошибкой [«Настройка CRM не найдена»](#not-found).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.settings.get`

{% endnote %}

Примеры получают настройку `crm.deal.default_list_view` — вид раздела сделок по умолчанию.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"crm.deal.default_list_view","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.settings.get
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SettingGetResult = {
      item: {
        id: string
        value: unknown
        meta: {
          title: string
          description: string
          schema: {
            type: string
            options?: Array<{ value: unknown, title: string, description: string }>
          }
        }
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SettingGetResult>(
        'crm.settings.get',
        {
          id: 'crm.deal.default_list_view',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.meta.title, item.value, item.meta.schema.options)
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
      async function getSetting() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.settings.get',
            {
              id: 'crm.deal.default_list_view',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.meta.title, item.value, item.meta.schema.options)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSetting)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.settings.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": "crm.deal.default_list_view",
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["meta"]["title"], item["value"], item["meta"]["schema"])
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
                'crm.settings.get',
                [
                    'id' => 'crm.deal.default_list_view',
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
        'crm.settings.get',
        {
            id: 'crm.deal.default_list_view',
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
        'crm.settings.get',
        [
            'id' => 'crm.deal.default_list_view',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.settings.get", b24.Params{
    	"id": "crm.deal.default_list_view",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.settings.get: %w", err)
    }

    var out struct {
    	Item struct {
    		ID    string          `json:"id"`
    		Value json.RawMessage `json:"value"`
    		Meta  struct {
    			Title  string `json:"title"`
    			Schema struct {
    				Type    string `json:"type"`
    				Options []struct {
    					Value json.RawMessage `json:"value"`
    					Title string          `json:"title"`
    				} `json:"options"`
    			} `json:"schema"`
    		} `json:"meta"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(out.Item.Meta.Title, string(out.Item.Value))
    for _, o := range out.Item.Meta.Schema.Options {
    	fmt.Println(string(o.Value), o.Title)
    }
    ```

{% endlist %}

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
        "finish": 1796972611.103518,
        "duration": 0.10351800918579102,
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
[`object`](../../../data-types.md) | Настройка ||
|| **result.item.id**
[`string`](../../../data-types.md) | Идентификатор настройки ||
|| **result.item.value**
`boolean`, `integer`, `string`, `array` или `object` | Текущее значение настройки. Тип значения задает схема `meta.schema` ||
|| **result.item.meta**
[`object`](../../../data-types.md) | Название `title`, пояснение `description` и схема значения `schema`. [Описание объекта meta](./crm-settings-list-rest-v3.md#meta), [описание схемы](./crm-settings-list-rest-v3.md#schema) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **404**

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_SETTINGS_SETTINGNOTFOUNDEXCEPTION",
        "message": "Настройка CRM не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Настройка не найдена {#not-found}

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_SETTINGS_SETTINGNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Настройка CRM не найдена | Настройки с таким `id` нет на Битрикс24, `id` написан не в нижнем регистре или у пользователя нет права читать настройку. Проверьте `id` методом [crm.settings.list](./crm-settings-list-rest-v3.md) от имени того же пользователя ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` настройки ||
|| `id` | Значение поля не может быть пустым | Передайте непустой идентификатор настройки ||
|| `id` | В поле `id` требуется тип данных `string` для такого запроса | Передайте один идентификатор строкой, а не массивом ||
|#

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
|| `-` | Метод `crm.Settings.get` не найден | Напишите имя метода в нижнем регистре: `crm.settings.get` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-settings-list-rest-v3.md)
- [{#T}](./crm-settings-set-rest-v3.md)
- [{#T}](./crm-settings-field-get-rest-v3.md)
