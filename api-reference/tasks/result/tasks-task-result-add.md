# Добавить результат к задаче tasks.task.result.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`tasks`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь с доступом к задаче

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `tasks.task.result.add` добавляет результат к задаче. Если автор результата не участник задачи, например администратор, Битрикс24 добавит его в наблюдатели.

Методам REST 3.0 для задач нужен scope `tasks`, хотя в [списке scope](../../scopes/permissions.md) он отмечен как устаревший. Со scope `task` метод вернет ошибку `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Объект с [полями результата](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **taskId***
[`integer`](../../data-types.md) | Идентификатор задачи.

Его можно получить при [создании задачи](../tasks-task-add-rest-v3.md), [получении задачи](../tasks-task-get-rest-v3.md) или методом [получения списка задач](../tasks-task-list-rest-v3.md) ||
|| **text***
[`string`](../../data-types.md) | Текст результата. Пустую строку метод не примет ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/tasks.task.result.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"taskId":51,"text":"Работа по задаче выполнена"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"taskId":51,"text":"Работа по задаче выполнена"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.result.add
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
      item: {
        id: number,
        taskId: number,
        text: string,
        authorId: number,
        createdAt: ISODate,
        updatedAt: ISODate | null,
        status: string,
        fileIds: number[] | null,
        rights: {
          edit: boolean,
          remove: boolean,
        },
        messageId: number | null,
      },
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskResultAddResult>({
        method: 'tasks.task.result.add',
        params: {
          fields: {
            taskId: 51,
            text: 'Работа по задаче выполнена',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.id, result.item.taskId, result.item.status)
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
      async function addTaskResult() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.result.add',
            params: {
              fields: {
                taskId: 51,
                text: 'Работа по задаче выполнена',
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
          console.info(result.item.id, result.item.taskId, result.item.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTaskResult)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "taskId": 51,
        "text": "Работа по задаче выполнена",
    }

    try:
        bitrix_response = client.tasks.task.result.add(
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
                'tasks.task.result.add',
                [
                    'fields' => [
                        'taskId' => 51,
                        'text' => 'Работа по задаче выполнена',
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
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'tasks.task.result.add',
        {
            fields: {
                taskId: 51,
                text: 'Работа по задаче выполнена'
            }
        },
        function(result){
            console.info(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.result.add',
        [
            'fields' => [
                'taskId' => 51,
                'text' => 'Работа по задаче выполнена',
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
    res, err := client.Core().Call(ctx, "tasks.task.result.add", b24.Params{
    	"fields": b24.Params{
    		"taskId": 51,
    		"text":   "Работа по задаче выполнена",
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.result.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "item".
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	Text      string `json:"text"`
    	AuthorID  b24.ID `json:"authorId"`
    	CreatedAt string `json:"createdAt"`
    	Status    string `json:"status"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.TaskID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"fields": {"taskId": 51, "text": "Работа по задаче выполнена"}});
    let result: Value = client.call_json("tasks.task.result.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 17,
            "taskId": 51,
            "text": "Работа по задаче выполнена",
            "authorId": 1,
            "createdAt": "2026-04-30T10:15:00+03:00",
            "updatedAt": "2026-04-30T10:15:00+03:00",
            "status": "open",
            "fileIds": [],
            "rights": {
                "edit": true,
                "remove": true
            },
            "messageId": null
        }
    },
    "time": {
        "start": 1777533300,
        "finish": 1777533300.123456,
        "duration": 0.123456,
        "processing": 0.1,
        "date_start": "2026-04-30T10:15:00+03:00",
        "date_finish": "2026-04-30T10:15:00+03:00",
        "operating_reset_at": 1777533900,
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
|| **item**
[`object`](../../data-types.md) | Объект результата задачи [(подробное описание)](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор результата ||
|| **taskId**
[`integer`](../../data-types.md) | Идентификатор задачи ||
|| **text**
[`string`](../../data-types.md) | Текст результата ||
|| **authorId**
[`integer`](../../data-types.md) | Идентификатор автора результата ||
|| **createdAt**
[`datetime`](../../data-types.md) | Дата создания результата ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата обновления результата ||
|| **status**
[`string`](../../data-types.md) | Статус результата. Возможные значения: `open`, `closed` ||
|| **fileIds**
[`array`](../../data-types.md) | Идентификаторы файлов результата. Если файлов нет, метод вернет `null` или пустой массив ||
|| **rights**
[`object`](../../data-types.md) | Права текущего пользователя на результат [(подробное описание)](#rights) ||
|| **messageId**
[`integer`](../../data-types.md) | Идентификатор сообщения чата, из которого создан результат. У результата, добавленного по тексту, — `null` ||
|#

#### Объект rights {#rights}

#|
|| **Название**
`тип` | **Описание** ||
|| **edit**
[`boolean`](../../data-types.md) | Возвращает `true`, если текущий пользователь может изменить результат ||
|| **remove**
[`boolean`](../../data-types.md) | Возвращает `true`, если текущий пользователь может удалить результат ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта",
        "validation": [
            {
                "field": "text",
                "message": "Не заполнено обязательное поле \"text\""
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `taskId` | Не заполнено обязательное поле "taskId" | Передайте идентификатор задачи в `fields.taskId` ||
|| `text` | Не заполнено обязательное поле "text" | Передайте текст результата в `fields.text` ||
|| `fileIds` | Поле "fileIds" не доступно к заполнению | Не передавайте `fileIds` в параметре `fields` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` с полями `taskId` и `text` ||
|| `taskId` | В поле `taskId` требуется тип данных `int` для такого запроса | Передайте `taskId` как число ||
|| — | `Task id must be positive` | В `taskId` передан `0` или `null`. Передайте положительный идентификатор задачи ||
|| — | `Task not found` | Укажите идентификатор существующей задачи ||
|| — | Добавьте текст или файл в результат | В `fields.text` передана пустая строка. Передайте непустой текст ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `taskId` | Доступ запрещен | Проверьте права пользователя на задачу ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-task-result-addfromchatmessage.md)
- [{#T}](./tasks-task-result-update.md)
- [{#T}](./tasks-task-result-list-rest-v3.md)
- [{#T}](./tasks-task-result-delete.md)
