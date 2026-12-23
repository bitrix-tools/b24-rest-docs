# Обновить сообщение imbot.v2.Chat.Message.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Chat.Message.update` обновляет сообщение бота. Чужие, пересланные и системные сообщения обновить нельзя. Системными считаются сообщения, отправленные с параметром `system: true`.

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
|| **messageId***
[`integer`](../../../../data-types.md) | ID обновляемого сообщения. Его возвращает метод [imbot.v2.Chat.Message.send](./chat-message-send.md) в поле `result.id` ||
|| **fields***
[`object`](../../../../data-types.md) | Обновляемые поля сообщения [(подробное описание)](#fields). Поля, которых нет в запросе, не изменятся ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **message**
[`string`](../../../../data-types.md) | Новый текст сообщения, до 20 000 символов. Более длинный текст метод обрежет и добавит ` (...)`. Подробнее: [Форматирование текста](./message-formatting.md).

Пустая строка удаляет сообщение, если в нем нет файла, вложения и клавиатуры. Если есть хотя бы одно из них, удалится только текст ||
|| **attach**
[```object|string```](../../../../data-types.md) | Новое вложение в полной форме: объект с массивом `BLOCKS`. Подробнее: [Как использовать вложения](./attachments/index.md).

Краткую форму, массив блоков, не передавайте: метод не примет ее и удалит прежнее вложение. Чтобы удалить вложение, передайте пустую строку ||
|| **keyboard**
[```array|object|string```](../../../../data-types.md) | Новая клавиатура: массив кнопок или объект с ключом `BUTTONS`. Подробнее: [Работа с клавиатурами](./message-keyboards.md).

Чтобы удалить клавиатуру, передайте строку `"N"`. С пустым массивом, пустой строкой или `null` метод вернет `true`, но кнопки останутся ||
|| **urlPreview**
[`boolean`](../../../../data-types.md) | Показывать превью ссылок. Допустимые значения: `true`, `false`. По умолчанию `true` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","messageId":789,"fields":{"message":"Updated text","keyboard":"N"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"messageId":789,"fields":{"message":"Updated text","keyboard":"N"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MessageUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<MessageUpdateResult>({
        method: 'imbot.v2.Chat.Message.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          messageId: 789,
          fields: {
            message: 'Updated text',
            keyboard: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated:', result.result)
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
      async function updateMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.Message.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              messageId: 789,
              fields: {
                message: 'Updated text',
                keyboard: 'N',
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
          console.info('Updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.message.update(
            bot_id=456,
            bot_token="my_bot_token",
            message_id=789,
            fields={
                "message": "Updated text",
                "keyboard": "N",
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
                'imbot.v2.Chat.Message.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'messageId' => 789,
                    'fields' => ['message' => 'Updated text', 'keyboard' => 'N'],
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
        'imbot.v2.Chat.Message.update',
        {
            botId: 456,
            botToken: 'my_bot_token',
            messageId: 789,
            fields: { message: 'Updated text', keyboard: 'N' },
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
        'imbot.v2.Chat.Message.update',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'messageId' => 789,
            'fields' => ['message' => 'Updated text', 'keyboard' => 'N'],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Updated';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.Message.update", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"messageId": 789,
    	"fields": b24.Params{
    		"message":  "Updated text",
    		"keyboard": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.Message.update: %w", err)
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
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "messageId": 789,
        "fields": {"message": "Updated text", "keyboard": "N"}
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.update", &params).await?;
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
|| **result.result**
[`boolean`](../../../../data-types.md) | `true` при успешном обновлении ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "MESSAGE_ACCESS_DENIED",
    "error_description": "MESSAGE_ACCESS_DENIED"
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
|| `MESSAGE_NOT_FOUND` | MESSAGE_NOT_FOUND | Сообщение не найдено ||
|| `MESSAGE_ACCESS_DENIED` | MESSAGE_ACCESS_DENIED | Сообщение нельзя обновить: оно чужое, пересланное, системное или удаленное ||
|| `ACCESS_DENIED` | ACCESS_DENIED | Бот не состоит в закрытом чате с этим сообщением ||
|| `PARAM_ATTACH_ERROR` | PARAM_ATTACH_ERROR | Вложение больше 60 000 символов ||
|| `PARAM_KEYBOARD_ERROR` | PARAM_KEYBOARD_ERROR | Клавиатура слишком большая: сократите число кнопок или их подписи ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./chat-message-send.md)
- [{#T}](./chat-message-delete.md)
- [{#T}](./message-formatting.md)
- [{#T}](./attachments/index.md)
- [{#T}](./message-keyboards.md)
- [{#T}](./index.md)
- [{#T}](../../migration.md)
