# Обновить состав участников отдела humanresources.node.member.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Добавление сотрудников в отдел» или «Добавление участников в команду»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.member.set` задает полный состав участников отдела или команды по ролям: добавляет новых участников, меняет роли и удаляет тех, кого нет в запросе.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **nodeId***
[`integer`](../../data-types.md) | Идентификатор отдела или команды.

Идентификатор можно получить методом [humanresources.node.list](../node/humanresources-node-list.md) ||
|| **userIds***
[`object`](../../data-types.md) | Объект, в котором ключ — код роли, а значение — массив идентификаторов пользователей, например `{"MEMBER_HEAD": [7], "MEMBER_EMPLOYEE": [18, 25]}`. [Описание структуры объекта](#userids)

Метод добавляет новых участников, обновляет роли существующих и удаляет из отдела или команды пользователей, которых нет во входном объекте `userIds`. Если роль не передана, участники с этой ролью тоже удаляются. Из других отделов и команд пользователи не удаляются.

Метод работает только с пользователями, которые уже состоят хотя бы в одном отделе структуры компании. Остальные идентификаторы, например несуществующие, метод пропускает без ошибки.

Сотрудника нельзя удалить из отдела, если это его единственный отдел. В этом случае метод возвращает ошибку `MEMBER_DELETE_FAILED` и никого не удаляет. Новые участники и измененные роли при этом сохраняются.

Идентификаторы пользователей можно получить методом [user.get](../../user/user-get.md) ||
|#

### Параметр userIds {#userids}

Передавайте роли, которые подходят к типу объекта в `nodeId`: для отдела — `MEMBER_HEAD`, `MEMBER_DEPUTY_HEAD`, `MEMBER_EMPLOYEE`, для команды — `MEMBER_TEAM_HEAD`, `MEMBER_TEAM_DEPUTY_HEAD`, `MEMBER_TEAM_EMPLOYEE`. Роль другого типа вернет ошибку `INVALID_ROLE`. Каждый ключ необязателен, значение — массив идентификаторов пользователей.

#|
|| **Название**
`тип` | **Описание** ||
|| **MEMBER_HEAD**
[`array`](../../data-types.md) | Идентификаторы руководителей отдела ||
|| **MEMBER_DEPUTY_HEAD**
[`array`](../../data-types.md) | Идентификаторы заместителей руководителя отдела ||
|| **MEMBER_EMPLOYEE**
[`array`](../../data-types.md) | Идентификаторы сотрудников отдела ||
|| **MEMBER_TEAM_HEAD**
[`array`](../../data-types.md) | Идентификаторы руководителей команды ||
|| **MEMBER_TEAM_DEPUTY_HEAD**
[`array`](../../data-types.md) | Идентификаторы заместителей руководителя команды ||
|| **MEMBER_TEAM_EMPLOYEE**
[`array`](../../data-types.md) | Идентификаторы участников команды ||
|#

{% note warning "" %}

Если после проверки в `userIds` не останется ни одного сотрудника, например все массивы пустые или содержат только несуществующих пользователей, метод удалит из отдела или команды всех участников. Перед вызовом убедитесь, что в запросе есть все, кто должен остаться

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.member.set`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"userIds":{"MEMBER_HEAD":[7],"MEMBER_DEPUTY_HEAD":[12],"MEMBER_EMPLOYEE":[18,25,31]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.member.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"userIds":{"MEMBER_HEAD":[7],"MEMBER_DEPUTY_HEAD":[12],"MEMBER_EMPLOYEE":[18,25,31]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.member.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeMemberSetResult = {
      success: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeMemberSetResult>({
        method: 'humanresources.node.member.set',
        params: {
          nodeId: 15,
          userIds: {
            MEMBER_HEAD: [7],
            MEMBER_DEPUTY_HEAD: [12],
            MEMBER_EMPLOYEE: [18, 25, 31],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.success)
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
      async function setNodeMembers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.member.set',
            params: {
              nodeId: 15,
              userIds: {
                MEMBER_HEAD: [7],
                MEMBER_DEPUTY_HEAD: [12],
                MEMBER_EMPLOYEE: [18, 25, 31],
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
          console.info(result.success)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setNodeMembers)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    user_ids = {
        "MEMBER_HEAD": [
            7,
        ],
        "MEMBER_DEPUTY_HEAD": [
            12,
        ],
        "MEMBER_EMPLOYEE": [
            18,
            25,
            31,
        ],
    }

    try:
        bitrix_response = client.humanresources.node.member.set(
            node_id=15,
            user_ids=user_ids,
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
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
                'humanresources.node.member.set',
                [
                    'nodeId' => 15,
                    'userIds' => [
                        'MEMBER_HEAD' => [7],
                        'MEMBER_DEPUTY_HEAD' => [12],
                        'MEMBER_EMPLOYEE' => [18, 25, 31],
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

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.member.set',
        {
            nodeId: 15,
            userIds: {
                MEMBER_HEAD: [7],
                MEMBER_DEPUTY_HEAD: [12],
                MEMBER_EMPLOYEE: [18, 25, 31]
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.member.set',
        [
            'nodeId' => 15,
            'userIds' => [
                'MEMBER_HEAD' => [7],
                'MEMBER_DEPUTY_HEAD' => [12],
                'MEMBER_EMPLOYEE' => [18, 25, 31]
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
    res, err := client.Core().Call(ctx, "humanresources.node.member.set", b24.Params{
    	"nodeId": 15,
    	"userIds": b24.Params{
    		"MEMBER_HEAD":        []int{7},
    		"MEMBER_DEPUTY_HEAD": []int{12},
    		"MEMBER_EMPLOYEE":    []int{18, 25, 31},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.member.set: %w", err)
    }

    var item struct {
    	Success bool `json:"success"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Success)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "nodeId": 15,
        "userIds": {
            "MEMBER_HEAD": [7],
            "MEMBER_DEPUTY_HEAD": [12],
            "MEMBER_EMPLOYEE": [18, 25, 31]
        }
    });
    let result: Value = client.call_json("humanresources.node.member.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "success": true
    },
    "time": {
        "start": 1780405900,
        "finish": 1780405900.242662,
        "duration": 0.2426619529724121,
        "processing": 0.19870305061340332,
        "date_start": "2026-06-02T16:11:40+03:00",
        "date_finish": "2026-06-02T16:11:40+03:00",
        "operating_reset_at": 1780406500,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с результатом операции ||
|| **success**
[`boolean`](../../data-types.md) | Значение `true`, если запрос прошел проверки и метод сохранил изменения. Метод возвращает `true`, даже если часть идентификаторов пропущена, потому что пользователи не состоят ни в одном отделе ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "Invalid roles: MEMBER_OWNER. Allowed: MEMBER_HEAD, MEMBER_DEPUTY_HEAD, MEMBER_EMPLOYEE.",
                "field": "INVALID_ROLE"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

Ошибки проверяются в таком порядке: обязательные параметры, существование отдела или команды, права пользователя, допустимость ролей.

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_NODEID` | Parameter "nodeId" is required. | Передайте идентификатор отдела или команды ||
|| `MISSING_USERIDS` | Parameter "userIds" is required and must be a non-empty array. | Передайте объект с ролями и списками пользователей ||
|| `INVALID_ROLE` | Invalid roles: MEMBER_OWNER. Allowed: MEMBER_HEAD, MEMBER_DEPUTY_HEAD, MEMBER_EMPLOYEE. | Ключ объекта `userIds` не подходит к типу объекта в `nodeId`. Передайте только роли, перечисленные после `Allowed` ||
|| `MEMBER_DELETE_FAILED` | Нельзя удалить сотрудника из основного отдела. | Этот отдел — единственный у одного из сотрудников, которых нет в `userIds`. Добавьте сотрудника в другой отдел методом [humanresources.node.member.add](./humanresources-node-member-add.md) или переведите методом [humanresources.node.member.move](./humanresources-node-member-move.md), затем повторите запрос. Новые участники и измененные роли из первого запроса уже сохранены, повторный запрос их не изменит ||
|| `MEMBER_DELETE_FAILED` | Не удалось удалить сотрудника — его данные сейчас изменяются. Попробуйте ещё раз позже | Данные сотрудника в этот момент меняет другая операция. Повторите запрос позже ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у пользователя есть право изменять состав участников в этом отделе или команде ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Добавьте scope `humanresources` вебхуку или приложению ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `15` не найдена | Передайте идентификатор существующего отдела или команды. Строка вместо числа в `nodeId` превращается в `0`, и метод тоже вернет эту ошибку ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-member-add.md)
- [{#T}](./humanresources-node-member-remove.md)
- [{#T}](./index.md)

<!-- Generated by skill-1-gen-docs from source: C:\Users\g.m.tagirova\github\b24-rest-docs\api-reference\rest-v3\OpenAPI.md; C:\Users\g.m.tagirova\original-bitrix\modules\humanresources\lib\Rest\Controller\Node\Member.php -->
<!-- Generated: 2026-06-02 -->
