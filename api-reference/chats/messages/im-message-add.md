# Отправить сообщение im.message.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом отправлять сообщения в чат

Метод `im.message.add` отправляет сообщение в чат.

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
|| **MESSAGE***
[`string`](../../data-types.md) | Текст сообщения. Обязателен, если не передан `ATTACH`.

Если текст длиннее 20 006 символов, метод без ошибки оставит первые 20 000 и добавит в конце ` (...)`.

Поддерживается [форматирование](./formatting.md) ||
|| **ATTACH**
[`object`](../../data-types.md)
[`string`](../../data-types.md) | Вложение с блоками контента: изображения, ссылки, файлы. Параметр обязателен, если не передан `MESSAGE`.

Подробнее читайте в статье [Вложения](./attachments.md) ||
|| **KEYBOARD**
[`object`](../../data-types.md)
[`string`](../../data-types.md) | Кнопки под сообщением, с которыми может взаимодействовать пользователь.

Подробнее читайте в статье [Работа с клавиатурами](./keyboards.md) ||
|| **MENU**
[`object`](../../data-types.md)
[`string`](../../data-types.md) | Свои пункты в контекстном меню сообщения, например ссылка или копирование текста.

Подробнее читайте в статье [Контекстное меню](./menu.md) ||
|| **SYSTEM**
[`string`](../../data-types.md) | Признак системного сообщения.

Допустимые значения:
- `Y` — системное сообщение
- `N` — обычное сообщение

По умолчанию — `N` ||
|| **URL_PREVIEW**
[`string`](../../data-types.md) | Показывать ли под ссылкой в сообщении карточку с заголовком, описанием и картинкой страницы.

Допустимые значения:
- `Y` — показывать карточку
- `N` — не показывать

По умолчанию — `Y` ||
|| **REPLY_ID**
[`integer`](../../data-types.md) | Идентификатор сообщения, на которое вы отвечаете. Сообщение должно быть в том же чате.

Идентификатор вернет метод [im.dialog.messages.get](./im-dialog-messages-get.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DIALOG_ID":"chat2941","MESSAGE":"Текст сообщения","SYSTEM":"N","URL_PREVIEW":"Y","REPLY_ID":34237}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.message.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DIALOG_ID":"chat2941","MESSAGE":"Текст сообщения","SYSTEM":"N","URL_PREVIEW":"Y","REPLY_ID":34237,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/im.message.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'im.message.add',
        params: {
          DIALOG_ID: 'chat2941',
          MESSAGE: 'Текст сообщения',
          SYSTEM: 'N',
          URL_PREVIEW: 'Y',
          REPLY_ID: 34237,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created message with ID:', result)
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
      async function sendMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.message.add',
            params: {
              DIALOG_ID: 'chat2941',
              MESSAGE: 'Текст сообщения',
              SYSTEM: 'N',
              URL_PREVIEW: 'Y',
              REPLY_ID: 34237,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created message with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.message.add(
            dialog_id="chat2941",
            message="Текст сообщения",
            system=False,
            url_preview=True,
            reply_id=34237,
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
                'im.message.add',
                [
                    'DIALOG_ID' => 'chat2941',
                    'MESSAGE' => 'Текст сообщения',
                    'SYSTEM' => 'N',
                    'URL_PREVIEW' => 'Y',
                    'REPLY_ID' => 34237
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding message: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.message.add',
        {
            DIALOG_ID: 'chat2941',
            MESSAGE: 'Текст сообщения',
            SYSTEM: 'N',
            URL_PREVIEW: 'Y',
            REPLY_ID: 34237
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.message.add',
        [
            'DIALOG_ID' => 'chat2941',
            'MESSAGE' => 'Текст сообщения',
            'SYSTEM' => 'N',
            'URL_PREVIEW' => 'Y',
            'REPLY_ID' => 34237
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.message.add", b24.Params{
    	"DIALOG_ID":   "chat2941",
    	"MESSAGE":     "Текст сообщения",
    	"SYSTEM":      "N",
    	"URL_PREVIEW": "Y",
    	"REPLY_ID":    34237,
    })
    if err != nil {
    	return fmt.Errorf("im.message.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "DIALOG_ID": "chat2941",
        "MESSAGE": "Текст сообщения",
        "SYSTEM": "N",
        "URL_PREVIEW": "Y",
        "REPLY_ID": 34237
    });
    let result: Value = client.call_json("im.message.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 34239,
    "time": {
        "start": 1772552939,
        "finish": 1772552939.091396,
        "duration": 0.09139609336853027,
        "processing": 0,
        "date_start": "2026-03-03T18:48:59+03:00",
        "date_finish": "2026-03-03T18:48:59+03:00",
        "operating_reset_at": 1772553539,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор отправленного сообщения ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "MESSAGE_EMPTY",
    "error_description": "Message can't be empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MESSAGE_EMPTY` | Message can't be empty | Параметр `MESSAGE` пустой, и не передан `ATTACH` ||
|| `400` | `MESSAGE_EMPTY` | Wrong message type | `MESSAGE` передан не строкой ||
|| `400` | `USER_ID_EMPTY` | User ID can't be empty | Идентификатор пользователя в `DIALOG_ID` не больше `0` ||
|| `400` | `USER_NOT_FOUND` | User not found | Пользователь не найден ||
|| `400` | `CHAT_ID_EMPTY` | Chat ID can't be empty | По `DIALOG_ID` не удалось определить чат, например у группы `sgXXX` нет чата ||
|| `400` | `CHAT_ID` | Ошибка при создании сообщения | Чат с таким идентификатором не найден. Текст ошибки возвращается на языке Битрикс24 ||
|| `400` | `CANCELED` | Вы не можете отправлять сообщения в указанный чат | Текущий пользователь не может писать в этот чат. Текст ошибки возвращается на языке Битрикс24 ||
|| `403` | `ACCESS_ERROR` | Action unavailable | Недостаточно прав для отправки сообщения ||
|| `403` | `ACCESS_ERROR` | It is forbidden to send messages to this chat | Отправка сообщений запрещена в настройках чата ||
|| `400` | `PARAMS_ERROR` | Incorrect params | Параметр `DIALOG_ID` не передан ||
|| `400` | `PARAMS_ERROR` | Message isn't added | Сообщение не удалось создать ||
|| `400` | `ATTACH_ERROR` | Incorrect attach params | Невалидный объект `ATTACH` ||
|| `400` | `ATTACH_OVERSIZE` | You have exceeded the maximum allowable size of attach | Размер `ATTACH` превышает допустимый ||
|| `400` | `KEYBOARD_ERROR` | Incorrect keyboard params | Невалидный объект `KEYBOARD` ||
|| `400` | `MENU_ERROR` | Incorrect menu params | Невалидный объект `MENU` ||
|| `403` | `REPLY_ACCESS_ERROR` | Action unavailable | Сообщение `REPLY_ID` не найдено или нет доступа к нему ||
|| `403` | `REPLY_FROM_OTHER_CHAT_ERROR` | You can only reply to a message within the same chat | Сообщение `REPLY_ID` находится в другом чате ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-message-update.md)
- [{#T}](./im-message-delete.md)
- [{#T}](./im-message-like.md)
- [{#T}](./im-message-share.md)
- [{#T}](./im-message-command.md)
- [{#T}](./im-dialog-messages-get.md)
- [{#T}](./im-dialog-messages-search.md)
- [{#T}](./im-dialog-read.md)
- [{#T}](./im-dialog-unread.md)
- [{#T}](./im-dialog-writing.md)
