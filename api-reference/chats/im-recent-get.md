# Получить сокращенный список последних чатов im.recent.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.recent.get` получает список последних чатов пользователя.

Метод возвращает чаты, которые обновлялись за последние 30 дней, одним массивом, без деления на страницы. Чтобы обновить уже загруженный список, передайте `LAST_SYNC_DATE`: метод вернет только изменения с этой даты, но не старше 7 дней. Чаты из очереди открытых линий попадают в результат независимо от даты обновления и `LAST_SYNC_DATE`. Список по страницам или с фильтрами, например только непрочитанные чаты или каналы, возвращает метод [im.recent.list](./im-recent-list.md).

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **SKIP_OPENLINES**
[`string`](../data-types.md) | Пропустить чаты открытых линий.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **SKIP_CHAT**
[`string`](../data-types.md) | Пропустить групповые чаты.

Возможные значения:
- `Y` — да
- `N` — нет

Параметр убирает только обычные групповые чаты. Чаты коллаб, задач и открытых линий остаются в списке ||
|| **SKIP_DIALOG**
[`string`](../data-types.md) | Пропустить диалоги один-на-один.

Возможные значения:
- `Y` — да
- `N` — нет ||
|| **LAST_UPDATE**
[`datetime`](../data-types.md) | Устаревший синоним `LAST_SYNC_DATE`. Если переданы оба параметра, метод учитывает `LAST_UPDATE` ||
|| **ONLY_OPENLINES**
[`string`](../data-types.md) | Выбрать только чаты открытых линий.

Возможные значения:
- `Y` — да
- `N` — нет

Если передать `Y`, метод не учитывает `SKIP_OPENLINES`, `SKIP_CHAT`, `SKIP_DIALOG` и `LAST_SYNC_DATE` и не ограничивает список 30 днями ||
|| **LAST_SYNC_DATE**
[`datetime`](../data-types.md) | Дата предыдущей выборки в формате [ATOM](https://www.php.net/manual/ru/class.datetimeinterface.php#datetimeinterface.constants.atom) (ISO-8601) для загрузки изменений, которые произошли в списке с указанной даты.

Выборка возвращает данные не старше 7 дней ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SKIP_OPENLINES":"Y","LAST_UPDATE":"2026-02-25T18:30:00+01:00"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.recent.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SKIP_OPENLINES":"Y","LAST_UPDATE":"2026-02-25T18:30:00+01:00","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.recent.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result[]
    type ImRecentItem = {
      id: string | number
      chat_id: number
      type: string
      title: string
      counter: number
      last_id: number
      pinned: boolean
      unread: boolean
      has_reminder: boolean
      date_update: ISODate
      date_last_activity: ISODate
      avatar: {
        url: string
        color: string
      }
      message: {
        id: number
        text: string
        file: boolean | { id: number; type: string; name: string; is_voice_note: boolean; duration: number | null }
        author_id: number
        attach: boolean | string
        sticker: Record<string, unknown> | null
        date: ISODate
        status: string
        uuid?: string | null
        block: boolean
      }
      chat: Record<string, unknown>
      user: { id: number }
      options: unknown[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ImRecentItem[]>({
        method: 'im.recent.get',
        params: {
          SKIP_OPENLINES: 'Y',
          LAST_UPDATE: '2026-02-25T18:30:00+01:00',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recent chats count:', result.length, 'First chat title:', result[0]?.title)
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
      async function getRecentChats() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.recent.get',
            params: {
              SKIP_OPENLINES: 'Y',
              LAST_UPDATE: '2026-02-25T18:30:00+01:00',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recent chats count:', result.length, 'First chat title:', result[0]?.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecentChats)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.recent.get(
            skip_openlines=True,
            last_update="2026-02-25T18:30:00+01:00",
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
                'im.recent.get',
                [
                    'SKIP_OPENLINES' => 'Y',
                    'LAST_UPDATE' => '2026-02-25T18:30:00+01:00',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.recent.get',
        {
            SKIP_OPENLINES: 'Y',
            LAST_UPDATE: '2026-02-25T18:30:00+01:00'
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
        'im.recent.get',
        [
            'SKIP_OPENLINES' => 'Y',
            'LAST_UPDATE' => '2026-02-25T18:30:00+01:00',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.recent.get", b24.Params{
    	"SKIP_OPENLINES": "Y",
    	"LAST_UPDATE":    "2026-02-25T18:30:00+01:00",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.recent.get: %w", err)
    }

    var items []struct {
    	ID      any    `json:"id"`
    	ChatID  int    `json:"chat_id"`
    	Type    string `json:"type"`
    	Title   string `json:"title"`
    	Counter int    `json:"counter"`
    	LastID  int    `json:"last_id"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.ChatID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "SKIP_OPENLINES": "Y",
        "LAST_UPDATE": "2026-02-25T18:30:00+01:00"
    });
    let result: Value = client.call_json("im.recent.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "id": "chat1451",
            "chat_id": 1451,
            "type": "chat",
            "avatar": {
                "url": "",
                "color": "#df532d"
            },
            "title": "Максимально полный шаблон задачи",
            "message": {
                "id": 84501,
                "text": "Иван Иванов создал задачу [Вложение]",
                "file": false,
                "author_id": 0,
                "attach": true,
                "sticker": null,
                "date": "2026-02-26T00:01:26+03:00",
                "status": "received",
                "uuid": null,
                "block": false
            },
            "counter": 0,
            "last_id": 84501,
            "pinned": false,
            "unread": false,
            "has_reminder": false,
            "date_update": "2026-02-26T00:01:26+03:00",
            "date_last_activity": "2026-02-26T00:01:26+03:00",
            "chat": {
                "id": 1451,
                "parent_chat_id": 0,
                "parent_message_id": 0,
                "name": "Максимально полный шаблон задачи",
                "owner": 503,
                "extranet": false,
                "contains_collaber": false,
                "avatar": "",
                "color": "#df532d",
                "type": "tasksTask",
                "entity_type": "TASKS_TASK",
                "entity_id": "8293",
                "entity_data_1": "",
                "entity_data_2": "",
                "entity_data_3": "",
                "mute_list": [],
                "manager_list": [
                    503
                ],
                "date_create": "2026-02-26T00:01:26+03:00",
                "message_type": "X",
                "user_counter": 4,
                "restrictions": {
                    "avatar": true,
                    "rename": true,
                    "extend": true,
                    "call": true,
                    "mute": true,
                    "leave": true,
                    "leave_owner": true,
                    "send": true,
                    "user_list": true
                },
                "role": "OWNER",
                "text_field_enabled": true,
                "background_id": null,
                "entity_link": {
                    "type": "TASKS",
                    "url": "/company/personal/user/503/tasks/task/view/8293/?ta_sec=chat_tasks&ta_el=view_button",
                    "id": "8293"
                },
                "permissions": {
                    "manage_users_add": "member",
                    "manage_users_delete": "manager",
                    "manage_ui": "member",
                    "manage_settings": "owner",
                    "manage_messages": "member",
                    "can_post": "member"
                },
                "public": ""
            },
            "user": {
                "id": 0
            },
            "options": []
        },
        {
            "id": "chat1449",
            "chat_id": 1449,
            "type": "chat",
            "avatar": {
                "url": "",
                "color": "#ab7761"
            },
            "title": "Максимально полный шаблон задачи",
            "message": {
                "id": 84499,
                "text": "Иван Иванов создал задачу [Вложение]",
                "file": false,
                "author_id": 0,
                "attach": true,
                "sticker": null,
                "date": "2026-02-26T00:01:25+03:00",
                "status": "received",
                "uuid": null,
                "block": false
            },
            "counter": 0,
            "last_id": 84499,
            "pinned": false,
            "unread": false,
            "has_reminder": false,
            "date_update": "2026-02-26T00:01:25+03:00",
            "date_last_activity": "2026-02-26T00:01:25+03:00",
            "chat": {
                "id": 1449,
                "parent_chat_id": 0,
                "parent_message_id": 0,
                "name": "Максимально полный шаблон задачи",
                "owner": 503,
                "extranet": false,
                "contains_collaber": false,
                "avatar": "",
                "color": "#ab7761",
                "type": "tasksTask",
                "entity_type": "TASKS_TASK",
                "entity_id": "8291",
                "entity_data_1": "",
                "entity_data_2": "",
                "entity_data_3": "",
                "mute_list": [],
                "manager_list": [
                    503
                ],
                "date_create": "2026-02-26T00:01:25+03:00",
                "message_type": "X",
                "user_counter": 4,
                "restrictions": {
                    "avatar": true,
                    "rename": true,
                    "extend": true,
                    "call": true,
                    "mute": true,
                    "leave": true,
                    "leave_owner": true,
                    "send": true,
                    "user_list": true
                },
                "role": "OWNER",
                "text_field_enabled": true,
                "background_id": null,
                "entity_link": {
                    "type": "TASKS",
                    "url": "/company/personal/user/503/tasks/task/view/8291/?ta_sec=chat_tasks&ta_el=view_button",
                    "id": "8291"
                },
                "permissions": {
                    "manage_users_add": "member",
                    "manage_users_delete": "manager",
                    "manage_ui": "member",
                    "manage_settings": "owner",
                    "manage_messages": "member",
                    "can_post": "member"
                },
                "public": ""
            },
            "user": {
                "id": 0
            },
            "options": []
        }
    ],
    "time": {
        "start": 1772086038,
        "finish": 1772086038.652287,
        "duration": 0.6522870063781738,
        "processing": 0,
        "date_start": "2026-02-26T09:07:18+03:00",
        "date_finish": "2026-02-26T09:07:18+03:00",
        "operating_reset_at": 1772086638,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../data-types.md) | Список последних диалогов [(подробное описание)](#result-item) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result-item {#result-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`\|`integer`](../data-types.md) | Идентификатор диалога. У личного диалога это число — идентификатор собеседника, у чата — строка `chatXXX` ||
|| **type**
[`string`](../data-types.md) | Тип записи: `user` для пользователя, `chat` для чата ||
|| **avatar**
[`object`](../data-types.md) | Объект описания аватара записи [(подробное описание)](#avatar) ||
|| **title**
[`string`](../data-types.md) | Заголовок записи: имя и фамилия для пользователя, название чата для чата ||
|| **message**
[`object`](../data-types.md) | Объект описания последнего сообщения [(подробное описание)](#message) ||
|| **counter**
[`integer`](../data-types.md) | Счетчик непрочитанных сообщений ||
|| **chat_id**
[`integer`](../data-types.md) | Идентификатор чата ||
|| **last_id**
[`integer`](../data-types.md) | Идентификатор последнего прочитанного сообщения ||
|| **pinned**
[`boolean`](../data-types.md) | Признак закрепленного диалога ||
|| **unread**
[`boolean`](../data-types.md) | Признак ручной отметки «не прочитано» ||
|| **has_reminder**
[`boolean`](../data-types.md) | Признак установленного напоминания ||
|| **date_update**
[`datetime`](../data-types.md) | Дата обновления записи в списке recent в формате ATOM ||
|| **date_last_activity**
[`datetime`](../data-types.md) | Дата последней активности в диалоге в формате ATOM ||
|| **user**
[`object`](../data-types.md) | Объект описания пользователя [(подробное описание)](#user). У записи типа `user` — собеседник, у записи типа `chat` — автор последнего сообщения. Если последнее сообщение системное или чат стоит в очереди открытых линий, в объекте только `id` = `0` ||
|| **chat**
[`object`](../data-types.md) | Объект описания чата [(подробное описание)](#chat). У записи типа `user` в объекте только поля `text_field_enabled`, `background_id` и `mute_list` ||
|| **options**
[`array`](../data-types.md) | Дополнительные параметры записи ||
|#

#### Объект avatar {#avatar}

#|
|| **Название**
`тип` | **Описание** ||
|| **url**
[`string`](../data-types.md) | Ссылка на аватар. Если пусто, аватар не задан ||
|| **color**
[`string`](../data-types.md) | Цвет диалога в формате HEX ||
|#

#### Объект message {#message}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор сообщения ||
|| **text**
[`string`](../data-types.md) | Текст сообщения без BB-кодов и переносов строк ||
|| **file**
[`boolean`\|`object`](../data-types.md) | Файл сообщения: объект с полями `id`, `type`, `name`, `is_voice_note`, `duration`. Если файла нет — `false` ||
|| **attach**
[`boolean`\|`string`](../data-types.md) | Признак наличия вложений. Иногда вместо `true` приходит строка с описанием вложения ||
|| **author_id**
[`integer`](../data-types.md) | Идентификатор автора сообщения ||
|| **date**
[`datetime`](../data-types.md) | Дата сообщения в формате ATOM ||
|| **sticker**
[`object`](../data-types.md) | Данные стикера. Если стикера нет, значение `null` ||
|| **status**
[`string`](../data-types.md) | Статус доставки сообщения ||
|| **uuid**
[`string`](../data-types.md) | Внешний идентификатор сообщения. Если не задан, значение `null`. У записи без сообщения поля нет в ответе ||
|| **block**
[`boolean`](../data-types.md) | Служебный признак мессенджера. У обычного сообщения — `false` ||
|#

#### Объект user {#user}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор пользователя ||
|| **name**
[`string`](../data-types.md) | Имя и фамилия пользователя ||
|| **first_name**
[`string`](../data-types.md) | Имя пользователя ||
|| **last_name**
[`string`](../data-types.md) | Фамилия пользователя ||
|| **work_position**
[`string`](../data-types.md) | Должность пользователя ||
|| **color**
[`string`](../data-types.md) | Цвет пользователя в формате HEX ||
|| **avatar**
[`string`](../data-types.md) | Ссылка на аватар. Если пусто, аватар не задан ||
|| **gender**
[`string`](../data-types.md) | Пол пользователя ||
|| **birthday**
[`string`](../data-types.md) | День рождения в формате `DD-MM`. Если пусто, не задан ||
|| **extranet**
[`boolean`](../data-types.md) | Признак внешнего экстранет-пользователя ||
|| **network**
[`boolean`](../data-types.md) | Признак пользователя Битрикс24.Network ||
|| **bot**
[`boolean`](../data-types.md) | Признак бота ||
|| **connector**
[`boolean`](../data-types.md) | Признак пользователя открытых линий ||
|| **external_auth_id**
[`string`](../data-types.md) | Код внешней авторизации ||
|| **internal_account**
[`boolean`](../data-types.md) | Признак обычной учетной записи Битрикс24. `false` — у служебных пользователей: чат-ботов, пользователей открытых линий, гостей ||
|| **intranet_user**
[`boolean`](../data-types.md) | Признак пользователя из структуры компании. `true`, если пользователь состоит в подразделении. Чат-бот, добавленный в подразделение, тоже получает `true` ||
|| **status**
[`string`](../data-types.md) | Выбранный статус пользователя ||
|| **idle**
[`boolean`](../data-types.md) | В этом методе всегда `false` ||
|| **last_activity_date**
[`datetime`](../data-types.md) | Дата последнего действия пользователя в формате ATOM. Если пользователь ни разу не входил в Битрикс24 — `false` ||
|| **mobile_last_date**
[`boolean`](../data-types.md) | В этом методе всегда `false` ||
|| **absent**
[`datetime`](../data-types.md) | Дата, по какое число у пользователя отпуск, в формате ATOM. Если не задано, `false` ||
|#

#### Объект chat {#chat}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор чата ||
|| **name**
[`string`](../data-types.md) | Название чата ||
|| **owner**
[`integer`](../data-types.md) | Идентификатор владельца чата ||
|| **extranet**
[`boolean`](../data-types.md) | Признак участия в чате внешнего экстранет-пользователя ||
|| **parent_chat_id**
[`integer`](../data-types.md) | Идентификатор родительского чата ||
|| **parent_message_id**
[`integer`](../data-types.md) | Идентификатор родительского сообщения ||
|| **contains_collaber**
[`boolean`](../data-types.md) | Признак участия коллаб-пользователей ||
|| **color**
[`string`](../data-types.md) | Цвет чата в формате HEX ||
|| **avatar**
[`string`](../data-types.md) | Ссылка на аватар. Если пусто, аватар не задан ||
|| **type**
[`string`](../data-types.md) | Тип чата: групповой, для звонка, открытой линии и так далее ||
|| **entity_type**
[`string`](../data-types.md) | Внешний код для чата: тип ||
|| **entity_id**
[`string`](../data-types.md) | Внешний код для чата: идентификатор ||
|| **entity_data_1**
[`string`](../data-types.md) | Внешние данные для чата ||
|| **entity_data_2**
[`string`](../data-types.md) | Внешние данные для чата ||
|| **entity_data_3**
[`string`](../data-types.md) | Внешние данные для чата ||
|| **date_create**
[`datetime`](../data-types.md) | Дата создания чата в формате ATOM ||
|| **message_type**
[`string`](../data-types.md) | Тип сообщений чата ||
|| **mute_list**
[`object`\|`array`](../data-types.md) | Отключены ли уведомления у текущего пользователя: объект вида `{"503": true}`, где ключ — идентификатор пользователя. Если уведомления включены — пустой массив `[]` ||
|| **manager_list**
[`array`](../data-types.md) | Идентификатор текущего пользователя в массиве, если он владелец или администратор чата. Иначе — пустой массив ||
|| **user_counter**
[`integer`](../data-types.md) | Количество участников чата ||
|| **restrictions**
[`object`](../data-types.md) | Ограничения действий в чате [(подробное описание)](#chat-restrictions) ||
|| **role**
[`string`](../data-types.md) | Роль текущего пользователя в чате ||
|| **text_field_enabled**
[`boolean`](../data-types.md) | Доступность поля ввода сообщений ||
|| **background_id**
[`string`](../data-types.md) | Идентификатор фона чата. Если не задан, значение `null` ||
|| **entity_link**
[`object`](../data-types.md) | Ссылка на связанный объект [(подробное описание)](#chat-entity-link) ||
|| **permissions**
[`object`](../data-types.md) | Права действий в чате [(подробное описание)](#chat-permissions) ||
|| **public**
[`string`\|`object`](../data-types.md) | У видеоконференции — объект с кодом `code` и публичной ссылкой `link`. У других чатов — пустая строка ||
|#

#### Объект restrictions {#chat-restrictions}

#|
|| **Название**
`тип` | **Описание** ||
|| **avatar**
[`boolean`](../data-types.md) | Доступность изменения аватара ||
|| **rename**
[`boolean`](../data-types.md) | Доступность изменения названия ||
|| **extend**
[`boolean`](../data-types.md) | Доступность расширения чата ||
|| **call**
[`boolean`](../data-types.md) | Доступность звонков ||
|| **mute**
[`boolean`](../data-types.md) | Доступность отключения уведомлений ||
|| **leave**
[`boolean`](../data-types.md) | Доступность выхода из чата ||
|| **leave_owner**
[`boolean`](../data-types.md) | Доступность выхода владельца из чата ||
|| **send**
[`boolean`](../data-types.md) | Доступность отправки сообщений ||
|| **user_list**
[`boolean`](../data-types.md) | Доступность просмотра списка участников ||
|#

#### Объект entity_link {#chat-entity-link}

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../data-types.md) | Тип связанного объекта ||
|| **url**
[`string`](../data-types.md) | Ссылка на связанный объект ||
|| **id**
[`string`](../data-types.md) | Идентификатор связанного объекта ||
|#

#### Объект permissions {#chat-permissions}

#|
|| **Название**
`тип` | **Описание** ||
|| **manage_users_add**
[`string`](../data-types.md) | Право на добавление участников ||
|| **manage_users_delete**
[`string`](../data-types.md) | Право на удаление участников ||
|| **manage_ui**
[`string`](../data-types.md) | Право на управление интерфейсом чата ||
|| **manage_settings**
[`string`](../data-types.md) | Право на управление настройками чата ||
|| **manage_messages**
[`string`](../data-types.md) | Право на управление сообщениями ||
|| **can_post**
[`string`](../data-types.md) | Право на отправку сообщений ||
|#

## Обработка ошибок

HTTP-статус: **401**

```json
{
    "error": "INVALID_CREDENTIALS",
    "error_description": "Invalid request credentials"
}
```

У метода нет собственных кодов ошибок — возможны только системные ошибки REST API.

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-recent-list.md)
- [{#T}](./im-dialog-get.md)
- [{#T}](./im-counters-get.md)
