# Добавить реакцию на сообщение imbot.v2.Chat.Message.Reaction.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Chat.Message.Reaction.add` добавляет реакцию бота на сообщение. В закрытом чате бот должен быть участником, в открытом — необязательно.

Например, бот может поставить реакцию «Глаза» с кодом `eyes`, когда получит сообщение, и «Готово» с кодом `whiteHeavyCheckMark`, когда выполнит просьбу.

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
[`integer`](../../../../data-types.md) | ID сообщения. Можно взять из `message.id` события [ONIMBOTV2MESSAGEADD](../events/events.md#onimbotv2messageadd) ||
|| **reaction***
[`string`](../../../../data-types.md) | Код реакции из [списка доступных](#reactions).

Бот может поставить на одно сообщение несколько разных реакций ||
|#

### Доступные коды реакций {#reactions}

#|
|| **Код** | **Описание** ||
|| `like` | Нравится ||
|| `dislike` | Не нравится ||
|| `faceWithTearsOfJoy` | До слез ||
|| `redHeart` | Сердечко ||
|| `neutralFace` | Равнодушен ||
|| `fire` | Огонь! ||
|| `cry` | Жаль ||
|| `slightlySmilingFace` | Улыбаюсь ||
|| `winkingFace` | Подмигиваю ||
|| `laugh` | Смеюсь ||
|| `kiss` | Восхищаюсь ||
|| `wonder` | Шок ||
|| `slightlyFrowningFace` | Грущу ||
|| `loudlyCryingFace` | Плачу ||
|| `faceWithStuckOutTongue` | Язык ||
|| `faceWithStuckOutTongueAndWinkingEye` | Дразнюсь ||
|| `smilingFaceWithSunglasses` | Круто ||
|| `confusedFace` | Ну не знаю ||
|| `flushedFace` | Смущаюсь ||
|| `thinkingFace` | Сомневаюсь ||
|| `angry` | Злюсь ||
|| `smilingFaceWithHorns` | Злорадно ||
|| `faceWithThermometer` | Болею ||
|| `facepalm` | Без комментариев ||
|| `poo` | Фу ||
|| `saluteFace` | Салют ||
|| `sunny` | Сияешь! ||
|| `newMoonFace` | Ну-ну ||
|| `brokenHeart` | Разбитое сердце ||
|| `nailPolish` | Ноготочки ||
|| `meltingFace` | Расплываюсь ||
|| `plusOne` | +1 ||
|| `smilingFaceWithTear` | Растроган ||
|| `wiltedFlower` | Увядающая роза ||
|| `smilingFaceWithHalo` | Божественно ||
|| `flexedBiceps` | Мощно ||
|| `clappingHands` | Великолепно ||
|| `raisedHand` | Дай пять ||
|| `smilingFaceWithHeartEyes` | Красота ||
|| `smilingFaceWithHearts` | Обожаю ||
|| `pleadingFace` | Умоляю ||
|| `relievedFace` | Дзен ||
|| `foldedHands` | Спасибо ||
|| `okHand` | ОК ||
|| `signHorns` | Рок! ||
|| `loveYouGesture` | Все круто ||
|| `clownFace` | Клоун ||
|| `partyingFace` | Поздравляю ||
|| `questionMark` | Вопрос ||
|| `exclamationMark` | Внимание ||
|| `lightBulb` | Идея ||
|| `bomb` | Бомба ||
|| `sleepingSymbol` | Засыпаю ||
|| `crossMark` | Отмена ||
|| `whiteHeavyCheckMark` | Готово ||
|| `eyes` | Глаза ||
|| `handshake` | Договорились ||
|| `hundredPoints` | Поддерживаю ||
|#

Список реакций может расширяться и сокращаться без предварительного уведомления.

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","messageId":789,"reaction":"like"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.Reaction.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"messageId":789,"reaction":"like","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.Reaction.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ReactionAddResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<ReactionAddResult>({
        method: 'imbot.v2.Chat.Message.Reaction.add',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          messageId: 789,
          reaction: 'like',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Reaction added:', result.result)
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
      async function addReaction() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.Message.Reaction.add',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              messageId: 789,
              reaction: 'like',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Reaction added:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addReaction)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.message.reaction.add(
            bot_id=456,
            bot_token="my_bot_token",
            message_id=789,
            reaction="like",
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
                'imbot.v2.Chat.Message.Reaction.add',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'messageId' => 789,
                    'reaction' => 'like',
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
        'imbot.v2.Chat.Message.Reaction.add',
        {
            botId: 456,
            botToken: 'my_bot_token',
            messageId: 789,
            reaction: 'like',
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
        'imbot.v2.Chat.Message.Reaction.add',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'messageId' => 789,
            'reaction' => 'like',
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Reaction added';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.Message.Reaction.add", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"messageId": 789,
    	"reaction":  "like",
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.Message.Reaction.add: %w", err)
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
        "reaction": "like"
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.Reaction.add", &params).await?;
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
[`boolean`](../../../../data-types.md) | `true` при успешном добавлении реакции ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "REACTION_ALREADY_SET",
    "error_description": "REACTION_ALREADY_SET"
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
|| `ACCESS_DENIED` | ACCESS_DENIED | Бот не состоит в закрытом чате с этим сообщением ||
|| `MESSAGE_ACCESS_DENIED` | MESSAGE_ACCESS_DENIED | Сообщение отправлено до добавления бота в чат, а история чата для бота скрыта ||
|| `REACTION_NOT_ALLOWED` | REACTION_NOT_ALLOWED | Указан код, которого нет в [списке реакций](#reactions) ||
|| `REACTION_ALREADY_SET` | REACTION_ALREADY_SET | Бот уже поставил эту реакцию на сообщение ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./chat-message-send.md)
- [{#T}](./chat-message-reaction-delete.md)
- [{#T}](./index.md)
- [{#T}](../../migration.md)
