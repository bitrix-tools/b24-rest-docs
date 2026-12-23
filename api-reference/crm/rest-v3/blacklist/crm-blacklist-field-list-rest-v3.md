# Получить список полей записи стоп-листа CRM v 3.0 crm.blacklist.field.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.blacklist.field.list` возвращает описания полей записи стоп-листа CRM: тип, обязательность, можно ли фильтровать и сортировать по полю.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей описания, которые нужно вернуть, например `["name", "type"]`. [Поля описания](#item).

По умолчанию метод возвращает все поля описания ||
|#

Метод возвращает полный список полей: параметры `filter`, `order` и `pagination` он пропускает без ошибки.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.blacklist.field.list`

{% endnote %}

Примеры получают имена и типы полей записи стоп-листа.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.field.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldListResult = {
      items: Array<{
        name: string
        type: string
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<FieldListResult>({
        method: 'crm.blacklist.field.list',
        params: {
          select: ['name', 'type'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.type))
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
      async function listFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.field.list',
            params: {
              select: ['name', 'type'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.type))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listFields)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type"],
            },
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["type"])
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
                'crm.blacklist.field.list',
                [
                    'select' => ['name', 'type'],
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
        'crm.blacklist.field.list',
        {
            select: ['name', 'type'],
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
        'crm.blacklist.field.list',
        [
            'select' => ['name', 'type'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.blacklist.field.list", b24.Params{
    	"select": []string{"name", "type"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.blacklist.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name string `json:"name"`
    		Type string `json:"type"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.Type)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"select": ["name", "type"]});
    let result: Value = client.call_json("crm.blacklist.field.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int"
            },
            {
                "name": "type",
                "type": "string"
            },
            {
                "name": "value",
                "type": "string"
            },
            {
                "name": "comment",
                "type": "string"
            },
            {
                "name": "createdTime",
                "type": "object"
            }
        ]
    },
    "time": {
        "start": 1797507520.8623,
        "finish": 1797507520.889522,
        "duration": 0.027222156524658203,
        "processing": 0.0025920867919921875,
        "date_start": "2026-12-17T14:38:40+03:00",
        "date_finish": "2026-12-17T14:38:40+03:00",
        "operating_reset_at": 1797508080,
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
[`object[]`](../../../data-types.md) | Массив описаний полей записи. [Поля описания](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Значения полей записи описаны на странице [crm.blacklist.list](./crm-blacklist-list-rest-v3.md#item).

#### Поля описания {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../../data-types.md) | Имя поля, например `value` ||
|| **type**
[`string`](../../../data-types.md) | Тип данных: `int`, `string` или `object`. У `createdTime` тип `object`, в ответе [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) поле приходит строкой с датой и временем ||
|| **title**
[`string`](../../../data-types.md) | Название поля. Совпадает с `name` ||
|| **description**
[`string`](../../../data-types.md) | Описание поля на английском языке, например `PHONE or EMAIL. Filter by equality or in.` ||
|| **validationRules**
[`array`](../../../data-types.md) | Правила проверки значения. У полей записи — пустой массив ||
|| **requiredGroups**
[`array`](../../../data-types.md) | Методы, которые требуют это поле. У `type` и `value` — `["add"]`: их нужно передать в [crm.blacklist.add](./crm-blacklist-add-rest-v3.md). У остальных полей — `null` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Можно ли фильтровать по полю ||
|| **sortable**
[`boolean`](../../../data-types.md) | Можно ли сортировать по полю ||
|| **editable**
[`boolean`](../../../data-types.md) | Можно ли задать значение поля ||
|| **editableGroups**
[`array`](../../../data-types.md) | Методы, в которых можно задать значение. У `type`, `value` и `comment` — `["add"]`: метода изменения записи нет. У `id` и `createdTime` — `null` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Множественное ли поле. У полей записи — `false` ||
|| **elementType**
[`string`](../../../data-types.md) | Тип элемента для составных полей. У полей записи — `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Неизвестное поле `foo` для сущности `DtoFieldDto`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `DtoFieldDto` | Проверьте имена в `select` по [таблице полей описания](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.Blacklist.field.list` не найден | Напишите имя метода в нижнем регистре: `crm.blacklist.field.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
- [{#T}](./crm-blacklist-list-rest-v3.md)
