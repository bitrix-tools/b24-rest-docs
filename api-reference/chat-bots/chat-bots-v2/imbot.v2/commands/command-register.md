# Зарегистрировать команду imbot.v2.Command.register

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Command.register` регистрирует слэш-команду бота. Он заменяет устаревший метод [imbot.command.register](../../../outdated/commands/imbot-command-register.md).

Если у бота уже есть команда с таким именем, метод вернет ее без изменений. Чтобы изменить команду, используйте [imbot.v2.Command.update](./command-update.md).

{% note warning "" %}

Передавайте параметры команды в объекте `fields`. Старый плоский формат, где параметры стоят рядом с `botId`, метод пока принимает, но срок его поддержки закончился 30.09.2026. Подробнее — [Журнал изменений API imbot.v2](../../change-log.md#command-register-fields).

{% endnote %}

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
|| **fields***
[`object`](../../../../data-types.md) | Объект с параметрами команды [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **command***
[`string`](../../../../data-types.md) | Имя команды без символа `/`, например `help`. До 255 символов, без пробелов ||
|| **title**
[`object`](../../../../data-types.md) | Заголовок команды на разных языках, до 255 символов. Более длинный заголовок метод не сохранит, хотя ошибки не вернет. Объект `{langCode: text}`, где `langCode` — двухбуквенный код языка в нижнем регистре: `en`, `ru`, `de` и так далее.

Отображается в списке доступных команд. Обязателен для видимых команд `hidden: false`. Для скрытых команд `hidden: true` можно не указывать ||
|| **params**
[`object`](../../../../data-types.md) | Описание параметров команды — что ввести после ее имени, например `запрос` для `/help`. Отображается как подсказка рядом с командой. До 255 символов: если описание длиннее, метод без ошибки не сохранит на этом языке ни описание, ни заголовок.

Объект `{langCode: text}` с теми же языками, что и в `title`: описание на других языках метод не сохранит ||
|| **common**
[`boolean`](../../../../data-types.md) | Общая команда. Допустимые значения: `true`, `false`. По умолчанию `false`. Подробнее — [Общие и локальные команды](#common-types) ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Скрытая команда. Ее нет в списке доступных команд, но пользователь может ввести ее в чате или вызвать кнопкой. Допустимые значения: `true`, `false`. По умолчанию `false` ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Команда доступна экстранет-пользователям. Допустимые значения: `true`, `false`. По умолчанию `false` ||
|#

> Boolean-параметры принимают `true` и `false`. Если клиент не поддерживает JSON boolean, можно передавать строки `"Y"` и `"N"`.

## Общие и локальные команды {#common-types}

Параметр `common` определяет, где команда доступна:

- `common: true` — общая команда, доступна и в чатах, где бота нет. Подходит, например, для поиска или справки
- `common: false` — локальная команда, доступна только в личном диалоге с ботом и в чатах, где бот состоит. Подходит для действий, связанных с самим ботом и его чатом

Когда пользователь вызовет команду, бот получит событие [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd). Ответить на вызов можно методом [imbot.v2.Command.answer](./command-answer.md).

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","fields":{"command":"help","title":{"en":"Show help","ru":"Показать помощь"},"params":{"en":"query","ru":"запрос"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"fields":{"command":"help","title":{"en":"Show help","ru":"Показать помощь"},"params":{"en":"query","ru":"запрос"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandRegisterResult = {
      command: {
        id: number
        botId: number
        command: string
        common: boolean
        hidden: boolean
        extranetSupport: boolean
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CommandRegisterResult>({
        method: 'imbot.v2.Command.register',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          fields: {
            command: 'help',
            title: { en: 'Show help', ru: 'Показать помощь' },
            params: { en: 'query', ru: 'запрос' },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Command ID:', result.command.id)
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
      async function registerCommand() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.register',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              fields: {
                command: 'help',
                title: { en: 'Show help', ru: 'Показать помощь' },
                params: { en: 'query', ru: 'запрос' },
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
          console.info('Command ID:', result.command.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerCommand)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.register(
            bot_id=456,
            bot_token="my_bot_token",
            fields={
                "command": "help",
                "title": {
                    "en": "Show help",
                    "ru": "Показать помощь",
                },
                "params": {
                    "en": "query",
                    "ru": "запрос",
                },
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
                'imbot.v2.Command.register',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'fields' => [
                        'command' => 'help',
                        'title' => ['en' => 'Show help', 'ru' => 'Показать помощь'],
                        'params' => ['en' => 'query', 'ru' => 'запрос'],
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
        'imbot.v2.Command.register',
        {
            botId: 456,
            botToken: 'my_bot_token',
            fields: {
                command: 'help',
                title: { en: 'Show help', ru: 'Показать помощь' },
                params: { en: 'query', ru: 'запрос' },
            },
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
        'imbot.v2.Command.register',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'fields' => [
                'command' => 'help',
                'title' => ['en' => 'Show help', 'ru' => 'Показать помощь'],
                'params' => ['en' => 'query', 'ru' => 'запрос'],
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'Command ID: '. $result['result']['command']['id'];
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Command.register", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"fields": b24.Params{
    		"command": "help",
    		"title": b24.Params{
    			"en": "Show help",
    			"ru": "Показать помощь",
    		},
    		"params": b24.Params{
    			"en": "query",
    			"ru": "запрос",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.register: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "command".
    raw, ok := b24.Unwrap(res.Result, "command")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа command")
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	BotID           b24.ID `json:"botId"`
    	Command         string `json:"command"`
    	Common          bool   `json:"common"`
    	Hidden          bool   `json:"hidden"`
    	ExtranetSupport bool   `json:"extranetSupport"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.BotID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "fields": {
            "command": "help",
            "title": {"en": "Show help", "ru": "Показать помощь"},
            "params": {"en": "query", "ru": "запрос"}
        }
    });
    let result: Value = client.call_json("imbot.v2.Command.register", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "command": {
            "id": 42,
            "botId": 456,
            "command": "/help",
            "common": false,
            "hidden": false,
            "extranetSupport": false
        }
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
|| **result.command**
[`Command`](../../entities.md#command) | Объект зарегистрированной команды [(подробное описание)](#command-object) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Поля объекта Command {#command-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | ID команды. Сохраните его: он понадобится, чтобы изменить или удалить команду ||
|| **botId**
[`integer`](../../../../data-types.md) | ID бота ||
|| **command**
[`string`](../../../../data-types.md) | Имя команды со слэшем. Например, для переданного `help` метод вернет `/help` ||
|| **common**
[`boolean`](../../../../data-types.md) | Команда доступна во всех чатах ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Команда скрыта из списка команд. Если пришло `true`, а вы команду не скрывали, проверьте длину `title` и `params`: без единого сохраненного заголовка команда становится скрытой ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Команда доступна экстранет-пользователям ||
|#

Полное описание всех полей объектов — на странице [Объекты и поля](../../entities.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "COMMAND_REQUIRED",
    "error_description": "Command is required"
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
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | В `fields` передан не объект ||
|| `COMMAND_REQUIRED` | Command is required | Не указано имя команды `fields.command` ||
|| `COMMAND_NAME_INVALID` | Command name must be a string | Имя команды — не строка ||
|| `COMMAND_TITLE_REQUIRED` | Title is required for visible commands | Для видимой команды `fields.hidden: false` не указан `fields.title` или он передан не объектом ||
|| `COMMAND_REGISTER_FAILED` | Command registration failed | Имя команды содержит пробел или длиннее 255 символов ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [Команды imbot.v2](./index.md)
- [{#T}](./command-update.md)
- [{#T}](./command-list.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)
