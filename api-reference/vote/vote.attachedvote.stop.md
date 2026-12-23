# Остановить голосование vote.AttachedVote.stop

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Кто может выполнять метод: для опроса в чате — автор опроса, для опроса в ленте — автор поста или администратор

Метод `vote.AttachedVote.stop` останавливает голосование. После этого нельзя проголосовать, изменить или отозвать голос. Возобновить голосование можно методом [vote.AttachedVote.resume](./vote.attachedvote.resume.md).

## Параметры метода

Доступно три варианта вызова метода.

### 1. Через идентификатор прикрепленного опроса

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **attachId***
[`integer`](../data-types.md) | Идентификатор прикрепленного голосования — `attach.ID` в ответе метода [vote.AttachedVote.get](./vote.attachedvote.get.md) или `ID` элемента `items` в ответе метода [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) ||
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
[`string`](../data-types.md) | Подписанный идентификатор прикрепления — `attach.signedAttachId` в ответе метода [vote.AttachedVote.get](./vote.attachedvote.get.md) ||
|#

### Общий необязательный параметр

#|
|| **Название**
`тип` | **Описание** ||
|| **actionUuid**
[`string`](../data-types.md) | Идентификатор действия на стороне клиента длиной до 1000 символов. Значение возвращается инициатору вызова в Pull-событии об изменении голосования и позволяет сопоставить событие с запросом. По умолчанию — пустая строка ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.stop
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.stop
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StopVoteResult = unknown[]

    try {
      const response = await $b24.actions.v2.call.make<StopVoteResult>({
        method: 'vote.AttachedVote.stop',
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
        console.info('Vote stopped successfully, result:', result)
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
      async function stopVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.stop',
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
          console.info('Vote stopped successfully, result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', stopVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.stop(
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
                'vote.AttachedVote.stop',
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
        echo 'Error stopping attached vote: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.AttachedVote.stop",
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
        'vote.AttachedVote.stop',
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
    res, err := client.Core().Call(ctx, "vote.AttachedVote.stop", b24.Params{
    	"attachId": 1,
    })
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.stop: %w", err)
    }
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1});
    let result: Value = client.call_json("vote.AttachedVote.stop", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [],
    "time": {
        "start": 1797939209.884966,
        "finish": 1797939209.963945,
        "duration": 0.0789790153503418,
        "processing": 0.07181596755981445,
        "date_start": "2026-12-22T14:33:29+03:00",
        "date_finish": "2026-12-22T14:33:29+03:00",
        "operating_reset_at": 1797939780,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../data-types.md) | Пустой массив — голосование остановлено. Такой же ответ придет, если его остановили раньше ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "403",
    "error_description": "Internal server error."
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `403` | Internal server error. | У пользователя нет прав остановить голосование. Это не сбой сервера ||
|| `400` | `0` | Attach read access denied | У пользователя нет доступа к чату или посту с опросом ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | Голосование не найдено ||
|| `400` | `100` | Could not find value for parameter {moduleId} | Не указано голосование. Передайте `attachId`, `signedAttachId` либо связку `moduleId` + `entityType` + `entityId` ||
|#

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
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
