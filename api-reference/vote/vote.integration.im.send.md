# Создать и отправить голосование в чат vote.Integration.Im.send

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь, который может отправлять сообщения в чат

Метод `vote.Integration.Im.send` создает голосование и отправляет его в чат мессенджера. Автором голосования станет пользователь, от имени которого вызван метод. Только автор сможет остановить голосование методом [vote.AttachedVote.stop](./vote.attachedvote.stop.md) и возобновить методом [vote.AttachedVote.resume](./vote.attachedvote.resume.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **chatId***
[`integer`](../data-types.md)| Идентификатор чата, в который отправляется голосование. Получить можно методами [im.chat.add](../chats/im-chat-add.md), [im.chat.get](../chats/im-chat-get.md), [im.recent.get](../chats/im-recent-get.md), [im.recent.list](../chats/im-recent-list.md) ||
|| **IM_MESSAGE_VOTE_DATA***
[`object`](../data-types.md)| Данные голосования с вопросом и вариантами ответов [(подробное описание)](#MESSAGE) ||
|| **templateId**
[`string`](../data-types.md)| Идентификатор запроса, который задает ваше приложение. От дублей защищает UUID версии 4 строчными буквами: повторный запрос с ним не отправит второе сообщение и вернет `messageId` первого. Если значение в другом формате, повторный запрос создаст еще один опрос ||
|#

### Параметр IM_MESSAGE_VOTE_DATA {#MESSAGE}

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **QUESTIONS***
[`object[]`](../data-types.md)| Массив вопросов голосования [(подробное описание)](#QUESTIONS). Максимум один вопрос ||
|| **ANONYMITY**
[`integer`](../data-types.md)| Анонимность голосования. Возможные значения:
- `0` — не задана, голоса видны, как при `1`
- `1` — голоса видны участникам чата
- `2` — анонимное голосование

По умолчанию — `1` ||
|| **OPTIONS**
[`integer`](../data-types.md)| Разрешить изменять и отзывать голос. Возможные значения:
- `0` — нет
- `1` — да

По умолчанию — `0` ||
|#

#### Структура вопроса в QUESTIONS {#QUESTIONS}

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **QUESTION***
[`string`](../data-types.md)| Текст вопроса ||
|| **ANSWERS***
[`object[]`](../data-types.md)| Массив вариантов ответов [(подробное описание)](#ANSWERS). Минимум два варианта, максимум десять ||
|| **FIELD_TYPE**
[`integer`](../data-types.md)| Тип поля для ответа. Возможные значения:
- `0` — радиокнопки, один вариант ответа
- `1` — чекбоксы, множественный выбор

По умолчанию — `0` ||
|#

##### Структура ответа в ANSWERS {#ANSWERS}

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **MESSAGE***
[`string`](../data-types.md)| Текст варианта ответа ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"chatId":2988,"IM_MESSAGE_VOTE_DATA":{"QUESTIONS":[{"QUESTION":"Когда проведем командную встречу?","FIELD_TYPE":0,"ANSWERS":[{"MESSAGE":"Вторник"},{"MESSAGE":"Среда"},{"MESSAGE":"Четверг"}]}],"ANONYMITY":1,"OPTIONS":1}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.Integration.Im.send
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"chatId":2988,"IM_MESSAGE_VOTE_DATA":{"QUESTIONS":[{"QUESTION":"Когда проведем командную встречу?","FIELD_TYPE":0,"ANSWERS":[{"MESSAGE":"Вторник"},{"MESSAGE":"Среда"},{"MESSAGE":"Четверг"}]}],"ANONYMITY":1,"OPTIONS":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.Integration.Im.send
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type VoteIntegrationImSendResult = {
      messageId: number
      voteId: number
    }

    try {
      const response = await $b24.actions.v2.call.make<VoteIntegrationImSendResult>({
        method: 'vote.Integration.Im.send',
        params: {
          chatId: 2988,
          IM_MESSAGE_VOTE_DATA: {
            QUESTIONS: [
              {
                QUESTION: 'Когда проведем командную встречу?',
                FIELD_TYPE: 0,
                ANSWERS: [
                  { MESSAGE: 'Вторник' },
                  { MESSAGE: 'Среда' },
                  { MESSAGE: 'Четверг' },
                ],
              },
            ],
            ANONYMITY: 1,
            OPTIONS: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Message ID:', result.messageId, 'Vote ID:', result.voteId)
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
      async function sendImVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.Integration.Im.send',
            params: {
              chatId: 2988,
              IM_MESSAGE_VOTE_DATA: {
                QUESTIONS: [
                  {
                    QUESTION: 'Когда проведем командную встречу?',
                    FIELD_TYPE: 0,
                    ANSWERS: [
                      { MESSAGE: 'Вторник' },
                      { MESSAGE: 'Среда' },
                      { MESSAGE: 'Четверг' },
                    ],
                  },
                ],
                ANONYMITY: 1,
                OPTIONS: 1,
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
          console.info('Message ID:', result.messageId, 'Vote ID:', result.voteId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendImVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.integration.im.send(
            chat_id=2988,
            im_message_vote_data={
                "QUESTIONS": [
                    {
                        "QUESTION": "Когда проведем командную встречу?",
                        "FIELD_TYPE": 0,
                        "ANSWERS": [
                            {
                                "MESSAGE": "Вторник",
                            },
                            {
                                "MESSAGE": "Среда",
                            },
                            {
                                "MESSAGE": "Четверг",
                            },
                        ],
                    },
                ],
                "ANONYMITY": 1,
                "OPTIONS": 1,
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
                'vote.Integration.Im.send',
                [
                    'chatId' => 2988,
                    'IM_MESSAGE_VOTE_DATA' => [
                        'QUESTIONS' => [
                            [
                                'QUESTION' => 'Когда проведем командную встречу?',
                                'FIELD_TYPE' => 0,
                                'ANSWERS' => [
                                    ['MESSAGE' => 'Вторник'],
                                    ['MESSAGE' => 'Среда'],
                                    ['MESSAGE' => 'Четверг']
                                ]
                            ]
                        ],
                        'ANONYMITY' => 1,
                        'OPTIONS' => 1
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
        echo 'Error sending vote message: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.Integration.Im.send",
        {
            "chatId": 2988,
            "IM_MESSAGE_VOTE_DATA": {
                "QUESTIONS": [
                    {
                        "QUESTION": "Когда проведем командную встречу?",
                        "FIELD_TYPE": 0,
                        "ANSWERS": [
                            {
                                "MESSAGE": "Вторник"
                            },
                            {
                                "MESSAGE": "Среда"
                            },
                            {
                                "MESSAGE": "Четверг"
                            }
                        ]
                    }
                ],
                "ANONYMITY": 1,
                "OPTIONS": 1
            }
        },
        function(result)
        {
            if(result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'vote.Integration.Im.send',
        [
            'chatId' => 2988,
            'IM_MESSAGE_VOTE_DATA' => [
                'QUESTIONS' => [
                    [
                        'QUESTION' => 'Когда проведем командную встречу?',
                        'FIELD_TYPE' => 0,
                        'ANSWERS' => [
                            ['MESSAGE' => 'Вторник'],
                            ['MESSAGE' => 'Среда'],
                            ['MESSAGE' => 'Четверг']
                        ]
                    ]
                ],
                'ANONYMITY' => 1,
                'OPTIONS' => 1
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
    res, err := client.Core().Call(ctx, "vote.Integration.Im.send", b24.Params{
    	"chatId": 2988,
    	"IM_MESSAGE_VOTE_DATA": b24.Params{
    		"QUESTIONS": []b24.Params{
    			{
    				"QUESTION":   "Когда проведем командную встречу?",
    				"FIELD_TYPE": 0,
    				"ANSWERS": []b24.Params{
    					{"MESSAGE": "Вторник"},
    					{"MESSAGE": "Среда"},
    					{"MESSAGE": "Четверг"},
    				},
    			},
    		},
    		"ANONYMITY": 1,
    		"OPTIONS":   1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("vote.Integration.Im.send: %w", err)
    }

    var item struct {
    	MessageID b24.ID `json:"messageId"`
    	VoteID    b24.ID `json:"voteId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.MessageID, item.VoteID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "chatId": 2988,
        "IM_MESSAGE_VOTE_DATA": {
            "QUESTIONS": [
                {
                    "QUESTION": "Когда проведем командную встречу?",
                    "FIELD_TYPE": 0,
                    "ANSWERS": [
                        {
                            "MESSAGE": "Вторник"
                        },
                        {
                            "MESSAGE": "Среда"
                        },
                        {
                            "MESSAGE": "Четверг"
                        }
                    ]
                }
            ],
            "ANONYMITY": 1,
            "OPTIONS": 1
        }
    });
    let result: Value = client.call_json("vote.Integration.Im.send", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "messageId": 23,
        "voteId": 7
    },
    "time": {
        "start": 1754470016.954889,
        "finish": 1754470017.043656,
        "duration": 0.08876705169677734,
        "processing": 0.07431983947753906,
        "date_start": "2025-08-06T11:46:56+03:00",
        "date_finish": "2025-08-06T11:46:57+03:00",
        "operating_reset_at": 1754470616,
        "operating": 0.3257129192352295
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md)| Корневой элемент ответа. Содержит идентификаторы сообщения и голосования [(подробное описание)](#result) ||
|| **time**
[`time`](../data-types.md#time)| Информация о времени выполнения запроса ||
|#

#### Элемент ответа result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **messageId**
[`integer`](../data-types.md)| Идентификатор отправленного сообщения в чате. Чтобы получить данные опроса, передайте его методу [vote.AttachedVote.get](./vote.attachedvote.get.md) в параметре `entityId` вместе с `moduleId` и `entityType` ||
|| **voteId**
[`integer`](../data-types.md)| Идентификатор созданного голосования. Это не `attachId`, который принимают [методы vote.AttachedVote.*](./index.md#all-methods) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Минимальное количество ответов: 2"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `CANCELED` | Вы не можете отправлять сообщения в указанный чат | Пользователь не состоит в чате или не может в него писать ||
|| `400` | `CHAT_ID` | Ошибка при создании сообщения | Чат `chatId` не найден ||
|| `400` | `100` | Could not find value for parameter {chatId} | Не передан обязательный параметр. Его имя указано в фигурных скобках ||
|| `400` | `0` | Введите вопрос и варианты ответов | В `IM_MESSAGE_VOTE_DATA` не переданы вопросы `QUESTIONS` ||
|| `400` | `0` | Максимальное количество вопросов: 1 | В `QUESTIONS` больше одного вопроса ||
|| `400` | `0` | Не указан текст вопроса. | Не заполнено поле `QUESTION` ||
|| `400` | `0` | В вопросе "..." нет ни одного ответа. | Не заполнено поле `ANSWERS` ||
|| `400` | `0` | Минимальное количество ответов: 2 | В `ANSWERS` меньше двух вариантов ||
|| `400` | `0` | Максимальное количество ответов: 10 | В `ANSWERS` больше десяти вариантов ||
|#

У ошибок в данных опроса один и тот же код `0`. Различайте их по тексту, он приходит на языке пользователя.

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
