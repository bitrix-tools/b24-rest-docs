# Отправить индикатор действия бота imbot.v2.Chat.InputAction.notify

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Chat.InputAction.notify` показывает в чате индикатор действия бота, например «Support Bot размышляет...». Участники видят его под сообщениями, над полем ввода. Когда бот отправит сообщение, индикатор исчезнет.

Чтобы сменить текст или показывать индикатор дольше, вызовите метод еще раз.

Метод заменяет устаревший [imbot.chat.sendTyping](../../../outdated/chats/imbot-chat-send-typing.md).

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
|| **statusMessageCode**
[`string`](../../../../data-types.md) | Код статуса действия [(доступные коды)](#status-codes). Если код не указан или его нет в списке, индикатор показывает имя бота и слово «пишет» ||
|| **duration**
[`integer`](../../../../data-types.md) | Сколько секунд показывать индикатор, от 1 до 600. Если не указан — около 25 секунд. Число вне диапазона метод без ошибки заменит на 1 или 600 ||
|#

### Доступные коды statusMessageCode {#status-codes}

Текст индикатора начинается с имени бота, например «Support Bot ищет информацию...».

#|
|| **Код** | **Текст после имени бота** ||
|| `IMBOT_AGENT_ACTION_THINKING` | размышляет... ||
|| `IMBOT_AGENT_ACTION_SEARCHING` | ищет информацию... ||
|| `IMBOT_AGENT_ACTION_GENERATING` | готовит ответ... ||
|| `IMBOT_AGENT_ACTION_ANALYZING` | анализирует запрос... ||
|| `IMBOT_AGENT_ACTION_PROCESSING` | обрабатывает данные... ||
|| `IMBOT_AGENT_ACTION_TRANSLATING` | переводит текст... ||
|| `IMBOT_AGENT_ACTION_CONNECTING` | подключается к сервису... ||
|| `IMBOT_AGENT_ACTION_CHECKING` | проверяет данные... ||
|| `IMBOT_AGENT_ACTION_CALCULATING` | выполняет расчет... ||
|| `IMBOT_AGENT_ACTION_READING_DOCS` | изучает документы... ||
|| `IMBOT_AGENT_ACTION_COMPOSING` | составляет ответ... ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","statusMessageCode":"IMBOT_AGENT_ACTION_THINKING","duration":30}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.InputAction.notify
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","statusMessageCode":"IMBOT_AGENT_ACTION_THINKING","duration":30,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.InputAction.notify
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type InputActionNotifyResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<InputActionNotifyResult>({
        method: 'imbot.v2.Chat.InputAction.notify',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat5',
          statusMessageCode: 'IMBOT_AGENT_ACTION_THINKING',
          duration: 30,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Action sent:', result.result)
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
      async function notifyInputAction() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.InputAction.notify',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              dialogId: 'chat5',
              statusMessageCode: 'IMBOT_AGENT_ACTION_THINKING',
              duration: 30,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Action sent:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', notifyInputAction)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.input_action.notify(
            bot_id=456,
            bot_token="my_bot_token",
            dialog_id="chat5",
            status_message_code="IMBOT_AGENT_ACTION_THINKING",
            duration=30,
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
                'imbot.v2.Chat.InputAction.notify',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'dialogId' => 'chat5',
                    'statusMessageCode' => 'IMBOT_AGENT_ACTION_THINKING',
                    'duration' => 30,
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
        'imbot.v2.Chat.InputAction.notify',
        {
            botId: 456,
            botToken: 'my_bot_token',
            dialogId: 'chat5',
            statusMessageCode: 'IMBOT_AGENT_ACTION_THINKING',
            duration: 30,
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
        'imbot.v2.Chat.InputAction.notify',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'dialogId' => 'chat5',
            'statusMessageCode' => 'IMBOT_AGENT_ACTION_THINKING',
            'duration' => 30,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Action sent';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.InputAction.notify", b24.Params{
    	"botId":             456,
    	"botToken":          "my_bot_token",
    	"dialogId":          "chat5",
    	"statusMessageCode": "IMBOT_AGENT_ACTION_THINKING",
    	"duration":          30,
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.InputAction.notify: %w", err)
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
        "dialogId": "chat5",
        "statusMessageCode": "IMBOT_AGENT_ACTION_THINKING",
        "duration": 30
    });
    let result: Value = client.call_json("imbot.v2.Chat.InputAction.notify", &params).await?;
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
[`boolean`](../../../../data-types.md) | `true` при успешном вызове ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "ACCESS_DENIED"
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
|| `ACCESS_DENIED` | ACCESS_DENIED | Чат закрытый, и бот в нем не состоит ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./index.md)
- [{#T}](./chat-text-field-enabled.md)
- [{#T}](../messages/chat-message-send.md)
- [{#T}](../../migration.md)
