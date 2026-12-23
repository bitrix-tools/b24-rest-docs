# Обновить свойства чата imbot.v2.Chat.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Chat.update` обновляет свойства группового чата: название, описание, цвет и аватар. Передавайте в `fields` только те свойства, которые нужно изменить. Бот должен быть [владельцем чата](./index.md#roles) — это требование не зависит от настроек прав в чате.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **botId***
[`integer`](../../../../data-types.md) | ID бота. Его возвращает метод [imbot.v2.Bot.register](../bots/bot-register.md) ||
|| **botToken**
[`string`](../../../../data-types.md) | Токен бота. Обязателен при авторизации через вебхук, для OAuth не нужен.

Передавайте актуальный токен: указанный при регистрации бота или новый, если токен сменили методом [imbot.v2.Bot.update](../bots/bot-update.md) ||
|| **dialogId***
[`string`](../../../../data-types.md) | ID группового чата в [формате dialogId](../../index.md#dialog-id): `chat{chatId}` ||
|| **fields**
[`object`](../../../../data-types.md) | Обновляемые свойства чата [(подробное описание)](#fields). Без `fields` метод ничего не меняет и возвращает `true` ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../../../data-types.md) | Новое название чата, до 255 символов. Лишнее метод обрезает. Если передать пустую строку, Битрикс24 сам даст чату название ||
|| **description**
[`string`](../../../../data-types.md) | Новое описание чата. Чтобы удалить описание, передайте пустую строку ||
|| **color**
[`string`](../../../../data-types.md) | Код цвета чата — [доступные цвета](#available-colors). HEX и неизвестный код игнорируются без ошибки, цвет не меняется ||
|| **avatar**
[`string`](../../../../data-types.md) | Новый аватар чата — изображение в формате [Base64](../../../../files/how-to-upload-files.md), до 5000 пикселей по каждой стороне. Передавайте строку без префикса `data:image/png;base64,`.

ID файла не передавайте: метод вернет ошибку `WRONG_PARAMETER`. Чтобы удалить аватар, передайте пустую строку. Метод также удалит его без ошибки, если строка:

- начинается с префикса
- не содержит изображение
- содержит изображение больше 5000 пикселей по одной из сторон ||
|#

### Доступные цвета {#available-colors}

#|
|| **Код** | **HEX** ||
|| `red` | `#df532d` ||
|| `green` | `#64a513` ||
|| `mint` | `#4ba984` ||
|| `lightBlue` | `#4ba5c3` ||
|| `darkBlue` | `#3e99ce` ||
|| `purple` | `#8474c8` ||
|| `aqua` | `#1eb4aa` ||
|| `pink` | `#f76187` ||
|| `lime` | `#58cc47` ||
|| `brown` | `#ab7761` ||
|| `azure` | `#29619b` ||
|| `khaki` | `#728f7a` ||
|| `sand` | `#ba9c7b` ||
|| `marengo` | `#556574` ||
|| `gray` | `#909090` ||
|| `graphite` | `#5e5f5e` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","fields":{"title":"New Title","color":"azure"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","fields":{"title":"New Title","color":"azure"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ChatUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<ChatUpdateResult>({
        method: 'imbot.v2.Chat.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat5',
          fields: {
            title: 'New Title',
            color: 'azure',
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
      async function updateChat() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              dialogId: 'chat5',
              fields: {
                title: 'New Title',
                color: 'azure',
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

      document.addEventListener('DOMContentLoaded', updateChat)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.update(
            bot_id=456,
            bot_token="my_bot_token",
            dialog_id="chat5",
            fields={
                "title": "New Title",
                "color": "azure",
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
                'imbot.v2.Chat.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'dialogId' => 'chat5',
                    'fields' => [
                        'title' => 'New Title',
                        'color' => 'azure',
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
        'imbot.v2.Chat.update',
        {
            botId: 456,
            botToken: 'my_bot_token',
            dialogId: 'chat5',
            fields: {
                title: 'New Title',
                color: 'azure',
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
        'imbot.v2.Chat.update',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'dialogId' => 'chat5',
            'fields' => [
                'title' => 'New Title',
                'color' => 'azure',
            ],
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
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.update", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"dialogId": "chat5",
    	"fields": b24.Params{
    		"title": "New Title",
    		"color": "azure",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.update: %w", err)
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
        "fields": {"title": "New Title", "color": "azure"}
    });
    let result: Value = client.call_json("imbot.v2.Chat.update", &params).await?;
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
[`boolean`](../../../../data-types.md) | `true` при успешном вызове, даже если свойства не изменились. Текущие свойства возвращает [imbot.v2.Chat.get](./chat-get.md): название — в поле `name`, цвет — в формате HEX ||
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
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | В `fields` передан не объект ||
|| `WRONG_PARAMETER` | Wrong file type | В `avatar` передан ID файла вместо изображения ||
|| `CHAT_NOT_FOUND` | CHAT_NOT_FOUND | Чат с указанным `dialogId` не найден ||
|| `ACCESS_DENIED` | ACCESS_DENIED | Бот — не владелец чата или чат этого типа нельзя изменить, например личный ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./chat-add.md)
- [{#T}](./chat-get.md)
- [{#T}](./chat-user-add.md)
- [{#T}](./chat-set-owner.md)
- [{#T}](./index.md)
- [{#T}](../../migration.md)
