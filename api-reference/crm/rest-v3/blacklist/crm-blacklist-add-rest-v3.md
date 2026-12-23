# Добавить телефон или адрес в стоп-лист CRM v 3.0 crm.blacklist.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами на просмотр и изменение стоп-листа. Права описаны в [обзоре методов](./index.md#permissions)

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.blacklist.add` добавляет в стоп-лист CRM телефон или адрес электронной почты и возвращает идентификатор записи.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Объект с полями записи стоп-листа. [Описание полей](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../../data-types.md) | Тип значения.

Возможные значения:

- `PHONE` — телефон
- `EMAIL` — адрес электронной почты

Тип пишется в верхнем регистре ||
|| **value***
[`string`](../../../data-types.md) | Телефон или адрес электронной почты, до 255 символов.

Метод сохраняет значение в едином виде: адрес приводит к нижнему регистру, телефон — к международному формату. Например, `8 (999) 000-33-01` сохранится как `+79990003301` ||
|| **comment**
[`string`](../../../data-types.md) | Комментарий к записи, до 255 символов. Например, почему клиента добавили в стоп-лист. Пустая строка сохраняется как `null`.

По умолчанию: `null` ||
|#

Если такое значение уже есть в стоп-листе, метод вернет идентификатор существующей записи. Новая запись не создается, комментарий прежней записи не меняется. Поменять комментарий можно так: удалить запись методом [crm.blacklist.delete](./crm-blacklist-delete-rest-v3.md) и добавить заново.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.blacklist.add`

{% endnote %}

Примеры добавляют в стоп-лист адрес электронной почты с комментарием.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"type":"EMAIL","value":"News@Partner-Shop.ru","comment":"Клиент попросил не присылать письма"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"type":"EMAIL","value":"News@Partner-Shop.ru","comment":"Клиент попросил не присылать письма"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type BlacklistAddResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<BlacklistAddResult>({
        method: 'crm.blacklist.add',
        params: {
          fields: {
            type: 'EMAIL',
            value: 'News@Partner-Shop.ru',
            comment: 'Клиент попросил не присылать письма',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Entry ID:', result.id)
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
      async function addEntry() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.add',
            params: {
              fields: {
                type: 'EMAIL',
                value: 'News@Partner-Shop.ru',
                comment: 'Клиент попросил не присылать письма',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Entry ID:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addEntry)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "type": "EMAIL",
                    "value": "News@Partner-Shop.ru",
                    "comment": "Клиент попросил не присылать письма",
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print("Entry ID:", result["id"])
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
                'crm.blacklist.add',
                [
                    'fields' => [
                        'type' => 'EMAIL',
                        'value' => 'News@Partner-Shop.ru',
                        'comment' => 'Клиент попросил не присылать письма',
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
        'crm.blacklist.add',
        {
            fields: {
                type: 'EMAIL',
                value: 'News@Partner-Shop.ru',
                comment: 'Клиент попросил не присылать письма',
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
        'crm.blacklist.add',
        [
            'fields' => [
                'type' => 'EMAIL',
                'value' => 'News@Partner-Shop.ru',
                'comment' => 'Клиент попросил не присылать письма',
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
    res, err := client.Core().Call(ctx, "crm.blacklist.add", b24.Params{
    	"fields": b24.Params{
    		"type":    "EMAIL",
    		"value":   "News@Partner-Shop.ru",
    		"comment": "Клиент попросил не присылать письма",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.blacklist.add: %w", err)
    }

    var out struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("Entry ID:", out.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "type": "EMAIL",
            "value": "News@Partner-Shop.ru",
            "comment": "Клиент попросил не присылать письма"
        }
    });
    let result: Value = client.call_json("crm.blacklist.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 27
    },
    "time": {
        "start": 1797507366.416723,
        "finish": 1797507366.437087,
        "duration": 0.020364046096801758,
        "processing": 0.004514932632446289,
        "date_start": "2026-12-17T14:36:06+03:00",
        "date_finish": "2026-12-17T14:36:06+03:00",
        "operating_reset_at": 1797507960,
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
[`integer`](../../../data-types.md) | Идентификатор записи стоп-листа. Если значение уже было в стоп-листе — идентификатор существующей записи ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Адрес из примера сохранится как `news@partner-shop.ru`. Проверить, как сохранилось значение, можно методом [crm.blacklist.list](./crm-blacklist-list-rest-v3.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Use PHONE or EMAIL.",
                "field": "fields.type"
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
|| `fields` | Обязательное поле `fields` не указано | Передайте поля записи внутри объекта `fields` ||
|| `value` | В поле `value` требуется тип данных `string` для такого запроса | Передайте телефон или адрес строкой, например `"+79990003301"` ||
|| `fields.type` | Use PHONE or EMAIL. | Передайте `PHONE` или `EMAIL` в верхнем регистре ||
|| `fields.value` | A valid communication value of up to 255 characters is required. | Передайте телефон или адрес электронной почты в корректном формате длиной до 255 символов. Тип значения должен совпадать с `type` ||
|| `fields.comment` | The comment must be at most 255 characters. | Сократите комментарий до 255 символов ||
|#

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `type` | Не заполнено обязательное поле "type" | Передайте `fields.type` ||
|| `value` | Не заполнено обязательное поле "value" | Передайте `fields.value` ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `BlacklistEntryDto` | В `fields` передайте только `type`, `value` и `comment`. Ошибку с именем поля `0` метод возвращает, если `fields` передан строкой, а не объектом ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на просмотр или изменение стоп-листа. Выполните метод от имени пользователя с этими правами ||
|#

#### Внутренняя ошибка

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INTERNAL_INTERNALEXCEPTION`, HTTP-статус **500**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Что-то пошло не так | То же значение одновременно добавил другой запрос. Проверьте, есть ли значение в стоп-листе, методом [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.Blacklist.add` не найден | Напишите имя метода в нижнем регистре: `crm.blacklist.add` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-list-rest-v3.md)
- [{#T}](./crm-blacklist-delete-rest-v3.md)
- [{#T}](./crm-blacklist-exclude-entity-rest-v3.md)
- [{#T}](./crm-blacklist-field-list-rest-v3.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
