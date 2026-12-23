# Создать отдел humanresources.node.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Добавление новых отделов» или «Добавление новых команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.add` создает новый отдел или команду.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../data-types.md) | Тип создаваемого элемента структуры.

Возможные значения:

- `DEPARTMENT` — отдел
- `TEAM` — команда ||
|| **name***
[`string`](../../data-types.md) | Название отдела или команды ||
|| **parentId***
[`integer`](../../data-types.md) | Идентификатор родительского отдела или команды. Отдел можно создать только внутри отдела, команду — внутри отдела или другой команды.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **description**
[`string`](../../data-types.md) | Описание отдела или команды ||
|| **colorName**
[`string`](../../data-types.md) | Цвет команды.

Возможные значения:

- `blue` — синий
- `green` — зеленый
- `cyan` — голубой
- `orange` — оранжевый
- `purple` — фиолетовый
- `pink` — розовый

Метод не проверяет значение: другую строку он сохранит без ошибки ||
|| **userIds**
[`object`](../../data-types.md) | Пользователи, которых нужно добавить в отдел или команду. [Описание структуры объекта](#userids)

Идентификаторы пользователей можно получить методом [user.get](../../user/user-get.md). Если пользователя с таким идентификатором нет, метод не добавит его и не вернет ошибку ||
|| **moveUsersToNode**
[`boolean`](../../data-types.md) | Определяет, нужно ли переводить пользователей из `userIds` в новый отдел.

Возможные значения:

- `true` — пользователи перестают числиться в прежнем отделе и переходят в новый отдел
- `false` — пользователи только добавляются в новый отдел

По умолчанию: `false`

Используйте, если `type` равно `DEPARTMENT` ||
|| **createChat**
[`boolean`](../../data-types.md) | Определяет, нужно ли создать новый чат для отдела или команды.

Возможные значения:

- `true` — создать чат
- `false` — не создавать чат

По умолчанию: `false` ||
|| **bindingChatIds**
[`array`](../../data-types.md) | Массив идентификаторов существующих чатов, которые нужно привязать к отделу или команде.

Идентификаторы чатов можно получить методом [im.recent.list](../../chats/im-recent-list.md) ||
|| **createChannel**
[`boolean`](../../data-types.md) | Определяет, нужно ли создать новый канал для отдела или команды.

Возможные значения:

- `true` — создать канал
- `false` — не создавать канал

По умолчанию: `false` ||
|| **bindingChannelIds**
[`array`](../../data-types.md) | Массив идентификаторов существующих каналов, которые нужно привязать к отделу или команде.

Идентификаторы каналов можно получить методом [im.recent.list](../../chats/im-recent-list.md) ||
|| **createCollab**
[`boolean`](../../data-types.md) | Определяет, нужно ли создать новый коллаб для отдела или команды, если коллабы доступны в тарифе.

Возможные значения:

- `true` — создать коллаб
- `false` — не создавать коллаб

По умолчанию: `false` ||
|| **bindingCollabIds**
[`array`](../../data-types.md) | Массив идентификаторов существующих коллабов, которые нужно привязать к отделу или команде.

Идентификаторы коллабов можно получить методом [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md) ||
|| **settings**
[`object`](../../data-types.md) | Роли, которые согласуют бизнес-процессы и получают отчеты. [Описание структуры объекта](#settings).

Метод сохранит любые роли, даже недопустимые. Если нужна проверка, задайте настройки после создания методом [humanresources.node.settings.update](./humanresources-node-settings-update.md): он вернет ошибку, если роль не подходит. Имена ключей и формат значений у него другие ||
|#

### Параметр userIds {#userids}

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

### Параметр settings {#settings}

Передавайте в объекте ключи `BUSINESS_PROC_AUTHORITY` и `REPORTS_AUTHORITY`. С неизвестным ключом метод вернет ошибку `Invalid setting type.` и не создаст отдел или команду.

Роли передавайте массивом внутри ключа `values`, например `{"BUSINESS_PROC_AUTHORITY": {"values": ["HEAD", "DEPUTY_HEAD"]}}`. Если передать массив без `values`, метод создаст отдел или команду, но настройку не сохранит и ошибку не вернет.

#|
|| **Название**
`тип` | **Описание** ||
|| **BUSINESS_PROC_AUTHORITY**
[`object`](../../data-types.md) | Роли, которые согласуют бизнес-процессы отдела или команды. Передайте их в массиве `values`.

Допустимые роли:

- для отдела — `HEAD`, `DEPUTY_HEAD`
- для команды — `HEAD`, `TEAM_HEAD`, `TEAM_EMPLOYEE` ||
|| **REPORTS_AUTHORITY**
[`object`](../../data-types.md) | Роли, которые получают отчеты сотрудников отдела или команды. Передайте их в массиве `values`.

Допустимые роли:

- для отдела — `HEAD`, `DEPUTY_HEAD`
- для команды — `HEAD`, `DEPUTY_HEAD`, `ALL_DEPARTMENT_HEADS`, `TEAM_HEAD`, `TEAM_DEPUTY`, `TEAM_EMPLOYEE` ||
|#

Что означает каждая роль, описано в разделе [Роли в настройках](./humanresources-node-settings-update.md#roles). Сохраненные настройки возвращает метод [humanresources.node.settings.get](./humanresources-node-settings-get.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Отдел маркетинга","parentId":1,"description":"Отвечает за продвижение","userIds":{"MEMBER_HEAD":[7],"MEMBER_EMPLOYEE":[12,15]},"moveUsersToNode":true,"createChat":true,"bindingChatIds":[31],"settings":{"BUSINESS_PROC_AUTHORITY":{"values":["HEAD","DEPUTY_HEAD"]},"REPORTS_AUTHORITY":{"values":["HEAD"]}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Отдел маркетинга","parentId":1,"description":"Отвечает за продвижение","userIds":{"MEMBER_HEAD":[7],"MEMBER_EMPLOYEE":[12,15]},"moveUsersToNode":true,"createChat":true,"bindingChatIds":[31],"settings":{"BUSINESS_PROC_AUTHORITY":{"values":["HEAD","DEPUTY_HEAD"]},"REPORTS_AUTHORITY":{"values":["HEAD"]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeAddResult = {
      id: number
      name: string
      type: string
      structureId: number
      parentId: number
      description: string
      accessCode: string | null
      userCount: number
      colorName: string | null
      xmlId: string | null
      createdAt: ISODate | null
      updatedAt: ISODate | null
      members: Array<{
        userId: number
        name: string
        workPosition: string | null
        role: string
        avatar: string
        url: string
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeAddResult>({
        method: 'humanresources.node.add',
        params: {
          type: 'DEPARTMENT',
          name: 'Marketing department',
          parentId: 1,
          description: 'Handles promotion',
          userIds: {
            MEMBER_HEAD: [7],
            MEMBER_EMPLOYEE: [12, 15],
          },
          moveUsersToNode: true,
          createChat: true,
          bindingChatIds: [31],
          settings: {
            BUSINESS_PROC_AUTHORITY: { values: ['HEAD', 'DEPUTY_HEAD'] },
            REPORTS_AUTHORITY: { values: ['HEAD'] },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Node created:', result.id, result.name, result.type)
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
      async function addNode() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.add',
            params: {
              type: 'DEPARTMENT',
              name: 'Marketing department',
              parentId: 1,
              description: 'Handles promotion',
              userIds: {
                MEMBER_HEAD: [7],
                MEMBER_EMPLOYEE: [12, 15],
              },
              moveUsersToNode: true,
              createChat: true,
              bindingChatIds: [31],
              settings: {
                BUSINESS_PROC_AUTHORITY: { values: ['HEAD', 'DEPUTY_HEAD'] },
                REPORTS_AUTHORITY: { values: ['HEAD'] },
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
          console.info('Node created:', result.id, result.name, result.type)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addNode)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    user_ids = {
        "MEMBER_HEAD": [
            7,
        ],
        "MEMBER_EMPLOYEE": [
            12,
            15,
        ],
    }

    settings = {
        "BUSINESS_PROC_AUTHORITY": {
            "values": [
                "HEAD",
                "DEPUTY_HEAD",
            ],
        },
        "REPORTS_AUTHORITY": {
            "values": [
                "HEAD",
            ],
        },
    }

    try:
        bitrix_response = client.humanresources.node.add(
            type='DEPARTMENT',
            name='Отдел маркетинга',
            parent_id=1,
            description='Отвечает за продвижение',
            user_ids=user_ids,
            move_users_to_node=True,
            create_chat=True,
            binding_chat_ids=[
                31,
            ],
            settings=settings,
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
                'humanresources.node.add',
                [
                    'type' => 'DEPARTMENT',
                    'name' => 'Отдел маркетинга',
                    'parentId' => 1,
                    'description' => 'Отвечает за продвижение',
                    'userIds' => [
                        'MEMBER_HEAD' => [7],
                        'MEMBER_EMPLOYEE' => [12, 15],
                    ],
                    'moveUsersToNode' => true,
                    'createChat' => true,
                    'bindingChatIds' => [31],
                    'settings' => [
                        'BUSINESS_PROC_AUTHORITY' => ['values' => ['HEAD', 'DEPUTY_HEAD']],
                        'REPORTS_AUTHORITY' => ['values' => ['HEAD']],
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
        echo 'Error creating department: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.add',
        {
            type: 'DEPARTMENT',
            name: 'Отдел маркетинга',
            parentId: 1,
            description: 'Отвечает за продвижение',
            userIds: {
                MEMBER_HEAD: [7],
                MEMBER_EMPLOYEE: [12, 15]
            },
            moveUsersToNode: true,
            createChat: true,
            bindingChatIds: [31],
            settings: {
                BUSINESS_PROC_AUTHORITY: { values: ['HEAD', 'DEPUTY_HEAD'] },
                REPORTS_AUTHORITY: { values: ['HEAD'] }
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
        'humanresources.node.add',
        [
            'type' => 'DEPARTMENT',
            'name' => 'Отдел маркетинга',
            'parentId' => 1,
            'description' => 'Отвечает за продвижение',
            'userIds' => [
                'MEMBER_HEAD' => [7],
                'MEMBER_EMPLOYEE' => [12, 15]
            ],
            'moveUsersToNode' => true,
            'createChat' => true,
            'bindingChatIds' => [31],
            'settings' => [
                'BUSINESS_PROC_AUTHORITY' => ['values' => ['HEAD', 'DEPUTY_HEAD']],
                'REPORTS_AUTHORITY' => ['values' => ['HEAD']]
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
    res, err := client.Core().Call(ctx, "humanresources.node.add", b24.Params{
    	"type":        "DEPARTMENT",
    	"name":        "Отдел маркетинга",
    	"parentId":    1,
    	"description": "Отвечает за продвижение",
    	"userIds": b24.Params{
    		"MEMBER_HEAD":     []int{7},
    		"MEMBER_EMPLOYEE": []int{12, 15},
    	},
    	"moveUsersToNode": true,
    	"createChat":      true,
    	"bindingChatIds":  []int{31},
    	"settings": b24.Params{
    		"BUSINESS_PROC_AUTHORITY": b24.Params{"values": []string{"HEAD", "DEPUTY_HEAD"}},
    		"REPORTS_AUTHORITY":       b24.Params{"values": []string{"HEAD"}},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.add: %w", err)
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	ParentID    b24.ID `json:"parentId"`
    	Description string `json:"description"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "type": "DEPARTMENT",
        "name": "Отдел маркетинга",
        "parentId": 1,
        "description": "Отвечает за продвижение",
        "userIds": {"MEMBER_HEAD": [7], "MEMBER_EMPLOYEE": [12, 15]},
        "moveUsersToNode": true,
        "createChat": true,
        "bindingChatIds": [31],
        "createChannel": false,
        "createCollab": false,
        "settings": {
            "BUSINESS_PROC_AUTHORITY": {"values": ["HEAD", "DEPUTY_HEAD"]},
            "REPORTS_AUTHORITY": {"values": ["HEAD"]}
        }
    });
    let result: Value = client.call_json("humanresources.node.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 44,
        "name": "Отдел маркетинга",
        "type": "DEPARTMENT",
        "structureId": 1,
        "parentId": 1,
        "description": "Отвечает за продвижение",
        "accessCode": null,
        "userCount": 3,
        "colorName": null,
        "xmlId": null,
        "createdAt": null,
        "updatedAt": null,
        "members": [
            {
                "userId": 7,
                "name": "Анна Смирнова",
                "workPosition": "Руководитель отдела маркетинга",
                "role": "MEMBER_HEAD",
                "avatar": "https://example.bitrix24.ru/upload/main/1/avatar.jpg",
                "url": "/company/personal/user/7/"
            },
            {
                "userId": 12,
                "name": "Иван Петров",
                "workPosition": "Маркетолог",
                "role": "MEMBER_EMPLOYEE",
                "avatar": "",
                "url": "/company/personal/user/12/"
            },
            {
                "userId": 15,
                "name": "Мария Орлова",
                "workPosition": null,
                "role": "MEMBER_EMPLOYEE",
                "avatar": "",
                "url": "/company/personal/user/15/"
            }
        ]
    },
    "time": {
        "start": 1780388120,
        "finish": 1780388120.645321,
        "duration": 0.6453211307525635,
        "processing": 0.6032140254974365,
        "date_start": "2026-06-02T11:15:20+03:00",
        "date_finish": "2026-06-02T11:15:20+03:00",
        "operating_reset_at": 1780388720,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными созданного элемента структуры ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор созданного отдела или команды ||
|| **name**
[`string`](../../data-types.md) | Название отдела или команды ||
|| **type**
[`string`](../../data-types.md) | Тип элемента структуры: `DEPARTMENT` — отдел, `TEAM` — команда ||
|| **structureId**
[`integer`](../../data-types.md) | Идентификатор структуры компании ||
|| **parentId**
[`integer`](../../data-types.md) | Идентификатор родительского отдела или команды ||
|| **description**
[`string`](../../data-types.md) | Описание отдела или команды. Если не задано — пустая строка ||
|| **accessCode**
[`string`](../../data-types.md) | Код, которым отдел или команду обозначают при выдаче прав доступа, например `SN44`. Сразу после создания может быть `null`, тогда получите код методом [humanresources.node.get](./humanresources-node-get.md) ||
|| **userCount**
[`integer`](../../data-types.md) | Количество пользователей в отделе или команде ||
|| **colorName**
[`string`](../../data-types.md) | Цвет команды. Если не задан — `null` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор отдела или команды. Если не задан — `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Дата и время создания отдела или команды. Сразу после создания может быть `null` ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата и время последнего обновления отдела или команды. Сразу после создания может быть `null` ||
|| **members**
[`array`](../../data-types.md) | Пользователи, добавленные в отдел или команду [(подробное описание)](#members). Если их нет — `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива members {#members}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **name**
[`string`](../../data-types.md) | Имя и фамилия пользователя ||
|| **workPosition**
[`string`](../../data-types.md) | Должность. Если не заполнена — `null` или пустая строка ||
|| **role**
[`string`](../../data-types.md) | Роль пользователя в отделе или команде. Значения совпадают с ключами объекта [userIds](#userids), например `MEMBER_HEAD` ||
|| **avatar**
[`string`](../../data-types.md) | Ссылка на фотографию пользователя. Если фотографии нет — пустая строка ||
|| **url**
[`string`](../../data-types.md) | Относительная ссылка на профиль пользователя, например `/company/personal/user/7/` ||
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

В ключе `field` объекта `validation` вместо имени параметра может прийти код причины, например `MISSING_NAME`.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_NAME` | Parameter "name" is required. | Передайте название отдела или команды ||
|| `MISSING_PARENTID` | Parameter "parentId" is required. | Передайте идентификатор родительского отдела или команды ||
|| `MISSING_TYPE` | Parameter "type" is required. | Передайте `type` со значением `DEPARTMENT` или `TEAM` ||
|| `INVALID_TYPE` | Invalid "type" value. Allowed: DEPARTMENT, TEAM. | Используйте `DEPARTMENT` для отдела или `TEAM` для команды ||
|| `-` | The parent type does not match the type of the node being created. | Отдел нельзя создать внутри команды. Передайте в `parentId` идентификатор отдела ||
|| `settings` | Invalid setting type. | Передайте в `settings` только ключи `BUSINESS_PROC_AUTHORITY` и `REPORTS_AUTHORITY` ||
|| `STRUCTURE_NOT_FOUND` | Default structure not found. | Проверьте, что структура компании создана и доступна ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у пользователя есть право создавать отдел или команду у указанного родителя ||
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
|| `-` | Запись с ID = `#ID#` не найдена | Отдела или команды с идентификатором из `parentId` нет. Проверьте идентификатор методом [humanresources.node.list](./humanresources-node-list.md). Если в тексте ошибки ID = `0`, в `parentId` передан ноль или не число ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-get.md)
- [{#T}](./humanresources-node-edit.md)
- [{#T}](./humanresources-node-list.md)
- [{#T}](./index.md)
