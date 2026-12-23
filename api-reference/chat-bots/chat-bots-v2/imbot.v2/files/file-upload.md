# Загрузить файл в чат imbot.v2.File.upload

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.File.upload` загружает файл в чат от имени бота. Один вызов сохраняет файл на Диске, прикрепляет его к чату и отправляет сообщение.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **botId***
[`integer`](../../../../data-types.md) | ID бота. Его возвращает метод [imbot.v2.Bot.register](../bots/bot-register.md) ||
|| **botToken**
[`string`](../../../../data-types.md) | Уникальный токен авторизации бота. Обязателен при авторизации через вебхук, не нужен для OAuth.

Передавайте актуальный токен: указанный при регистрации бота или новый, если токен сменили методом [imbot.v2.Bot.update](../bots/bot-update.md) ||
|| **dialogId***
[`string`](../../../../data-types.md) | ID диалога. Для групповых чатов — `chat{chatId}`, для личных — ID пользователя строкой, например `"27"`. Подробнее: [Формат dialogId](../../index.md#dialog-id) ||
|| **fields***
[`object`](../../../../data-types.md) | Данные файла и сообщения [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../../data-types.md) | Имя файла с расширением, до 255 байт. Буква кириллицы занимает два байта. Если файл с таким именем в чате уже есть, Битрикс24 добавит к имени номер, например `report (1).txt` ||
|| **content***
[`string`](../../../../data-types.md) | Содержимое файла в кодировке [Base64](../../../../files/how-to-upload-files.md). Максимальный размер исходного файла — 100 МБ, строка Base64 примерно на треть длиннее ||
|| **message**
[`string`](../../../../data-types.md) | Текст сообщения к файлу, до 20 000 символов. Более длинный текст метод обрежет и добавит ` (...)`. Подробнее: [Форматирование текста](../messages/message-formatting.md) ||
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
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","fields":{"name":"report.txt","content":"SGVsbG8gV29ybGQh","message":"Here is the report"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.File.upload
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","fields":{"name":"report.txt","content":"SGVsbG8gV29ybGQh","message":"Here is the report"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.File.upload
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FileUploadResult = {
      file: {
        id: number
        chatId: number
        date: string | null
        type: string
        name: string
        extension: string
        size: number
        duration: number | null
        image: { height: number; width: number } | false
        authorId: number
        authorName: string
        isTranscribable: boolean
        isVideoNote: boolean
        isVoiceNote: boolean
      }
      messageId: number
      chatId: number
      dialogId: string
    }

    try {
      const response = await $b24.actions.v2.call.make<FileUploadResult>({
        method: 'imbot.v2.File.upload',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat5',
          fields: {
            name: 'report.txt',
            content: 'SGVsbG8gV29ybGQh',
            message: 'Here is the report',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('File ID:', result.file.id)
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
      async function uploadFile() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.File.upload',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              dialogId: 'chat5',
              fields: {
                name: 'report.txt',
                content: 'SGVsbG8gV29ybGQh',
                message: 'Here is the report',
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
          console.info('File ID:', result.file.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', uploadFile)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.file.upload(
            bot_id=456,
            bot_token="my_bot_token",
            dialog_id="chat5",
            fields={
                "name": "report.txt",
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
                    'botToken' => 'my_bot_token',
                    'dialogId' => 'chat5',
                    'fields' => [
                        'name' => 'report.txt',
                        // base64_encode(file_get_contents('/path/to/report.txt'))
                        'content' => 'SGVsbG8gV29ybGQh',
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
            botToken: 'my_bot_token',
            dialogId: 'chat5',
            fields: { name: 'report.txt', content: 'SGVsbG8gV29ybGQh', message: 'Here is the report' },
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
            'botToken' => 'my_bot_token',
            'dialogId' => 'chat5',
            'fields' => [
                'name' => 'report.txt',
                // base64_encode(file_get_contents('/path/to/report.txt'))
                'content' => 'SGVsbG8gV29ybGQh',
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
    		"name":    "report.txt",
    		"content": "SGVsbG8gV29ybGQh",
    		"message": "Here is the report",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.File.upload: %w", err)
    }

    var item struct {
    	File struct {
    		ID b24.ID `json:"id"`
    	} `json:"file"`
    	MessageID b24.ID `json:"messageId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.File.ID, item.MessageID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat5",
        "fields": {
            "name": "report.txt",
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
            "date": "2024-10-11T09:00:00+03:00",
            "type": "file",
            "name": "report.txt",
            "extension": "txt",
            "size": 12,
            "duration": null,
            "image": false,
            "authorId": 456,
            "authorName": "Support Bot",
            "isTranscribable": false,
            "isVideoNote": false,
            "isVoiceNote": false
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
        "date_start": "2024-10-11T09:00:00+03:00",
        "date_finish": "2024-10-11T09:00:00+03:00"
    }
}
```

## Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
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
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | ID файла на Диске ||
|| **chatId**
[`integer`](../../../../data-types.md) | ID чата ||
|| **date**
[```string|null```](../../../../data-types.md) | Дата загрузки в формате ISO 8601 ||
|| **type**
[`string`](../../../../data-types.md) | Тип контента: `file`, `image`, `video`, `audio` ||
|| **name**
[`string`](../../../../data-types.md) | Имя файла с расширением ||
|| **extension**
[`string`](../../../../data-types.md) | Расширение файла в нижнем регистре ||
|| **size**
[`integer`](../../../../data-types.md) | Размер файла в байтах ||
|| **duration**
[```integer|null```](../../../../data-types.md) | Длительность аудио или видео. В ответе этого метода — `null` ||
|| **image**
[```object|boolean```](../../../../data-types.md) | Размеры изображения: `{"height": 600, "width": 800}`. Для остальных файлов — `false` ||
|| **authorId**
[`integer`](../../../../data-types.md) | ID бота, загрузившего файл ||
|| **authorName**
[`string`](../../../../data-types.md) | Имя бота, загрузившего файл ||
|| **isTranscribable**
[`boolean`](../../../../data-types.md) | Возможна ли транскрибация файла ||
|| **isVideoNote**
[`boolean`](../../../../data-types.md) | Является ли файл видеосообщением ||
|| **isVoiceNote**
[`boolean`](../../../../data-types.md) | Является ли файл голосовым сообщением ||
|#

Полное описание всех полей объектов — на странице [Объекты и поля](../../entities.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "FILE_TOO_LARGE",
    "error_description": "File size exceeds maximum allowed"
}
```

{% include notitle [Обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token not specified (botToken is required for webhook auth) | Не указан `botToken`. Обязателен при авторизации через вебхук ||
|| `BOT_ID_REQUIRED` | botId is required | Не указан `botId` ||
|| `BOT_NOT_FOUND` | Bot not found | Бот не найден ||
|| `BOT_OWNERSHIP_ERROR` | Bot was installed by another rest application | Бот зарегистрирован другим приложением или с другим `botToken` ||
|| `100` | `Could not find value for parameter {chatId}` | Не указан `dialogId` или вместо строки передано число ||
|| `100` | `Could not find value for parameter {fields}` | Не передан объект `fields` ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | В `fields` передан не объект ||
|| `CHAT_NOT_FOUND` | CHAT_NOT_FOUND | Чат с указанным `dialogId` не найден ||
|| `ACCESS_DENIED` | ACCESS_DENIED | Бот не состоит в чате или у него нет права писать в этот чат ||
|| `FILE_EMPTY` | File name and content are required | Не указано имя или содержимое файла ||
|| `FILE_INVALID_CONTENT` | Invalid base64 content | В `content` передана не строка Base64 или строка с префиксом `data:` ||
|| `FILE_TOO_LARGE` | File size exceeds maximum allowed | Исходный файл больше 100 МБ ||
|| `STORAGE_QUOTA_EXCEEDED` | Not enough space on the Drive | Недостаточно места на Диске Битрикс24 ||
|| `FILE_FOLDER_ERROR` | Could not get chat folder | Не удалось получить папку чата на Диске ||
|| `FILE_UPLOAD_FAILED` | File upload failed | Не удалось сохранить файл. Например, имя длиннее 255 байт ||
|| `FILE_SEND_FAILED` | Failed to send file message | Файл сохранен на Диске, но отправить сообщение с ним не удалось ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./file-download.md)
- [{#T}](../messages/chat-message-send.md)
- [Файлы imbot.v2](./index.md)
- [{#T}](../../migration.md)
