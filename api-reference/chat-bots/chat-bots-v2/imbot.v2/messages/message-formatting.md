# Форматирование текста (BB-коды)

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Текст сообщения чат-бота можно оформить BB-кодами — тегами в квадратных скобках. Например, `[b]жирный[/b]` выделит слово жирным. BB-кодами также задают цитаты, ссылки, переносы строк и команды.

Методы, которые поддерживают форматирование:

**[Чат-боты 2.0](../../index.md)**

- [imbot.v2.Chat.Message.send](./chat-message-send.md) — отправить сообщение от имени бота
- [imbot.v2.Chat.Message.update](./chat-message-update.md) — обновить текст отправленного сообщения
- [imbot.v2.Command.answer](../commands/command-answer.md) — отправить ответ на команду

**[Чаты](../../../../chats/index.md)**

- [im.message.add](../../../../chats/messages/im-message-add.md) — отправить сообщение в чат
- [im.message.update](../../../../chats/messages/im-message-update.md) — обновить отправленное сообщение

**[Уведомления](../../../../chats/notifications/index.md)**

- [im.notify](../../../../chats/notifications/im-notify.md) — отправить уведомление
- [im.notify.personal.add](../../../../chats/notifications/im-notify-personal-add.md) — отправить персональное уведомление
- [im.notify.system.add](../../../../chats/notifications/im-notify-system-add.md) — отправить системное уведомление

## Поддерживаемые BB-коды

### Форматирование текста

#|
|| **Код** | **Назначение** | **Пример** ||
|| `[b]...[/b]` | Жирный текст | `[b]жирный[/b]` ||
|| `[i]...[/i]` | Курсив | `[i]курсив[/i]` ||
|| `[u]...[/u]` | Подчеркивание | `[u]подчеркнутый[/u]` ||
|| `[s]...[/s]` | Зачеркивание | `[s]зачеркнутый[/s]` ||
|| `[size=N]...[/size]` | Размер шрифта | `[size=20]крупно[/size]` ||
|| `[color=#HEX]...[/color]` | Цвет текста | `[color=#ff0000]красный[/color]` ||
|#

{% note info "" %}

Размер `size` — число от 8 до 30, в пикселях. Если число выходит за эти границы, Битрикс24 возьмет ближайшую. Цвет `color` — HEX-значение из 3 или 6 символов. Названия цветов, например `red`, не подойдут.

{% endnote %}

### Ссылки и навигация

#|
|| **Код** | **Назначение** | **Пример** ||
|| `[url]...[/url]` | Ссылка, где текст равен URL | `[url]https://example.com[/url]` ||
|| `[url=URL]...[/url]` | Ссылка с произвольным текстом | `[url=https://example.com]текст[/url]` ||
|| `[user=userId]...[/user]` | Упоминание пользователя | `[user=123]Иван[/user]` ||
|| `[user=all]...[/user]` | Упоминание всех участников чата | `[user=all]Все[/user]` ||
|| `[chat=chatId]...[/chat]` | Упоминание чата | `[chat=456]Группа[/chat]` ||
|| ```[chat=imol|ID]...[/chat]``` | Упоминание открытой линии | ```[chat=imol|789]Линия[/chat]``` ||
|| `[context=dialog/message]...[/context]` | Ссылка на сообщение в диалоге. В примере `chat123` — `dialogId` чата, `456` — ID сообщения | `[context=chat123/456]ссылка[/context]` ||
|#

### Цитаты и код

#|
|| **Код** | **Назначение** | **Пример** ||
|| `>>текст` | Строка цитаты. Ставьте `>>` в начале строки | `>>это цитата` ||
|| `------ ... ------` | Полная цитата сообщения. Строки над текстом и под ним состоят ровно из 54 дефисов | [Пример цитаты](#quotes) ||
|| `[code]...[/code]` | Блок кода | `[code]console.log("hi")[/code]` ||
|#

### Изображения и иконки

#|
|| **Код** | **Назначение** | **Пример** ||
|| `[img size=SIZE]URL [/img]` | Вставка изображения | `[img size=medium]https://example.com/pic.jpg [/img]` ||
|| `[icon=URL ...]` | Иконка в строке текста. После URL можно указать размер `size` и подсказку `title` | `[icon=https://example.com/i.png size=20 title=smile]` ||
|#

{% note info "" %}

В теге `img` обязательно укажите `size`: `small`, `medium` или `large`. Между URL и `[/img]` поставьте пробел.

{% endnote %}

### Действия и звонки

#|
|| **Код** | **Назначение** | **Пример** ||
|| `[put=команда]текст[/put]` | Текст, по нажатию на который команда подставится в поле ввода | `[put=/help]Справка[/put]` ||
|| `[send=команда]текст[/send]` | Текст, по нажатию на который команда сразу отправится | `[send=/start]Старт[/send]` ||
|| `[call=номер]текст[/call]` | Ссылка на звонок | `[call=+79991234567]Позвонить[/call]` ||
|#

### Дата/время и файлы

#|
|| **Код** | **Назначение** | **Пример** ||
|| `[timestamp=UNIX format=FORMAT]` | Дата и время в часовом поясе пользователя | `[timestamp=1645844720 format=SHORT_TIME_FORMAT]` ||
|| `[disk=ID]` | Файл Битрикс24.Диска, прикрепленный к сообщению. Сам тег в тексте не появится | `[disk=123]` ||
|#

{% note info "" %}

В теге `timestamp` время указывают в секундах. Значение `format` зависит от того, что нужно показать:

- время — `SHORT_TIME_FORMAT`, `LONG_TIME_FORMAT`
- дату — `SHORT_DATE_FORMAT`, `MEDIUM_DATE_FORMAT`, `LONG_DATE_FORMAT`, `FULL_DATE_FORMAT`, `FORMAT_DATE`
- дату и время — `FORMAT_DATETIME`

{% endnote %}

## Служебные элементы

#|
|| **Элемент** | **Назначение** ||
|| `[br]` | Перенос строки ||
|| `\n` | Перенос строки ||
|| `4 пробела` | Табуляция ||
|#

## Правила разметки {#rules}

- Теги можно вкладывать друг в друга: `[b][i]текст[/i][/b]`. Закрывайте их в обратном порядке
- Незакрытый или неизвестный тег останется в сообщении обычным текстом
- Внутри `[code]...[/code]` другие теги не работают, кроме `[disk=ID]`
- Регистр тегов не важен: `[b]` и `[B]` означают одно и то же

### Данные пользователя в сообщении {#user-data}

Если бот вставляет в сообщение текст пользователя, например имя или комментарий из формы, теги в нем сработают: `[user=all]Все[/user]` упомянет всех участников чата.

Отключить их экранированием нельзя. Перед вставкой замените квадратные скобки на другие символы, например на круглые: `(user=all)Все(/user)`.

## Примеры

### Базовое форматирование

```text
[b]полужирный[/b] текст
[u]подчеркнутый[/u] текст
[i]наклонный[/i] текст
[s]перечеркнутый[/s] текст
```

![Результат форматирования](./_images/bbcode1.png)

### Переносы и цитаты {#quotes}

```text
Первая строка[br]Вторая строка
```

![Результат переноса](./_images/br1.png)

Цитата строками и полная цитата сообщения с именем автора и временем:

```text
>>первая строка цитаты
>>вторая строка цитаты

------------------------------------------------------
Дмитрий Власов [08.04.2016 13:06:49]
Привет всем
------------------------------------------------------
```

![Результат цитаты](./_images/quote1.png)

### Ссылки и команды

```text
[url=https://bitrix24.ru]Ссылка на Битрикс24[/url]
[send=/help]Показать помощь[/send]
[put=/search]Введите строку поиска[/put]
```

![Результат ссылки](./_images/link3.png)
![Результат команд](./_images/command1.png)

### Иконки

```text
[icon=http://files.shelenkov.com/images/unicorn.png size=30 title=Единорог]
```

![Результат иконки](./_images/unicorn.png)

## Пример отправки сообщения с форматированием

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat2725","fields":{"message":"[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.send
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"dialogId":"chat2725","fields":{"message":"[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.send
  ```

- JS (TS)

  ```ts
  // This snippet is an ES module: top-level await requires type="module" or a bundler.
  // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
  import { Text } from '@bitrix24/b24jssdk'
  import type { B24Frame } from '@bitrix24/b24jssdk'

  declare const $b24: B24Frame

  // Minimal shape of the payload returned in result
  type MessageSendResult = {
    id: number | null
  }

  try {
    const response = await $b24.actions.v2.call.make<MessageSendResult>({
      method: 'imbot.v2.Chat.Message.send',
      params: {
        botId: 456,
        botToken: 'my_bot_token',
        dialogId: 'chat2725',
        fields: {
          message: '[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]',
        },
      },
      requestId: Text.getUuidRfc4122()
    })

    // The payload is available only on a successful response
    if (!response.isSuccess) {
      console.error(response.getErrorMessages().join('; '))
    } else {
      const result = response.getData()!.result
      console.info('Created message ID:', result.id)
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
    async function sendFormattedMessage() {
      try {
        // Initialize the SDK inside a Bitrix24 frame
        const $b24 = await B24Js.initializeB24Frame()

        const response = await $b24.actions.v2.call.make({
          method: 'imbot.v2.Chat.Message.send',
          params: {
            botId: 456,
            botToken: 'my_bot_token',
            dialogId: 'chat2725',
            fields: {
              message: '[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]',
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
        console.info('Created message ID:', result.id)
      } catch (error) {
        // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
        console.error(error)
      }
    }

    document.addEventListener('DOMContentLoaded', sendFormattedMessage)
  </script>
  ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.imbot.v2.chat.message.send(
          bot_id=456,
          bot_token="my_bot_token",
          dialog_id="chat2725",
          fields={
              "message": "[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]",
          },
      ).response
      result = bitrix_response.result["id"]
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
              'imbot.v2.Chat.Message.send',
              [
                  'botId' => 456,
                  'botToken' => 'my_bot_token',
                  'dialogId' => 'chat2725',
                  'fields' => [
                      'message' => '[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]',
                  ],
              ]
          );

      $result = $response
          ->getResponseData()
          ->getResult()['id'];

      echo 'Created message ID: ' . $result;
  } catch (Throwable $e) {
      error_log($e->getMessage());
      echo 'Error: ' . $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'imbot.v2.Chat.Message.send',
      {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat2725',
          fields: {
              message: '[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]',
          },
      },
      function(result) {
          if (result.error()) {
              console.error(result.error().ex);
          } else {
              console.log('Message ID:', result.data().id);
          }
      }
  );
  ```

- PHP CRest

  ```php
  require_once('crest.php');

  $result = CRest::call(
      'imbot.v2.Chat.Message.send',
      [
          'botId' => 456,
          'botToken' => 'my_bot_token',
          'dialogId' => 'chat2725',
          'fields' => [
              'message' => '[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]',
          ],
      ]
  );

  if (!empty($result['error'])) {
      echo 'Error: ' . $result['error_description'];
  } else {
      echo 'Message ID: ' . $result['result']['id'];
  }
  ```

- Go

  ```go
  // client и ctx уже созданы — см. раздел «SDK для Go»
  res, err := client.Core().Call(ctx, "imbot.v2.Chat.Message.send", b24.Params{
  	"botId":    456,
  	"botToken": "my_bot_token",
  	"dialogId": "chat2725",
  	"fields": b24.Params{
  		"message": "[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]",
  	},
  })
  if err != nil {
  	return fmt.Errorf("imbot.v2.Chat.Message.send: %w", err)
  }

  var item struct {
  	ID b24.ID `json:"id"`
  }
  if err := json.Unmarshal(res.Result, &item); err != nil {
  	return fmt.Errorf("разбор ответа: %w", err)
  }
  fmt.Println(item.ID)
  ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat2725",
        "fields": {
            "message": "[b]Важное сообщение[/b][br]Откройте [url=https://bitrix24.ru]сайт[/url][br][send=/help]Помощь[/send]"
        }
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.send", &params).await?;
    ```

{% endlist %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](./message-keyboards.md)
- [{#T}](./attachments/index.md)
- [{#T}](./chat-message-send.md)
- [{#T}](./chat-message-update.md)
