# Получить данные прикрепленного голосования vote.AttachedVote.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь, которому доступен чат или пост с опросом. С параметром `signedAttachId` доступ не нужен

Метод `vote.AttachedVote.get` возвращает данные голосования, прикрепленного к сообщению чата или посту ленты: вопросы, варианты ответа, число голосов и ответы текущего пользователя.

## Параметры метода

Доступно три варианта вызова метода.

### 1. Через идентификатор прикрепленного опроса

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **attachId***
[`integer`](../data-types.md) | Идентификатор прикрепленного голосования. Как его получить:
- для опроса в чате — вызвать этот метод вторым способом, через элемент с опросом, и взять `attach.ID` из ответа
- для опроса в ленте — вызвать метод [log.blogpost.get](../log/log-blogpost-get.md) и взять `VALUE` из поля `UF_BLOG_POST_VOTE` ||
|#

### 2. Через элемент с опросом

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../data-types.md) | Идентификатор модуля, возможные значения:
- `Im` для опроса в чате
- `blog` для опроса в ленте ||
|| **entityType***
[`string`](../data-types.md) | Тип объекта, возможные значения в записи для JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` для опроса в чате
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` для опроса в ленте ||
|| **entityId***
[`integer`](../data-types.md) | Идентификатор элемента, возможные значения:
- идентификатор сообщения чата с опросом. Для нового опроса это `messageId` из ответа метода [vote.Integration.Im.send](./vote.integration.im.send.md). Если опрос уже есть в чате, найдите сообщение методом [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md): у сообщения с опросом `COMPONENT_ID` в `params` равен `VoteMessage`
- идентификатор поста с опросом в ленте — `ID` из ответа метода [log.blogpost.get](../log/log-blogpost-get.md) ||
|#

### 3. Через подписанный идентификатор

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **signedAttachId***
[`string`](../data-types.md) | Подписанный идентификатор прикрепления. Этот же метод возвращает его в `attach.signedAttachId`.

По этому идентификатору данные опроса получит и пользователь без доступа к чату или посту. Передавайте его только тем, кому можно видеть опрос ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

Пример вызова через идентификатор прикрепленного опроса.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachedVoteGetResult = {
      attach: {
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
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachedVoteGetResult>({
        method: 'vote.AttachedVote.get',
        params: {
          attachId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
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
      async function getAttachedVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.get',
            params: {
              attachId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAttachedVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get(
            attach_id=1,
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
                'vote.AttachedVote.get',
                [
                    'attachId' => 1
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
        "vote.AttachedVote.get",
        {
            "attachId": 1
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
        'vote.AttachedVote.get',
        [
            'attachId' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "vote.AttachedVote.get", b24.Params{
    	"attachId": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.get: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1});
    let result: Value = client.call_json("vote.AttachedVote.get", &params).await?;
    ```

{% endlist %}

Пример вызова через элемент с опросом.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityId":13}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityId":13,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachedVoteGetResult = {
      attach: {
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
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachedVoteGetResult>({
        method: 'vote.AttachedVote.get',
        params: {
          moduleId: 'Im',
          entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
          entityId: 13,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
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
      async function getAttachedVoteByEntity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.get',
            params: {
              moduleId: 'Im',
              entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
              entityId: 13,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAttachedVoteByEntity)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get(
            module_id="Im",
            entity_type="Bitrix\\Vote\\Attachment\\ImMessageConnector",
            entity_id=13,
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
                'vote.AttachedVote.get',
                [
                    'moduleId' => 'Im',
                    'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
                    'entityId' => 13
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
        "vote.AttachedVote.get",
        {
            "moduleId": "Im",
            "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
            "entityId": 13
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
        'vote.AttachedVote.get',
        [
            'moduleId' => 'Im',
            'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
            'entityId' => 13
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "vote.AttachedVote.get", b24.Params{
    	"moduleId":   "Im",
    	"entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
    	"entityId":   13,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.get: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "Im",
        "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
        "entityId": 13
    });
    let result: Value = client.call_json("vote.AttachedVote.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
  "result": {
    "attach": {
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
[`object`](../data-types.md) | Корневой элемент ответа. Содержит объект `attach` с информацией о прикрепленном голосовании [(подробное описание)](#attach) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент ответа attach {#attach}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор прикрепленного голосования. Передавайте его в параметре `attachId` ||
|| **VOTE_ID**
[`integer`](../data-types.md) | Идентификатор самого голосования. Для `attachId` не подходит ||
|| **COUNTER**
[`integer`](../data-types.md) | Сколько пользователей проголосовало ||
|| **QUESTIONS**
[`object`](../data-types.md) | Вопросы опроса. Ключ объекта — идентификатор вопроса, значение — данные вопроса [(подробное описание)](#question) ||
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
[`object`\|`array`](../data-types.md) | Ответы текущего пользователя. Ключ первого уровня — идентификатор вопроса, ключ второго уровня — идентификатор варианта ответа, значение — данные ответа [(подробное описание)](#user-answer). Если пользователь не голосовал — пустой массив ||
|| **canEdit**
[`boolean`](../data-types.md) | Может ли текущий пользователь редактировать опрос ||
|| **canVote**
[`boolean`](../data-types.md) | Может ли текущий пользователь проголосовать ||
|| **canRevote**
[`boolean`](../data-types.md) | Может ли текущий пользователь переголосовать ||
|| **isVoted**
[`boolean`](../data-types.md) | Проголосовал ли уже текущий пользователь ||
|| **signedAttachId**
[`string`](../data-types.md) | Подписанный идентификатор прикрепления ||
|| **resultUrl**
[`string`](../data-types.md) | URL-адрес для просмотра результатов опроса, без домена ||
|| **downloadUrl**
[`string`](../data-types.md) | URL-адрес для скачивания результатов опроса, без домена ||
|| **entityId**
[`integer`](../data-types.md) | Идентификатор элемента, к которому прикреплен опрос ||
|| **isFinished**
[`boolean`](../data-types.md) | Завершен ли опрос ||
|#

#### Объект вопроса {#question}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../data-types.md) | Идентификатор вопроса ||
|| **ACTIVE**
[`string`](../data-types.md) | Активность вопроса: `Y` или `N` ||
|| **TIMESTAMP_X**
[`datetime`](../data-types.md) | Дата изменения вопроса ||
|| **VOTE_ID**
[`string`](../data-types.md) | Идентификатор голосования ||
|| **C_SORT**
[`string`](../data-types.md) | Порядок сортировки ||
|| **COUNTER**
[`string`](../data-types.md) | Сколько пользователей ответило на вопрос ||
|| **QUESTION**
[`string`](../data-types.md) | Текст вопроса ||
|| **QUESTION_TYPE**
[`string`](../data-types.md) | Формат текста: `text` или `html` ||
|| **IMAGE_ID**
[`string`](../data-types.md) \| `null` | Идентификатор изображения вопроса. Без изображения — `null` ||
|| **DIAGRAM**
[`string`](../data-types.md) | Показывать ли вопрос на диаграмме результатов: `Y` или `N` ||
|| **DIAGRAM_TYPE**
[`string`](../data-types.md) | Тип диаграммы: `histogram` — гистограмма, `circle` — круговая ||
|| **REQUIRED**
[`string`](../data-types.md) | Обязателен ли ответ на вопрос: `Y` или `N` ||
|| **FIELD_TYPE**
[`string`](../data-types.md) | Тип выбора, возможные значения:
- `0` — один вариант
- `1` — несколько вариантов
- `2` — один вариант из выпадающего списка
- `3` — несколько вариантов из списка
- `99999` — тип задан отдельно у каждого варианта, в его поле `FIELD_TYPE` ||
|| **FIELD_NAME**
[`string`](../data-types.md) | Имя поля вопроса в веб-форме опроса ||
|| **IMAGE**
[`object`](../data-types.md) \| `null` | Данные изображения вопроса. Без изображения — `null` ||
|| **ANSWERS**
[`object`](../data-types.md) | Варианты ответа. Ключ объекта — идентификатор варианта, значение — его данные [(подробное описание)](#answer) ||
|#

#### Объект варианта ответа {#answer}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../data-types.md) | Идентификатор варианта ответа ||
|| **ACTIVE**
[`string`](../data-types.md) | Активность варианта: `Y` или `N` ||
|| **TIMESTAMP_X**
[`datetime`](../data-types.md) | Дата изменения варианта ||
|| **QUESTION_ID**
[`string`](../data-types.md) | Идентификатор вопроса ||
|| **C_SORT**
[`string`](../data-types.md) | Порядок сортировки ||
|| **IMAGE_ID**
[`string`](../data-types.md) \| `null` | Идентификатор изображения варианта. Без изображения — `null` ||
|| **MESSAGE**
[`string`](../data-types.md) | Текст варианта ||
|| **MESSAGE_TYPE**
[`string`](../data-types.md) | Формат текста: `text` или `html` ||
|| **COUNTER**
[`string`](../data-types.md) | Сколько пользователей выбрало вариант ||
|| **FIELD_TYPE**
[`string`](../data-types.md) | Тип поля варианта, возможные значения:
- `0`, `1`, `2`, `3` — те же типы, что у вопроса
- `4` — однострочное текстовое поле
- `5` — многострочное текстовое поле ||
|| **FIELD_WIDTH**, **FIELD_HEIGHT**
[`string`](../data-types.md) | Ширина и высота поля варианта в веб-форме опроса ||
|| **FIELD_PARAM**
[`string`](../data-types.md) \| `null` | Атрибуты поля варианта в веб-форме опроса. Если не заданы — `null` ||
|| **COLOR**
[`string`](../data-types.md) | Цвет варианта на диаграмме ||
|| **REACTION**
[`string`](../data-types.md) | Реакция, связанная с вариантом ||
|| **~FIELD_NAME**, **FIELD_NAME**, **MESSAGE_FIELD_NAME**
[`string`](../data-types.md) | Имена полей варианта в веб-форме опроса ||
|| **~PERCENT**
[`double`](../data-types.md) | Сколько процентов ответивших на вопрос выбрало этот вариант. Без округления ||
|| **PERCENT**
[`double`](../data-types.md) | Значение `~PERCENT`, округленное до двух знаков ||
|#

#### Объект ответа пользователя {#user-answer}

#|
|| **Название**
`тип` | **Описание** ||
|| **EVENT_ID**
[`string`](../data-types.md) | Идентификатор записи о выбранном варианте, совпадает с `ID` ||
|| **EVENT_QUESTION_ID**
[`string`](../data-types.md) | Идентификатор записи об ответе на вопрос ||
|| **ANSWER_ID**
[`string`](../data-types.md) | Идентификатор выбранного варианта ответа ||
|| **ID**
[`string`](../data-types.md) | Идентификатор записи о выбранном варианте ||
|| **MESSAGE**
[`string`](../data-types.md) | Текст, который пользователь ввел сам. Если вариант выбран из готовых — пустая строка ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ATTACH_NOT_FOUND",
    "error_description": "Attach not found"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Attach read access denied | У пользователя нет доступа к чату или посту с опросом ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | Голосование не найдено ||
|| `400` | `100` | Could not find value for parameter {moduleId} | Не указано голосование. Передайте `attachId`, `signedAttachId` либо связку `moduleId` + `entityType` + `entityId` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
