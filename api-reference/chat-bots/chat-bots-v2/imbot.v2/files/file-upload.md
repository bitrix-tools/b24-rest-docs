# Загрузить файл в чат imbot.v2.File.upload

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.File.upload` загружает файл в чат от имени бота. Объединяет три шага устаревшего API в один вызов: загрузку файла на диск, прикрепление к чату и отправку сообщения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`Тип` | **Описание** ||
|| **botId***
[`integer`](../../../../data-types.md) | ID бота ||
|| **botToken**
[`string`](../../../../data-types.md) | Уникальный токен авторизации бота. Обязателен при авторизации через вебхук, не нужен для OAuth.

Передавайте тот же botToken, который был указан при регистрации чат-бота ||
|| **dialogId***
[`string`](../../../../data-types.md) | ID диалога. Для групповых чатов — `chat{chatId}`, для личных — `{userId}` ||
|| **fields***
[`object`](../../../../data-types.md) | Данные файла и сообщения. Структура описана [ниже](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`Тип` | **Описание** ||
|| **name***
[`string`](../../../../data-types.md) | Имя файла с расширением ||
|| **content***
[`string`](../../../../data-types.md) | Содержимое файла в кодировке [Base64](../../../../files/how-to-upload-files.md). Максимальный размер — 100 МБ ||
|| **message**
[`string`](../../../../data-types.md) | Текст сообщения, отправляемого вместе с файлом ||
|#

{% note info "" %}

Как подготовить значение для `content`:

1. Прочитайте файл в бинарном виде.
2. Закодируйте содержимое в Base64.
3. Передайте только строку Base64, без префикса `data:*/*;base64,`.

Подробнее: [Как загружать файлы](../../../../files/how-to-upload-files.md#kak-kodirovat-fajl-v-base64).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","fields":{"name":"report.pdf","content":"SGVsbG8gV29ybGQh","message":"Here is the report"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.File.upload
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","fields":{"name":"report.pdf","content":"SGVsbG8gV29ybGQh","message":"Here is the report"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.File.upload
    ```

- JS

    ```js
    try {
      const response = await $b24.callMethod('imbot.v2.File.upload', {
        botId: 456,
        dialogId: 'chat5',
        fields: { name: 'report.pdf', content: 'SGVsbG8gV29ybGQh', message: 'Here is the report' },
      });

      const { result } = response.getData();
      console.log('result:', result);
    } catch (error) {
      console.error('Error:', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.file.upload(
            bot_id=456,
            dialog_id="chat5",
            fields={
                "name": "report.pdf",
                "content": "SGVsbG8gV29ybGQh",
                "message": "Here is the report",
            },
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
                'imbot.v2.File.upload',
                [
                    'botId' => 456,
                    'dialogId' => 'chat5',
                    'fields' => [
                        'name' => 'report.pdf',
                        'content' => base64_encode(file_get_contents('/path/to/report.pdf')),
                        'message' => 'Here is the report',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: '. print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: '. $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.File.upload',
        {
            botId: 456,
            dialogId: 'chat5',
            fields: { name: 'report.pdf', content: btoa('...'), message: 'Here is the report' },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imbot.v2.File.upload',
        [
            'botId' => 456,
            'dialogId' => 'chat5',
            'fields' => [
                'name' => 'report.pdf',
                'content' => base64_encode(file_get_contents('/path/to/report.pdf')),
                'message' => 'Here is the report',
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'File ID: '. $result['result']['file']['id'];
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.File.upload", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"dialogId": "chat5",
    	"fields": b24.Params{
    		"name":    "report.pdf",
    		"content": "SGVsbG8gV29ybGQh",
    		"message": "Here is the report",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.File.upload: %w", err)
    }

    var item struct {
    	MessageID b24.ID `json:"messageId"`
    	ChatID    b24.ID `json:"chatId"`
    	DialogID  string `json:"dialogId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.MessageID, item.ChatID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat5",
        "fields": {
            "name": "report.pdf",
            "content": "SGVsbG8gV29ybGQh",
            "message": "Here is the report"
        }
    });
    let result: Value = client.call_json("imbot.v2.File.upload", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "file": {
            "id": 138,
            "chatId": 5,
            "name": "report.pdf",
            "extension": "pdf",
            "size": 35341
        },
        "messageId": 123,
        "chatId": 5,
        "dialogId": "chat5"
    },
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T10:00:00+03:00",
        "date_finish": "2024-10-11T10:00:00+03:00"
    }
}
```

## Возвращаемые данные

#|
|| **Название**
`Тип` | **Описание** ||
|| **result**
[`object`](../../../../data-types.md) | Результат операции ||
|| **result.file**
[`File`](../../entities.md#file) | Данные загруженного файла [(подробное описание)](#file-object) ||
|| **result.messageId**
[`integer`](../../../../data-types.md) | ID созданного сообщения с файлом ||
|| **result.chatId**
[`integer`](../../../../data-types.md) | Числовой ID чата ||
|| **result.dialogId**
[`string`](../../../../data-types.md) | ID диалога ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Поля объекта File {#file-object}

#|
|| **Поле**
`Тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | Идентификатор файла ||
|| **chatId**
[`integer`](../../../../data-types.md) | Идентификатор чата ||
|| **name**
[`string`](../../../../data-types.md) | Имя файла ||
|| **extension**
[`string`](../../../../data-types.md) | Расширение файла ||
|| **size**
[`integer`](../../../../data-types.md) | Размер файла в байтах ||
|#

Полное описание всех полей объектов — на странице [Объекты и поля](../../entities.md).

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "FILE_TOO_LARGE",
    "error_description": "File too large"
}
```

{% include notitle [Обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token is not specified | Не указан `botToken`. Обязателен при авторизации через вебхук ||
|| `BOT_ID_REQUIRED` | Bot ID is required | Не указан `botId` ||
|| `BOT_NOT_FOUND` | Bot not found | Бот не найден ||
|| `BOT_OWNERSHIP_ERROR` | Bot is registered by another application | Бот зарегистрирован другим приложением ||
|| `FILE_EMPTY` | File name or content is empty | Не указано имя или содержимое файла ||
|| `FILE_INVALID_CONTENT` | Invalid base64 content | Невалидный Base64 ||
|| `FILE_FOLDER_ERROR` | Failed to get chat folder | Не удалось получить папку чата ||
|| `STORAGE_QUOTA_EXCEEDED` | Not enough space on the Drive | Недостаточно места на Диске Битрикс24 ||
|| `FILE_UPLOAD_FAILED` | File upload failed | Ошибка загрузки файла по другой причине ||
|| `FILE_SEND_FAILED` | Failed to send message | Ошибка отправки сообщения ||
|| `FILE_TOO_LARGE` | File is too large | Размер файла превышает 100 МБ ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./file-download.md)
- [{#T}](../messages/chat-message-send.md)
