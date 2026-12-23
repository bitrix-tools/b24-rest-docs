# Получить поля задачи Скрама по идентификатору tasks.api.scrum.task.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом просмотра задач проекта или отдельной задачи

Метод `tasks.api.scrum.task.get` получает значения полей задачи Скрама по ее идентификатору `id`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор задачи ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.api.scrum.task.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.api.scrum.task.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ScrumTaskResult = {
      entityId: number
      storyPoints: string
      epicId: number
      sort: number
      sortFloat: number
      createdBy: number
      modifiedBy: number
      groupId: number
    }

    try {
      const response = await $b24.actions.v2.call.make<ScrumTaskResult>({
        method: 'tasks.api.scrum.task.get',
        params: {
          id: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.entityId, result.storyPoints, result.epicId)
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
      async function getScrumTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.api.scrum.task.get',
            params: {
              id: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.entityId, result.storyPoints, result.epicId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getScrumTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.api.scrum.task.get(
            bitrix_id=1,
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
                'tasks.api.scrum.task.get',
                [
                    'id' => 1
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting scrum task: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.api.scrum.task.get',
        {
            id: 1
        },
            function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.api.scrum.task.get',
        [
            'id' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.api.scrum.task.get", b24.Params{
    	"id": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.api.scrum.task.get: %w", err)
    }

    var item struct {
        EntityID    b24.ID  `json:"entityId"`
        StoryPoints string  `json:"storyPoints"`
        EpicID      b24.ID  `json:"epicId"`
        Sort        int     `json:"sort"`
        SortFloat   float64 `json:"sortFloat"`
        CreatedBy   int     `json:"createdBy"`
        ModifiedBy  int     `json:"modifiedBy"`
        GroupID     b24.ID  `json:"groupId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.EntityID, item.StoryPoints)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 1});
    let result: Value = client.call_json("tasks.api.scrum.task.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "entityId": 2,
        "storyPoints": "2",
        "epicId": 4,
        "sort": 1,
        "sortFloat": 1.0,
        "createdBy": 1,
        "modifiedBy": 1,
        "groupId": 7
    },
    "time": {
        "start": 1721402687.900315,
        "finish": 1721402694.313811,
        "duration": 6.413496017456055,
        "processing": 6.387248992919922,
        "date_start": "2024-07-19T15:24:47+00:00",
        "date_finish": "2024-07-19T15:24:54+00:00",
        "operating": 6.387217998504639
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными задачи Скрама [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

С правом просмотра задач проекта метод возвращает все поля записи из таблицы ниже. Если есть только право просмотра отдельной задачи, метод возвращает сокращенную запись:

- если группа доступна для просмотра — `entityId`, `storyPoints`, `epicId`, `groupId`
- если группа недоступна для просмотра — `storyPoints`, `epicId`

Посторонний пользователь без права просмотра задач проекта и самой задачи получает `Access denied`.

#|
|| **Название**
`тип` | **Описание** ||
|| **entityId** 
[`integer`](../../../data-types.md) | Идентификатор бэклога или спринта ||
|| **storyPoints**
[`string`](../../../data-types.md) | Количество стори поинтов. 

Тип данных — строка, так как стори поинтом необязательно будет число ||
|| **epicId**
[`integer`](../../../data-types.md) | Идентификатор эпика ||
|| **sort**
[`integer`](../../../data-types.md) | Сортировка ||
|| **sortFloat**
[`float`](../../../data-types.md) | Значение сортировки с дробной частью ||
|| **createdBy**
[`integer`](../../../data-types.md) | Идентификатор пользователя, создавшего задачу ||
|| **modifiedBy**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который последним изменял задачу ||
|| **groupId**
[`integer`](../../../data-types.md) | Идентификатор Скрама ||
|#

## Обработка ошибок

HTTP-статус: **200**

```json
{
    "error": 0,
    "error_description": "Task not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание**  | **Значение** ||
|| `0` | Task id not found | Передан идентификатор задачи, равный `0` ||
|| `0` | Task not found | Запись задачи не найдена среди задач Скрама. Ошибку получает пользователь с правом просмотра самой задачи или задач ее проекта ||
|| `0` | Access denied | У пользователя нет права просмотра задач проекта и самой задачи. Посторонний пользователь получает эту ошибку и при отсутствии записи задачи Скрама ||
|| `100` | `Could not find value for parameter {id}` | Неверно указано имя параметра или не задан параметр ||
|| `100` | `Invalid value {stringValue} to match with parameter {id}. Should be value of type int.` | Неверный тип параметра ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./tasks-api-scrum-task-update.md)
- [{#T}](./tasks-api-scrum-task-get-fields.md)
