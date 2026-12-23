# Добавить реакцию на сообщение imbot.v2.Chat.Message.Reaction.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: владелец зарегистрированного бота

Метод `imbot.v2.Chat.Message.Reaction.add` добавляет реакцию бота на сообщение.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`Тип` | **Описание** ||
|| **botId***
[`integer`](../../../../data-types.md) | ID бота ||
|| **botToken**
[`string`](../../../../data-types.md) | Уникальный токен авторизации бота. Обязателен при авторизации через вебхук, не нужен для OAuth.

Передавайте тот же botToken, который был указан при регистрации чат-бота ||
|| **messageId***
[`integer`](../../../../data-types.md) | ID сообщения ||
|| **reaction***
[`string`](../../../../data-types.md) | Код реакции. Список доступных кодов описан [ниже](#reactions) ||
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

- JS

    ```js
    try {
      const response = await $b24.callMethod('imbot.v2.Chat.Message.Reaction.add', {
        botId: 456,
        messageId: 789,
        reaction: 'like',
      });

      const { result } = response.getData();
      console.log('result:', result);
    } catch (error) {
      console.error('Error:', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.message.reaction.add(
            bot_id=456,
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
        "date_start": "2024-10-11T10:00:00+03:00",
        "date_finish": "2024-10-11T10:00:00+03:00"
    }
}
```

## Возвращаемые данные

#|
|| **Название**
`Тип` | **Описание** ||
|| **result**
[`object`](../../../../data-types.md) | Результат операции ||
|| **result.result**
[`boolean`](../../../../data-types.md) | `true` при успешном добавлении реакции ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "REACTION_NOT_FOUND",
    "error_description": "Reaction not found"
}
```

{% include notitle [Обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token is not specified | Не указан `botToken`. Обязателен при авторизации через вебхук ||
|| `BOT_ID_REQUIRED` | Bot ID is required | Не указан `botId` ||
|| `BOT_NOT_FOUND` | Bot not found | Бот не найден ||
|| `BOT_OWNERSHIP_ERROR` | Bot is registered by another application | Бот зарегистрирован другим приложением ||
|| `ACCESS_DENIED` | Access denied | Бот не является участником чата с этим сообщением ||
|| `REACTION_NOT_FOUND` | Reaction not found | Указан несуществующий код реакции ||
|| `REACTION_ALREADY_SET` | Reaction already set | Эта реакция уже установлена ботом на данное сообщение ||
|#

{% include [Системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./chat-message-reaction-delete.md)
- [{#T}](./chat-message-send.md)
