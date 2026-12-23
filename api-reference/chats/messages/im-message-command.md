# Выполнить команду чат-бота im.message.command

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: участник чата

Метод `im.message.command` отправляет команду чат-боту от имени текущего пользователя в контексте сообщения, так же как нажатие кнопки клавиатуры с параметром `COMMAND`.

{% note warning "" %}

Метод не проверяет, что бот существует и зарегистрировал команду. Ответ `true` означает, что команда передана на обработку.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **MESSAGE_ID***
[`integer`](../../data-types.md) | Идентификатор сообщения, в контексте которого выполняется команда.

Идентификатор можно получить с помощью метода [im.dialog.messages.get](./im-dialog-messages-get.md) ||
|| **BOT_ID***
[`integer`](../../data-types.md) | Идентификатор бота.

Совпадает с идентификатором пользователя-бота, например с `author_id` сообщения бота в ответе метода [im.dialog.messages.get](./im-dialog-messages-get.md). Владелец бота может получить идентификатор методом [imbot.v2.Bot.list](../../chat-bots/chat-bots-v2/imbot.v2/bots/bot-list.md) ||
|| **COMMAND***
[`string`](../../data-types.md) | Команда бота.

Код команды без символа `/`, например `task`. Бот задает команду при регистрации методом [imbot.v2.Command.register](../../chat-bots/chat-bots-v2/imbot.v2/commands/command-register.md).

Бот получает команду в событии [ONIMBOTV2COMMANDADD](../../chat-bots/chat-bots-v2/imbot.v2/events/events.md#onimbotv2commandadd) со значением `command.context: "keyboard"` ||
|| **COMMAND_PARAMS**
[`string`](../../data-types.md) | Параметры команды — текст, который передается боту после команды ||
|#

{% note warning "" %}

Если сообщение `MESSAGE_ID` находится в личном чате с ботом, передавайте параметры в формате `application/x-www-form-urlencoded`. При передаче в JSON метод вернет `true`, но бот не получит команду. В групповых чатах работают оба формата.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"MESSAGE_ID":34261,"BOT_ID":1291,"COMMAND":"task","COMMAND_PARAMS":"task №1"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.message.command
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"MESSAGE_ID":34261,"BOT_ID":1291,"COMMAND":"task","COMMAND_PARAMS":"task №1","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/im.message.command
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'im.message.command',
        params: {
          MESSAGE_ID: 34261,
          BOT_ID: 1291,
          COMMAND: 'task',
          COMMAND_PARAMS: 'task №1',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Command executed successfully:', result)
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
      async function executeMessageCommand() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.message.command',
            params: {
              MESSAGE_ID: 34261,
              BOT_ID: 1291,
              COMMAND: 'task',
              COMMAND_PARAMS: 'task №1',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Command executed successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', executeMessageCommand)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.message.command(
            message_id=34261,
            bot_id=1291,
            command="task",
            command_params="task ?1",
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
                'im.message.command',
                [
                    'MESSAGE_ID' => 34261,
                    'BOT_ID' => 1291,
                    'COMMAND' => 'task',
                    'COMMAND_PARAMS' => 'task №1'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error executing command: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.message.command',
        {
            MESSAGE_ID: 34261,
            BOT_ID: 1291,
            COMMAND: 'task',
            COMMAND_PARAMS: 'task №1'
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.message.command',
        [
            'MESSAGE_ID' => 34261,
            'BOT_ID' => 1291,
            'COMMAND' => 'task',
            'COMMAND_PARAMS' => 'task №1'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.message.command", b24.Params{
    	"MESSAGE_ID":     34261,
    	"BOT_ID":         1291,
    	"COMMAND":        "task",
    	"COMMAND_PARAMS": "task №1",
    })
    if err != nil {
    	return fmt.Errorf("im.message.command: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "MESSAGE_ID": 34261,
        "BOT_ID": 1291,
        "COMMAND": "task",
        "COMMAND_PARAMS": "task №1"
    });
    let result: Value = client.call_json("im.message.command", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1772633574,
        "finish": 1772633574.201127,
        "duration": 0.2011270523071289,
        "processing": 0,
        "date_start": "2026-03-04T17:12:54+03:00",
        "date_finish": "2026-03-04T17:12:54+03:00",
        "operating_reset_at": 1772634174,
        "operating": 0.10915994644165039
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если команда передана на обработку. Существование бота и команды не проверяется ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "PARAMS_ERROR",
    "error_description": "Incorrect params"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `MESSAGE_ID_ERROR` | Message ID can't be empty | Не передан или некорректен `MESSAGE_ID` ||
|| `BOT_ID_ERROR` | Bot ID can't be empty | Не передан или некорректен `BOT_ID` ||
|| `COMMAND_ERROR` | Command can't be empty | Не передан `COMMAND` ||
|| `PARAMS_ERROR` | Incorrect params | Сообщение `MESSAGE_ID` не найдено или текущий пользователь не участник чата, в котором оно находится ||
|| `COPILOT_SUGGESTS_QUENCH_FAILED` | Could not save suggestion state. | Не удалось сохранить состояние подсказок CoPilot в чате. Текст ошибки возвращается на языке Битрикс24 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-message-add.md)
- [{#T}](./keyboards.md)
- [{#T}](./menu.md)
- [{#T}](../../chat-bots/chat-bots-v2/imbot.v2/commands/command-register.md)
- [{#T}](../../chat-bots/chat-bots-v2/imbot.v2/commands/command-answer.md)
