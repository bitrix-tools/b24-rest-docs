# Найти сотрудников humanresources.employee.search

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

Метод `humanresources.employee.search` ищет сотрудников по имени. По умолчанию поиск идет среди активных пользователей Битрикс24, в ответе — не больше 30 сотрудников. Чтобы искать в одном отделе или команде, передайте его идентификатор в `nodeId`: тогда метод вернет всех найденных сотрудников этого отдела, без ограничения в 30.

В `departments` и `teams` попадают только отделы и команды, которые может видеть пользователь, от чьего имени вызван метод.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Имя, фамилия или их часть, например `Иван` ||
|| **nodeId**
[`integer`](../../data-types.md) | Идентификатор отдела или команды, в которых нужно искать.

Идентификатор можно получить методом [humanresources.node.list](../node/humanresources-node-list.md) ||
|| **select**
[`array`](../../data-types.md) | Список полей сотрудника. Метод проверяет имена полей и на неизвестное поле отвечает ошибкой. В ответе всегда возвращаются все поля сотрудника.

Доступные поля:

- `userId` — идентификатор пользователя
- `name` — имя сотрудника
- `workPosition` — должность
- `avatar` — ссылка на аватар
- `url` — ссылка на профиль
- `departments` — отделы сотрудника
- `teams` — команды сотрудника ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.employee.search`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"Иван","select":["userId","name","workPosition","avatar","url","departments","teams"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.employee.search
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"Иван","select":["userId","name","workPosition","avatar","url","departments","teams"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.employee.search
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EmployeeSearchResult = {
      items: {
        userId: number
        name: string
        workPosition: string | null
        avatar: string
        url: string
        departments: { id: number; name: string }[]
        teams: { id: number; name: string }[]
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<EmployeeSearchResult>({
        method: 'humanresources.employee.search',
        params: {
          name: 'Иван',
          select: [
            'userId',
            'name',
            'workPosition',
            'avatar',
            'url',
            'departments',
            'teams',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.items)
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
      async function searchEmployees() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.employee.search',
            params: {
              name: 'Иван',
              select: [
                'userId',
                'name',
                'workPosition',
                'avatar',
                'url',
                'departments',
                'teams',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchEmployees)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.employee.search"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "name": "Иван",
                "select": [
                    "userId",
                    "name",
                    "workPosition",
                    "avatar",
                    "url",
                    "departments",
                    "teams",
                ],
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
                'humanresources.employee.search',
                [
                    'name' => 'Иван',
                    'select' => [
                        'userId',
                        'name',
                        'workPosition',
                        'avatar',
                        'url',
                        'departments',
                        'teams',
                    ],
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
        'humanresources.employee.search',
        {
            name: 'Иван',
            select: [
                'userId',
                'name',
                'workPosition',
                'avatar',
                'url',
                'departments',
                'teams'
            ]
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
        'humanresources.employee.search',
        [
            'name' => 'Иван',
            'select' => [
                'userId',
                'name',
                'workPosition',
                'avatar',
                'url',
                'departments',
                'teams',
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
    res, err := client.Core().Call(ctx, "humanresources.employee.search", b24.Params{
    	"name":   "Иван",
    	"select": []string{"userId", "name", "workPosition", "avatar", "url", "departments", "teams"},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.employee.search: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	UserID       b24.ID `json:"userId"`
    	Name         string `json:"name"`
    	WorkPosition string `json:"workPosition"`
    	Avatar       string `json:"avatar"`
    	URL          string `json:"url"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.UserID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "name": "Иван",
        "select": [
            "userId",
            "name",
            "workPosition",
            "avatar",
            "url",
            "departments",
            "teams"
        ]
    });
    let result: Value = client.call_json("humanresources.employee.search", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "userId": 7,
                "name": "Иван Петров",
                "workPosition": "Менеджер по продажам",
                "avatar": "https://example.bitrix24.ru/upload/main/avatar.jpg",
                "url": "/company/personal/user/7/",
                "departments": [
                    {
                        "id": 15,
                        "name": "Отдел продаж"
                    }
                ],
                "teams": []
            }
        ]
    },
    "time": {
        "start": 1780407400,
        "finish": 1780407400.143201,
        "duration": 0.14320111274719238,
        "processing": 0.11092114448547363,
        "date_start": "2026-06-02T16:36:40+03:00",
        "date_finish": "2026-06-02T16:36:40+03:00",
        "operating_reset_at": 1780408000,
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
|| **result.items**
[`array`](../../data-types.md) | Найденные сотрудники. [Поля элемента](#items). Если никого не нашлось, массив пустой ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **name**
[`string`](../../data-types.md) | Имя сотрудника в формате, который настроен в Битрикс24, например имя и фамилия ||
|| **workPosition**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Должность. Если должность не указана, возвращается `null` или пустая строка ||
|| **avatar**
[`string`](../../data-types.md) | Ссылка на аватар. Если фото нет, возвращается картинка по умолчанию из настроек Битрикс24, а если ее нет — пустая строка ||
|| **url**
[`string`](../../data-types.md) | Относительная ссылка на профиль сотрудника, например `/company/personal/user/7/` ||
|| **departments**
[`object[]`](../../data-types.md) | Отделы сотрудника. Поля элемента:
- `id` — идентификатор отдела, `integer`
- `name` — название отдела, `string` ||
|| **teams**
[`object[]`](../../data-types.md) | Команды сотрудника в том же формате, что `departments`: `id` и `name`. Если сотрудник не состоит в командах, массив пустой ||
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
                "message": "Parameter \"name\" is required.",
                "field": "MISSING_NAME"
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
|| `MISSING_NAME` | Parameter `"name"` is required. | Передайте непустую строку поиска в `name` ||
|#

#### Ошибки в параметре `select`

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `#FIELD#` для объекта `EmployeeDto` | Передайте только поля сотрудника из списка ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `#SELECT#` | Передайте `select` как массив строк ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что текущий пользователь привязан к отделу в структуре компании ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-employee-subordinates.md)
- [{#T}](./humanresources-employee-count.md)
- [{#T}](./index.md)
