# Получить список результатов задачи tasks.task.result.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь с доступом к задаче

Метод `tasks.task.result.list` получает список результатов, закрепленных в задаче.

В REST 3.0 есть одноименный метод [tasks.task.result.list](./tasks-task-result-list-rest-v3.md) с фильтром, выбором полей и постраничной навигацией.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **taskId***
[`integer`](../../data-types.md) | Идентификатор задачи, из которой нужно получить результаты.

Его можно получить при [создании новой задачи](../tasks-task-add.md) или методом [получения списка задач](../tasks-task-list.md) ||
|| **params**
[`object`](../../data-types.md) | Дополнительные данные в ответе. Чтобы получить их, передайте нужный ключ со значением `Y`, например `{"WITH_USER_INFO": "Y"}`:
- `WITH_USER_INFO` — объект `userInfo` с именем и аватаром автора результата
- `WITH_FILE_INFO` — объект `fileInfo` с данными прикрепленных файлов
- `WITH_PARSED_TEXT` — поле `parsedText` с текстом для мобильного приложения. Вместе с ним метод возвращает и `fileInfo` ||
|#

Метод возвращает все результаты задачи одним ответом, постраничной навигации у него нет.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":8017}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":8017,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.result.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of one task result item returned in result[]
    type TaskResultItem = {
      id: number
      taskId: number
      commentId: number
      createdBy: number
      createdAt: ISODate | null
      updatedAt: ISODate | null
      status: number
      text: string
      formattedText: string
      files: number[]
    }

    try {
      // tasks.task.result.list returns all results of the task in one response, without pagination
      const response = await $b24.actions.v2.call.make<TaskResultItem[]>({
        method: 'tasks.task.result.list',
        params: {
          taskId: 8017,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Task results count:', result.length, 'First result:', result[0]?.id, result[0]?.text)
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
      async function fetchTaskResultList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // tasks.task.result.list returns all results of the task in one response, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.result.list',
            params: {
              taskId: 8017,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Task results count:', result.length, 'First result:', result[0]?.id, result[0]?.text)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchTaskResultList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.result.list(
            task_id=8017,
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

    Пример `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.result.list(
            task_id=8017,
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'tasks.task.result.list',
                [
                    'taskId' => 8017
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing task results: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.result.list',
        {
            "taskId": 8017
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
        'tasks.task.result.list',
        [
            'taskId' => 8017
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.task.result.list", b24.Params{
    	"taskId": 8017,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.task.result.list: %w", err)
    }

    var items []struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	CommentID b24.ID `json:"commentId"`
    	CreatedBy int    `json:"createdBy"`
    	CreatedAt string `json:"createdAt"`
    	UpdatedAt string `json:"updatedAt"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.TaskID)
    }

    // Total и Next заполняют списочные методы; для полного
    // обхода списка есть client.Core().Pages и Scan.
    if res.Total != nil {
    	fmt.Println("всего:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"taskId": 8017});
    let page = client.call("tasks.task.result.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "id": 23,
            "taskId": 8017,
            "commentId": 3197,
            "createdBy": 503,
            "createdAt": "2025-07-15T14:30:00+03:00",
            "updatedAt": "2025-08-19T16:45:48+03:00",
            "status": 0,
            "text": "Клиент подписал документы",
            "formattedText": "Клиент подписал документы",
            "files": []
        },
        {
            "id": 21,
            "taskId": 8017,
            "commentId": 3199,
            "createdBy": 503,
            "createdAt": "2025-07-13T14:30:00+03:00",
            "updatedAt": "2025-08-19T16:45:56+03:00",
            "status": 0,
            "text": "Отправил документы клиенту. Клиент обещает ответить в [B]понедельник[\/B].",
            "formattedText": "Отправил документы клиенту. Клиент обещает ответить в \u003Cb\u003Eпонедельник\u003C\/b\u003E.",
            "files": [1055,1057,1059,1061,1063]
        }
    ],
    "time": {
        "start": 1755611166.509052,
        "finish": 1755611166.542696,
        "duration": 0.03364396095275879,
        "processing": 0.00906991958618164,
        "date_start": "2025-08-19T16:46:06+03:00",
        "date_finish": "2025-08-19T16:46:06+03:00",
        "operating_reset_at": 1755611766,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив [результатов задачи](#result-item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент result {#result-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор результата ||
|| **taskId**
[`integer`](../../data-types.md) | Идентификатор задачи ||
|| **commentId**
[`integer`](../../data-types.md) | Идентификатор комментария, зафиксированного как результат.

Равен `0`, если результат создан методами REST 3.0, например [tasks.task.result.add](./tasks-task-result-add.md) или [tasks.task.result.addfromchatmessage](./tasks-task-result-addfromchatmessage.md) ||
|| **createdBy**
[`integer`](../../data-types.md) | Идентификатор автора результата ||
|| **createdAt**
[`string`](../../data-types.md) | Дата и время создания результата в формате ISO 8601. У результата из комментария — дата создания комментария ||
|| **updatedAt**
[`string`](../../data-types.md) | Дата и время последнего изменения результата в формате ISO 8601 ||
|| **status**
[`integer`](../../data-types.md) | Статус результата. Возможные значения:
- `0` — результат открыт
- `1` — результат закрыт

Битрикс24 закрывает результаты, когда задачу завершают, и они остаются закрытыми после возобновления. Результат, который добавили методом [tasks.task.result.add](./tasks-task-result-add.md) в уже завершенную задачу, остается открытым ||
|| **text**
[`string`](../../data-types.md) | Текст результата ||
|| **formattedText**
[`string`](../../data-types.md) | Текст результата с форматированием ||
|| **files**
[`array`](../../data-types.md) | Список идентификаторов файлов, прикрепленных к результату.

Содержит пустой массив, если файлов в результате нет ||
|| **userInfo**
[`object`](../../data-types.md) | Данные автора результата: ключ — идентификатор пользователя, значение — [объект пользователя](#userinfo).

Метод вернет поле, если передать в `params` ключ `WITH_USER_INFO: Y` ||
|| **fileInfo**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Данные прикрепленных файлов: ключ — идентификатор файла, значение — объект с данными файла. Если файлов нет, придет пустой массив.

Метод вернет поле, если передать в `params` ключ `WITH_FILE_INFO: Y` или `WITH_PARSED_TEXT: Y` ||
|| **parsedText**
[`string`](../../data-types.md) | Текст результата, подготовленный для мобильного приложения.

Метод вернет поле, если передать в `params` ключ `WITH_PARSED_TEXT: Y` ||
|#

#### Объект пользователя в userInfo {#userinfo}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Идентификатор пользователя, например `"1"` ||
|| **name**
[`string`](../../data-types.md) | Имя ||
|| **secondName**
[`string`](../../data-types.md) | Отчество. `null`, если не заполнено ||
|| **lastName**
[`string`](../../data-types.md) | Фамилия ||
|| **formattedName**
[`string`](../../data-types.md) | Имя и фамилия в формате, принятом в Битрикс24 ||
|| **avatar**
[`string`](../../data-types.md) | Путь к аватару. Если фото нет, приходит путь к стандартной картинке ||
|#

{% note warning "" %}

Для несуществующей задачи администратор получит пустой массив `result` без ошибки. Другой пользователь в этом случае получит ошибку `Access denied.`.

{% endnote %}

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"0",
    "error_description":"Access denied."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `0` | Access denied. | У пользователя нет доступа к задаче ||
|| `0` | Task not found. | В параметре `taskId` передан `0` ||
|| `100` | Could not find value for parameter {taskId} | Не передан обязательный параметр `taskId` ||
|| `100` | Invalid value {значение} to match with parameter {taskId}. Should be value of type int. | В параметре `taskId` передано значение неверного типа. Должно быть значение типа `integer` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./tasks-task-result-add-from-comment.md)
- [{#T}](./tasks-task-result-delete-from-comment.md)