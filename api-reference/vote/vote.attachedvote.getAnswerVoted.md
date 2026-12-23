# Получить список проголосовавших за ответ vote.AttachedVote.getAnswerVoted

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь, которому доступен чат или пост с опросом. С параметром `signedAttachId` доступ не нужен

Метод `vote.AttachedVote.getAnswerVoted` возвращает список пользователей, проголосовавших за указанный вариант ответа. В анонимном опросе список пустой, а `total` равен `0`.

## Параметры метода

Доступно три варианта вызова метода.

### 1. Через идентификатор прикрепленного опроса

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **attachId***
[`integer`](../data-types.md) | Идентификатор прикрепленного голосования — `attach.ID` в ответе метода [vote.AttachedVote.get](./vote.attachedvote.get.md) или `ID` элемента `items` в ответе метода [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) ||
|| **answerId***
[`integer`](../data-types.md) | Идентификатор варианта ответа — ключ объекта `ANSWERS` в ответе методов [vote.AttachedVote.get](./vote.attachedvote.get.md) и [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) ||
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
|| **answerId***
[`integer`](../data-types.md) | Идентификатор варианта ответа — ключ объекта `ANSWERS` в ответе методов [vote.AttachedVote.get](./vote.attachedvote.get.md) и [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) ||
|#

### 3. Через подписанный идентификатор

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **signedAttachId***
[`string`](../data-types.md) | Подписанный идентификатор прикрепления — `attach.signedAttachId` в ответе метода [vote.AttachedVote.get](./vote.attachedvote.get.md).

По этому идентификатору данные опроса получит и пользователь без доступа к чату или посту. Передавайте его только тем, кому можно видеть опрос ||
|| **answerId***
[`integer`](../data-types.md) | Идентификатор варианта ответа — ключ объекта `ANSWERS` в ответе методов [vote.AttachedVote.get](./vote.attachedvote.get.md) и [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) ||
|#

### Общие необязательные параметры

#|
|| **Название**
`тип` | **Описание** ||
|| **userForMobileFormat**
[`boolean`](../data-types.md) | Формат данных о проголосовавших, возможные значения:
- `false` — поля `ID`, `NAME`, `IMAGE`, `WORK_POSITION`
- `true` — поля для мобильного приложения, например `id`, `fullName`, `email`, `workPosition`, `avatarSize100`

По умолчанию — `false` ||
|| **start**
[`integer`](../data-types.md) | Параметр для постраничной навигации.

Размер страницы — 50 записей. Чтобы получить вторую страницу, передайте `50`, третью — `100` и так далее.

Формула расчета `start`:

`start = (N - 1) * 50`, где `N` — номер страницы

Запрашивайте следующую страницу, только если в ответе есть `next`. Если запрошенной страницы не существует, метод вернет первую ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"answerId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.getAnswerVoted
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"answerId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.getAnswerVoted
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetAnswerVotedResult = {
      items: {
        ID: number
        NAME: string
        IMAGE: string | null
        WORK_POSITION: string | null
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<GetAnswerVotedResult>({
        method: 'vote.AttachedVote.getAnswerVoted',
        params: {
          attachId: 1,
          answerId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Voted users:', result.items.length, result.items)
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
      async function getAnswerVoted() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.getAnswerVoted',
            params: {
              attachId: 1,
              answerId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Voted users:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAnswerVoted)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_answer_voted(
            attach_id=1,
            answer_id=1,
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

    Пример `as_list`: получение всех страниц одним списком

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_answer_voted(
            attach_id=1,
            answer_id=1,
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'vote.AttachedVote.getAnswerVoted',
                [
                    'attachId' => 1,
                    'answerId' => 1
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
        "vote.AttachedVote.getAnswerVoted",
        {
            "attachId": 1,
            "answerId": 1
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
        'vote.AttachedVote.getAnswerVoted',
        [
            'attachId' => 1,
            'answerId' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "vote.AttachedVote.getAnswerVoted", b24.Params{
    	"attachId": 1,
    	"answerId": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.getAnswerVoted: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1, "answerId": 1});
    let result: Value = client.call_json("vote.AttachedVote.getAnswerVoted", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "ID": 1,
                "NAME": "Саша",
                "IMAGE": "https:\/\/your-domain.bitrix24.ru\/b13743910\/resize_cache\/2267\/cec8d72046af30148f6f5b573a3a0aa8\/main\/c7b\/c7bd44b1babaa54438ce1b\/d5fb56b94dc2c3c2c595a4895.jpg",
                "WORK_POSITION": ""
            }
        ]
    },
    "total": 1,
    "time": {
        "start": 1755076703.233388,
        "finish": 1755076703.264925,
        "duration": 0.03153705596923828,
        "processing": 0.029319047927856445,
        "date_start": "2025-08-13T12:18:23+03:00",
        "date_finish": "2025-08-13T12:18:23+03:00",
        "operating_reset_at": 1755077303,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Корневой элемент ответа ||
|| **items**
[`object[]`](../data-types.md) | Массив проголосовавших пользователей, поля при `userForMobileFormat` = `false` [(подробное описание)](#items). Содержится в `result` ||
|| **total**
[`integer`](../data-types.md) | Сколько всего пользователей проголосовало за вариант ответа ||
|| **next**
[`integer`](../data-types.md) | Значение `start` для следующей страницы. На последней странице не возвращается ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор пользователя ||
|| **NAME**
[`string`](../data-types.md) | Имя пользователя в формате из настроек Битрикс24. Если имя и фамилия не заполнены — логин ||
|| **IMAGE**
[`string`](../data-types.md) \| `null` | Ссылка на изображение пользователя. Если изображения нет — `null` ||
|| **WORK_POSITION**
[`string`](../data-types.md) \| `null` | Должность пользователя. Если должность не указана — `null` или пустая строка ||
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
|| `400` | `403` | Internal server error. | Варианта ответа `answerId` нет в этом опросе. Это не сбой сервера ||
|| `400` | `0` | Attach read access denied | У пользователя нет доступа к чату или посту с опросом ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | Голосование не найдено ||
|| `400` | `100` | Could not find value for parameter {moduleId} | Не указано голосование. Передайте `attachId`, `signedAttachId` либо связку `moduleId` + `entityType` + `entityId` ||
|| `400` | `100` | Could not find value for parameter {answerId} | Не передан обязательный параметр `answerId` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
