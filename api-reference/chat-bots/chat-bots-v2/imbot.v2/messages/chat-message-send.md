# Отправить сообщение imbot.v2.Chat.Message.send

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Chat.Message.send` отправляет сообщение от имени бота в указанный диалог.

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
|| **fields**
[`object`](../../../../data-types.md) | Содержимое сообщения. Структура объекта описана [ниже](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`Тип` | **Описание** ||
|| **message**
[`string`](../../../../data-types.md) | Текст сообщения. Максимальная длина — 20 000 символов. При превышении текст обрезается с добавлением ` (...)` ||
|| **attach**
[`object`](../../../../data-types.md) \| [`array`](../../../../data-types.md) | Вложение: объект с массивом `BLOCKS` или сразу массив блоков. Подробнее: [Как использовать вложения](./attachments/index.md) ||
|| **keyboard**
[`array`](../../../../data-types.md) | Клавиатура с кнопками. Подробнее: [Работа с клавиатурами](./message-keyboards.md) ||
|| **system**
[`boolean`](../../../../data-types.md) | Системное сообщение. Допустимые значения: `true`, `false`. По умолчанию `false` ||
|| **urlPreview**
[`boolean`](../../../../data-types.md) | Показывать превью ссылок. Допустимые значения: `true`, `false`. По умолчанию `true` ||
|| **replyId**
[`integer`](../../../../data-types.md) | ID сообщения, на которое отвечает бот ||
|| **templateId**
[`string`](../../../../data-types.md) | UUID шаблона сообщения ||
|| **forwardIds**
[`object`](../../../../data-types.md) \| [`array`](../../../../data-types.md) | Сообщения для пересылки. Поддерживаются два формата:
- объект `{uuid: messageId}`, где `uuid` — произвольная UUID-строка как ключ, `messageId` — ID исходного сообщения. В ответе `uuidMap` вернет `{uuid: newMessageId}`, а неудачные пересылки попадут в `failureMap`. Повторный вызов с тем же `uuid` не создает новое сообщение и возвращает ID ранее созданного
- массив `[messageId, ...]`. ID пересланных сообщений в ответе не возвращаются, а неудачные пересылки попадут в `legacyFailureMap`

Все пересылаемые сообщения должны быть из одного чата. Бот может пересылать только сообщения из чатов, в которых он является участником. Максимум 100 сообщений.

Если пересылка части сообщений не удалась, остальные сообщения все равно отправляются, а метод возвращает успешный ответ ||
|#

> Boolean-параметры принимают `true` и `false`. Если клиент не поддерживает JSON boolean, можно передавать строки `"Y"` и `"N"`.

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","fields":{"message":"Hello from bot!","keyboard":[{"TEXT":"Open","LINK":"https://example.com","BG_COLOR_TOKEN":"primary"}]}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.send
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","fields":{"message":"Hello from bot!"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.send
    ```

- JS

    ```js
    try {
      const response = await $b24.callMethod('imbot.v2.Chat.Message.send', {
        botId: 456,
        dialogId: 'chat5',
        fields: {
          message: 'Hello from bot!',
          keyboard: [
            { TEXT: 'Open', LINK: 'https://example.com', BG_COLOR_TOKEN: 'primary' },
          ],
        },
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
        bitrix_response = client.imbot.v2.chat.message.send(
            bot_id=456,
            dialog_id="chat5",
            fields={
                "message": "Hello from bot!",
                "keyboard": [
                    {
                        "TEXT": "Open",
                        "LINK": "https://example.com",
                        "BG_COLOR_TOKEN": "primary",
                    },
                ],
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
                'imbot.v2.Chat.Message.send',
                [
                    'botId' => 456,
                    'dialogId' => 'chat5',
                    'fields' => [
                        'message' => 'Hello from bot!',
                        'keyboard' => [
                            ['TEXT' => 'Open', 'LINK' => 'https://example.com', 'BG_COLOR_TOKEN' => 'primary'],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: ' . print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: ' . $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.Chat.Message.send',
        {
            botId: 456,
            dialogId: 'chat5',
            fields: {
                message: 'Hello from bot!',
                keyboard: [
                    { TEXT: 'Open', LINK: 'https://example.com', BG_COLOR_TOKEN: 'primary' },
                ],
            },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log('Message ID:', result.data().id);
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imbot.v2.Chat.Message.send',
        [
            'botId' => 456,
            'dialogId' => 'chat5',
            'fields' => [
                'message' => 'Hello from bot!',
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Message ID: ' . $result['result']['id'];
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.Message.send", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"dialogId": "chat5",
    	"fields": b24.Params{
    		"message": "Hello from bot!",
    		"keyboard": []b24.Params{
    			{
    				"TEXT":           "Open",
    				"LINK":           "https://example.com",
    				"BG_COLOR_TOKEN": "primary",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.Message.send: %w", err)
    }

    var item struct {
    	ID b24.ID `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat5",
        "fields": {
            "message": "Hello from bot!",
            "keyboard": [
                {
                    "TEXT": "Open",
                    "LINK": "https://example.com",
                    "BG_COLOR_TOKEN": "primary"
                }
            ]
        }
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.send", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 789,
        "uuidMap": [],
        "failureMap": []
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
[`object`](../../../../data-types.md) | Результат отправки сообщения ||
|| **result.id**
[`integer`](../../../../data-types.md) | ID отправленного сообщения.

Возвращает `null`, если в запросе передан только `forwardIds` без текста и вложений ||
|| **result.uuidMap**
[`object`](../../../../data-types.md) | Маппинг UUID → ID для сообщений, успешно пересланных в формате `{uuid: messageId}`. Если таких сообщений нет, возвращается пустой массив `[]` ||
|| **result.failureMap**
[`object`](../../../../data-types.md) | Маппинг UUID → код ошибки для сообщений, которые не удалось переслать в формате `{uuid: messageId}`. Поле возвращается всегда. Если неудачных пересылок нет, возвращается пустой массив `[]` ||
|| **result.legacyFailureMap**
[`object`](../../../../data-types.md) | Маппинг ID исходного сообщения → код ошибки для сообщений, которые не удалось переслать в формате `[messageId, ...]`. Поле возвращается, только если такие сообщения есть ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "EMPTY_MESSAGE",
    "error_description": "Message is empty"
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
|| `ACCESS_DENIED` | Access denied | Бот не является участником чата ||
|| `EMPTY_MESSAGE` | Message is empty | Пустое сообщение — нет текста или вложений ||
|| `SENDING_FAILED` | Sending failed | Ошибка отправки сообщения ||
|| `MESSAGES_IN_DIFFERENT_CHAT_ERROR` | MESSAGES_IN_DIFFERENT_CHAT_ERROR | Сообщения в `forwardIds` находятся в разных чатах ||
|| `MESSAGE_NOT_FOUND` | MESSAGE_NOT_FOUND | Сообщение из `forwardIds` не найдено или находится в чате, участником которого бот не является ||
|| `WRONG_UUID` | WRONG_UUID | Ключ в `forwardIds` не является UUID-строкой ||
|| `TOO_MANY_MESSAGES` | TOO_MANY_MESSAGES | В `forwardIds` передано больше 100 сообщений ||
|#

Ошибки пересылки из таблицы отменяют весь вызов: сообщение не отправляется. Если ни одно сообщение не удалось переслать и текст не передан, метод тоже возвращает ошибку.

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./chat-message-update.md)
- [{#T}](./chat-message-delete.md)
- [{#T}](./chat-message-reaction-add.md)
- [{#T}](./attachments/index.md)
- [{#T}](./message-keyboards.md)
