# Получить несколько голосований vote.AttachedVote.getMany

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь, которому доступны все чаты или посты с запрошенными опросами

Метод `vote.AttachedVote.getMany` возвращает данные нескольких голосований по идентификаторам сообщений чата или постов ленты, к которым они прикреплены.

{% note warning "" %}

Метод возвращает все запрошенные голосования или ни одного. Статус `200` и пустой `result` придут, если:

- хотя бы одно голосование не найдено или недоступно пользователю
- передано больше 50 идентификаторов

Проверяйте, что в ответе есть массив `items`. Если его нет, передайте каждый идентификатор отдельно в метод [vote.AttachedVote.get](./vote.attachedvote.get.md): для ненайденного или недоступного голосования он вернет ошибку.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../data-types.md) | Идентификатор модуля, возможные значения:
- `Im` для опросов в чате
- `blog` для опросов в ленте ||
|| **entityType***
[`string`](../data-types.md) | Тип объекта, возможные значения в записи для JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` для опросов в чате
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` для опросов в ленте ||
|| **entityIds***
[`integer[]`](../data-types.md) | Массив идентификаторов элементов, не больше 50. Возможные значения:
- идентификаторы сообщений чата с опросами. Для нового опроса это `messageId` из ответа метода [vote.Integration.Im.send](./vote.integration.im.send.md). Если опросы уже есть в чате, найдите сообщения методом [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md): у сообщений с опросами `COMPONENT_ID` в `params` равен `VoteMessage`
- идентификаторы постов с опросами в ленте — `ID` из ответа метода [log.blogpost.get](../log/log-blogpost-get.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityIds":[13,15,17]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.getMany
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityIds":[13,15,17],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.getMany
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachedVoteGetManyResult = {
      items?: {
        ID: number
        VOTE_ID: number
        COUNTER: number
        QUESTIONS: Record<string, unknown>
        ANONYMITY: number
        OPTIONS: number
        userAnswerMap: Record<string, unknown> | []
        canEdit: boolean
        canVote: boolean
        canRevote: boolean
        isVoted: boolean
        signedAttachId: string
        resultUrl: string
        downloadUrl: string
        entityId: number
        isFinished: boolean
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachedVoteGetManyResult>({
        method: 'vote.AttachedVote.getMany',
        params: {
          moduleId: 'Im',
          entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
          entityIds: [13, 15, 17],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result.items) {
          console.info('Votes fetched:', result.items.length, result.items)
        } else {
          console.warn('At least one vote is not found or not accessible')
        }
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
      async function getManyAttachedVotes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.getMany',
            params: {
              moduleId: 'Im',
              entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
              entityIds: [13, 15, 17],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result.items) {
            console.info('Votes fetched:', result.items.length, result.items)
          } else {
            console.warn('At least one vote is not found or not accessible')
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getManyAttachedVotes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_many(
            module_id="Im",
            entity_type="Bitrix\\Vote\\Attachment\\ImMessageConnector",
            entity_ids=[
                13,
                15,
                17,
            ],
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
                'vote.AttachedVote.getMany',
                [
                    'moduleId' => 'Im',
                    'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
                    'entityIds' => [13, 15, 17]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.AttachedVote.getMany",
        {
            "moduleId": "Im",
            "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
            "entityIds": [13, 15, 17]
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
        'vote.AttachedVote.getMany',
        [
            'moduleId' => 'Im',
            'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
            'entityIds' => [13, 15, 17]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "vote.AttachedVote.getMany", b24.Params{
    	"moduleId":   "Im",
    	"entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
    	"entityIds":  []int{13, 15, 17},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.getMany: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    // Если хотя бы одно голосование получить нельзя, этого ключа нет.
    items, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("одно из голосований не найдено или недоступно")
    }
    fmt.Printf("%s\n", items)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "Im",
        "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
        "entityIds": [
            13,
            15,
            17
        ]
    });
    let result: Value = client.call_json("vote.AttachedVote.getMany", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

В примере показан один элемент массива `items` из трех.

```json
{
    "result": {
      "items": [
        {
          "ID": 1,
          "VOTE_ID": 1,
          "COUNTER": 1,
          "QUESTIONS": {
            "1": {
              "ID": "1",
              "ACTIVE": "Y",
              "TIMESTAMP_X": "2025-08-05T09:08:31+03:00",
              "VOTE_ID": "1",
              "C_SORT": "10",
              "COUNTER": "1",
              "QUESTION": "Как дела?",
              "QUESTION_TYPE": "text",
              "IMAGE_ID": null,
              "DIAGRAM": "Y",
              "DIAGRAM_TYPE": "histogram",
              "REQUIRED": "N",
              "FIELD_TYPE": "0",
              "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
              "IMAGE": null,
              "ANSWERS": {
                "1": {
                  "ID": "1",
                  "ACTIVE": "Y",
                  "TIMESTAMP_X": "2025-08-05T09:08:31+03:00",
                  "QUESTION_ID": "1",
                  "C_SORT": "10",
                  "IMAGE_ID": null,
                  "MESSAGE": "Отлично!",
                  "MESSAGE_TYPE": "text",
                  "COUNTER": "1",
                  "FIELD_TYPE": "0",
                  "FIELD_WIDTH": "0",
                  "FIELD_HEIGHT": "0",
                  "FIELD_PARAM": null,
                  "COLOR": "",
                  "REACTION": "",
                  "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][1]",
                  "~PERCENT": 100,
                  "PERCENT": 100
                },
                "3": {
                  "ID": "3",
                  "ACTIVE": "Y",
                  "TIMESTAMP_X": "2025-08-05T09:08:31+03:00",
                  "QUESTION_ID": "1",
                  "C_SORT": "20",
                  "IMAGE_ID": null,
                  "MESSAGE": "Лучше всех!",
                  "MESSAGE_TYPE": "text",
                  "COUNTER": "0",
                  "FIELD_TYPE": "0",
                  "FIELD_WIDTH": "0",
                  "FIELD_HEIGHT": "0",
                  "FIELD_PARAM": null,
                  "COLOR": "",
                  "REACTION": "",
                  "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][3]",
                  "~PERCENT": 0,
                  "PERCENT": 0
                },
                "5": {
                  "ID": "5",
                  "ACTIVE": "Y",
                  "TIMESTAMP_X": "2025-08-05T09:08:31+03:00",
                  "QUESTION_ID": "1",
                  "C_SORT": "30",
                  "IMAGE_ID": null,
                  "MESSAGE": "Какие дела??",
                  "MESSAGE_TYPE": "text",
                  "COUNTER": "0",
                  "FIELD_TYPE": "0",
                  "FIELD_WIDTH": "0",
                  "FIELD_HEIGHT": "0",
                  "FIELD_PARAM": null,
                  "COLOR": "",
                  "REACTION": "",
                  "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][5]",
                  "~PERCENT": 0,
                  "PERCENT": 0
                }
              }
            }
          },
          "ANONYMITY": 1,
          "OPTIONS": 1,
          "userAnswerMap": {
            "1": {
              "1": {
                "EVENT_ID": "1",
                "EVENT_QUESTION_ID": "1",
                "ANSWER_ID": "1",
                "ID": "1",
                "MESSAGE": ""
              }
            }
          },
          "canEdit": true,
          "canVote": false,
          "canRevote": true,
          "isVoted": true,
          "signedAttachId": "1.52280488561bf567f33cf03b5ce353e154a9c3552b51b2ffb67be3bb7f26f986",
          "resultUrl": "/vote-result/me7hn922bm011mbf",
          "downloadUrl": "/bitrix/services/main/ajax.php?action=vote.AttachedVote.download&SITE_ID=s1&signedAttachId=1.52280488561bf567f33cf03b5ce353e154a9c3552b51b2ffb67be3bb7f26f986",
          "entityId": 13,
          "isFinished": false
        }
      ]
    },
    "time": {
      "start": 1754402559.791454,
      "finish": 1754402559.82089,
      "duration": 0.02943587303161621,
      "processing": 0.017578840255737305,
      "date_start": "2025-08-05T17:02:39+03:00",
      "date_finish": "2025-08-05T17:02:39+03:00",
      "operating_reset_at": 1754403159,
      "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`\|`array`](../data-types.md) | Корневой элемент ответа. Если метод не вернул голосования — пустой массив ||
|| **items**
[`object[]`](../data-types.md) | Массив голосований [(подробное описание)](#items). Содержится в `result` ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор прикрепленного голосования. Передавайте его в параметре `attachId` других методов, например [vote.AttachedVote.getAnswerVoted](./vote.attachedvote.getAnswerVoted.md) ||
|| **VOTE_ID**
[`integer`](../data-types.md) | Идентификатор самого голосования. Для `attachId` не подходит ||
|| **COUNTER**
[`integer`](../data-types.md) | Сколько пользователей проголосовало ||
|| **QUESTIONS**
[`object`](../data-types.md) | Вопросы опроса. Ключ объекта — идентификатор вопроса, значение — данные вопроса и объект `ANSWERS` с вариантами ответа. Поля описаны в методе [vote.AttachedVote.get](./vote.attachedvote.get.md#question) ||
|| **ANONYMITY**
[`integer`](../data-types.md) | Анонимность опроса, возможные значения:
- `0` — не задана, голоса видны, как при `1`
- `1` — голоса видны
- `2` — опрос анонимный ||
|| **OPTIONS**
[`integer`](../data-types.md) | Настройки опроса, сумма значений:
- `0` — без настроек
- `1` — разрешено переголосование
- `2` — результаты в интерфейсе видит только автор опроса

Например, `3` — включены обе настройки ||
|| **userAnswerMap**
[`object`\|`array`](../data-types.md) | Ответы текущего пользователя. Ключ первого уровня — идентификатор вопроса, ключ второго уровня — идентификатор варианта ответа, значение — данные ответа. Поля описаны в методе [vote.AttachedVote.get](./vote.attachedvote.get.md#user-answer). Если пользователь не голосовал — пустой массив ||
|| **canEdit**
[`boolean`](../data-types.md) | Может ли текущий пользователь редактировать опрос ||
|| **canVote**
[`boolean`](../data-types.md) | Может ли текущий пользователь проголосовать ||
|| **canRevote**
[`boolean`](../data-types.md) | Может ли текущий пользователь переголосовать ||
|| **isVoted**
[`boolean`](../data-types.md) | Проголосовал ли уже текущий пользователь ||
|| **signedAttachId**
[`string`](../data-types.md) | Подписанный идентификатор прикрепления. По нему данные опроса получит и пользователь без доступа к чату или посту. Передавайте его только тем, кому можно видеть опрос ||
|| **resultUrl**
[`string`](../data-types.md) | URL-адрес для просмотра результатов опроса, без домена ||
|| **downloadUrl**
[`string`](../data-types.md) | URL-адрес для скачивания результатов опроса, без домена ||
|| **entityId**
[`integer`](../data-types.md) | Идентификатор элемента, к которому прикреплен опрос ||
|| **isFinished**
[`boolean`](../data-types.md) | Завершен ли опрос ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {entityIds}"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {entityIds} | Не передан обязательный параметр. Его имя указано в фигурных скобках ||
|| `400` | `100` | Invalid value {1} to match with parameter {entityIds}. Should be value of type array. | В `entityIds` передано число. Даже один идентификатор передавайте массивом ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
