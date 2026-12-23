# Получить количество подчиненных сотрудника по отделам humanresources.employee.subordinates

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: авторизованный пользователь, привязанный к отделу в структуре компании

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.employee.subordinates` возвращает количество подчиненных пользователя в каждом отделе, где он руководитель или заместитель руководителя. Список самих подчиненных метод не возвращает.

Подчиненные — все сотрудники отдела и его дочерних отделов, кроме пользователя из запроса. Команды метод не учитывает. Если пользователь никем не руководит, массив `departments` пустой.

Отделы, которые не может видеть пользователь, от чьего имени вызван метод, в ответ не попадают.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор пользователя, чьих подчиненных нужно посчитать.

Идентификатор можно получить методом [user.get](../../user/user-get.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.employee.subordinates`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.employee.subordinates
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.employee.subordinates
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SubordinatesResult = {
      userId: number
      departments: Array<{
        nodeId: number
        name: string
        role: string
        subordinatesCount: number
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<SubordinatesResult>({
        method: 'humanresources.employee.subordinates',
        params: {
          id: 7,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.userId, result.departments)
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
      async function getEmployeeSubordinates() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.employee.subordinates',
            params: {
              id: 7,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.userId, result.departments)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getEmployeeSubordinates)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.employee.subordinates"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 7,
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'humanresources.employee.subordinates',
                [
                    'id' => 7,
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'humanresources.employee.subordinates',
        {
            id: 7
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.employee.subordinates',
        [
            'id' => 7,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.employee.subordinates", b24.Params{
    	"id": 7,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.employee.subordinates: %w", err)
    }

    var item struct {
    	UserID b24.ID `json:"userId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.UserID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 7});
    let result: Value = client.call_json("humanresources.employee.subordinates", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "userId": 7,
        "departments": [
            {
                "nodeId": 15,
                "name": "Отдел продаж",
                "role": "HEAD",
                "subordinatesCount": 12
            },
            {
                "nodeId": 22,
                "name": "Отдел развития",
                "role": "HEAD",
                "subordinatesCount": 5
            },
            {
                "nodeId": 31,
                "name": "Отдел поддержки",
                "role": "HEAD",
                "subordinatesCount": 3
            }
        ]
    },
    "time": {
        "start": 1780407500,
        "finish": 1780407500.128491,
        "duration": 0.12849116325378418,
        "processing": 0.09751296043395996,
        "date_start": "2026-06-02T16:38:20+03:00",
        "date_finish": "2026-06-02T16:38:20+03:00",
        "operating_reset_at": 1780408100,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.userId**
[`integer`](../../data-types.md) | Идентификатор пользователя из запроса ||
|| **result.departments**
[`object[]`](../../data-types.md) | Отделы, где пользователь руководитель или заместитель. [Поля элемента](#departments). Если таких отделов нет, массив пустой ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива departments {#departments}

#|
|| **Название**
`тип` | **Описание** ||
|| **nodeId**
[`integer`](../../data-types.md) | Идентификатор отдела ||
|| **name**
[`string`](../../data-types.md) | Название отдела ||
|| **role**
[`string`](../../data-types.md) | Роль пользователя в отделе:
- `HEAD` — руководитель
- `DEPUTY_HEAD` — заместитель руководителя

Если пользователь в отделе и руководитель, и заместитель, возвращается `HEAD` ||
|| **subordinatesCount**
[`integer`](../../data-types.md) | Количество подчиненных: уникальные сотрудники отдела и его дочерних отделов без самого пользователя ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Parameter \"id\" is required and must be a positive integer.",
                "field": "INVALID_ID"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте идентификатор пользователя ||
|| `INVALID_ID` | Parameter `"id"` is required and must be a positive integer. | Передайте положительный идентификатор пользователя ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что текущий пользователь привязан к отделу в структуре компании ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-employee-search.md)
- [{#T}](./index.md)
