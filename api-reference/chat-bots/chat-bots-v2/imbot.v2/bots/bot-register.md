# Зарегистрировать бота imbot.v2.Bot.register

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: авторизованный пользователь

Метод `imbot.v2.Bot.register` регистрирует нового чат-бота. Он заменяет метод [imbot.register](../../../outdated/bots/imbot-register.md) первой версии API, соответствие параметров — в [таблице миграции](../../migration.md#metody).

Если приложение уже зарегистрировало бота с таким же `fields.code`, метод вернет его без изменений. Чтобы изменить бота, используйте [imbot.v2.Bot.update](./bot-update.md).

{% note info "" %}

Если бот работает в составе приложения, события не будут отправляться в приложение, пока установка не завершена. [Проверьте установку приложения](../../../../../settings/app-installation/installation-finish.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../../data-types.md) | Объект с параметрами бота [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **code***
[`string`](../../../../data-types.md) | Код бота, например `support_bot`, до 50 символов. Должен быть уникальным среди всех ботов Битрикс24, а не только вашего приложения ||
|| **botToken**
[`string`](../../../../data-types.md) | Уникальный токен авторизации бота. Обязателен при авторизации через вебхук, не нужен для OAuth.

Придумайте токен сами. При регистрации передайте его внутри `fields`, а во всех следующих вызовах через вебхук — рядом с `botId`.

Если вызываете метод через OAuth, не передавайте токен рядом с `fields`: приложение потеряет доступ к боту.

Используйте не больше 40 символов: такой лимит действует при смене токена методом [imbot.v2.Bot.update](./bot-update.md). При регистрации через вебхук метод принимает до 122 символов ||
|| **properties***
[`object`](../../../../data-types.md) | Свойства профиля бота [(подробное описание)](#properties) ||
|| **type**
[`string`](../../../../data-types.md) | Тип бота: `bot`, `supervisor`, `personal` или `openline`. Описание типов и их поведения — [Типы ботов](../../index.md#bot-types).

По умолчанию `bot` ||
|| **eventMode**
[`string`](../../../../data-types.md) | Режим доставки событий.

Допустимые значения:
- `fetch` — бот забирает события через [imbot.v2.Event.get](../events/event-get.md)
- `webhook` — события отправляются POST-запросом на `webhookUrl`

По умолчанию `fetch` ||
|| **webhookUrl**
[`string`](../../../../data-types.md) | URL обработчика событий бота. Обязателен при `eventMode = webhook` ||
|| **isHidden**
[`boolean`](../../../../data-types.md) | Скрыть бота из списка контактов. Допустимые значения: `true`, `false`. По умолчанию `false` ||
|| **isReactionsEnabled**
[`boolean`](../../../../data-types.md) | Включить реакции для сообщений бота. Допустимые значения: `true`, `false`. По умолчанию `true` ||
|| **isSupportOpenline**
[`boolean`](../../../../data-types.md) | Включить поддержку Открытых линий. Допустимые значения: `true`, `false`. По умолчанию `false`, у ботов типа `openline` всегда `true` ||
|| **backgroundId**
[`string`](../../../../data-types.md) | Фон чата бота. По умолчанию `null` — используется фон из настроек пользователя. Доступные значения — в [таблице фонов](#backgrounds). Вместо неизвестного значения метод сохранит `null` ||
|#

### Параметр properties {#properties}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../../data-types.md) | Имя бота. Отображается в списке чатов и заголовке диалога ||
|| **lastName**
[`string`](../../../../data-types.md) | Фамилия бота ||
|| **workPosition**
[`string`](../../../../data-types.md) | Должность бота, отображается в профиле. По умолчанию «Чат-бот» ||
|| **color**
[`string`](../../../../data-types.md) | Цвет аватара, [доступные цвета](../chats/chat-add.md#available-colors).

Если цвет не указан или такого кода нет, Битрикс24 назначит цвет сам ||
|| **gender**
[`string`](../../../../data-types.md) | Пол. Допустимые значения: `M`, `F`. По умолчанию `M` ||
|| **avatar**
[`file`](../../../../data-types.md) | Аватар. Передавайте строку Base64 без префикса `data:*/*;base64,`.

Как подготовить данные: [Как загружать файлы](../../../../files/how-to-upload-files.md#kak-kodirovat-fajl-v-base64) ||
|#

### Доступные фоны {#backgrounds}

#|
|| **ID** | **Тема** | **Цвет** ||
|| `azure` | dark | Голубой ||
|| `mint` | dark | Мятный ||
|| `steel` | dark | Стальной ||
|| `slate` | dark | Сланцевый ||
|| `teal` | dark | Бирюзовый ||
|| `cornflower` | dark | Васильковый ||
|| `sky` | light | Небесный ||
|| `peach` | light | Персиковый ||
|| `frost` | light | Морозный ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "fields":{
          "code":"support_bot",
          "botToken":"my_bot_token",
          "properties":{"name":"Support Bot","workPosition":"AI Assistant"},
          "type":"bot",
          "eventMode":"fetch"
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Bot.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "fields":{
          "code":"support_bot",
          "properties":{"name":"Support Bot","workPosition":"AI Assistant"},
          "type":"bot",
          "eventMode":"fetch"
        },
        "auth":"**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Bot.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BotRegisterResult = {
      bot: {
        id: number
        code: string
        type: string
        eventMode: string
      }
      users: { id: number; name: string }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<BotRegisterResult>({
        method: 'imbot.v2.Bot.register',
        params: {
          fields: {
            code: 'support_bot',
            botToken: 'my_bot_token',
            properties: {
              name: 'Support Bot',
              workPosition: 'AI Assistant',
            },
            type: 'bot',
            eventMode: 'fetch',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Bot ID:', result.bot.id)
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
      async function registerBot() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Bot.register',
            params: {
              fields: {
                code: 'support_bot',
                botToken: 'my_bot_token',
                properties: {
                  name: 'Support Bot',
                  workPosition: 'AI Assistant',
                },
                type: 'bot',
                eventMode: 'fetch',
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
          console.info('Bot ID:', result.bot.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerBot)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.bot.register(
            fields={
                "code": "support_bot",
                "botToken": "my_bot_token",
                "properties": {
                    "name": "Support Bot",
                    "workPosition": "AI Assistant",
                },
                "type": "bot",
                "eventMode": "fetch",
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
                'imbot.v2.Bot.register',
                [
                    'fields' => [
                        'code' => 'support_bot',
                        'botToken' => 'my_bot_token',
                        'properties' => [
                            'name' => 'Support Bot',
                            'workPosition' => 'AI Assistant',
                        ],
                        'type' => 'bot',
                        'eventMode' => 'fetch',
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
        'imbot.v2.Bot.register',
        {
            fields: {
                code: 'support_bot',
                botToken: 'my_bot_token',
                properties: {
                    name: 'Support Bot',
                    workPosition: 'AI Assistant',
                },
                type: 'bot',
                eventMode: 'fetch',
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
        'imbot.v2.Bot.register',
        [
            'fields' => [
                'code' => 'support_bot',
                'botToken' => 'my_bot_token',
                'properties' => [
                    'name' => 'Support Bot',
                    'workPosition' => 'AI Assistant',
                ],
                'type' => 'bot',
                'eventMode' => 'fetch',
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'Bot ID: '. $result['result']['bot']['id'];
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Bot.register", b24.Params{
    	"fields": b24.Params{
    		"code":     "support_bot",
    		"botToken": "my_bot_token",
    		"properties": b24.Params{
    			"name":         "Support Bot",
    			"workPosition": "AI Assistant",
    		},
    		"type":      "bot",
    		"eventMode": "fetch",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Bot.register: %w", err)
    }

    // Форма ответа показана ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "code": "support_bot",
            "botToken": std::env::var("B24_BOT_TOKEN")?,
            "properties": {"name": "Support Bot", "workPosition": "AI Assistant"},
            "type": "bot",
            "eventMode": "fetch"
        }
    });
    let result: Value = client.call_json("imbot.v2.Bot.register", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "bot": {
            "id": 456,
            "code": "support_bot",
            "type": "bot",
            "isHidden": false,
            "isSupportOpenline": false,
            "isReactionsEnabled": true,
            "backgroundId": null,
            "language": "en",
            "moduleId": "rest",
            "eventMode": "fetch",
            "countMessage": 0,
            "countCommand": 0,
            "countChat": 0,
            "countUser": 0
        },
        "users": [
            {
                "id": 456,
                "active": true,
                "name": "Support Bot",
                "firstName": "Support Bot",
                "lastName": "",
                "workPosition": "AI Assistant",
                "color": "#df532d",
                "avatar": "",
                "gender": "M",
                "birthday": "",
                "extranet": false,
                "bot": true,
                "connector": false,
                "externalAuthId": "bot",
                "status": "online",
                "idle": false,
                "lastActivityDate": false,
                "absent": false,
                "departments": [],
                "phones": false,
                "type": "bot"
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
[`object`](../../../../data-types.md) | Результат регистрации бота ||
|| **result.bot**
[`Bot`](../../entities.md#bot) | Объект бота в расширенном формате (доступен только владельцу) [(подробное описание)](#bot-object) ||
|| **result.users**
[`User[]`](../../entities.md#user) | Массив с пользователем-ботом: его `id` совпадает с ID бота [(подробное описание)](#user-object) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Поля объекта Bot {#bot-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | ID бота. Сохраните его: это `botId` для остальных методов ||
|| **code**
[`string`](../../../../data-types.md) | Символьный код бота ||
|| **type**
[`string`](../../../../data-types.md) | Тип бота ||
|| **isHidden**
[`boolean`](../../../../data-types.md) | Бот скрыт из списка контактов ||
|| **isSupportOpenline**
[`boolean`](../../../../data-types.md) | Бот поддерживает Открытые линии ||
|| **isReactionsEnabled**
[`boolean`](../../../../data-types.md) | Для сообщений бота включены реакции ||
|| **backgroundId**
[```string|null```](../../../../data-types.md) | ID фона чата или `null` ||
|| **language**
[`string`](../../../../data-types.md) | Язык Битрикс24 ||
|| **moduleId**
[`string`](../../../../data-types.md) | Идентификатор модуля ||
|| **eventMode**
[`string`](../../../../data-types.md) | Режим доставки событий: `webhook` или `fetch` ||
|| **countMessage**
[`integer`](../../../../data-types.md) | Служебный счетчик ||
|| **countCommand**
[`integer`](../../../../data-types.md) | Служебный счетчик. Не равен числу зарегистрированных команд ||
|| **countChat**
[`integer`](../../../../data-types.md) | Служебный счетчик ||
|| **countUser**
[`integer`](../../../../data-types.md) | Служебный счетчик ||
|#

### Поля объекта User {#user-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | Идентификатор пользователя ||
|| **active**
[`boolean`](../../../../data-types.md) | Пользователь активен ||
|| **name**
[`string`](../../../../data-types.md) | Имя и фамилия пользователя ||
|| **firstName**
[`string`](../../../../data-types.md) | Имя пользователя ||
|| **lastName**
[`string`](../../../../data-types.md) | Фамилия пользователя ||
|| **workPosition**
[`string`](../../../../data-types.md) | Должность ||
|| **color**
[`string`](../../../../data-types.md) | Цвет пользователя ||
|| **avatar**
[`string`](../../../../data-types.md) | URL аватара ||
|| **gender**
[`string`](../../../../data-types.md) | Пол пользователя ||
|| **birthday**
[`string`](../../../../data-types.md) | Дата рождения ||
|| **extranet**
[`boolean`](../../../../data-types.md) | Пользователь экстранета ||
|| **bot**
[`boolean`](../../../../data-types.md) | Признак пользователя-бота ||
|| **connector**
[`boolean`](../../../../data-types.md) | Пользователь подключен через коннектор ||
|| **externalAuthId**
[`string`](../../../../data-types.md) | Внешний тип авторизации ||
|| **status**
[`string`](../../../../data-types.md) | Статус пользователя ||
|| **idle**
[```string|boolean```](../../../../data-types.md) | Время начала бездействия или `false` ||
|| **lastActivityDate**
[```string|boolean```](../../../../data-types.md) | Дата последней активности или `false` ||
|| **absent**
[```string|boolean```](../../../../data-types.md) | Дата возвращения из отпуска или `false` ||
|| **departments**
[`array`](../../../../data-types.md) | Список подразделений ||
|| **phones**
[```object|boolean```](../../../../data-types.md) | Телефоны пользователя или `false`, если телефонов нет ||
|| **type**
[`string`](../../../../data-types.md) | Тип пользователя ||
|#

В примере и таблице — основные поля `User`. Полное описание всех полей объектов — на странице [Объекты и поля](../../entities.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "BOT_CODE_REQUIRED",
    "error_description": "Bot code is required"
}
```

{% include notitle [Обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token not specified (botToken is required for webhook auth) | Не указан `fields.botToken`. Обязателен при авторизации через вебхук ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | В `fields` передан не объект ||
|| `BOT_CODE_REQUIRED` | Bot code is required | Не указан код бота `fields.code` ||
|| `BOT_PROPERTIES_REQUIRED` | Bot properties are required | Не указано имя бота `fields.properties.name` ||
|| `BOT_CODE_ALREADY_TAKEN` | Bot with this code already exists | Бота с таким кодом зарегистрировало другое приложение или вебхук с другим `botToken` ||
|| `BOT_INVALID_TYPE` | Invalid bot type | Недопустимый тип бота. Допустимые значения: `bot`, `supervisor`, `personal`, `openline` ||
|| `BOT_INVALID_EVENT_MODE` | Invalid event mode | Невалидный режим доставки событий. Допустимые значения: `fetch`, `webhook` ||
|| `BOT_WEBHOOK_URL_REQUIRED` | Webhook URL is required for webhook event mode | Не указан `fields.webhookUrl` при `fields.eventMode = webhook` ||
|| `BOT_REGISTER_FAILED` | Bot registration failed | Ошибка регистрации бота. Например, `fields.code` длиннее 50 символов или при авторизации через вебхук `fields.botToken` длиннее 122 символов ||
|| `BOT_INVALID_CALLBACK` | Invalid callback URL | Некорректный URL обработчика, например с адресом `localhost` ||
|| `BOT_LIMIT_EXCEEDED` | Bot limit exceeded | Превышен лимит ботов приложения (100 ботов) ||
|| `BOT_AVATAR_INCORRECT_TYPE` | Avatar must be an image file | В `avatar` передано не изображение либо строка Base64 с префиксом `data:*/*;base64,` ||
|| `BOT_AVATAR_INCORRECT_SIZE` | Avatar image exceeds maximum dimensions (5000x5000) | Ширина или высота аватара больше 5000 пикселей ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [Боты imbot.v2](./index.md)
- [{#T}](./bot-update.md)
- [{#T}](./bot-get.md)
- [{#T}](./bot-list.md)
- [{#T}](./bot-unregister.md)
- [{#T}](../events/event-get.md)
