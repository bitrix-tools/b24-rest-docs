# Отметить сообщения прочитанными im.dialog.read

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.dialog.read` отмечает прочитанными сообщения чата до указанного включительно. Метод ставит отметку только для пользователя, от имени которого вызван.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **DIALOG_ID***
[`string`](../../data-types.md) | Идентификатор диалога в формате:

- `chatXXX` — групповой чат, где `XXX` — идентификатор чата
- `sgXXX` — чат группы или проекта, где `XXX` — идентификатор группы
- `XXX` — личный диалог, где `XXX` — идентификатор пользователя

Идентификатор чата вернет метод [im.chat.get](../im-chat-get.md), идентификатор пользователя — методы [user.get](../../user/user-get.md) и [user.search](../../user/user-search.md) ||
|| **MESSAGE_ID**
[`integer`](../../data-types.md) | Идентификатор последнего сообщения, которое нужно отметить прочитанным. Если не передать, метод отметит прочитанными все непрочитанные сообщения ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"DIALOG_ID":"chat1489","MESSAGE_ID":84875}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.dialog.read
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"DIALOG_ID":"chat1489","MESSAGE_ID":84875,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.dialog.read
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ImDialogReadResult = {
      dialogId: string | number,
      chatId: number,
      lastId: number,
      counter: number,
    }

    try {
      const response = await $b24.actions.v2.call.make<ImDialogReadResult | false>({
        method: 'im.dialog.read',
        params: {
          DIALOG_ID: 'chat1489',
          MESSAGE_ID: 84875,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result === false) {
          console.info('Messages are not marked as read')
        } else {
          console.info(result.dialogId, result.chatId, result.lastId, result.counter)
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
      async function markDialogAsRead() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.dialog.read',
            params: {
              DIALOG_ID: 'chat1489',
              MESSAGE_ID: 84875,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result === false) {
            console.info('Messages are not marked as read')
            return
          }
          console.info(result.dialogId, result.chatId, result.lastId, result.counter)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', markDialogAsRead)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.dialog.read(
            dialog_id="chat1489",
            message_id=84875,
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
        $response = $b24Service->core->call(
            'im.dialog.read',
            [
                'DIALOG_ID' => 'chat1489',
                'MESSAGE_ID' => 84875,
            ]
        );

        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.dialog.read',
        {
            DIALOG_ID: 'chat1489',
            MESSAGE_ID: 84875
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.dialog.read',
        [
            'DIALOG_ID' => 'chat1489',
            'MESSAGE_ID' => 84875,
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.dialog.read", b24.Params{
    	"DIALOG_ID":  "chat1489",
    	"MESSAGE_ID": 84875,
    })
    if err != nil {
    	return fmt.Errorf("im.dialog.read: %w", err)
    }

    // Если отметить сообщения не удалось, result равен false
    if string(res.Result) == "false" {
    	fmt.Println("Сообщения не отмечены прочитанными")
    	return nil
    }

    var item struct {
    	DialogID any    `json:"dialogId"`
    	ChatID   b24.ID `json:"chatId"`
    	LastID   b24.ID `json:"lastId"`
    	Counter  int    `json:"counter"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.DialogID, item.ChatID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"DIALOG_ID": "chat1489", "MESSAGE_ID": 84875});
    let result: Value = client.call_json("im.dialog.read", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "dialogId": "chat1489",
        "chatId": 1489,
        "lastId": 84875,
        "counter": 3
    },
    "time": {
        "start": 1772624912,
        "finish": 1772624912.615753,
        "duration": 0.6157529354095459,
        "processing": 0,
        "date_start": "2026-03-04T14:48:32+03:00",
        "date_finish": "2026-03-04T14:48:32+03:00",
        "operating_reset_at": 1772625512,
        "operating": 0
    }
}
```

Если текущий пользователь не участник чата или отметить сообщения не удалось, метод возвращает HTTP-статус **200** и `false`:

```json
{
    "result": false,
    "time": {
        "start": 1772624912,
        "finish": 1772624912.615753,
        "duration": 0.6157529354095459,
        "processing": 0,
        "date_start": "2026-03-04T14:48:32+03:00",
        "date_finish": "2026-03-04T14:48:32+03:00",
        "operating_reset_at": 1772625512,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md)
[`boolean`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result).

Равен `false`, если текущий пользователь не участник чата или отметить сообщения не удалось ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **dialogId**
[`string`](../../data-types.md)
[`integer`](../../data-types.md) | Идентификатор чата в формате `DIALOG_ID`. Для личного диалога — число, идентификатор пользователя ||
|| **chatId**
[`integer`](../../data-types.md) | Идентификатор чата ||
|| **lastId**
[`integer`](../../data-types.md) | Идентификатор последнего прочитанного сообщения ||
|| **counter**
[`integer`](../../data-types.md) | Количество непрочитанных сообщений после выполнения метода. В групповом чате значение больше 99 приходит как `100` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "DIALOG_ID_EMPTY",
    "error_description": "Dialog ID can't be empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | Параметр `DIALOG_ID` не передан, передан пустым или в неверном формате ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-message-add.md)
- [{#T}](./im-message-update.md)
- [{#T}](./im-message-delete.md)
- [{#T}](./im-message-like.md)
- [{#T}](./im-message-share.md)
- [{#T}](./im-message-command.md)
- [{#T}](./im-dialog-messages-get.md)
- [{#T}](./im-dialog-messages-search.md)
- [{#T}](./im-dialog-unread.md)
- [{#T}](./im-dialog-writing.md)
