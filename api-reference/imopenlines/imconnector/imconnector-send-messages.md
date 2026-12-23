# Отправить сообщения в Битрикс24 imconnector.send.messages

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `imconnector.send.messages` принимает сообщения из внешней системы и передает их в открытую линию Битрикс24 через пользовательский коннектор.

В параметрах метода используются значения внешней системы: идентификатор пользователя, идентификатор чата, ссылка на чат и его название в приложении, которое зарегистрировало коннектор.

В результате выполнения метода возвращаются созданные в Битрикс24 идентификатор чата и идентификатор диалога открытой линии.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md), которое зарегистрировало коннектор. Подробнее — в разделе [Владелец коннектора](./index.md#connector-owner).

{% endnote %} 

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CONNECTOR***
[`string`](../../data-types.md) | Строковый код коннектора, который задали в параметре `ID` при вызове [imconnector.register](./imconnector-register.md) ||
|| **LINE***
[`integer`](../../data-types.md) | Идентификатор открытой линии. 

Идентификатор можно получить методами [imopenlines.config.get](../openlines/imopenlines-config-get.md) и [imopenlines.config.list.get](../openlines/imopenlines-config-list-get.md) ||
|| **MESSAGES***
[`array`](../../data-types.md) | Массив сообщений. Каждый элемент массива — одно сообщение в формате объекта с тремя обязательными блоками: `user`, `message`, `chat`. 

Структура объекта подробно описана [ниже](#messages) ||
|#

### Параметр MESSAGES {#messages}

#|
|| **Название**
`тип` | **Описание** ||
|| **user**
[`object`](../../data-types.md) | Данные пользователя внешней системы. 

Структура объекта подробно описана [ниже](#messages-user) ||
|| **message**
[`object`](../../data-types.md) | Данные сообщения внешней системы. 

Структура объекта подробно описана [ниже](#messages-message) ||
|| **chat**
[`object`](../../data-types.md) | Данные чата внешней системы. 

Структура объекта подробно описана [ниже](#messages-chat) ||
|#

#### Объект user {#messages-user}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`string`](../../data-types.md) | Идентификатор пользователя во внешней системе. Значение формируется на стороне внешней системы ||
|| **last_name**
[`string`](../../data-types.md) | Фамилия пользователя ||
|| **name**
[`string`](../../data-types.md) | Имя пользователя ||
|| **picture**
[`object`](../../data-types.md) | Аватар пользователя. Передавайте как объект с полем `url`, например, `{"url":"https://example.ru/u42.png"}`. Ссылка должна быть публичной ||
|| **url**
[`string`](../../data-types.md) | Ссылка на профиль пользователя во внешней системе ||
|| **gender**
[`string`](../../data-types.md) | Пол пользователя. Поддерживаются значения `male` и `female` ||
|| **email**
[`string`](../../data-types.md) | Email пользователя ||
|| **phone**
[`string`](../../data-types.md) | Телефон пользователя ||
|| **skip_phone_validate**
[`string`](../../data-types.md) | Отключает проверку телефона перед сохранением в CRM. Допустимое значение — `Y`. Если проверка должна выполняться, не передавайте параметр ||
|#

Поля `name` и `last_name` могут содержать буквы, пробелы, дефисы и апострофы. Цифры и другие специальные символы использовать нельзя. Максимальная длина для `name` и `last_name` — 25 символов. Язык и регистр могут быть любыми.

{% note info "" %}

Параметр `skip_phone_validate` рекомендуется использовать только в редких случаях, когда номер не проходит встроенную проверку. Это вынужденная мера, чтобы обойти ограничения валидатора телефона. В обычном сценарии передавайте телефон без этого параметра.

{% endnote %} 

#### Объект message {#messages-message}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Идентификатор сообщения во внешней системе. Значение формируется на стороне внешней системы ||
|| **date**
[`integer`](../../data-types.md) | Время сообщения в Unix Timestamp в секундах ||
|| **text**
[`string`](../../data-types.md) | Текст сообщения. Обязательно передайте элемент `text` или `files`. 

О допустимом форматировании читайте в статье [Форматирование](../../chats/messages/formatting.md) ||
|| **files**
[`array`](../../data-types.md) | Массив файлов. Каждый файл передается как массив вида `array('url' => 'Ссылка на файл', 'name' => 'Имя файла')`. Ссылка `url` должна быть доступна из Битрикс24.

Формат передаваемого файла не ограничен. В чате вложение может отображаться как картинка для типов: `jpe`, `jpg`, `jpeg`, `png`, `webp`, `gif`, `bmp` ||
|| **disable_crm**
[`string`](../../data-types.md) | Отключает CRM трекер для сообщения. Допустимое значение — `Y`. Если CRM трекер должен работать, не передавайте параметр ||
|| **user_id**
[`integer`](../../data-types.md) | Идентификатор менеджера в Битрикс24. Если передать `user_id`, сообщение отправится от имени этого менеджера ||
|#

#### Объект chat {#messages-chat}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`string`](../../data-types.md) | Идентификатор чата или канала во внешней системе. 

Рекомендуется передавать то же значение, что и в `DATA.ID` метода [imconnector.connector.data.set](./imconnector-connector-data-set.md) ||
|| **name**
[`string`](../../data-types.md) | Название чата или канала. 

Рекомендуется использовать значение из `DATA.NAME` ||
|| **url**
[`string`](../../data-types.md) | Ссылка на чат или канал во внешней системе. 

Рекомендуется использовать значение из `DATA.URL` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "CONNECTOR": "myconnector",
        "LINE": 107,
        "MESSAGES": [
          {
            "user": {
              "id": "ext-user-42",
              "last_name": "Иванов",
              "name": "Иван",
              "picture": {"url": "https://example.ru/u42.png"},
              "url": "https://example.ru/users/42",
              "gender": "male",
              "email": "ivan@example.ru",
              "phone": "+79990000000",
              "skip_phone_validate": "Y"
            },
            "message": {
              "id": "ext-msg-1001",
              "date": 1773265993,
              "text": "Добрый день",
              "files": [
                {"url": "https://example.ru/files/spec.pdf", "name": "spec.pdf"}
              ],
              "disable_crm": "Y"
            },
            "chat": {
              "id": "channel-123",
              "name": "Канал поддержки",
              "url": "https://example.ru/chats/123"
            }
          }
        ],
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imconnector.send.messages
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SendMessagesResult = {
      SUCCESS: boolean
      DATA: {
        RESULT: Array<{
          user: string
          message: {
            id: string
            date: object
            text: string
            files: unknown[]
          }
          chat: {
            id: string
            name: string
            description: string
          }
          extra: {
            skip_phone_validate?: string
            disable_tracker?: string
          }
          SUCCESS: boolean
          ERRORS?: string[]
          session?: {
            ID: string
            CHAT_ID: string
          }
        }>
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<SendMessagesResult>({
        method: 'imconnector.send.messages',
        params: {
          CONNECTOR: 'myconnector',
          LINE: 107,
          MESSAGES: [
            {
              user: {
                id: 'ext-user-42',
                last_name: 'Smith',
                name: 'John',
                picture: { url: 'https://example.com/u42.png' },
                url: 'https://example.com/users/42',
                gender: 'male',
                email: 'john@example.com',
                phone: '+79990000000',
                skip_phone_validate: 'Y',
              },
              message: {
                id: 'ext-msg-1001',
                date: 1773265993,
                text: 'Hello',
                files: [{ url: 'https://example.com/files/spec.pdf', name: 'spec.pdf' }],
                disable_crm: 'Y',
              },
              chat: {
                id: 'channel-123',
                name: 'Support channel',
                url: 'https://example.com/chats/123',
              },
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Success:', result.SUCCESS, 'Sessions:', result.DATA.RESULT.map(r => r.session?.CHAT_ID))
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
      async function sendMessages() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imconnector.send.messages',
            params: {
              CONNECTOR: 'myconnector',
              LINE: 107,
              MESSAGES: [
                {
                  user: {
                    id: 'ext-user-42',
                    last_name: 'Smith',
                    name: 'John',
                    picture: { url: 'https://example.com/u42.png' },
                    url: 'https://example.com/users/42',
                    gender: 'male',
                    email: 'john@example.com',
                    phone: '+79990000000',
                    skip_phone_validate: 'Y',
                  },
                  message: {
                    id: 'ext-msg-1001',
                    date: 1773265993,
                    text: 'Hello',
                    files: [{ url: 'https://example.com/files/spec.pdf', name: 'spec.pdf' }],
                    disable_crm: 'Y',
                  },
                  chat: {
                    id: 'channel-123',
                    name: 'Support channel',
                    url: 'https://example.com/chats/123',
                  },
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Success:', result.SUCCESS, 'Sessions:', result.DATA.RESULT.map(r => r.session?.CHAT_ID))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendMessages)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imconnector.send.messages(
            connector="myconnector",
            line=107,
            messages=[
                {
                    "user": {
                        "id": "ext-user-42",
                        "last_name": "Smith",
                        "name": "John",
                        "picture": {
                            "url": "https://example.com/u42.png",
                        },
                        "url": "https://example.com/users/42",
                        "gender": "male",
                        "email": "john@example.com",
                        "phone": "+79990000000",
                        "skip_phone_validate": "Y",
                    },
                    "message": {
                        "id": "ext-msg-1001",
                        "date": 1773265993,
                        "text": "Hello",
                        "files": [
                            {
                                "url": "https://example.com/files/spec.pdf",
                                "name": "spec.pdf",
                            },
                        ],
                        "disable_crm": "Y",
                    },
                    "chat": {
                        "id": "channel-123",
                        "name": "Support channel",
                        "url": "https://example.com/chats/123",
                    },
                },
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
    $result = $b24Service->core->call(
        'imconnector.send.messages',
        [
            'CONNECTOR' => 'myconnector',
            'LINE' => 107,
            'MESSAGES' => [
                [
                    'user' => [
                        'id' => 'ext-user-42',
                        'last_name' => 'Иванов',
                        'name' => 'Иван',
                        'picture' => ['url' => 'https://example.ru/u42.png'],
                        'url' => 'https://example.ru/users/42',
                        'gender' => 'male',
                        'email' => 'ivan@example.ru',
                        'phone' => '+79990000000',
                        'skip_phone_validate' => 'Y',
                    ],
                    'message' => [
                        'id' => 'ext-msg-1001',
                        'date' => 1773265993,
                        'text' => 'Добрый день',
                        'files' => [
                            ['url' => 'https://example.ru/files/spec.pdf', 'name' => 'spec.pdf'],
                        ],
                        'disable_crm' => 'Y',
                    ],
                    'chat' => [
                        'id' => 'channel-123',
                        'name' => 'Канал поддержки',
                        'url' => 'https://example.ru/chats/123',
                    ],
                ],
            ],
        ]
    );
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'imconnector.send.messages',
      {
        CONNECTOR: 'myconnector',
        LINE: 107,
        MESSAGES: [
          {
            user: {
              id: 'ext-user-42',
              last_name: 'Иванов',
              name: 'Иван',
              picture: { url: 'https://example.ru/u42.png' },
              url: 'https://example.ru/users/42',
              gender: 'male',
              email: 'ivan@example.ru',
              phone: '+79990000000',
              skip_phone_validate: 'Y',
            },
            message: {
              id: 'ext-msg-1001',
              date: 1773265993,
              text: 'Добрый день',
              files: [{ url: 'https://example.ru/files/spec.pdf', name: 'spec.pdf' }],
              disable_crm: 'Y',
            },
            chat: {
              id: 'channel-123',
              name: 'Канал поддержки',
              url: 'https://example.ru/chats/123',
            },
          },
        ],
      },
      function(result) {
        console.log(result.data());
      }
    );
    ```

- PHP CRest

    ```php
    $result = CRest::call(
        'imconnector.send.messages',
        [
            'CONNECTOR' => 'myconnector',
            'LINE' => 107,
            'MESSAGES' => [
                [
                    'user' => [
                        'id' => 'ext-user-42',
                        'last_name' => 'Иванов',
                        'name' => 'Иван',
                        'picture' => ['url' => 'https://example.ru/u42.png'],
                        'url' => 'https://example.ru/users/42',
                        'gender' => 'male',
                        'email' => 'ivan@example.ru',
                        'phone' => '+79990000000',
                        'skip_phone_validate' => 'Y',
                    ],
                    'message' => [
                        'id' => 'ext-msg-1001',
                        'date' => 1773265993,
                        'text' => 'Добрый день',
                        'files' => [
                            ['url' => 'https://example.ru/files/spec.pdf', 'name' => 'spec.pdf'],
                        ],
                        'disable_crm' => 'Y',
                    ],
                    'chat' => [
                        'id' => 'channel-123',
                        'name' => 'Канал поддержки',
                        'url' => 'https://example.ru/chats/123',
                    ],
                ],
            ],
        ]
    );
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imconnector.send.messages", b24.Params{
    	"CONNECTOR": "myconnector",
    	"LINE":      107,
    	"MESSAGES": []b24.Params{
    		{
    			"user": b24.Params{
    				"id":        "ext-user-42",
    				"last_name": "Иванов",
    				"name":      "Иван",
    				"picture": b24.Params{
    					"url": "https://example.ru/u42.png",
    				},
    				"url":                 "https://example.ru/users/42",
    				"gender":              "male",
    				"email":               "ivan@example.ru",
    				"phone":               "+79990000000",
    				"skip_phone_validate": "Y",
    			},
    			"message": b24.Params{
    				"id":   "ext-msg-1001",
    				"date": 1773265993,
    				"text": "Добрый день",
    				"files": []b24.Params{
    					{
    						"url":  "https://example.ru/files/spec.pdf",
    						"name": "spec.pdf",
    					},
    				},
    				"disable_crm": "Y",
    			},
    			"chat": b24.Params{
    				"id":   "channel-123",
    				"name": "Канал поддержки",
    				"url":  "https://example.ru/chats/123",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imconnector.send.messages: %w", err)
    }

    var item struct {
    	Success bool `json:"SUCCESS"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Success)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "CONNECTOR": "myconnector",
        "LINE": 107,
        "MESSAGES": [
            {
                "user": {
                    "id": "ext-user-42",
                    "last_name": "Иванов",
                    "name": "Иван",
                    "picture": {"url": "https://app.example/u42.png"},
                    "url": "https://app.example/users/42",
                    "gender": "male",
                    "email": "ivan@example.ru",
                    "phone": "+79990000000",
                    "skip_phone_validate": "Y"
                },
                "message": {
                    "id": "ext-msg-1001",
                    "date": 1773265993,
                    "text": "Добрый день",
                    "files": [
                        {
                            "url": "https://app.example/files/spec.pdf",
                            "name": "spec.pdf"
                        }
                    ],
                    "disable_crm": "Y"
                },
                "chat": {
                    "id": "channel-123",
                    "name": "Канал поддержки",
                    "url": "https://app.example/chats/123"
                }
            }
        ]
    });
    let result: Value = client.call_json("imconnector.send.messages", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "SUCCESS": true,
        "DATA": {
            "RESULT": [
                {
                    "user": "585",
                    "message": {
                        "id": "ext-msg-1001",
                        "date": {},
                        "text": "Добрый день",
                        "files": []
                    },
                    "chat": {
                        "id": "channel-123",
                        "name": "Канал поддержки",
                        "description": "Ссылка на исходный пост: https://example.ru/chats/123"
                    },
                    "extra": {
                        "skip_phone_validate": "Y",
                        "disable_tracker": "Y"
                    },
                    "SUCCESS": true,
                    "session": {
                        "ID": "323",
                        "CHAT_ID": "1767"
                    }
                }
            ]
        }
    },
    "time": {
        "start": 1773265993,
        "finish": 1773265994.487149,
        "duration": 1.4871490001678467,
        "processing": 1,
        "date_start": "2026-03-11T13:53:13+03:00",
        "date_finish": "2026-03-11T13:53:14+03:00",
        "operating_reset_at": 1773266593,
        "operating": 1.1916680335998535
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **SUCCESS**
[`boolean`](../../data-types.md) | Возвращает `true` в случае успешной отправки сообщения ||
|| **DATA**
[`object`](../../data-types.md) | Данные c информацией об отправленных сообщениях. 

Структура объекта подробно описана [ниже](#result-data) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект DATA {#result-data}

#|
|| **Название**
`тип` | **Описание** ||
|| **RESULT**
[`array`](../../data-types.md) | Массив результатов по каждому элементу `MESSAGES`. 

Структура элемента подробно описана [ниже](#result-item) ||
|#

#### Объект RESULT[] {#result-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **user**
[`string`](../../data-types.md) | Внутренний идентификатор пользователя Битрикс24 ||
|| **message**
[`object`](../../data-types.md) | Данные сообщения после обработки [(подробное описание)](#result-item-message) ||
|| **chat**
[`object`](../../data-types.md) | Данные чата после обработки [(подробное описание)](#result-item-chat) ||
|| **extra**
[`object`](../../data-types.md) | Дополнительные флаги обработки сообщения [(подробное описание)](#result-item-extra) ||
|| **SUCCESS**
[`boolean`](../../data-types.md) | Признак успешной обработки текущего элемента массива ||
|| **ERRORS**
[`array`](../../data-types.md) | Массив текстов ошибок по текущему элементу, возвращается при `SUCCESS = false` ||
|| **session**
[`object`](../../data-types.md) | Информация о сессии открытой линии, возвращается, если доступна [(подробное описание)](#result-item-session) ||
|#

#### Объект message {#result-item-message}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Внешний идентификатор сообщения ||
|| **date**
[`object`](../../data-types.md) | Дата сообщения после обработки ||
|| **text**
[`string`](../../data-types.md) | Текст сообщения ||
|| **files**
[`array`](../../data-types.md) | Массив файлов сообщения ||
|#

#### Объект chat {#result-item-chat}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Идентификатор чата или канала ||
|| **name**
[`string`](../../data-types.md) | Название чата или канала ||
|| **description**
[`string`](../../data-types.md) | Описание чата, например ссылка на исходный пост ||
|#

#### Объект extra {#result-item-extra}

#|
|| **Название**
`тип` | **Описание** ||
|| **skip_phone_validate**
[`string`](../../data-types.md) | Признак отключения проверки телефона, возвращается при значении `Y` ||
|| **disable_tracker**
[`string`](../../data-types.md) | Признак отключения CRM трекера, возвращается при значении `Y` ||
|#

#### Объект session {#result-item-session}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор сессии открытой линии ||
|| **CHAT_ID**
[`string`](../../data-types.md) | Идентификатор чата в Битрикс24 ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Argument 'MESSAGES' is null or empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | Метод вызван не в контексте приложения OAuth ||
|| `400` | `ERROR_ARGUMENT` | Argument 'CONNECTOR' is null or empty | Не передан `CONNECTOR` ||
|| `400` | `ERROR_ARGUMENT` | Argument 'LINE' is null or empty | Не передан `LINE` ||
|| `400` | `WRONG_APP_ID` | Wrong app! | Коннектор `CONNECTOR` зарегистрировало другое приложение, коннектор с таким кодом не зарегистрирован или передан код встроенного коннектора. Подробнее — в разделе [Владелец коннектора](./index.md#connector-owner) ||
|| `400` | `ERROR_ARGUMENT` | Argument 'MESSAGES' is null or empty | Не передан `MESSAGES` ||
|| `400` | `ERROR_ARGUMENT` | The value of an argument 'MESSAGES' must be of type array | `MESSAGES` передан не как массив ||
|| `400` | `ERROR_ARGUMENT` | The MESSAGES parameter must be an array of messages (arrays) | Элементы `MESSAGES` переданы не как массивы ||
|| `400` | `ERROR_ARGUMENT` | The incorrect structure of a message inside MESSAGES parameter | В элементе `MESSAGES` отсутствуют `user`, `message` или `chat` ||
|| `400` | `NOT_ACTIVE_LINE` | Линия c таким ID неактивна или не существует | Передан неактивный `LINE` ||
|| `400` | `IMCONNECTOR_NO_CORRECT_PROVIDER` | Не удалось найти подходящий провайдер для коннектора | Для коннектора не удалось инициализировать провайдер ||
|| `400` | `IMCONNECTOR_NOT_SPECIFIED_CORRECT_COMMAND` | Не указана корректная команда | Не удалось определить команду обработки входящих данных ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imconnector-register.md)
- [{#T}](./imconnector-activate.md)
- [{#T}](./imconnector-status.md)
- [{#T}](./imconnector-connector-data-set.md)
- [{#T}](./imconnector-list.md)
- [{#T}](./imconnector-unregister.md)
- [{#T}](./imconnector-update-messages.md)
- [{#T}](./imconnector-delete-messages.md)
- [{#T}](./imconnector-send-status-delivery.md)
- [{#T}](./imconnector-chat-name-set.md)
- [{#T}](../../../tutorials/openlines/example-connector.md)
