# Добавить комментарий в результат tasks.task.result.addFromComment

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: автор комментария или администратор с доступом к задаче

Метод `tasks.task.result.addFromComment` закрепляет комментарий как результат выполнения задачи.

Пользователь может закрепить как результат только свой комментарий. Администратор может закрепить комментарий любого пользователя и сам станет автором результата.

{% note warning " " %}

С версии модуля `tasks 25.700.0` метод не работает в [новой карточке задачи](../tasks-new.md) с чатом. В ней результат создают из сообщения чата методом REST 3.0 [tasks.task.result.addfromchatmessage](./tasks-task-result-addfromchatmessage.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **commentId***
[`integer`](../../data-types.md) | Идентификатор комментария, который нужно закрепить как результат.

Его можно получить при [добавлении нового комментария](../comment-item/task-comment-item-add.md) или методом [получения списка комментариев](../comment-item/task-comment-item-get-list.md) ||
|| **params**
[`object`](../../data-types.md) | Настройки ответа. Чтобы метод вернул сведения о прикрепленных файлах, передайте `{"WITH_FILE_INFO": "Y"}`: в ответе придут поле `files` с идентификаторами файлов и поле `fileInfo` с их описанием ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"commentId":3199}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.addFromComment
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"commentId":3199,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.result.addFromComment
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskResultAddResult = {
      id: number
      taskId: number
      commentId: number
      createdBy: number
      createdAt: ISODate
      updatedAt: ISODate
      status: number
      text: string
      formattedText: string
      files: null
    }

    try {
      const response = await $b24.actions.v2.call.make<TaskResultAddResult>({
        method: 'tasks.task.result.addFromComment',
        params: {
          commentId: 3199,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.id, result.taskId, result.text)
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
      async function addTaskResultFromComment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.result.addFromComment',
            params: {
              commentId: 3199,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.id, result.taskId, result.text)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTaskResultFromComment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.result.add_from_comment(
            comment_id=3199,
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
                'tasks.task.result.addFromComment',
                [
                    'commentId' => 3199
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding task result from comment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.result.addFromComment',
        {
            "commentId": 3199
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
        'tasks.task.result.addFromComment',
        [
            'commentId' => 3199
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.task.result.addFromComment", b24.Params{
    	"commentId": 3199,
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.result.addFromComment: %w", err)
    }

    var item struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	CommentID b24.ID `json:"commentId"`
    	CreatedBy int    `json:"createdBy"`
    	CreatedAt string `json:"createdAt"`
    	UpdatedAt string `json:"updatedAt"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.TaskID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"commentId": 3199});
    let result: Value = client.call_json("tasks.task.result.addFromComment", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 21,
        "taskId": 8017,
        "commentId": 3199,
        "createdBy": 503,
        "createdAt": "2025-07-13T14:30:00+03:00",
        "updatedAt": "2025-07-13T14:30:00+03:00",
        "status": 0,
        "text": "Отправил документы клиенту. Клиент обещает ответить в [B]понедельник[\/B].",
        "formattedText": "Отправил документы клиенту. Клиент обещает ответить в \u003Cb\u003Eпонедельник\u003C\/b\u003E.",
        "files": null
    },
    "time": {
        "start": 1755597246.027815,
        "finish": 1755597246.115861,
        "duration": 0.08804583549499512,
        "processing": 0.05956697463989258,
        "date_start": "2025-08-19T12:54:06+03:00",
        "date_finish": "2025-08-19T12:54:06+03:00",
        "operating_reset_at": 1755597846,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект, описывающий закрепленный результат ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор результата ||
|| **taskId**
[`integer`](../../data-types.md) | Идентификатор задачи ||
|| **commentId**
[`integer`](../../data-types.md) | Идентификатор комментария, закрепленного как результат ||
|| **createdBy**
[`integer`](../../data-types.md) | Идентификатор пользователя, закрепившего результат ||
|| **createdAt**
[`string`](../../data-types.md) | Дата и время создания исходного комментария в формате ISO 8601 — не момент закрепления результата ||
|| **updatedAt**
[`string`](../../data-types.md) | Дата и время последнего изменения результата в формате ISO 8601 ||
|| **status**
[`integer`](../../data-types.md) | Статус результата. Возможные значения:
- `0` — результат открыт
- `1` — результат закрыт

Битрикс24 закрывает результаты, когда задачу завершают, и они остаются закрытыми после возобновления.

Комментарий с открытым результатом нельзя закрепить повторно. Если результат закрыт, комментарий можно закрепить снова
 ||
|| **text**
[`string`](../../data-types.md) | Текст результата ||
|| **formattedText**
[`string`](../../data-types.md) | Отформатированный текст результата ||
|| **files**
`null` \| [`array`](../../data-types.md) | Идентификаторы файлов, прикрепленных к результату. Если не передать `{"WITH_FILE_INFO": "Y"}` в `params`, поле равно `null`.

Список файлов также можно получить методом [tasks.task.result.list](./tasks-task-result-list.md) ||
|| **fileInfo**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Описание прикрепленных файлов: ключ — идентификатор файла, значение — объект с данными файла.

Поле приходит, только если передать `{"WITH_FILE_INFO": "Y"}` в `params` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"0",
    "error_description":"Comment not found."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `0` | Access denied. | У пользователя нет прав доступа к задаче или комментарий не принадлежит пользователю ||
|| `0` | Result already exists. | Комментарий уже закреплен как результат ||
|| `100` | Invalid value {значение} to match with parameter {commentId}. Should be value of type int. | В параметре `commentId` передано значение неверного типа. Должно быть значение типа `integer` ||
|| `0` | Comment not found. | Комментария с таким идентификатором не существует или в Битрикс24 включена [новая карточка задач](../tasks-new.md), где комментарии стали сообщениями чата ||
|| `100` | Could not find value for parameter {commentId} | Не передан обязательный параметр `commentId` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./tasks-task-result-list.md)
- [{#T}](./tasks-task-result-delete-from-comment.md)