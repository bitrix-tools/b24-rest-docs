# Получить информацию о диалоге imopenlines.dialog.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: участник чата открытой линии или пользователь с правом «Подключение к разговору» на эту линию

Метод `imopenlines.dialog.get` возвращает данные чата открытой линии.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CHAT_ID**
[`integer`](../../../data-types.md) | Числовой идентификатор чата открытой линии без префикса `chat`.

Идентификатор можно получить методом [imopenlines.session.open](./imopenlines-session-open.md) или [imopenlines.session.history.get](./imopenlines-session-history-get.md) ||
|| **DIALOG_ID**
[`string`](../../../data-types.md) | Идентификатор диалога в формате `chat<ID>`, где `<ID>` — идентификатор чата открытой линии. Например, `chat1777`.

Значение в другом формате метод не принимает и возвращает ошибку `ACCESS_ERROR` ||
|| **SESSION_ID**
[`integer`](../../../data-types.md) | Идентификатор сессии диалога.

Идентификатор можно получить методом [imopenlines.session.history.get](./imopenlines-session-history-get.md) в поле `sessionId` ||
|| **USER_CODE**
[`string`](../../../data-types.md) | Код пользователя открытой линии в канале внешней системы.

Формат кода: ```<connector>|<LINE_ID>|<CONNECTOR_CHAT_ID>|<CONNECTOR_USER_ID>```, где:
- `<connector>` — идентификатор коннектора, например `livechat` или `telegrambot`
- `<LINE_ID>` — идентификатор открытой линии
- `<CONNECTOR_CHAT_ID>` — идентификатор чата в канале
- `<CONNECTOR_USER_ID>` — идентификатор пользователя в канале

Код можно передать с префиксом ```imol|```, метод его отбрасывает.

Значение можно получить методом [imopenlines.session.history.get](./imopenlines-session-history-get.md) из `result.chat.<chatId>.entityId` ||
|#

Передайте один из параметров. Если передано несколько, метод использует первый по порядку: `CHAT_ID`, `DIALOG_ID`, `SESSION_ID`, `USER_CODE`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"USER_CODE":"livechat|1|1373|211"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.dialog.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"USER_CODE":"livechat|1|1373|211","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imopenlines.dialog.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DialogGetResult = {
      id: number
      parent_chat_id: number
      parent_message_id: number
      name: string
      description: string | null
      owner: number
      extranet: boolean
      avatar: string
      color: string
      type: string
      counter: number
      user_counter: number
      message_count: number
      unread_id: number
      restrictions: Record<string, boolean>
      last_message_id: number
      last_id: number
      marked_id: number
      disk_folder_id: number
      entity_type: string
      entity_id: string
      entity_data_1: string
      entity_data_2: string
      entity_data_3: string
      mute_list: number[]
      date_create: ISODate
      message_type: string
      public: string
      role: string
      entity_link: { type: string; url: string; id: string }
      text_field_enabled: boolean
      background_id: number | null
      permissions: Record<string, string>
      is_new: boolean
      readed_list: Array<{ user_id: number; user_name: string; message_id: number; date: ISODate | null }>
      manager_list: number[]
      last_message_views: {
        message_id: number
        first_viewers: Array<{ user_id: number; user_name: string; date: ISODate }>
        count_of_viewers: number
      }
      dialog_id: string
    }

    try {
      const response = await $b24.actions.v2.call.make<DialogGetResult>({
        method: 'imopenlines.dialog.get',
        params: {
          USER_CODE: 'livechat|1|1373|211',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.id, result.name, result.dialog_id)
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
      async function getDialog() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.dialog.get',
            params: {
              USER_CODE: 'livechat|1|1373|211',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.id, result.name, result.dialog_id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDialog)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.dialog.get(
            user_code="livechat|1|1373|211",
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
                'imopenlines.dialog.get',
                [
                    'USER_CODE' => 'livechat|1|1373|211',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imopenlines.dialog.get',
        {
            USER_CODE: 'livechat|1|1373|211',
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
        'imopenlines.dialog.get',
        [
            'USER_CODE' => 'livechat|1|1373|211',
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Success: ' . print_r($result['result'], true);
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imopenlines.dialog.get", b24.Params{
    	"USER_CODE": "livechat|1|1373|211",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imopenlines.dialog.get: %w", err)
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	ParentChatID    int    `json:"parent_chat_id"`
    	ParentMessageID int    `json:"parent_message_id"`
    	Name            string `json:"name"`
    	Owner           int    `json:"owner"`
    	Extranet        bool   `json:"extranet"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.ParentChatID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"USER_CODE": "livechat|1|1373|211"});
    let result: Value = client.call_json("imopenlines.dialog.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 1777,
        "parent_chat_id": 0,
        "parent_message_id": 0,
        "name": "Салатовый гость №17 - Документация Битрикс24",
        "description": null,
        "owner": 27,
        "extranet": false,
        "avatar": "",
        "color": "#58cc47",
        "type": "lines",
        "counter": 0,
        "user_counter": 2,
        "message_count": 104,
        "unread_id": 0,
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
        "last_message_id": 86313,
        "last_id": 86313,
        "marked_id": 0,
        "disk_folder_id": 0,
        "entity_type": "LINES",
        "entity_id": "livechat|22|1775|599",
        "entity_data_1": "Y|LEAD|1209|N|N|343|1773682918|0|0|0",
        "entity_data_2": "LEAD|1209|COMPANY|0|CONTACT|0|DEAL|0",
        "entity_data_3": "N",
        "mute_list": [],
        "date_create": "2026-03-13T16:50:15+03:00",
        "message_type": "L",
        "public": "",
        "role": "owner",
        "entity_link": {
            "type": "LINES",
            "url": "",
            "id": "livechat|22|1775|599"
        },
        "text_field_enabled": true,
        "background_id": null,
        "permissions": {
            "manage_users_add": "member",
            "manage_users_delete": "manager",
            "manage_ui": "member",
            "manage_settings": "owner",
            "manage_messages": "member",
            "can_post": "member"
        },
        "is_new": false,
        "readed_list": [
            {
                "user_id": 599,
                "user_name": "Гость",
                "message_id": 86101,
                "date": null
            }
        ],
        "manager_list": [27],
        "last_message_views": {
            "message_id": 86313,
            "first_viewers": [
                {
                    "user_id": 27,
                    "user_name": "Светлана Иванова",
                    "date": "2026-03-16T20:50:37+03:00"
                }
            ],
            "count_of_viewers": 0
        },
        "dialog_id": "chat1777"
    },
    "time": {
        "start": 1773683678,
        "finish": 1773683678.423382,
        "duration": 0.423382043838501,
        "processing": 0,
        "date_start": "2026-03-16T20:54:38+03:00",
        "date_finish": "2026-03-16T20:54:38+03:00",
        "operating_reset_at": 1773684278,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект данных чата [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор чата ||
|| **parent_chat_id**
[`integer`](../../../data-types.md) | Идентификатор родительского чата ||
|| **parent_message_id**
[`integer`](../../../data-types.md) | Идентификатор родительского сообщения ||
|| **name**
[`string`](../../../data-types.md) | Название чата ||
|| **description**
[`string`](../../../data-types.md) | Описание чата или `null` ||
|| **owner**
[`integer`](../../../data-types.md) | Идентификатор оператора, который ведет диалог. Значение `0`, если ответственного нет ||
|| **extranet**
[`boolean`](../../../data-types.md) | Признак экстранет-чата ||
|| **avatar**
[`string`](../../../data-types.md) | URL аватара чата или пустая строка ||
|| **color**
[`string`](../../../data-types.md) | Цвет чата в формате HEX ||
|| **dialog_id**
[`string`](../../../data-types.md) | Идентификатор диалога в формате `chat<ID>` ||
|| **type**
[`string`](../../../data-types.md) | Тип чата, для открытых линий значение `lines` ||
|| **counter**
[`integer`](../../../data-types.md) | Количество непрочитанных сообщений для текущего пользователя ||
|| **user_counter**
[`integer`](../../../data-types.md) | Количество участников, у которых есть непрочитанные сообщения ||
|| **message_count**
[`integer`](../../../data-types.md) | Общее количество сообщений в чате ||
|| **unread_id**
[`integer`](../../../data-types.md) | Идентификатор первого непрочитанного сообщения или `0` ||
|| **restrictions**
[`object`](../../../data-types.md) | Права на действия с чатом [(подробное описание)](#restrictions) ||
|| **last_message_id**
[`integer`](../../../data-types.md) | Идентификатор последнего сообщения ||
|| **last_id**
[`integer`](../../../data-types.md) | Служебный идентификатор последнего сообщения ||
|| **marked_id**
[`integer`](../../../data-types.md) | Идентификатор помеченного сообщения или `0` ||
|| **disk_folder_id**
[`integer`](../../../data-types.md) | Идентификатор папки Диска для файлов чата ||
|| **entity_type**
[`string`](../../../data-types.md) | Тип канала чата, для открытых линий значение `LINES` ||
|| **entity_id**
[`string`](../../../data-types.md) | Код пользователя открытой линии в формате ```<connector>|<LINE_ID>|<CONNECTOR_CHAT_ID>|<CONNECTOR_USER_ID>```, где:
- `<connector>` — идентификатор коннектора, например `livechat` или `telegrambot`
- `<LINE_ID>` — идентификатор открытой линии
- `<CONNECTOR_CHAT_ID>` — идентификатор чата в канале
- `<CONNECTOR_USER_ID>` — идентификатор пользователя в канале ||
|| **entity_data_1**
[`string`](../../../data-types.md) | Данные текущей сессии, разделенные вертикальной чертой. Элементы по порядку:
1. `Y`, если диалог связан с CRM
2. Тип объекта CRM, например `LEAD` или `DEAL`
3. Идентификатор объекта CRM
4. `Y`, если диалог закреплен за оператором
5. `Y`, если диалог ожидает действия
6. Идентификатор сессии
7. Дата создания сессии в формате Unix timestamp
8. Идентификатор открытой линии
9. Дата блокировки отправки сообщений в формате Unix timestamp
10. Причина блокировки ||
|| **entity_data_2**
[`string`](../../../data-types.md) | Привязки диалога к объектам CRM в формате ```LEAD|<ID>|COMPANY|<ID>|CONTACT|<ID>|DEAL|<ID>```. Значение `0` означает, что привязки нет ||
|| **entity_data_3**
[`string`](../../../data-types.md) | Флаг скрытого режима диалога: `Y` или `N` ||
|| **mute_list**
[`array`](../../../data-types.md) | Список идентификаторов пользователей с выключенными уведомлениями ||
|| **date_create**
[`datetime`](../../../data-types.md) | Дата и время создания чата в формате ISO 8601 (RFC3339) ||
|| **message_type**
[`string`](../../../data-types.md) | Тип сообщений в чате ||
|| **public**
[`string`](../../../data-types.md) | Публичный флаг чата ||
|| **role**
[`string`](../../../data-types.md) | Роль текущего пользователя в чате ||
|| **entity_link**
[`object`](../../../data-types.md) | Связь с каналом внешней системы [(подробное описание)](#entity-link) ||
|| **text_field_enabled**
[`boolean`](../../../data-types.md) | Доступно ли поле ввода сообщений ||
|| **background_id**
[`integer`](../../../data-types.md) | Идентификатор фона чата или `null` ||
|| **permissions**
[`object`](../../../data-types.md) | Права текущего пользователя в чате [(подробное описание)](#permissions) ||
|| **is_new**
[`boolean`](../../../data-types.md) | Признак нового чата ||
|| **readed_list**
[`array`](../../../data-types.md) | Список данных о прочтении сообщений [(подробное описание)](#readed-list) ||
|| **manager_list**
[`array`](../../../data-types.md) | Список идентификаторов операторов, назначенных менеджерами ||
|| **last_message_views**
[`object`](../../../data-types.md) | Данные о просмотре последнего сообщения [(подробное описание)](#last-message-views) ||
|#

### Объект restrictions {#restrictions}

#|
|| **Название**
`тип` | **Описание** ||
|| **avatar**
[`boolean`](../../../data-types.md) | Разрешено менять аватар чата ||
|| **rename**
[`boolean`](../../../data-types.md) | Разрешено менять название чата ||
|| **extend**
[`boolean`](../../../data-types.md) | Разрешено расширять настройки чата ||
|| **call**
[`boolean`](../../../data-types.md) | Разрешены звонки в чате ||
|| **mute**
[`boolean`](../../../data-types.md) | Разрешено выключать уведомления ||
|| **leave**
[`boolean`](../../../data-types.md) | Разрешено выходить из чата ||
|| **leave_owner**
[`boolean`](../../../data-types.md) | Разрешено выходить владельцу чата ||
|| **send**
[`boolean`](../../../data-types.md) | Разрешено отправлять сообщения ||
|| **user_list**
[`boolean`](../../../data-types.md) | Разрешено просматривать список участников ||
|#

### Объект entityLink {#entity-link}

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../../../data-types.md) | Тип канала, для открытых линий значение `LINES` ||
|| **url**
[`string`](../../../data-types.md) | Ссылка на внешний объект канала или пустая строка ||
|| **id**
[`string`](../../../data-types.md) | Внешний идентификатор диалога в канале ||
|#

### Объект permissions {#permissions}

#|
|| **Название**
`тип` | **Описание** ||
|| **manage_users_add**
[`string`](../../../data-types.md) | Право на добавление участников ||
|| **manage_users_delete**
[`string`](../../../data-types.md) | Право на удаление участников ||
|| **manage_ui**
[`string`](../../../data-types.md) | Право на управление интерфейсом чата ||
|| **manage_settings**
[`string`](../../../data-types.md) | Право на управление настройками чата ||
|| **manage_messages**
[`string`](../../../data-types.md) | Право на управление сообщениями ||
|| **can_post**
[`string`](../../../data-types.md) | Право на отправку сообщений ||
|#

### Объект readedListItem {#readed-list}

#|
|| **Название**
`тип` | **Описание** ||
|| **user_id**
[`integer`](../../../data-types.md) | Идентификатор пользователя ||
|| **user_name**
[`string`](../../../data-types.md) | Имя пользователя ||
|| **message_id**
[`integer`](../../../data-types.md) | Идентификатор последнего прочитанного сообщения ||
|| **date**
[`datetime`](../../../data-types.md) | Дата и время прочтения в формате ISO 8601 (RFC3339) или `null` ||
|#

### Объект lastMessageViews {#last-message-views}

#|
|| **Название**
`тип` | **Описание** ||
|| **message_id**
[`integer`](../../../data-types.md) | Идентификатор сообщения, для которого собрана статистика просмотров ||
|| **first_viewers**
[`array`](../../../data-types.md) | Список пользователей, которые первыми просмотрели сообщение [(подробное описание)](#first-viewer-item) ||
|| **count_of_viewers**
[`integer`](../../../data-types.md) | Количество остальных пользователей, просмотревших сообщение ||
|#

### Объект firstViewerItem {#first-viewer-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **user_id**
[`integer`](../../../data-types.md) | Идентификатор пользователя ||
|| **user_name**
[`string`](../../../data-types.md) | Имя пользователя ||
|| **date**
[`datetime`](../../../data-types.md) | Дата и время просмотра в формате ISO 8601 (RFC3339) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_ERROR",
    "error_description": "You do not have access to the specified dialog"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ACCESS_ERROR` | You do not have access to the specified dialog | Не передан ни один из параметров, `DIALOG_ID` передан не в формате `chat<ID>`, чат не найден, не относится к открытой линии или у пользователя нет доступа к нему ||
|| `400` | `IM_NOT_INSTALLED` | Messenger is not installed. | Модуль Веб-мессенджер не установлен ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imopenlines-session-open.md)
- [{#T}](./imopenlines-session-start.md)
- [{#T}](./imopenlines-session-join.md)
- [{#T}](./imopenlines-session-history-get.md)
- [{#T}](./imopenlines-session-intercept.md)
- [{#T}](./imopenlines-session-mode-pin.md)
- [{#T}](./imopenlines-session-mode-pin-all.md)
- [{#T}](./imopenlines-session-mode-unpin-all.md)
- [{#T}](./imopenlines-session-mode-silent.md)
- [{#T}](./imopenlines-session-head-vote.md)
- [{#T}](./imopenlines-message-session-start.md)
- [{#T}](./imopenlines-crm-lead-create.md)
