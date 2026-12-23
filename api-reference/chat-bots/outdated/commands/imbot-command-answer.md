# Отправить ответ на команду imbot.command.answer

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь приложения, которое зарегистрировало чат-бота

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте [imbot.v2.Command.answer](../../chat-bots-v2/imbot.v2/commands/command-answer.md).

{% endnote %}

Метод `imbot.command.answer` публикует ответ на команду чат-бота.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **COMMAND_ID***
[`integer`](../../../data-types.md) | Идентификатор команды. Обязателен, если не передан `COMMAND` ||
|| **COMMAND***
[`string`](../../../data-types.md) | Текст команды. Обязателен, если не передан `COMMAND_ID` ||
|| **MESSAGE_ID***
[`integer`](../../../data-types.md) | Идентификатор сообщения, на которое отправляется ответ.

Идентификатор можно узнать из входящего события [ONIMCOMMANDADD](./events/on-im-command-add.md) ||
|| **MESSAGE***
[`string`](../../../data-types.md) | Текст ответа ||
|| **ATTACH**
[`object`](../../../data-types.md) | Объект с вложением к сообщению. Минимальный формат: 

```json
{
  "BLOCKS": [
    { "MESSAGE": "Текст блока" }
  ]
}
```

[Подробное описание](../../../chats/messages/attachments.md)||
|| **KEYBOARD**
[`object`](../../../data-types.md) | Клавиатура сообщения. Минимальный формат:

```json
{
  "BUTTONS": [
    { "TEXT": "Повторить", "COMMAND": "echo repeat" }
  ]
}
```

[Подробное описание](../../../chats/messages/keyboards.md) ||
|| **MENU**
[`object`](../../../data-types.md) | Контекстное меню сообщения. Минимальный формат:

```json
[
  { "TEXT": "bitrix24", "LINK": "https://bitrix24.ru" }
]
```

[Подробное описание](../../../chats/messages/menu.md) ||
|| **SYSTEM**
[`string`](../../../data-types.md) | Тип сообщения:
- `Y` - системное сообщение
- `N` - обычное сообщение

По умолчанию - `N` ||
|| **URL_PREVIEW**
[`string`](../../../data-types.md) | Преобразование ссылок в rich-ссылки:
- `Y` - включено
- `N` - выключено

По умолчанию - `Y`.

Работает для ссылок, переданных в поле `MESSAGE` ||
|| **CLIENT_ID**
[`string`](../../../data-types.md) | Параметр обязателен только для вебхуков. Передавайте тот же CLIENT_ID, который был указан при регистрации чат-бота ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST /
    -H "Content-Type: application/json" /
    -H "Accept: application/json" /
    -d '{"COMMAND_ID":99,"MESSAGE_ID":33871,"MESSAGE":"Принято. Выполняю команду.","SYSTEM":"N","URL_PREVIEW":"Y","ATTACH":{"BLOCKS":[{"MESSAGE":"Детали задачи"},{"DELIMITER":true},{"LINK":{"NAME":"Открыть","LINK":"https://example.com"}}]},"KEYBOARD":{"BUTTONS":[{"TEXT":"Повторить","COMMAND":"echo repeat"}]},"MENU":[{"TEXT":"bitrix24","LINK":"https://bitrix24.ru"}],"CLIENT_ID":"**put_your_client_id_here**"}' /
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.command.answer
    ```

- cURL (OAuth)

    ```bash
    curl -X POST /
    -H "Content-Type: application/json" /
    -H "Accept: application/json" /
    -d '{"COMMAND_ID":99,"MESSAGE_ID":33871,"MESSAGE":"Принято. Выполняю команду.","SYSTEM":"N","URL_PREVIEW":"Y","ATTACH":{"BLOCKS":[{"MESSAGE":"Детали задачи"},{"DELIMITER":true},{"LINK":{"NAME":"Открыть","LINK":"https://example.com"}}]},"KEYBOARD":{"BUTTONS":[{"TEXT":"Повторить","COMMAND":"echo repeat"}]},"MENU":[{"TEXT":"bitrix24","LINK":"https://bitrix24.ru"}],"auth":"**put_access_token_here**"}' /
    https://**put_your_bitrix24_address**/rest/imbot.command.answer
    ```

- JS

    ```js
    try
    {
        const response = await $b24.callMethod(
            'imbot.command.answer',
            {
                COMMAND_ID: 99,
                MESSAGE_ID: 33871,
                MESSAGE: 'Принято. Выполняю команду.',
                SYSTEM: 'N',
                URL_PREVIEW: 'Y',
                ATTACH: {
                    BLOCKS: [
                        {MESSAGE: 'Детали задачи'},
                        {DELIMITER: true},
                        {LINK: {NAME: 'Открыть', LINK: 'https://example.com'}}
                    ]
                },
                KEYBOARD: {
                    BUTTONS: [
                        {TEXT: 'Повторить', COMMAND: 'echo repeat'}
                    ]
                },
                MENU: [
                    {TEXT: 'bitrix24', LINK: 'https://bitrix24.ru'}
                ]
            }
        );
        
        const result = response.getData().result;
        console.log('Answered command with ID:', result);
        processResult(result);
    }
    catch( error )
    {
        console.error('Error:', error);
    }
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'imbot.command.answer',
                [
                    'COMMAND_ID' => 99,
                    'MESSAGE_ID' => 33871,
                    'MESSAGE' => 'Принято. Выполняю команду.',
                    'SYSTEM' => 'N',
                    'URL_PREVIEW' => 'Y',
                    'ATTACH' => [
                        'BLOCKS' => [
                            ['MESSAGE' => 'Детали задачи'],
                            ['DELIMITER' => true],
                            ['LINK' => ['NAME' => 'Открыть', 'LINK' => 'https://example.com']]
                        ]
                    ],
                    'KEYBOARD' => [
                        'BUTTONS' => [
                            ['TEXT' => 'Повторить', 'COMMAND' => 'echo repeat']
                        ]
                    ],
                    'MENU' => [
                        ['TEXT' => 'bitrix24', 'LINK' => 'https://bitrix24.ru']
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error answering command: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.command.answer',
        {
            COMMAND_ID: 99,
            MESSAGE_ID: 33871,
            MESSAGE: 'Принято. Выполняю команду.',
            SYSTEM: 'N',
            URL_PREVIEW: 'Y',
            ATTACH: {
                BLOCKS: [
                    {MESSAGE: 'Детали задачи'},
                    {DELIMITER: true},
                    {LINK: {NAME: 'Открыть', LINK: 'https://example.com'}}
                ]
            },
            KEYBOARD: {
                BUTTONS: [
                    {TEXT: 'Повторить', COMMAND: 'echo repeat'}
                ]
            },
            MENU: [
                    {TEXT: 'bitrix24', LINK: 'https://bitrix24.ru'}
            ]
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imbot.command.answer',
        [
            'COMMAND_ID' => 99,
            'MESSAGE_ID' => 33871,
            'MESSAGE' => 'Принято. Выполняю команду.',
            'SYSTEM' => 'N',
            'URL_PREVIEW' => 'Y',
            'ATTACH' => [
                'BLOCKS' => [
                    ['MESSAGE' => 'Детали задачи'],
                    ['DELIMITER' => true],
                    ['LINK' => ['NAME' => 'Открыть', 'LINK' => 'https://example.com']]
                ]
            ],
            'KEYBOARD' => [
                'BUTTONS' => [
                    ['TEXT' => 'Повторить', 'COMMAND' => 'echo repeat']
                ]
            ],
            'MENU' => [
                ['TEXT' => 'bitrix24', 'LINK' => 'https://bitrix24.ru']
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.command.answer", b24.Params{
    	"COMMAND_ID":  99,
    	"MESSAGE_ID":  33871,
    	"MESSAGE":     "Принято. Выполняю команду.",
    	"SYSTEM":      "N",
    	"URL_PREVIEW": "Y",
    	"ATTACH": b24.Params{
    		"BLOCKS": []b24.Params{
    			{
    				"MESSAGE": "Детали задачи",
    			},
    			{
    				"DELIMITER": true,
    			},
    			{
    				"LINK": b24.Params{
    					"NAME": "Открыть",
    					"LINK": "https://example.com",
    				},
    			},
    		},
    	},
    	"KEYBOARD": b24.Params{
    		"BUTTONS": []b24.Params{
    			{
    				"TEXT":    "Повторить",
    				"COMMAND": "echo repeat",
    			},
    		},
    	},
    	"MENU": []b24.Params{
    		{
    			"TEXT": "bitrix24",
    			"LINK": "https://bitrix24.ru",
    		},
    	},
    	"CLIENT_ID": "**put_your_client_id_here**",
    })
    if err != nil {
    	return fmt.Errorf("imbot.command.answer: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "COMMAND_ID": 99,
        "MESSAGE_ID": 33871,
        "MESSAGE": "Принято. Выполняю команду.",
        "SYSTEM": "N",
        "URL_PREVIEW": "Y",
        "ATTACH": {
            "BLOCKS": [
                {"MESSAGE": "Детали задачи"},
                {"DELIMITER": true},
                {
                    "LINK": {
                        "NAME": "Открыть",
                        "LINK": "https://example.com"
                    }
                }
            ]
        },
        "KEYBOARD": {
            "BUTTONS": [{"TEXT": "Повторить", "COMMAND": "echo repeat"}]
        },
        "MENU": [{"TEXT": "bitrix24", "LINK": "https://app.example"}],
        "CLIENT_ID": std::env::var("B24_CLIENT_ID")?
    });
    let result: Value = client.call_json("imbot.command.answer", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 33879,
    "time": {
        "start": 1772102358,
        "finish": 1772102359.061859,
        "duration": 1.061858892440796,
        "processing": 1,
        "date_start": "2026-02-26T13:39:18+03:00",
        "date_finish": "2026-02-26T13:39:19+03:00",
        "operating_reset_at": 1772102958,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../../data-types.md) | Идентификатор отправленного сообщения-ответа ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "MESSAGE_EMPTY",
    "error_description": "Message can't be empty"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `COMMAND_ID_ERROR` | Command not found | Команда не найдена ||
|| `APP_ID_ERROR` | Command was installed by another rest application | Команда зарегистрирована другим приложением ||
|| `MESSAGE_ID_EMPTY` | Message ID can't be empty | Не передан `MESSAGE_ID` ||
|| `MESSAGE_EMPTY` | Message can't be empty | Не передан текст сообщения ||
|| `ATTACH_ERROR` | Incorrect attach params | Невалидный объект `ATTACH` ||
|| `ATTACH_OVERSIZE` | You have exceeded the maximum allowable size of attach | Размер `ATTACH` превышает допустимый ||
|| `KEYBOARD_ERROR` | Incorrect keyboard params | Невалидный объект `KEYBOARD` ||
|| `KEYBOARD_OVERSIZE` | You have exceeded the maximum allowable size of keyboard | Размер `KEYBOARD` превышает допустимый ||
|| `MENU_ERROR` | Incorrect menu params | Невалидный объект `MENU` ||
|| `WRONG_REQUEST` | Message isn't added | Не удалось отправить сообщение ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imbot-command-register.md)
- [{#T}](./imbot-command-update.md)
- [{#T}](./imbot-command-unregister.md)
- [{#T}](./events/on-im-command-add.md)
- [{#T}](../../../chats/messages/keyboards.md)
- [{#T}](../../../chats/messages/attachments.md)
- [{#T}](../../../chats/messages/menu.md)





