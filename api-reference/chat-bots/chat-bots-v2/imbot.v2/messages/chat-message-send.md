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
`тип` | **Описание** ||
|| **botId***
[`integer`](../../../../data-types.md) | ID бота. Его возвращает метод [imbot.v2.Bot.register](../bots/bot-register.md) ||
|| **botToken**
[`string`](../../../../data-types.md) | Уникальный токен авторизации бота. Обязателен при авторизации через вебхук, не нужен для OAuth.

Передавайте актуальный токен: указанный при регистрации бота или новый, если токен сменили методом [imbot.v2.Bot.update](../bots/bot-update.md) ||
|| **dialogId***
[`string`](../../../../data-types.md) | ID диалога. Для групповых чатов — `chat{chatId}`, для личных — ID пользователя строкой, например `"27"`. Подробнее: [Формат dialogId](../../index.md#dialog-id) ||
|| **fields***
[`object`](../../../../data-types.md) | Содержимое сообщения [(подробное описание)](#fields). Передайте хотя бы одно из полей: `message`, `attach` или `forwardIds` ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **message**
[`string`](../../../../data-types.md) | Текст сообщения, до 20 000 символов. Более длинный текст метод обрежет и добавит ` (...)`. Подробнее: [Форматирование текста](./message-formatting.md) ||
|| **attach**
[```object|array```](../../../../data-types.md) | Вложение — блоки под текстом сообщения, например ссылка или изображение. Передайте объект с массивом `BLOCKS` или сразу массив блоков. Подробнее: [Как использовать вложения](./attachments/index.md) ||
|| **keyboard**
[```array|object```](../../../../data-types.md) | Клавиатура — кнопки под сообщением. Передайте массив кнопок или объект с ключом `BUTTONS`. Подробнее: [Работа с клавиатурами](./message-keyboards.md) ||
|| **system**
[`boolean`](../../../../data-types.md) | Отправить как системное сообщение. Бот не считается автором такого сообщения и не сможет его обновить. Допустимые значения: `true`, `false`. По умолчанию `false` ||
|| **urlPreview**
[`boolean`](../../../../data-types.md) | Показывать превью ссылок. Допустимые значения: `true`, `false`. По умолчанию `true` ||
|| **replyId**
[`integer`](../../../../data-types.md) | ID сообщения из этого же чата, на которое отвечает бот ||
|| **templateId**
[`string`](../../../../data-types.md) | UUID сообщения, который создает приложение: версия 4, строчными буквами, например `6fa459ea-ee8a-4ca4-894e-db77e160355e`. Защищает от дублей: повторный вызов с тем же UUID не создаст новое сообщение и вернет ID ранее созданного. На системные сообщения защита не действует ||
|| **forwardIds**
[```object|array```](../../../../data-types.md) | Сообщения для пересылки. Поддерживаются два формата:
- объект `{uuid: messageId}`, где `uuid` — UUID версии 4 строчными буквами, а `messageId` — ID исходного сообщения. В ответе `uuidMap` вернет `{uuid: newMessageId}`, а неудачные пересылки попадут в `failureMap`. Повторный вызов с тем же `uuid` не создает новое сообщение и возвращает ID ранее созданного
- массив `[messageId, ...]`. ID пересланных сообщений в ответе не возвращаются, а неудачные пересылки попадут в `legacyFailureMap`

Все пересылаемые сообщения должны быть из одного чата. Бот может пересылать только сообщения из открытых чатов и из тех, где он участник. Максимум 100 сообщений.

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
      -d '{"botId":456,"dialogId":"chat5","fields":{"message":"Hello from bot!","keyboard":[{"TEXT":"Open","LINK":"https://example.com","BG_COLOR_TOKEN":"primary"}]},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.send
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MessageSendResult = {
      id: number | null
      uuidMap: Record<string, number> | []
      failureMap: Record<string, string> | []
    }

    try {
      const response = await $b24.actions.v2.call.make<MessageSendResult>({
        method: 'imbot.v2.Chat.Message.send',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat5',
          fields: {
            message: 'Hello from bot!',
            keyboard: [
              { TEXT: 'Open', LINK: 'https://example.com', BG_COLOR_TOKEN: 'primary' },
            ],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Message ID:', result.id)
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
      async function sendMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.Message.send',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              dialogId: 'chat5',
              fields: {
                message: 'Hello from bot!',
                keyboard: [
                  { TEXT: 'Open', LINK: 'https://example.com', BG_COLOR_TOKEN: 'primary' },
                ],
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
          console.info('Message ID:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.message.send(
            bot_id=456,
            bot_token="my_bot_token",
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
                    'botToken' => 'my_bot_token',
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
            botToken: 'my_bot_token',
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
            'botToken' => 'my_bot_token',
            'dialogId' => 'chat5',
            'fields' => [
                'message' => 'Hello from bot!',
                'keyboard' => [
                    ['TEXT' => 'Open', 'LINK' => 'https://example.com', 'BG_COLOR_TOKEN' => 'primary'],
                ],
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
[`object`](../../../../data-types.md) | Результат отправки сообщения ||
|| **result.id**
[```integer|null```](../../../../data-types.md) | ID отправленного сообщения.

`null`, если в запросе передан `forwardIds` без текста и вложений ||
|| **result.uuidMap**
[```object|array```](../../../../data-types.md) | Маппинг UUID → ID нового сообщения для сообщений, успешно пересланных в формате `{uuid: messageId}`. Если таких сообщений нет, возвращается пустой массив `[]` ||
|| **result.failureMap**
[```object|array```](../../../../data-types.md) | Маппинг UUID → код ошибки для сообщений, которые не удалось переслать в формате `{uuid: messageId}`. Поле возвращается всегда. Если неудачных пересылок нет, возвращается пустой массив `[]` ||
|| **result.legacyFailureMap**
[`object`](../../../../data-types.md) | Маппинг ID исходного сообщения → код ошибки для сообщений, которые не удалось переслать в формате `[messageId, ...]`. Поле возвращается, только если такие сообщения есть ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "EMPTY_MESSAGE",
    "error_description": "Message can't be empty"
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
|| `CHAT_NOT_FOUND` | CHAT_NOT_FOUND | Чат с указанным `dialogId` не найден ||
|| `ACCESS_DENIED` | ACCESS_DENIED | Бот не состоит в чате или у него нет права писать в этот чат ||
|| `EMPTY_MESSAGE` | Message can't be empty | В `fields` нет ни текста, ни вложения, ни сообщений для пересылки ||
|| `PARAM_ATTACH_ERROR` | Incorrect attach params | Во вложении нет ни одного корректного блока ||
|| `PARAM_ATTACH_ERROR` | You have exceeded the maximum allowable size of attach | Вложение больше 60 000 символов ||
|| `PARAM_KEYBOARD_ERROR` | Incorrect keyboard params | Неверная структура клавиатуры `keyboard` ||
|| `PARAM_KEYBOARD_ERROR` | PARAM_KEYBOARD_ERROR | Клавиатура слишком большая: сократите число кнопок или их подписи ||
|| `REPLY_ERROR` | You can only reply to a message within the same chat | Сообщение из `replyId` находится в другом чате ||
|| `SENDING_FAILED` | Sending failed | Ошибка отправки сообщения ||
|| `MESSAGES_IN_DIFFERENT_CHAT_ERROR` | MESSAGES_IN_DIFFERENT_CHAT_ERROR | Сообщения в `forwardIds` находятся в разных чатах ||
|| `MESSAGE_NOT_FOUND` | MESSAGE_NOT_FOUND | Сообщение из `replyId` или `forwardIds` не найдено либо бот не состоит в закрытом чате с сообщением из `forwardIds` ||
|| `WRONG_UUID` | WRONG_UUID | Ключ в `forwardIds` не является UUID версии 4 строчными буквами ||
|| `TOO_MANY_MESSAGES` | TOO_MANY_MESSAGES | В `forwardIds` передано больше 100 сообщений ||
|#

Ошибки пересылки из таблицы отменяют весь вызов: сообщение не отправляется. Если ни одно сообщение не удалось переслать, а текста и вложения в запросе нет, метод тоже возвращает ошибку.

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./chat-message-update.md)
- [{#T}](./chat-message-delete.md)
- [{#T}](./chat-message-reaction-add.md)
- [{#T}](./message-formatting.md)
- [{#T}](./attachments/index.md)
- [{#T}](./message-keyboards.md)
- [{#T}](./index.md)
- [{#T}](../../migration.md)
