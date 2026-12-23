# Перевести диалог на оператора или очередь imopenlines.bot.session.transfer

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md), [`imbot`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь приложения с зарегистрированным чат-ботом

Метод `imopenlines.bot.session.transfer` переводит диалог открытой линии от чат-бота на указанного сотрудника или в очередь открытой линии.

Названия параметров передавайте в верхнем регистре: метод не распознает `chat_id` или `user_id`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CHAT_ID***
[`integer`](../../../data-types.md) | Идентификатор чата, диалог которого нужно перевести.

Идентификатор чата можно получить с помощью методов [imopenlines.dialog.get](../sessions/imopenlines-dialog-get.md) или [imopenlines.crm.chat.get](../chats/imopenlines-crm-chat-get.md) ||
|| **USER_ID**
[`integer`](../../../data-types.md) | Идентификатор сотрудника, на которого нужно перевести диалог.

Идентификатор пользователя можно получить с помощью методов [user.get](../../../user/user-get.md) или [user.search](../../../user/user-search.md) ||
|| **QUEUE_ID**
[`integer`](../../../data-types.md) | Идентификатор открытой линии, в очередь которой нужно перевести диалог. Можно указать текущую линию или другую.

В параметр передавайте значение поля `ID` из ответа метода [imopenlines.config.list.get](../imopenlines-config-list-get.md).

Поле `QUEUE` из ответа [imopenlines.config.list.get](../imopenlines-config-list-get.md) содержит `USER_ID` сотрудников очереди и не подходит как `QUEUE_ID` ||
|| **TRANSFER_ID**
[`string`](../../../data-types.md)\|[`integer`](../../../data-types.md) | Универсальный параметр назначения перевода.

Допустимые форматы: идентификатор сотрудника, например `12`, или строка `queue` с идентификатором открытой линии, например `queue3`.

Идентификатор пользователя можно получить методами [user.get](../../../user/user-get.md) и [user.search](../../../user/user-search.md), идентификатор очереди — методом [imopenlines.config.list.get](../imopenlines-config-list-get.md) ||
|| **LEAVE**
[`string`](../../../data-types.md) | Флаг присутствия чат-бота в диалоге после перевода на сотрудника.

Допустимые значения:
- `Y` — бот покидает чат сразу
- `N` — бот остается до подтверждения перевода

По умолчанию используется `N`. Любое значение, кроме `Y`, метод считает `N`.

При переводе в очередь параметр не учитывается ||
|| **CLIENT_ID**
[`string`](../../../data-types.md) | Параметр обязателен только для вебхуков.

Передавайте:
- тот же `CLIENT_ID`, который был указан при регистрации чат-бота методом [imbot.register](../../../chat-bots/outdated/bots/imbot-register.md)
- или значение параметра `botToken`, переданного при регистрации чат-бота методом [imbot.v2.Bot.register](../../../chat-bots/chat-bots-v2/imbot.v2/bots/bot-register.md) ||
|#

Передавайте один параметр назначения: `USER_ID`, `QUEUE_ID` или `TRANSFER_ID`. Если передать несколько, метод сначала разбирает `TRANSFER_ID`: число заменяет значение `USER_ID`, строка `queue<ID>` заменяет значение `QUEUE_ID`. Затем метод выбирает назначение: если задан `USER_ID`, диалог переводится на сотрудника, иначе — в очередь `QUEUE_ID`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CHAT_ID":112,"USER_ID":12,"LEAVE":"N","CLIENT_ID":"**put_your_client_id_or_bot_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.bot.session.transfer
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CHAT_ID":112,"USER_ID":12,"LEAVE":"N","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/imopenlines.bot.session.transfer
  ```

- JS (TS)

  ```ts
  // This snippet is an ES module: top-level await requires type="module" or a bundler.
  // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
  import { Text } from '@bitrix24/b24jssdk'
  import type { B24Frame } from '@bitrix24/b24jssdk'

  declare const $b24: B24Frame

  try {
    const response = await $b24.actions.v2.call.make<boolean>({
      method: 'imopenlines.bot.session.transfer',
      params: {
        CHAT_ID: 112,
        USER_ID: 12,
        LEAVE: 'N',
      },
      requestId: Text.getUuidRfc4122()
    })

    // The payload is available only on a successful response
    if (!response.isSuccess) {
      console.error(response.getErrorMessages().join('; '))
    } else {
      const result = response.getData()!.result
      console.info('Диалог переведен:', result)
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
    async function transferSession() {
      try {
        // Initialize the SDK inside a Bitrix24 frame
        const $b24 = await B24Js.initializeB24Frame()

        const response = await $b24.actions.v2.call.make({
          method: 'imopenlines.bot.session.transfer',
          params: {
            CHAT_ID: 112,
            USER_ID: 12,
            LEAVE: 'N',
          },
          requestId: B24Js.Text.getUuidRfc4122()
        })

        // The payload is available only on a successful response
        if (!response.isSuccess) {
          console.error(response.getErrorMessages().join('; '))
          return
        }

        const result = response.getData().result
        console.info('Диалог переведен:', result)
      } catch (error) {
        // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
        console.error(error)
      }
    }

    document.addEventListener('DOMContentLoaded', transferSession)
  </script>
  ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.bot.session.transfer(
            chat_id=112,
            user_id=12,
            leave=False,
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
              'imopenlines.bot.session.transfer',
              [
                  'CHAT_ID' => 112,
                  'USER_ID' => 12,
                  'LEAVE' => 'N',
              ]
          );

      $result = $response
          ->getResponseData()
          ->getResult();

      echo 'Диалог переведен: ' . var_export($result, true);
  } catch (Throwable $exception) {
      error_log($exception->getMessage());
      echo 'Ошибка перевода диалога: ' . $exception->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'imopenlines.bot.session.transfer',
      {
          CHAT_ID: 112,
          USER_ID: 12,
          LEAVE: 'N',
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
      'imopenlines.bot.session.transfer',
      [
          'CHAT_ID' => 112,
          'USER_ID' => 12,
          'LEAVE' => 'N',
      ]
  );

  if (!empty($result['error'])) {
      echo 'Ошибка: ' . $result['error_description'];
  } else {
      echo 'Диалог переведен: ' . var_export($result['result'], true);
  }
  ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imopenlines.bot.session.transfer", b24.Params{
    	"CHAT_ID":   112,
    	"USER_ID":   12,
    	"LEAVE":     "N",
    	"CLIENT_ID": "**put_your_client_id_or_bot_token_here**",
    })
    if err != nil {
    	return fmt.Errorf("imopenlines.bot.session.transfer: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CHAT_ID": 112,
        "USER_ID": 12,
        "LEAVE": "N",
        "CLIENT_ID": std::env::var("B24_CLIENT_ID")?
    });
    let result: Value = client.call_json("imopenlines.bot.session.transfer", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1728626400.456,
        "finish": 1728626400.539,
        "duration": 0.083,
        "processing": 0.031,
        "date_start": "2024-10-11T10:00:00+03:00",
        "date_finish": "2024-10-11T10:00:00+03:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Содержит `true`, если диалог переведен ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "TRANSFER_ID_EMPTY",
    "error_description": "Queue ID or User ID can't be empty"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `CHAT_ID_EMPTY` | Chat ID can't be empty | Не передан `CHAT_ID` или передано значение `<= 0` ||
|| `400` | `USER_ID_EMPTY` | User ID can't be empty | Передан `USER_ID` с пустым значением или значением `<= 0` ||
|| `400` | `QUEUE_ID_EMPTY` | QUEUE ID can't be empty | Передан `QUEUE_ID` с пустым значением или значением `<= 0` ||
|| `400` | `TRANSFER_ID_EMPTY` | Queue ID or User ID can't be empty | Не передан ни один из параметров `USER_ID`, `QUEUE_ID` и `TRANSFER_ID` ||
|| `400` | `BOT_ID_ERROR` | Bot not found | В приложении или по переданному `CLIENT_ID` не найден зарегистрированный чат-бот ||
|| `400` | `OPERATOR_WRONG` | You can not redirect to this operator | Диалог не удалось перевести: чат не найден, в чате нет активного диалога, сотрудник неактивен или открытая линия не найдена ||
|| `403` | `ACCESS_DENIED` | Access denied! Client ID not specified. | Метод вызван через вебхук без параметра `CLIENT_ID` ||
|| `403` | `ACCESS_DENIED` | Access denied! Bot of the application is not a member of the chat. | Бота приложения нет в чате, чат не найден или не относится к открытой линии, в чате нет открытого диалога или диалог ведет не бот приложения ||
|| `403` | `WRONG_AUTH_TYPE` | Access for this method not allowed by session authorization. | Метод вызван с сессионной авторизацией пользователя. Вызывайте метод через вебхук или с OAuth-токеном приложения ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imopenlines-bot-session-message-send.md)
- [{#T}](./imopenlines-bot-session-operator.md)
- [{#T}](./imopenlines-bot-session-finish.md)
