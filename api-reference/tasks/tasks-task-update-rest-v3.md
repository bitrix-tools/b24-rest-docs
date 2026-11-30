# Изменить задачу v 3.0 tasks.task.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`tasks`](../scopes/permissions.md)
>
> Кто может выполнять метод: постановщик задачи или пользователь с доступом к редактированию задачи

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../rest-v3.md).

{% endnote %}

Метод `tasks.task.update` обновляет задачу.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../data-types.md)  | Идентификатор задачи.

Идентификатор задачи можно получить при [создании новой задачи](./tasks-task-add-rest-v3.md) или методом [tasks.task.list](./tasks-task-list-rest-v3.md) ||
|| **fields***
[`object`](../data-types.md) | Значения полей задачи для обновления.
[Описание всех полей задачи](./fields-rest-v3.md).

Поле `mark` принимает `N`, `P`, `positive`, `negative`, `none` или `null` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/tasks.task.update`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":11,"fields":{"title":"Название задачи","deadline":"2025-12-31T23:59:59+02:00","creatorId":29,"responsibleId":1,"crmItemIds":["L_1000959"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":11,"fields":{"title":"Название задачи","deadline":"2025-12-31T23:59:59+02:00","creatorId":29,"responsibleId":1,"crmItemIds":["L_1000959"]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskUpdateResult>({
        method: 'tasks.task.update',
        params: {
          id: 11,
          fields: {
            title: 'Task title',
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
        console.info('Task updated:', result.result)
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
      async function updateTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.update',
            params: {
              id: 11,
              fields: {
                title: 'Task title',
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
          console.info('Task updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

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
        bitrix_response = client.tasks.task.update(
            bitrix_id=11,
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

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch. 

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.task.update',
                [
                    'id' => 11,
                    'fields' => [
                        'title' => 'Название задачи',
                        'deadline' => '2025-12-31T23:59:59+02:00',
                        'creatorId' => 29,
                        'responsibleId' => 1,
                        'crmItemIds' => ['L_1000959'],
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch. 

    ```js
    BX24.callMethod(
        'tasks.task.update',
        {
            id: 11,
            fields: {
                title: 'Название задачи',
                deadline: '2025-12-31T23:59:59+02:00',
                creatorId: 29,
                responsibleId: 1,
                crmItemIds: ['L_1000959']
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
        'tasks.task.update',
        [
            'id' => 11,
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
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.task.update", b24.Params{
    	"id": 11,
    	"fields": b24.Params{
    		"title":         "Название задачи",
    		"deadline":      "2025-12-31T23:59:59+02:00",
    		"creatorId":     29,
    		"responsibleId": 1,
    		"crmItemIds":    []string{"L_1000959"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.update: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Result)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1765452441,
        "finish": 1765452442.17818,
        "duration": 1.1781799793243408,
        "processing": 1,
        "date_start": "2025-12-11T14:27:21+03:00",
        "date_finish": "2025-12-11T14:27:22+03:00",
        "operating_reset_at": 1765453041,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | Корневой элемент ответа.

Содержит объект с ключом `result` и значением `true`, если задача обновлена успешно  ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "В DTO `TaskDto` в поле `creatorId` требуется наличие атрибута `Editable` для такого запроса",
                "field": "creatorId"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса  

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id`
`fields` | Обязательное поле `#FIELD#` не указано | Добавьте указанное поле в тело запроса ||
|| `mark` | В поле `mark` требуется тип данных `string` для такого запроса | Передайте строку или `null` ||
|| `#FIELD#` | В поле `#FIELD#` требуется тип данных `#TYPE#` для такого запроса | Убедитесь, что передаваемое значение нужного типа ||
|| `responsibleId` | Пользователь указанный в поле \"Исполнитель\" не найден | Укажите идентификатор существующего пользователя в поле `responsibleId` ||
|| `parentId` | Задача указанная в поле \"Надзадача\" не найдена | Укажите идентификатор существующей задачи в поле `parentId` ||
|| `parentId` | Невозможно привязать узел к самому себе | Укажите идентификатор задачи в поле `parentId` отличный от поля `id` ||
|| `endPlan` | В планировании сроков указана дата окончания меньшая даты старта | Укажите дату `endPlan` больше `startPlan` ||
|| `endPlan` | В планировании сроков указана слишком большая длительность задачи | Уменьшите дату в поле `endPlan` ||
|| `creatorId` | В DTO `TaskDto` в поле `creatorId` требуется наличие атрибута `Editable` для такого запроса | Удалите поле `creatorId` из запроса, оно не может быть изменено ||
|#

#### Ошибка валидации значения mark

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `mark` | The mark must be one of: N, P, positive, negative, none or null. | Передайте `N`, `P`, `positive`, `negative`, `none` или `null` ||
|#

#### Ошибка доступа

HTTP-статус: **403**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Доступ запрещен | Нет доступа к задаче или задача не существует ||
|| `mark` | Доступ запрещен | У пользователя нет права на оценку задачи ||
|#

#### Ошибки стадии

#|
|| **Код** | **Описание ошибки** | **Как исправить** ||
|| `TASKS_STAGE_NOT_FOUND` | Стадия не найдена | Стадии из `stageId` нет. Укажите идентификатор существующей стадии ||
|| `TASKS_STAGE_DIFFERENT_STAGES` | Стадия и задача находятся в разных группах | Стадия из `stageId` относится к канбану другой группы. Укажите стадию группы задачи ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-task-access-get.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
