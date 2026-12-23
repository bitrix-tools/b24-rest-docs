# Перевести задачу в статус Завершена tasks.task.complete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод:
> - администратор
> - постановщик, исполнитель или соисполнитель задачи
> - руководитель постановщика, исполнителя или соисполнителя
> - пользователь с правом редактировать задачи в группе или проекте задачи

Метод `tasks.task.complete` завершает задачу: переводит ее в статус Завершена или Ожидает контроля.

{% note info "" %}

Метод работает для задачи в любом статусе, кроме `5` — завершена. Задачу в статусе `4` — ожидает контроля может завершить только постановщик, администратор или руководитель участника задачи. Проверить, доступно ли действие текущему пользователю, можно по полю `action.complete` в ответе метода [tasks.task.get](../tasks-task-get.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **taskId***
[`integer`](../../data-types.md) | Идентификатор задачи, целое число больше `0`.

Идентификатор задачи можно получить при [создании новой задачи](../tasks-task-add.md) или методом [получения списка задач](../tasks-task-list.md) ||
|| **params**
[`object`](../../data-types.md) | Дополнительные параметры вызова [(подробное описание)](#params) ||
|#

### Параметр params {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **PLATFORM**
[`string`](../../data-types.md) | Платформа, от имени которой завершается задача. Возможные значения:
- `web` — веб-версия
- `mobile` — мобильное приложение

Если передать одно из значений, метод проверит, есть ли в задаче результат работы, когда постановщик его требует ||
|#

{% note warning "" %}

Без `params.PLATFORM` метод не проверяет требование результата и завершает задачу, даже если постановщик запросил результат работы, а результата нет. С `params.PLATFORM` проверка выполняется для любого пользователя, включая постановщика. Добавить результат можно методами раздела [Результаты задачи](../result/index.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.complete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.complete
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result.task
    type CompleteTaskResult = {
      task: {
        id: string
        title: string
        status: string
        [key: string]: unknown
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CompleteTaskResult>({
        method: 'tasks.task.complete',
        params: {
          taskId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Completed task:', result.task.id, result.task.title, result.task.status)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function completeTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.complete',
            params: {
              taskId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Completed task:', result.task.id, result.task.title, result.task.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', completeTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.complete(
            task_id=1,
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.task.complete',
                [
                    'taskId' => 1
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error completing task: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.complete',
        {
            'taskId': 1
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.complete',
        [
            'taskId' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.task.complete", b24.Params{
    	"taskId": 1,
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.complete: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "task".
    raw, ok := b24.Unwrap(res.Result, "task")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа task")
    }

    var item struct {
    	ID     b24.ID `json:"id"`
    	Title  string `json:"title"`
    	Status string `json:"status"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    // Новый статус задачи: 2 — ждет выполнения, 3 — выполняется, 4 — ожидает контроля, 5 — завершена, 6 — отложена
    fmt.Println(item.ID, item.Title, "статус:", item.Status)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"taskId": 1});
    let result: Value = client.call_json("tasks.task.complete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "task": {
            "id": "8017",
            "parentId": "7817",
            "title": "Пример задачи",
            "description": "Описание задачи с [B]форматированием[/B]",
            "mark": "P",
            "priority": "2",
            "multitask": "N",
            "notViewed": "N",
            "replicate": "Y",
            "stageId": "351",
            "sprintId": null,
            "backlogId": "5",
            "createdBy": "503",
            "createdDate": "2025-06-04T16:15:55+03:00",
            "responsibleId": "503",
            "changedBy": "503",
            "changedDate": "2025-09-09T12:11:30+03:00",
            "statusChangedBy": "503",
            "closedBy": "503",
            "closedDate": "2025-09-09T12:11:30+03:00",
            "activityDate": "2025-09-09T12:11:30+03:00",
            "dateStart": "2025-09-08T16:45:28+03:00",
            "deadline": "2025-09-19T17:00:00+03:00",
            "startDatePlan": null,
            "endDatePlan": null,
            "guid": "{21e7b78d-498e-4c84-a896-2dbeb26861b8}",
            "xmlId": null,
            "commentsCount": "39",
            "serviceCommentsCount": "23",
            "allowChangeDeadline": "Y",
            "allowTimeTracking": "Y",
            "taskControl": "Y",
            "addInReport": "N",
            "forkedByTemplateId": null,
            "timeEstimate": "101580",
            "timeSpentInLogs": "69963",
            "matchWorkTime": "N",
            "forumTopicId": "1273",
            "forumId": "11",
            "siteId": "s1",
            "subordinate": "Y",
            "exchangeModified": null,
            "exchangeId": null,
            "outlookVersion": "41",
            "viewedDate": "2025-09-09T12:11:30+03:00",
            "sorting": null,
            "durationFact": "1166",
            "isMuted": "Y",
            "isPinned": "N",
            "isPinnedInGroup": "N",
            "flowId": null,
            "descriptionInBbcode": "Y",
            "status": "5",
            "statusChangedDate": "2025-09-09T12:11:30+03:00",
            "durationPlan": "0",
            "durationType": "days",
            "favorite": "Y",
            "groupId": "125",
            "auditors": ["61", "103", "547"],
            "accomplices": ["3", "11"],
            "checklist": {
                "433": {
                    "id": "433",
                    "taskId": "8017",
                    "createdBy": "503",
                    "parentId": "431",
                    "title": "Первый",
                    "sortIndex": "0",
                    "isComplete": "N",
                    "isImportant": "N",
                    "toggledBy": null,
                    "toggledDate": null,
                    "ufChecklistFiles": false,
                    "members": [],
                    "attachments": [],
                    "entityId": "8017",
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    }
                },
                "431": {
                    "id": "431",
                    "taskId": "8017",
                    "createdBy": "503",
                    "parentId": 0,
                    "title": "Чек-лист 1",
                    "sortIndex": "0",
                    "isComplete": "N",
                    "isImportant": "N",
                    "toggledBy": null,
                    "toggledDate": null,
                    "ufChecklistFiles": false,
                    "members": [],
                    "attachments": [],
                    "entityId": "8017",
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    }
                },
                "435": {
                    "id": "435",
                    "taskId": "8017",
                    "createdBy": "503",
                    "parentId": "431",
                    "title": "Второй",
                    "sortIndex": "1",
                    "isComplete": "N",
                    "isImportant": "N",
                    "toggledBy": null,
                    "toggledDate": null,
                    "ufChecklistFiles": false,
                    "members": [],
                    "attachments": [],
                    "entityId": "8017",
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    }
                }
            },
            "group": {
                "id": "125",
                "name": "Рабочая группа",
                "opened": false,
                "membersCount": 1,
                "image": "\/bitrix\/images\/socialnetwork\/workgroup\/bag.png",
                "additionalData": []
            },
            "creator": {
                "id": "503",
                "name": "Мария Иванова",
                "link": "\/company\/personal\/user\/503\/",
                "icon": "https:\/\/mysite.ru\/b17053\/resize_cache\/45749\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/c89\/c89c6b7301880958ea704b5a8470635c\/4R5A1256.png",
                "workPosition": "Администратор"
            },
            "responsible": {
                "id": "503",
                "name": "Мария Иванова",
                "link": "\/company\/personal\/user\/503\/",
                "icon": "https:\/\/mysite.ru\/b17053\/resize_cache\/45749\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/c89\/c89c6b7301880958ea704b5a8470635c\/4R5A1256.png",
                "workPosition": "Администратор"
            },
            "accomplicesData": {
                "3": {
                    "id": "3",
                    "name": "Андрей Карпов",
                    "link": "\/company\/personal\/user\/3\/",
                    "icon": "https:\/\/mysite.ru\/b17053\/resize_cache\/249\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/cd526b0644e7ff4d794ea41cb36bc423\/odmin.png",
                    "workPosition": "Системный администратор"
                },
                "11": {
                    "id": "11",
                    "name": "Андрей Сергеев",
                    "link": "\/company\/personal\/user\/11\/",
                    "icon": "https:\/\/mysite.ru\/b17053\/resize_cache\/231\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/026bf59e161a0bd50f401d3796800651\/66b.jpg",
                    "workPosition": "Специалист"
                }
            },
            "auditorsData": {
                "61": {
                    "id": "61",
                    "name": "Иван Петров",
                    "link": "\/company\/personal\/user\/61\/",
                    "icon": "https:\/\/mysite.ru\/b17053\/resize_cache\/8674\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/7b5\/7b52e4c2304ec0520dab3d4261e9ca1f\/sp.jpg",
                    "workPosition": "Маркетолог"
                },
                "103": {
                    "id": "103",
                    "name": "Светлана Иванова",
                    "link": "\/company\/personal\/user\/103\/",
                    "icon": "https:\/\/mysite.ru\/b17053\/resize_cache\/8644\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/45f\/45fff10d17d398a5583184c8350cd197\/buh.jpg",
                    "workPosition": "Бухгалтер"
                },
                "547": {
                    "id": "547",
                    "name": "Мария",
                    "link": "\/company\/personal\/user\/547\/",
                    "icon": "\/bitrix\/images\/tasks\/default_avatar.png",
                    "workPosition": "Тестировщик"
                }
            },
            "newCommentsCount": 0,
            "action": {
                "accept": false,
                "decline": false,
                "complete": false,
                "approve": false,
                "disapprove": false,
                "start": false,
                "pause": false,
                "delegate": false,
                "remove": true,
                "edit": true,
                "defer": false,
                "renew": true,
                "create": true,
                "changeDeadline": true,
                "checklistAddItems": true,
                "addFavorite": false,
                "deleteFavorite": true,
                "rate": true,
                "take": false,
                "edit.originator": false,
                "checklist.reorder": true,
                "elapsedtime.add": true,
                "dayplan.timer.toggle": false,
                "edit.plan": true,
                "checklist.add": true,
                "favorite.add": false,
                "favorite.delete": true
            },
            "checkListTree": {
                "nodeId": 0,
                "fields": {
                    "id": null,
                    "copiedId": null,
                    "entityId": null,
                    "userId": 503,
                    "createdBy": null,
                    "parentId": null,
                    "title": "",
                    "sortIndex": null,
                    "displaySortIndex": "",
                    "isComplete": false,
                    "isImportant": false,
                    "completedCount": 0,
                    "members": [],
                    "attachments": [],
                    "nodeId": null
                },
                "action": [],
                "descendants": [
                {
                    "nodeId": 1,
                    "fields": {
                        "id": 431,
                        "copiedId": null,
                        "entityId": 8017,
                        "userId": 503,
                        "createdBy": 503,
                        "parentId": 0,
                        "title": "Чек-лист 1",
                        "sortIndex": 0,
                        "displaySortIndex": "",
                        "isComplete": false,
                        "isImportant": false,
                        "completedCount": 0,
                        "members": [],
                        "attachments": [],
                        "nodeId": null
                    },
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    },
                    "descendants": [
                    {
                        "nodeId": 2,
                        "fields": {
                            "id": 433,
                            "copiedId": null,
                            "entityId": 8017,
                            "userId": 503,
                            "createdBy": 503,
                            "parentId": 431,
                            "title": "Первый",
                            "sortIndex": 0,
                            "displaySortIndex": "1",
                            "isComplete": false,
                            "isImportant": false,
                            "completedCount": 0,
                            "members": [],
                            "attachments": [],
                            "nodeId": null
                        },
                        "action": {
                            "modify": true,
                            "remove": true,
                            "toggle": true,
                            "add": true,
                            "addAccomplice": true
                        },
                        "descendants": []
                    },
                    {
                        "nodeId": 3,
                        "fields": {
                            "id": 435,
                            "copiedId": null,
                            "entityId": 8017,
                            "userId": 503,
                            "createdBy": 503,
                            "parentId": 431,
                            "title": "Второй",
                            "sortIndex": 1,
                            "displaySortIndex": "2",
                            "isComplete": false,
                            "isImportant": false,
                            "completedCount": 0,
                            "members": [],
                            "attachments": [],
                            "nodeId": null
                        },
                        "action": {
                            "modify": true,
                            "remove": true,
                            "toggle": true,
                            "add": true,
                            "addAccomplice": true
                        },
                        "descendants": []
                    }
                    ]
                }
                ]
            },
            "checkListCanAdd": true
        }
    },
    "time": {
        "start": 1757409090.066585,
        "finish": 1757409090.537629,
        "duration": 0.47104382514953613,
        "processing": 0.4461088180541992,
        "date_start": "2025-09-09T12:11:30+03:00",
        "date_finish": "2025-09-09T12:11:30+03:00",
        "operating_reset_at": 1757409690,
        "operating": 0.4460930824279785
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **task**
[`object`](../../data-types.md) | Данные задачи после смены статуса. Поле `status` содержит значение `5` — завершена или `4` — ожидает контроля

Объект `action` показывает, какие действия с задачей теперь доступны текущему пользователю. Описание всех полей — в статье [Поля задачи](../fields.md) ||
|#

#### Какой статус получает задача

Задача переходит в статус `5` — завершена, если выполняется одно из условий:
- в задаче выключен контроль `taskControl`
- постановщик и исполнитель — один пользователь
- метод вызывает постановщик
- постановщик удален, а метод вызывает администратор
- задача в статусе `4` — ожидает контроля, а метод вызывает администратор или руководитель постановщика

В остальных случаях задача переходит в статус `4` — ожидает контроля. Постановщик принимает работу методом [tasks.task.approve](../tasks-task-approve.md) или возвращает задачу на доработку методом [tasks.task.disapprove](../tasks-task-disapprove.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Действие над задачей не разрешено"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for {taskId} | Не передан обязательный параметр `taskId` ||
|| `400` | `0` | wrong task id | В параметре `taskId` передано значение, которое не приводится к целому числу больше `0` ||
|| `400` | `0` | Действие не доступно | Ошибка возвращается в случаях:
- задача с указанным `taskId` не существует
- у пользователя нет доступа к задаче ||
|| `400` | `0` | Действие над задачей не разрешено | Ошибка возвращается в случаях:
- задача уже в статусе `5` — завершена
- у пользователя нет прав завершить задачу ||
|| `400` | `0` | `Постановщик запросил результат работы.<br> Оставьте комментарий к задаче и отметьте его как отчет.` | Передан `params.PLATFORM` со значением `web` или `mobile`, постановщик требует результат работы, а результата в задаче нет ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./tasks-task-start.md)
- [{#T}](./tasks-task-pause.md)
- [{#T}](./tasks-task-defer.md)
- [{#T}](./tasks-task-renew.md)
- [{#T}](../tasks-task-get.md)
- [{#T}](../tasks-task-approve.md)
- [{#T}](../tasks-task-disapprove.md)
