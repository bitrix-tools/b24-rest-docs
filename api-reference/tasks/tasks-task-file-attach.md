# Прикрепить файлы к задаче v 3.0 tasks.task.file.attach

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

Метод `tasks.task.file.attach` добавляет файлы с Диска в задачу. У пользователя должен быть доступ к файлу на чтение или выше.

Метод прошлой версии [tasks.task.files.attach](./tasks-task-files-attach.md) прикрепляет за вызов один файл `fileId`, а этот метод — несколько файлов из массива `fileIds`.

Метод не проверяет, прикреплен ли файл раньше: повторный вызов с тем же идентификатором прикрепит файл к задаче еще раз.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **taskId***
[`integer`](../data-types.md) | Идентификатор задачи, к которой нужно прикрепить файлы.

Идентификатор задачи можно получить при [создании новой задачи](./tasks-task-add-rest-v3.md) или методом [получения списка задач](./tasks-task-list-rest-v3.md) ||
|| **fileIds***
[`integer[]`](../data-types.md) | Массив идентификаторов файлов Диска, например `[1065, 1077]`. Передавайте числа, а не строки. Нужен идентификатор объекта Диска `ID`, а не идентификатор файла `FILE_ID`.

При пустом массиве метод вернет `true` и ничего не прикрепит.

Получить идентификаторы файлов можно двумя способами.

Использовать один из методов загрузки файла:
  - [disk.storage.uploadfile](../disk/storage/disk-storage-upload-file.md)
  - [disk.folder.uploadfile](../disk/folder/disk-folder-upload-file.md)

Использовать один из методов получения списка файлов:
  - [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md)
  - [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/tasks.task.file.attach`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":8017,"fileIds":[1065,1077]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.file.attach
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":8017,"fileIds":[1065,1077],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.file.attach
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachFileResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<AttachFileResult>({
        method: 'tasks.task.file.attach',
        params: {
          taskId: 8017,
          fileIds: [1065, 1077],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Files attached successfully:', result.result)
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
      async function attachTaskFiles() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.file.attach',
            params: {
              taskId: 8017,
              fileIds: [1065, 1077],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Files attached successfully:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', attachTaskFiles)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.file.attach(
            task_id=8017,
            file_ids=[
                1065,
                1077,
            ],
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
                'tasks.task.file.attach',
                [
                    'taskId' => 8017,
                    'fileIds' => [1065, 1077]
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error attaching file: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch. 

    ```js
    BX24.callMethod(
        'tasks.task.file.attach',
        {
            taskId: 8017,
            fileIds: [1065, 1077]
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
        'tasks.task.file.attach',
        [
            'taskId' => 8017,
            'fileIds' => [1065, 1077]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.file.attach", b24.Params{
    	"taskId":  8017,
    	"fileIds": []int{1065, 1077},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.file.attach: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"taskId": 8017, "fileIds": [1065, 1077]});
    let result: Value = client.call_json("tasks.task.file.attach", &params).await?;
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
        "start": 1765357239,
        "finish": 1765357239.724951,
        "duration": 0.7249510288238525,
        "processing": 0,
        "date_start": "2025-12-10T12:00:39+03:00",
        "date_finish": "2025-12-10T12:00:39+03:00",
        "operating_reset_at": 1765357839,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Корневой элемент ответа. Содержит объект с результатом операции ||
|| **result.result**
[`boolean`](../data-types.md) | `true`, если файлы прикреплены. При неудаче метод возвращает ошибку, а не `false`.

Идентификаторы прикреплений метод не возвращает. Получить их можно методом [tasks.task.get](./tasks-task-get.md) прошлой версии в поле `ufTaskWebdavFiles` ||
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
                "message": "Обязательное поле `taskId` не указано",
                "field": "taskId"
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
|| `taskId` | Обязательное поле `taskId` не указано | Добавьте `taskId` в тело запроса ||
|| `fileIds` | Обязательное поле `fileIds` не указано | Добавьте `fileIds` в тело запроса ||
|| `taskId` | В поле `taskId` требуется тип данных `int` для такого запроса | Передайте идентификатор задачи числом ||
|| `fileIds` | В поле `fileIds` требуется тип данных `array` для такого запроса | Передайте идентификаторы файлов массивом ||
|| `fileIds` | В поле `fileIds` требуется тип данных `integer` для такого запроса | Передайте элементы массива числами, а не строками ||
|| — | `Не удалось найти файл.` | Файла с таким идентификатором нет на Диске или передан `FILE_ID` вместо `ID` объекта Диска ||
|| — | `Недостаточно прав.` | Нет доступа к указанному файлу ||
|| — | Пустое сообщение `""` | Задачи с таким `taskId` нет. Проверьте идентификатор методом [tasks.task.get](./tasks-task-get-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Доступ запрещен | Нет права прикреплять файлы к задаче. Проверьте право методом [tasks.task.access.get](./tasks-task-access-get.md) ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-task-update-rest-v3.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-files-attach.md)
