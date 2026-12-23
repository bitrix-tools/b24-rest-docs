# Добавить задачу v 3.0 tasks.task.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`tasks`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../rest-v3.md).

{% endnote %}

Метод `tasks.task.add` добавляет новую задачу.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../data-types.md) | Поля задачи. Для создания задачи заполните [обязательные поля](#fields), без них операция создания не будет выполнена ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **title***
[`string`](../data-types.md) | Название задачи ||
|| **creatorId***
[`integer`](../data-types.md) | Идентификатор постановщика.
Идентификатор сотрудника можно получить методом [user.get](../user/user-get.md) ||
|| **responsibleId***
[`integer`](../data-types.md) | Идентификатор исполнителя.
Идентификатор сотрудника можно получить методом [user.get](../user/user-get.md) ||
|| **description**
[`string`](../data-types.md) | Описание задачи ||
|| **deadline**
[```datetime | null```](../data-types.md) | Крайний срок в формате ISO 8601, например `2025-12-31T23:59:59+02:00` ||
|| **startPlan**
[```datetime | null```](../data-types.md) | Плановая дата начала в формате ISO 8601 ||
|| **endPlan**
[```datetime | null```](../data-types.md) | Плановая дата окончания в формате ISO 8601. Должна быть позже `startPlan` ||
|| **priority**
[`string`](../data-types.md) | Приоритет задачи. Возможные значения:
- `high` — высокий
- `average` — средний
- `low` — низкий

По умолчанию `average` ||
|| **needsControl**
[`boolean`](../data-types.md) | Контроль задачи постановщиком:
- `true` — после завершения исполнителем задача ждет проверки постановщика
- `false` — задача завершается без проверки

По умолчанию `false` ||
|| **groupId**
[`integer`](../data-types.md) | Идентификатор группы или проекта. `0` — задача без группы. Получить идентификатор можно методом [sonet_group.get](../sonet-group/sonet-group-get.md) ||
|| **stageId**
[`integer`](../data-types.md) | Идентификатор стадии канбана группы из `groupId`. Стадия должна относиться к этой группе, иначе метод вернет [ошибку стадии](#stage-errors) ||
|| **parentId**
[```integer | null```](../data-types.md) | Идентификатор родительской задачи ||
|| **crmItemIds**
[`array<string>`](../data-types.md) | Идентификаторы связанных объектов CRM, например `["L_1000959"]`. Формат элемента:
- `L_XX` — лид
- `D_XX` — сделка
- `C_XX` — контакт
- `CO_XX` — компания
- `SI_XX` — счет
- `TXX_XX` — смарт-процесс ||
|#

Соисполнителей и наблюдателей этим методом указать нельзя: поля `accomplices` и `auditors` вызывают ошибку `Поле "accomplices" не доступно к заполнению`. Полный список полей — в [описании полей задачи](./fields-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/tasks.task.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Название задачи","deadline":"2025-12-31T23:59:59+02:00","creatorId":29,"responsibleId":1,"crmItemIds":["L_1000959"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Название задачи","deadline":"2025-12-31T23:59:59+02:00","creatorId":29,"responsibleId":1,"crmItemIds":["L_1000959"]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskAddResult = {
      item: {
        id: number
        title: string
        description: string
        deadline: ISODate | null
        priority: string
        status: string
        parentId: number | null
        crmItemIds: string[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskAddResult>({
        method: 'tasks.task.add',
        params: {
          fields: {
            title: 'Название задачи',
            deadline: '2025-12-31T23:59:59+02:00',
            creatorId: 29,
            responsibleId: 1,
            crmItemIds: ['L_1000959'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Task created:', result.item.id, result.item.title, result.item.status)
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
      async function addTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.add',
            params: {
              fields: {
                title: 'Название задачи',
                deadline: '2025-12-31T23:59:59+02:00',
                creatorId: 29,
                responsibleId: 1,
                crmItemIds: ['L_1000959'],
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
          console.info('Task created:', result.item.id, result.item.title, result.item.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # без prefer_version=3 вызов уйдет в метод прошлой версии

    fields = {
        "title": "Название задачи",
        "deadline": "2025-12-31T23:59:59+02:00",
        "creatorId": 29,
        "responsibleId": 1,
        "crmItemIds": [
            "L_1000959",
        ],
    }

    try:
        bitrix_response = client.tasks.task.add(
            fields=fields,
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
                'tasks.task.add',
                [
                    'fields' => [
                        'title' => 'Название задачи',
                        'deadline' => '2025-12-31T23:59:59+02:00',
                        'creatorId' => 29,
                        'responsibleId' => 1,
                        'crmItemIds' => ['L_1000959'],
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
        echo 'Error creating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'tasks.task.add',
        {
            fields: {
                title: 'Название задачи',
                deadline: '2025-12-31T23:59:59+02:00',
                creatorId: 29,
                responsibleId: 1,
                crmItemIds: ['L_1000959'],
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
        'tasks.task.add',
        [
            'fields' => [
                'title' => 'Название задачи',
                'deadline' => '2025-12-31T23:59:59+02:00',
                'creatorId' => 29,
                'responsibleId' => 1,
                'crmItemIds' => ['L_1000959']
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
    res, err := client.Core().Call(ctx, "tasks.task.add", b24.Params{
    	"fields": b24.Params{
    		"title":         "Название задачи",
    		"deadline":      "2025-12-31T23:59:59+02:00",
    		"creatorId":     29,
    		"responsibleId": 1,
    		"crmItemIds":    []string{"L_1000959"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "item".
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID           b24.ID `json:"id"`
    	Title        string `json:"title"`
    	Description  string `json:"description"`
    	Deadline     string `json:"deadline"`
    	NeedsControl bool   `json:"needsControl"`
    	Priority     string `json:"priority"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Title)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "title": "Название задачи",
            "deadline": "2025-12-31T23:59:59+02:00",
            "creatorId": 29,
            "responsibleId": 1,
            "crmItemIds": ["L_1000959"]
        }
    });
    let result: Value = client.call_json("tasks.task.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 3839,
            "title": "Название задачи",
            "description": "",
            "creatorId": 29,
            "responsibleId": 1,
            "deadline": "2026-01-01T00:59:59+03:00",
            "needsControl": false,
            "startPlan": null,
            "endPlan": null,
            "fileIds": null,
            "checklist": [],
            "epicId": null,
            "storyPoints": null,
            "priority": "average",
            "status": "pending",
            "statusChanged": null,
            "parentId": null,
            "containsChecklist": false,
            "containsSubTasks": false,
            "containsRelatedTasks": false,
            "containsGanttLinks": false,
            "containsPlacements": true,
            "containsResults": false,
            "numberOfReminders": 0,
            "chatId": 2603,
            "plannedDuration": 0,
            "actualDuration": 0,
            "durationType": "days",
            "started": null,
            "estimatedTime": 0,
            "replicate": false,
            "changed": "2025-12-11T12:25:33+03:00",
            "closed": null,
            "activity": "2025-12-11T12:25:33+03:00",
            "guid": "{13d2c44c-730e-45dd-b99c-fdaad4e3c1fa}",
            "xmlId": null,
            "exchangeId": null,
            "exchangeModified": null,
            "outlookVersion": 1,
            "mark": "none",
            "allowsChangeDeadline": false,
            "allowsTimeTracking": false,
            "matchesWorkTime": false,
            "addInReport": null,
            "isMultitask": false,
            "siteId": "s1",
            "deadlineCount": null,
            "declineReason": null,
            "forumTopicId": null,
            "link": "\/company\/personal\/user\/1\/tasks\/task\/view\/3839\/",
            "rights": {
                "read": true,
                "watch": true,
                "mute": true,
                "createResult": true,
                "edit": true,
                "remove": true,
                "complete": true,
                "approve": false,
                "disapprove": false,
                "start": true,
                "take": false,
                "delegate": true,
                "defer": true,
                "renew": false,
                "deadline": true,
                "datePlan": true,
                "changeDirector": false,
                "changeResponsible": true,
                "changeAccomplices": true,
                "pause": false,
                "timeTracking": false,
                "mark": true,
                "changeStatus": true,
                "reminder": true,
                "addAuditors": true,
                "elapsedTime": true,
                "favorite": true,
                "checklistAdd": true,
                "checklistEdit": true,
                "checklistSave": true,
                "checklistToggle": true,
                "automate": true,
                "resultEdit": false,
                "completeResult": true,
                "removeResult": false,
                "resultRead": false,
                "admin": true,
                "createSubtask": true,
                "copy": true,
                "saveAsTemplate": true,
                "attachFile": true,
                "detachFile": true,
                "detachParent": true,
                "createGanttDependence": true,
                "sort": false
            },
            "archiveLink": "\/bitrix\/tools\/disk\/uf.php?entityId=3839\u0026entity=TASKS_TASK\u0026fieldName=UF_TASK_WEBDAV_FILES\u0026signature=89f4f46e33905bcb0899c8cb9613a62cf8e104b182824e799d2aeb9d1e5bf526\u0026action=downloadArchiveByEntity\u0026ncc=1",
            "crmItemIds": [
                "L_1000959"
            ],
            "requireResult": false,
            "matchesSubTasksTime": false,
            "autocompleteSubTasks": false,
            "allowsChangeDatePlan": false,
            "maxDeadlineChangeDate": null,
            "maxDeadlineChanges": null,
            "requireDeadlineChangeReason": false,
            "inFavorite": [],
            "inPin": [],
            "inGroupPin": [],
            "inMute": [],
            "dependsOn": [],
            "scenarios": [
                "default"
            ]
        }
    },
    "time": {
        "start": 1765445133,
        "finish": 1765445134.139558,
        "duration": 1.1395580768585205,
        "processing": 1,
        "date_start": "2025-12-11T12:25:33+03:00",
        "date_finish": "2025-12-11T12:25:34+03:00",
        "operating_reset_at": 1765445733,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с данными ответа. Структура описана [ниже](#result) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **item**
[`object`](../data-types.md) | Созданная задача со значениями всех полей, включая идентификатор `id`. [Описание полей задачи со связанными объектами](./fields-rest-v3.md) ||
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
                "message": "В поле `deadline` требуется тип данных `DateTime` для такого запроса",
                "field": "deadline"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` с полями задачи ||
|| `title` | В поле `title` требуется тип данных `string` для такого запроса | Передайте название задачи строкой ||
|| `creatorId`
`responsibleId` | В поле `creatorId` требуется тип данных `int` для такого запроса | Передайте идентификатор пользователя числом ||
|| `deadline`
`startPlan`
`endPlan` | В поле `deadline` требуется тип данных `DateTime` для такого запроса | Передайте дату в формате ISO 8601, например `2025-12-31T23:59:59+02:00` ||
|| `needsControl` и другие флаги | В поле `needsControl` требуется тип данных `bool` для такого запроса | Передайте `true` или `false` ||
|| `crmItemIds` | В поле `crmItemIds` требуется тип данных `array` для такого запроса | Передайте массив, например `["L_1000959"]` ||
|| `creatorId` | `Creator not found` | Укажите идентификатор существующего пользователя в поле `creatorId` ||
|| `responsibleId` | `Пользователь указанный в поле &quot;Исполнитель&quot; не найден` | Укажите идентификатор существующего пользователя в поле `responsibleId` ||
|| `parentId` | `Задача указанная в поле &quot;Надзадача&quot; не найдена` | Укажите идентификатор существующей задачи в поле `parentId` ||
|| `startPlan`
`endPlan` | В планировании сроков указана дата окончания меньшая даты старта | Укажите дату `endPlan` больше `startPlan` ||
|| `startPlan`
`endPlan` | В планировании сроков указана слишком большая длительность задачи | Уменьшите дату в поле `endPlan` ||
|#

В ошибках о несуществующем постановщике, исполнителе, надзадаче и о плановых сроках ключа `field` в ответе нет. Сообщения об исполнителе и надзадаче приходят с HTML-кодом `&quot;` вместо кавычек. В [tasks.task.update](./tasks-task-update-rest-v3.md) эти же ошибки приходят с кодом `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`.

#### Ошибки значений полей

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `title` | Не заполнено обязательное поле "title" | Добавьте `title` в `fields` ||
|| `creatorId` | Не заполнено обязательное поле "creatorId" | Добавьте `creatorId` в `fields` ||
|| `responsibleId` | Не заполнено обязательное поле "responsibleId" | Добавьте `responsibleId` в `fields` ||
|| `accomplices`
`auditors` | Поле "accomplices" не доступно к заполнению | Уберите `accomplices` и `auditors` из `fields`: соисполнителей и наблюдателей этим методом указать нельзя ||
|#

#### Неизвестное поле

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Описание ошибки** | **Как исправить** ||
|| ``Неизвестное поле `unknownField` для сущности `TaskDto` `` | Проверьте имя поля по [описанию полей задачи](./fields-rest-v3.md). Имена полей пишутся в camelCase ||
|#

#### Ошибки стадии {#stage-errors}

HTTP-статус: **400**

#|
|| **Код** | **Описание ошибки** | **Как исправить** ||
|| `TASKS_STAGE_NOT_FOUND` | Стадия не найдена | Стадии из `stageId` нет или в Скраме стадия не из канбана активного спринта. Укажите идентификатор существующей стадии ||
|| `TASKS_STAGE_DIFFERENT_STAGES` | Стадия и задача находятся в разных группах | Стадия из `stageId` относится к канбану другой группы. Укажите стадию группы из `groupId` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-task-update-rest-v3.md)
- [{#T}](./tasks-task-get-rest-v3.md)
- [{#T}](./tasks-task-list-rest-v3.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-access-get.md)
- [{#T}](./tasks-task-file-attach.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./fields-rest-v3.md)

