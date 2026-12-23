# Обновить команду imbot.v2.Command.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Command.update` обновляет слэш-команду бота. Он заменяет устаревший метод [imbot.command.update](../../../outdated/commands/imbot-command-update.md).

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
|| **commandId***
[`integer`](../../../../data-types.md) | ID команды. Его возвращает метод [imbot.v2.Command.register](./command-register.md) в поле `result.command.id` ||
|| **fields***
[`object`](../../../../data-types.md) | Обновляемые поля команды [(подробное описание)](#fields). Поля, которых нет в запросе, не изменятся ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **command**
[`string`](../../../../data-types.md) | Новое имя команды без символа `/`. Имя с пробелом или длиннее 255 символов метод не сохранит, хотя ошибки не вернет: проверьте поле `command` в ответе. Вместе с таким именем не сохранятся `common`, `hidden` и `extranetSupport`.

Кнопки, которые вызывают команду по прежнему имени, перестанут работать ||
|| **title**
[`object`](../../../../data-types.md) | Заголовок команды на разных языках, до 255 символов. Объект `{langCode: text}`, где `langCode` — двухбуквенный код языка в нижнем регистре. Результат зависит от значения `text`:

- строка — метод добавит или обновит перевод
- `null` — удалит перевод
- пустая строка — сохранит пустой заголовок
- строка длиннее 255 символов — удалит прежний перевод, новый не сохранит и не вернет ошибку

Переводы на языки, которых нет в объекте, не изменятся.

Пример: `{"ru": "Новый", "en": null}` обновит `ru` и удалит `en` ||
|| **params**
[`object`](../../../../data-types.md) | Описание параметров на разных языках. Меняется только вместе с заголовком: укажите те же языки в `title`. Пустая строка удаляет описание.

До 255 символов: если описание длиннее, метод без ошибки удалит на этом языке и описание, и заголовок ||
|| **common**
[`boolean`](../../../../data-types.md) | Общая команда. Допустимые значения: `true`, `false`. Подробнее — [Общие и локальные команды](./command-register.md#common-types) ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Скрытая команда. Допустимые значения: `true`, `false`. Команда без заголовка `title` останется скрытой и при `false` ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Команда доступна экстранет-пользователям. Допустимые значения: `true`, `false` ||
|#

> Boolean-параметры принимают `true` и `false`. Если клиент не поддерживает JSON boolean, можно передавать строки `"Y"` и `"N"`.

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

### Пример 1. Обновление переводов

Обновить заголовок на `ru` и `en`. Переводы на других языках, если они были, останутся без изменений.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","commandId":42,"fields":{"title":{"en":"Updated help","ru":"Обновленная помощь"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"commandId":42,"fields":{"title":{"en":"Updated help","ru":"Обновленная помощь"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandUpdateResult = {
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
      const response = await $b24.actions.v2.call.make<CommandUpdateResult>({
        method: 'imbot.v2.Command.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          commandId: 42,
          fields: {
            title: {
              en: 'Updated help',
              ru: 'Обновленная помощь',
            },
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
      async function updateCommand() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              commandId: 42,
              fields: {
                title: {
                  en: 'Updated help',
                  ru: 'Обновленная помощь',
                },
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

      document.addEventListener('DOMContentLoaded', updateCommand)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.update(
            bot_id=456,
            bot_token="my_bot_token",
            command_id=42,
            fields={
                "title": {
                    "en": "Updated help",
                    "ru": "Обновленная помощь",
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
                'imbot.v2.Command.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'commandId' => 42,
                    'fields' => [
                        'title' => [
                            'en' => 'Updated help',
                            'ru' => 'Обновленная помощь',
                        ],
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
        'imbot.v2.Command.update',
        {
            botId: 456,
            botToken: 'my_bot_token',
            commandId: 42,
            fields: {
                title: {
                    en: 'Updated help',
                    ru: 'Обновленная помощь',
                },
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
        'imbot.v2.Command.update',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'commandId' => 42,
            'fields' => [
                'title' => [
                    'en' => 'Updated help',
                    'ru' => 'Обновленная помощь',
                ],
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'result: '. print_r($result['result'], true);
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Command.update", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"commandId": 42,
    	"fields": b24.Params{
    		"title": b24.Params{
    			"en": "Updated help",
    			"ru": "Обновленная помощь",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.update: %w", err)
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
        "commandId": 42,
        "fields": {"title": {"en": "Updated help", "ru": "Обновленная помощь"}}
    });
    let result: Value = client.call_json("imbot.v2.Command.update", &params).await?;
    ```

{% endlist %}

### Пример 2. Удаление перевода

Обновить `ru` и удалить `en`. Чтобы удалить перевод, передайте `null` вместо текста. Через BX24.js и PHP CRest это не получится: они не передают `null`, и перевод останется.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","commandId":42,"fields":{"title":{"ru":"Помощь","en":null}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"commandId":42,"fields":{"title":{"ru":"Помощь","en":null}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandUpdateResult = {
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
      const response = await $b24.actions.v2.call.make<CommandUpdateResult>({
        method: 'imbot.v2.Command.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          commandId: 42,
          fields: {
            title: {
              ru: 'Помощь',
              en: null,
            },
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
      async function deleteTranslation() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              commandId: 42,
              fields: {
                title: {
                  ru: 'Помощь',
                  en: null,
                },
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

      document.addEventListener('DOMContentLoaded', deleteTranslation)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.update(
            bot_id=456,
            bot_token="my_bot_token",
            command_id=42,
            fields={
                "title": {
                    "ru": "Помощь",
                    "en": None,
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
                'imbot.v2.Command.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'commandId' => 42,
                    'fields' => [
                        'title' => [
                            'ru' => 'Помощь',
                            'en' => null,
                        ],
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

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Command.update", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"commandId": 42,
    	"fields": b24.Params{
    		"title": b24.Params{
    			"ru": "Помощь",
    			"en": nil,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.update: %w", err)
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
        "commandId": 42,
        "fields": {"title": {"ru": "Помощь", "en": null}}
    });
    let result: Value = client.call_json("imbot.v2.Command.update", &params).await?;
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
[`Command`](../../entities.md#command) | Объект обновленной команды [(подробное описание)](#command-object). Заголовок и описание параметров в ответ не входят ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Поля объекта Command {#command-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | ID команды ||
|| **botId**
[`integer`](../../../../data-types.md) | ID бота ||
|| **command**
[`string`](../../../../data-types.md) | Имя команды со слэшем, например `/help` ||
|| **common**
[`boolean`](../../../../data-types.md) | Команда доступна во всех чатах ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Команда скрыта из списка команд ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Команда доступна экстранет-пользователям ||
|#

Полное описание всех полей объектов — на странице [Объекты и поля](../../entities.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "COMMAND_NOT_FOUND",
    "error_description": "Command not found"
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
|| `100` | `Could not find value for parameter {commandId}` | Не указан `commandId` ||
|| `100` | `Invalid value {abc} to match with parameter {commandId}. Should be value of type int.` | В `commandId` передано не число ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | В `fields` передан не объект ||
|| `COMMAND_NOT_FOUND` | Command not found | Команда не найдена ||
|| `COMMAND_NOT_FOUND` | Command belongs to a different bot | Команда принадлежит другому боту ||
|| `COMMAND_NAME_EMPTY` | Command name cannot be empty | Передано пустое имя команды ||
|| `COMMAND_NAME_INVALID` | Command name must be a string | Имя команды — не строка ||
|| `COMMAND_ALREADY_EXISTS` | Command with this name already exists | У бота уже есть другая команда с таким именем ||
|| `COMMAND_TITLE_INVALID` | Title must be an object with language keys | В `fields.title` передан не объект ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [Команды imbot.v2](./index.md)
- [{#T}](./command-register.md)
- [{#T}](./command-list.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)
