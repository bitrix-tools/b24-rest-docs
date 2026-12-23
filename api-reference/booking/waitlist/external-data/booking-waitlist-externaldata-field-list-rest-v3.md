# Получить список полей связанного объекта записи в листе ожидания v 3.0 booking.waitlist.externaldata.field.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `booking.waitlist.externaldata.field.list` возвращает описания полей связанного объекта записи в листе ожидания: тип, обязательность, можно ли фильтровать и сортировать по полю.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей описания, которые нужно вернуть, например `["name", "type"]`. [Поля описания](#item).

По умолчанию метод возвращает все поля описания ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.waitlist.externaldata.field.list`

{% endnote %}

Примеры получают описания полей связанного объекта записи в листе ожидания.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.externaldata.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.externaldata.field.list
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
        method: 'booking.waitlist.externaldata.field.list',
        params: {},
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
            method: 'booking.waitlist.externaldata.field.list',
            params: {},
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

    SDK `b24pysdk` отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    bitrix_token = client.get_token()

    method = "booking.waitlist.externaldata.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={},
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
                'booking.waitlist.externaldata.field.list',
                [],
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
        'booking.waitlist.externaldata.field.list',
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
        'booking.waitlist.externaldata.field.list',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.waitlist.externaldata.field.list", b24.Params{}, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.waitlist.externaldata.field.list: %w", err)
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
    let result: Value = client.call_json("booking.waitlist.externaldata.field.list", &()).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "moduleId",
                "type": "string",
                "title": "moduleId",
                "description": null,
                "validationRules": [],
                "requiredGroups": [],
                "filterable": false,
                "sortable": false,
                "editable": true,
                "editableGroups": [],
                "multiple": false,
                "elementType": null
            },
            {
                "name": "entityTypeId",
                "type": "string",
                "title": "entityTypeId",
                "description": null,
                "validationRules": [],
                "requiredGroups": [],
                "filterable": false,
                "sortable": false,
                "editable": true,
                "editableGroups": [],
                "multiple": false,
                "elementType": null
            },
            {
                "name": "value",
                "type": "string",
                "title": "value",
                "description": null,
                "validationRules": [],
                "requiredGroups": [],
                "filterable": false,
                "sortable": false,
                "editable": true,
                "editableGroups": [],
                "multiple": false,
                "elementType": null
            }
        ]
    },
    "time": {
        "start": 1797548705.071246,
        "finish": 1797548705.088759,
        "duration": 0.017513036727905273,
        "processing": 0.0016829967498779297,
        "date_start": "2026-12-18T02:05:05+03:00",
        "date_finish": "2026-12-18T02:05:05+03:00",
        "operating_reset_at": 1797549300,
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
[`object[]`](../../../data-types.md) | Массив описаний полей связанного объекта записи в листе ожидания. [Поля описания](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля описания {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../../data-types.md) | Имя поля, например `moduleId` ||
|| **type**
[`string`](../../../data-types.md) | Тип данных: `string` ||
|| **title**
[`string`](../../../data-types.md) | Название поля. Совпадает с `name` ||
|| **description**
[`string`](../../../data-types.md) / `null` | Описание поля. У полей связанного объекта записи в листе ожидания — `null` ||
|| **validationRules**
[`array`](../../../data-types.md) | Правила проверки значения. В ответе: `[]` ||
|| **requiredGroups**
[`array`](../../../data-types.md) | Методы, которые требуют это поле. В ответе: `[]` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Можно ли фильтровать по полю ||
|| **sortable**
[`boolean`](../../../data-types.md) | Можно ли сортировать по полю ||
|| **editable**
[`boolean`](../../../data-types.md) | Можно ли задать значение поля ||
|| **editableGroups**
[`array`](../../../data-types.md) | Методы, в которых можно задать значение. В ответе: `[]` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Множественное ли поле. У полей связанного объекта записи в листе ожидания — `false` ||
|| **elementType**
[`string`](../../../data-types.md) / `null` | Тип элемента для составных полей. В ответе: `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Неизвестное поле `nameX` для сущности `DtoFieldDto`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `nameX` для сущности `DtoFieldDto` | Проверьте имена в `select` по [таблице полей описания](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.Waitlist.externaldata.field.list` не найден | Напишите имя метода в нижнем регистре: `booking.waitlist.externaldata.field.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-waitlist-externaldata-field-get-rest-v3.md)
- [{#T}](./booking-waitlist-externaldata-list-rest-v3.md)
- [{#T}](./index.md)
