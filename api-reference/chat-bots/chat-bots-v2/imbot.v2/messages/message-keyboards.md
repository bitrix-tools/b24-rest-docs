# Работа с клавиатурами

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Клавиатура — это кнопки под сообщением. С их помощью можно открывать ссылки, выполнять действия и вызывать команды. Выберите клавиатуру, когда действие должно оставаться отдельной кнопкой под сообщением; для действия внутри текста подходит [BB-код](./message-formatting.md).

Методы, которые поддерживают работу с клавиатурой:

**Чат-боты 2.0 (`imbot.v2`)**

- [imbot.v2.Chat.Message.send](./chat-message-send.md) — отправить сообщение от имени чат-бота
- [imbot.v2.Chat.Message.update](./chat-message-update.md) — изменить отправленное сообщение чат-бота
- [imbot.v2.Command.answer](../commands/command-answer.md) — отправить ответ на команду чат-бота

**Чаты (`im`)**

- [im.message.add](../../../../chats/messages/im-message-add.md) — отправить сообщение в чат
- [im.message.update](../../../../chats/messages/im-message-update.md) — изменить отправленное сообщение

## Как добавить клавиатуру

Чтобы добавить клавиатуру, при создании или обновлении сообщения передайте ее в `fields.keyboard` метода `imbot.v2` или в параметре верхнего уровня `KEYBOARD` метода `im.*`. Для вызовов `imbot.v2` нужен scope `imbot` и доступ владельца зарегистрированного бота; при авторизации через вебхук передайте `botToken` в параметре метода. Для методов `im.*` условия доступа описаны на их страницах.

Значение `keyboard` или `KEYBOARD` можно передавать:

- строкой JSON
- объектом с корневым ключом `BUTTONS`
- массивом кнопок без обертки

Если в значении клавиатуры нет ключа `BUTTONS`, сервер автоматически считает, что передан сокращенный формат, и оборачивает массив в `BUTTONS`. Имена полей кнопки внутри массива `BUTTONS` пишутся прописными буквами в обоих вариантах API.

{% list tabs %}

- Полный формат с ключом `BUTTONS`

  ```json
  {
      "KEYBOARD": {
          "BOT_ID": 456,
          "BUTTONS": [
              {"TEXT": "Кнопка", "LINK": "https://example.ru"}
          ]
      }
  }
  ```

- Сокращенный формат

  ```json
  {
      "KEYBOARD": [
          {"TEXT": "Кнопка", "LINK": "https://example.ru"}
      ]
  }
  ```

{% endlist %}

В примерах выше `KEYBOARD` показан как параметр методов `im.*`. В методах `imbot.v2` передайте содержимое `KEYBOARD` в `fields.keyboard`, как в примерах отправки сообщения ниже.

## Как выбрать действие

#|
|| **Если нужно** | **Способ** | **Что произойдет** ||
|| Показать отдельную кнопку, которая выполняет действие в интерфейсе чата | `ACTION` вместе с `ACTION_VALUE` в кнопке | Клиент выполнит действие: вставит или отправит текст, скопирует его, начнет звонок либо откроет диалог. Отдельного события нажатия кнопки с `ACTION` нет ||
|| Получить событие от нажатия кнопки и обработать его в боте | `COMMAND` в кнопке | Зарегистрированная команда вызовет событие [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) с `command.context: "keyboard"` ||
|| Разместить отправку команды прямо в тексте сообщения, без отдельной кнопки | BB-код [`[send=]`](./message-formatting.md) | При нажатии на ссылку в тексте команда отправится сразу ||
|#

Кнопка с `ACTION: "SEND"` отправляет текст из `ACTION_VALUE`. Если нужна реакция бота на конкретную кнопку, зарегистрируйте команду и укажите ее в `COMMAND`.

## Поля кнопки

#|
|| **Название**
`тип` | **Описание** ||
|| **TEXT**
[`string`](../../../../data-types.md) | Текст кнопки.

Для всех кнопок, кроме `TYPE`, обязательно указывать `TEXT` и одно поле действия: `LINK`, `COMMAND`, `ACTION + ACTION_VALUE` или `APP_ID` ||
|| **TYPE**
[`string`](../../../../data-types.md) | Перенос кнопки на новую строку. Единственное допустимое значение — `NEWLINE` ||
|| **LINK**
[`string`](../../../../data-types.md) | Ссылка кнопки. Допустимы `http/https` и относительный путь `/...` ||
|| **APP_ID**
[`integer`](../../../../data-types.md) | Идентификатор приложения для чата.

Устаревший сценарий. Чтобы открыть приложение из чата, используйте встройки ||
|| **APP_PARAMS**
[`string`](../../../../data-types.md) | Параметры запуска приложения для чата. Передавайте вместе с `APP_ID`.

Устаревший сценарий. Чтобы открыть приложение из чата, используйте встройки ||
|| **ACTION**
[`string`](../../../../data-types.md) | Действие:

- `PUT` — вставить текст в поле ввода
- `SEND` — отправить текст
- `COPY` — копировать текст в буфер обмена
- `CALL` — позвонить
- `DIALOG` — открыть чат ||
|| **ACTION_VALUE**
[`string`](../../../../data-types.md) | Значение для `ACTION`:

- `PUT` — текст для вставки в поле ввода
- `SEND` — текст для отправки
- `COPY` — текст для копирования
- `CALL` — номер телефона в международном формате
- `DIALOG` — идентификатор чата (`chatXXX`) или `ID` пользователя для личного чата ||
|| **COMMAND**
[`string`](../../../../data-types.md) | Команда для бота. Подробнее об обработке — [ниже](#command-processing) ||
|| **COMMAND_PARAMS**
[`string`](../../../../data-types.md) | Параметры команды. Передавайте вместе с `COMMAND` ||
|| **BLOCK**
[`string`](../../../../data-types.md) | Блокировка кнопки:

- `Y` — блокировать после нажатия
- `N` — не блокировать

`BLOCK` работает только для кнопок с `COMMAND`:

- `COMMAND + BLOCK=Y` — кнопка заблокируется после нажатия
- `ACTION + BLOCK=Y` — кнопка выполнит действие, но не заблокируется

Кнопки с `ACTION` выполняются на стороне клиента. Бот их не контролирует и не может снять блокировку.

По умолчанию — `N` ||
|| **DISABLED**
[`string`](../../../../data-types.md) | Активность кнопки:

- `Y` — кнопка неактивна
- `N` — кнопка активна

По умолчанию — `N` ||
|| **CONTEXT**
[`string`](../../../../data-types.md) | Контекст отображения:

- `MOBILE` — только мобильное устройство
- `DESKTOP` — только десктоп
- `ALL` — везде

По умолчанию — `ALL` ||
|| **DISPLAY**
[`string`](../../../../data-types.md) | Отображение кнопки:

- `LINE` — кнопка в строке
- `BLOCK` — кнопка отдельным блоком

По умолчанию — `BLOCK` ||
|| **WIDTH**
[`integer`](../../../../data-types.md) | Ширина кнопки в пикселях ||
|| **BG_COLOR**
[`string`](../../../../data-types.md) | Цвет кнопки в формате HEX ||
|| **BG_COLOR_TOKEN**
[`string`](../../../../data-types.md) | Токен цвета кнопки:

- `primary`
- `secondary`
- `alert`
- `base`

По умолчанию — `base` ||
|| **TEXT_COLOR**
[`string`](../../../../data-types.md) | Цвет текста кнопки в формате HEX ||
|| **OFF_BG_COLOR**
[`string`](../../../../data-types.md) | Цвет кнопки в неактивном состоянии ||
|| **OFF_TEXT_COLOR**
[`string`](../../../../data-types.md) | Цвет текста кнопки в неактивном состоянии ||
|#

{% note info "" %}

Вариант с параметрами `APP_ID` и `APP_PARAMS` используется в чатах [Открытых линий](../../../../imopenlines/openlines/index.md).

{% endnote %}

## Пример отправки сообщения с клавиатурой

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat2725","fields":{"message":"Выберите действие","keyboard":{"BOT_ID":456,"BUTTONS":[{"TEXT":"Открыть сайт","LINK":"https://www.example.ru/"},{"TYPE":"NEWLINE"},{"TEXT":"Подставить команду","ACTION":"PUT","ACTION_VALUE":"/help"}]}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.send
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"dialogId":"chat2725","fields":{"message":"Выберите действие","keyboard":{"BOT_ID":456,"BUTTONS":[{"TEXT":"Открыть сайт","LINK":"https://www.example.ru/"},{"TYPE":"NEWLINE"},{"TEXT":"Подставить команду","ACTION":"PUT","ACTION_VALUE":"/help"}]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.send
  ```

- JS

  ```js
  try {
      const response = await $b24.callMethod('imbot.v2.Chat.Message.send', {
          botId: 456,
          dialogId: 'chat2725',
          fields: {
              message: 'Выберите действие',
              keyboard: {
                  BOT_ID: 456,
                  BUTTONS: [
                      { TEXT: 'Открыть сайт', LINK: 'https://www.example.ru/' },
                      { TYPE: 'NEWLINE' },
                      { TEXT: 'Подставить команду', ACTION: 'PUT', ACTION_VALUE: '/help' },
                  ],
              },
          },
      });

      const result = response.getData().result.id;
      console.log('Created message ID:', result);
  } catch (error) {
      console.error('Error:', error);
  }
  ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.imbot.v2.chat.message.send(
          bot_id=456,
          dialog_id="chat2725",
          fields={
              "message": "Выберите действие",
              "keyboard": {
                  "BOT_ID": 456,
                  "BUTTONS": [
                      {
                          "TEXT": "Открыть сайт",
                          "LINK": "https://www.example.com/",
                      },
                      {
                          "TYPE": "NEWLINE",
                      },
                      {
                          "TEXT": "Подставить команду",
                          "ACTION": "PUT",
                          "ACTION_VALUE": "/help",
                      },
                  ],
              },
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
                  'dialogId' => 'chat2725',
                  'fields' => [
                      'message' => 'Выберите действие',
                      'keyboard' => [
                          'BOT_ID' => 456,
                          'BUTTONS' => [
                              ['TEXT' => 'Открыть сайт', 'LINK' => 'https://www.example.ru/'],
                              ['TYPE' => 'NEWLINE'],
                              ['TEXT' => 'Подставить команду', 'ACTION' => 'PUT', 'ACTION_VALUE' => '/help'],
                          ],
                      ],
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
          dialogId: 'chat2725',
          fields: {
              message: 'Выберите действие',
              keyboard: {
                  BOT_ID: 456,
                  BUTTONS: [
                      { TEXT: 'Открыть сайт', LINK: 'https://www.example.ru/' },
                      { TYPE: 'NEWLINE' },
                      { TEXT: 'Подставить команду', ACTION: 'PUT', ACTION_VALUE: '/help' },
                  ],
              },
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
          'dialogId' => 'chat2725',
          'fields' => [
              'message' => 'Выберите действие',
              'keyboard' => [
                  'BOT_ID' => 456,
                  'BUTTONS' => [
                      ['TEXT' => 'Открыть сайт', 'LINK' => 'https://www.example.ru/'],
                      ['TYPE' => 'NEWLINE'],
                      ['TEXT' => 'Подставить команду', 'ACTION' => 'PUT', 'ACTION_VALUE' => '/help'],
                  ],
              ],
          ],
      ]
  );

  if (!empty($result['error'])) {
      echo 'Error: ' . $result['error_description'];
  } else {
      echo 'Message ID: ' . $result['result']['id'];
  }
  ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat2725",
        "fields": {
            "message": "Выберите действие",
            "keyboard": {
                "BOT_ID": 456,
                "BUTTONS": [
                    {
                        "TEXT": "Открыть сайт",
                        "LINK": "https://app.example/"
                    },
                    {"TYPE": "NEWLINE"},
                    {
                        "TEXT": "Подставить команду",
                        "ACTION": "PUT",
                        "ACTION_VALUE": "/help"
                    }
                ]
            }
        }
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.send", &params).await?;
    ```

{% endlist %}

## Как обновить или удалить клавиатуру

Для обновления кнопок используйте методы:

- [imbot.v2.Chat.Message.update](./chat-message-update.md)
- [im.message.update](../../../../chats/messages/im-message-update.md)

При обновлении клавиатуры укажите `BOT_ID` внутри объекта `keyboard` на одном уровне с `BUTTONS`. Если передать только `BUTTONS`, команда кнопки может не связаться с нужным ботом.

Чтобы отключить вывод кнопок, передайте:

- `KEYBOARD: 'N'`
- пустое значение `KEYBOARD`

## Обработка команд чат-ботом {#command-processing}

1. Чтобы команда отрабатывала в клавиатуре, зарегистрируйте ее через метод [imbot.v2.Command.register](../commands/command-register.md).

2. Нажатие на кнопку сформирует событие [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd).

3. В событии значение `command.context` показывает, в каком контексте была вызвана команда:
- `textarea` — введена вручную
- `keyboard` — вызвана кнопкой
- `menu` — вызвана из контекстного меню

## Продолжите изучение

- [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) — формат события при вызове команды кнопкой
- [imbot.v2.Command.register](../commands/command-register.md) — регистрация команды для кнопки
- [Форматирование текста](./message-formatting.md) — BB-коды для действий внутри сообщения
- [Вложения в сообщениях](./attachments/index.md) — карточки с текстом, ссылками, изображениями и файлами
