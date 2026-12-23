# Получить участников отдела humanresources.node.member.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр отделов» или «Просмотр команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.member.list` возвращает участников отдела или команды: идентификатор пользователя, имя, должность, роль, аватар и ссылку на профиль.

В список попадают только прямые участники: сотрудников дочерних отделов и команд метод не возвращает. Участники идут по порядку, в котором их добавляли в отдел или команду, и этот порядок не меняется между запросами.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **nodeId***
[`integer`](../../data-types.md) | Идентификатор отдела или команды, положительное число.

Идентификатор можно получить методом [humanresources.node.list](../node/humanresources-node-list.md) ||
|| **select**
[`array`](../../data-types.md) | Поля, которые нужно вернуть.

Возможные значения:

- `userId` — идентификатор пользователя
- `name` — имя и фамилия
- `workPosition` — должность
- `role` — роль в отделе или команде
- `avatar` — ссылка на фотографию
- `url` — ссылка на профиль

Если параметр не передан, метод возвращает все поля ||
|| **pagination**
[`object`](../../data-types.md) | Постраничная навигация. [Описание объекта](#pagination) ||
|#

Другие параметры метод не принимает: например, `filter` вызывает ошибку `Only nodeId, pagination and select are allowed.`

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Количество участников на странице. Значения больше `1000` уменьшаются до `1000`.

По умолчанию: `50` ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Если передан `page`, параметр `offset` не учитывается ||
|| **offset**
[`integer`](../../data-types.md) | Сколько участников пропустить от начала списка ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.member.list`

{% endnote %}

Примеры получают первую страницу участников отдела `15`: до 50 человек с идентификатором, именем, должностью и ролью.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"select":["userId","name","workPosition","role"],"pagination":{"limit":50,"page":1}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.member.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"nodeId":15,"select":["userId","name","workPosition","role"],"pagination":{"limit":50,"page":1}}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.member.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeMember = {
      userId: number
      name: string | null
      workPosition: string | null
      role: string | null
    }

    type NodeMemberListResult = {
      items: NodeMember[]
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeMemberListResult>({
        method: 'humanresources.node.member.list',
        params: {
          nodeId: 15,
          select: ['userId', 'name', 'workPosition', 'role'],
          pagination: {
            limit: 50,
            page: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        for (const member of result.items) {
          console.info(member.userId, member.name, member.role)
        }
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
      async function listNodeMembers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.member.list',
            params: {
              nodeId: 15,
              select: ['userId', 'name', 'workPosition', 'role'],
              pagination: {
                limit: 50,
                page: 1,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((member) => {
            console.info(member.userId, member.name, member.role)
          })
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listNodeMembers)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `call_method` токена клиента с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.member.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "nodeId": 15,
                "select": ["userId", "name", "workPosition", "role"],
                "pagination": {
                    "limit": 50,
                    "page": 1,
                },
            },
            prefer_version=3,
        )
        for member in response["result"]["items"]:
            print(member["userId"], member["name"], member["role"])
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
                'humanresources.node.member.list',
                [
                    'nodeId' => 15,
                    'select' => ['userId', 'name', 'workPosition', 'role'],
                    'pagination' => [
                        'limit' => 50,
                        'page' => 1,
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
        echo 'Error getting node members: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.member.list',
        {
            nodeId: 15,
            select: ['userId', 'name', 'workPosition', 'role'],
            pagination: {
                limit: 50,
                page: 1
            }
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
        'humanresources.node.member.list',
        [
            'nodeId' => 15,
            'select' => ['userId', 'name', 'workPosition', 'role'],
            'pagination' => [
                'limit' => 50,
                'page' => 1
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.member.list", b24.Params{
    	"nodeId": 15,
    	"select": []string{"userId", "name", "workPosition", "role"},
    	"pagination": b24.Params{
    		"limit": 50,
    		"page":  1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.member.list: %w", err)
    }

    var list struct {
    	Items []struct {
    		UserID       b24.ID  `json:"userId"`
    		Name         *string `json:"name"`
    		WorkPosition *string `json:"workPosition"`
    		Role         *string `json:"role"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &list); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, member := range list.Items {
    	fmt.Println(member.UserID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "nodeId": 15,
        "select": ["userId", "name", "workPosition", "role"],
        "pagination": {"limit": 50, "page": 1}
    });
    let result: Value = client.call_json("humanresources.node.member.list", &params).await?;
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
                "name": "Анна Смирнова",
                "workPosition": "Руководитель отдела продаж",
                "role": "MEMBER_HEAD"
            },
            {
                "userId": 12,
                "name": "Иван Петров",
                "workPosition": null,
                "role": "MEMBER_EMPLOYEE"
            }
        ]
    },
    "time": {
        "start": 1797329860,
        "finish": 1797329860.284512,
        "duration": 0.2845120429992676,
        "processing": 0.2311549186706543,
        "date_start": "2026-12-15T13:17:40+03:00",
        "date_finish": "2026-12-15T13:17:40+03:00",
        "operating_reset_at": 1797330460,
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
|| **items**
[`array`](../../data-types.md) | Участники отдела или команды [(подробное описание)](#items). Если участников нет или страница пустая — `[]`. Общего количества участников ответ не содержит ||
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
[`string`](../../data-types.md) | Имя и фамилия пользователя ||
|| **workPosition**
[`string`](../../data-types.md) | Должность. Если не заполнена — `null` ||
|| **role**
[`string`](../../data-types.md) | Роль участника. У участника с несколькими ролями возвращается старшая: руководитель, затем заместитель, затем сотрудник.

Роли в отделе:

- `MEMBER_HEAD` — руководитель отдела
- `MEMBER_DEPUTY_HEAD` — заместитель руководителя отдела
- `MEMBER_EMPLOYEE` — сотрудник отдела

Роли в команде:

- `MEMBER_TEAM_HEAD` — руководитель команды
- `MEMBER_TEAM_DEPUTY_HEAD` — заместитель руководителя команды
- `MEMBER_TEAM_EMPLOYEE` — участник команды ||
|| **avatar**
[`string`](../../data-types.md) | Ссылка на фотографию пользователя или на аватар по умолчанию ||
|| **url**
[`string`](../../data-types.md) | Относительная ссылка на профиль пользователя, например `/company/personal/user/7/` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `15` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `nodeId` | Обязательное поле `nodeId` не указано | Добавьте `nodeId` в тело запроса ||
|| `nodeId` | В поле `nodeId` требуется тип данных `positive integer` для такого запроса | Передайте идентификатор положительным целым числом ||
|| `-` | Only nodeId, pagination and select are allowed. | Уберите из запроса другие параметры, например `filter` или `order` ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права просматривать отдел или команду ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте scope `humanresources` ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `#ID#` не найдена | Отдела или команды с таким `nodeId` нет. Проверьте идентификатор методом [humanresources.node.list](../node/humanresources-node-list.md) ||
|#

#### Ошибки в параметре `select`

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `#FIELD#` для сущности `NodeMemberDto` | Передайте в `select` только поля `userId`, `name`, `workPosition`, `role`, `avatar`, `url` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-member-add.md)
- [{#T}](./humanresources-node-member-set.md)
- [{#T}](./index.md)
