# Получить список команд imbot.v2.Command.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Command.list` возвращает список команд бота, в том числе скрытых и общих. В начале списка идут встроенные команды мессенджера, например `/me`.

Чтобы изменить или удалить команду, нужен ее ID. При регистрации команды сохраните его из ответа метода [imbot.v2.Command.register](./command-register.md).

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
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandListResult = {
      commands: {
        id: number | string
        botId: number
        command: string
        category: string
        common: 'Y' | 'N'
        context: string
        title: string
        params: string
        extranet: 'Y' | 'N'
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<CommandListResult>({
        method: 'imbot.v2.Command.list',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Commands:', result.commands.map((item) => item.command))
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
      async function listCommands() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.list',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Commands:', result.commands.map((item) => item.command))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCommands)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.list(
            bot_id=456,
            bot_token="my_bot_token",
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
                'imbot.v2.Command.list',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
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
        'imbot.v2.Command.list',
        {
            botId: 456,
            botToken: 'my_bot_token',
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
        'imbot.v2.Command.list',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        print_r($result['result']['commands']);
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Command.list", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "commands".
    raw, ok := b24.Unwrap(res.Result, "commands")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа commands")
    }

    var items []struct {
    	ID       any    `json:"id"` // у встроенных команд — строка, например "def0"
    	BotID    b24.ID `json:"botId"`
    	Command  string `json:"command"`
    	Category string `json:"category"`
    	Common   string `json:"common"`
    	Context  string `json:"context"`
    	Title    string `json:"title"`
    	Params   string `json:"params"`
    	Extranet string `json:"extranet"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Command)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"botId": 456, "botToken": std::env::var("B24_BOT_TOKEN")?});
    let result: Value = client.call_json("imbot.v2.Command.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "commands": [
            {
                "id": "def0",
                "botId": 0,
                "command": "/me",
                "category": "Чат и звонки",
                "common": "Y",
                "context": "",
                "title": "Текст будет выделен курсивом",
                "params": "текст",
                "extranet": "Y"
            },
            {
                "id": 42,
                "botId": 456,
                "command": "/help",
                "category": "Support Bot",
                "common": "N",
                "context": "",
                "title": "Показать помощь",
                "params": "запрос",
                "extranet": "N"
            }
        ]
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
|| **result.commands**
[`Command[]`](../../entities.md#command-list) | Массив встроенных команд и команд бота [(подробное описание)](#command-object) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Поля объекта Command {#command-object}

Набор полей отличается от ответа методов [imbot.v2.Command.register](./command-register.md) и [imbot.v2.Command.update](./command-update.md): `common` и `extranet` приходят строками `Y` и `N`, а поля `hidden` нет, поэтому узнать, скрыта ли команда, нельзя.

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[```integer|string```](../../../../data-types.md) | ID команды. У встроенных команд — строка, например `def0` ||
|| **botId**
[`integer`](../../../../data-types.md) | ID бота. У встроенных команд — `0` ||
|| **command**
[`string`](../../../../data-types.md) | Имя команды со слэшем, например `/help` ||
|| **category**
[`string`](../../../../data-types.md) | Имя бота. У встроенных команд — название раздела, например `Чат и звонки` ||
|| **common**
[`string`](../../../../data-types.md) | Команда доступна во всех чатах: `Y` или `N` ||
|| **context**
[`string`](../../../../data-types.md) | Контекст команды, например `chat` у встроенной команды `/rename`. У команд бота — пустая строка ||
|| **title**
[`string`](../../../../data-types.md) | Заголовок команды на языке Битрикс24. Если перевода на этот язык нет, приходит другой доступный перевод ||
|| **params**
[`string`](../../../../data-types.md) | Описание параметров команды на том же языке, что и `title` ||
|| **extranet**
[`string`](../../../../data-types.md) | Команда доступна экстранет-пользователям: `Y` или `N` ||
|#

Полное описание всех полей объектов — на странице [Объекты и поля](../../entities.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "BOT_NOT_FOUND",
    "error_description": "Bot not found"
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
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [Команды imbot.v2](./index.md)
- [{#T}](./command-register.md)
- [{#T}](./command-update.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)
