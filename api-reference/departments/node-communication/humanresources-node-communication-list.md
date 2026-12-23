# Получить коммуникации отдела humanresources.node.communication.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр отделов» или «Просмотр команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.communication.list` возвращает чаты, каналы и коллабы, связанные с отделом или командой.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор отдела или команды.

Идентификатор можно получить методом [humanresources.node.list](../node/humanresources-node-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{user_id}/{токен_вебхука}/humanresources.node.communication.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.communication.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.communication.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CommunicationItem = {
      avatar: string | null
      color?: string
      dialogId: string
      hasAccess: boolean
      id: number
      isExtranet?: boolean
      originalNodeId: number | null
      subtitle: string
      title: string
      type: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeCommunicationListResult = {
      channels: CommunicationItem[]
      channelsNoAccess: number
      chats: CommunicationItem[]
      chatsNoAccess: number
      collabs: CommunicationItem[]
      collabsNoAccess: number
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeCommunicationListResult>({
        method: 'humanresources.node.communication.list',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(
          'Channels:', result.channels,
          'Chats:', result.chats,
          'Collabs:', result.collabs
        )
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function fetchNodeCommunications() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.communication.list',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(
            'Channels:', result.channels,
            'Chats:', result.chats,
            'Collabs:', result.collabs
          )
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchNodeCommunications)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.communication.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.communication.list',
                [
                    'id' => 15,
                ],
                ApiVersion::v3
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

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.communication.list',
        {
            id: 15
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.communication.list',
        [
            'id' => 15,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.communication.list", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.communication.list: %w", err)
    }

    type communication struct {
    	ID             int    `json:"id"`
    	DialogID       string `json:"dialogId"`
    	Title          string `json:"title"`
    	Type           string `json:"type"`
    	OriginalNodeID *int   `json:"originalNodeId"`
    }

    var item struct {
    	Chats            []communication `json:"chats"`
    	Channels         []communication `json:"channels"`
    	Collabs          []communication `json:"collabs"`
    	ChatsNoAccess    int             `json:"chatsNoAccess"`
    	ChannelsNoAccess int             `json:"channelsNoAccess"`
    	CollabsNoAccess  int             `json:"collabsNoAccess"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, c := range append(append(item.Chats, item.Channels...), item.Collabs...) {
    	fmt.Println(c.Type, c.ID, c.DialogID, c.Title)
    }
    fmt.Println(item.ChatsNoAccess, item.ChannelsNoAccess, item.CollabsNoAccess)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 15});
    let result: Value = client.call_json("humanresources.node.communication.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "channels": [
            {
                "avatar": "",
                "color": "#8474c8",
                "dialogId": "chat21",
                "hasAccess": true,
                "id": 21,
                "isExtranet": false,
                "originalNodeId": null,
                "subtitle": "Закрытый канал",
                "title": "Канал отдела",
                "type": "CHANNEL"
            }
        ],
        "channelsNoAccess": 0,
        "chats": [
            {
                "avatar": "",
                "color": "#1eb4aa",
                "dialogId": "chat22",
                "hasAccess": true,
                "id": 22,
                "isExtranet": false,
                "originalNodeId": null,
                "subtitle": "Закрытый чат",
                "title": "Чат отдела",
                "type": "CHAT"
            }
        ],
        "chatsNoAccess": 0,
        "collabs": [
            {
                "avatar": null,
                "dialogId": "chat23",
                "hasAccess": true,
                "id": 23,
                "originalNodeId": null,
                "subtitle": "Коллаба",
                "title": "Коллаба отдела",
                "type": "COLLAB"
            }
        ],
        "collabsNoAccess": 0
    },
    "time": {
        "start": 1780407000,
        "finish": 1780407000.104211,
        "duration": 0.10421109199523926,
        "processing": 0.08111310005187988,
        "date_start": "2026-06-02T16:30:00+03:00",
        "date_finish": "2026-06-02T16:30:00+03:00",
        "operating_reset_at": 1780407600,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **chats[]**
[`array`](../../data-types.md) | Массив чатов, связанных с отделом или командой [(подробное описание)](#communication) ||
|| **chatsNoAccess**
[`integer`](../../data-types.md) | Количество связанных чатов, недоступных текущему пользователю ||
|| **channels[]**
[`array`](../../data-types.md) | Массив каналов, связанных с отделом или командой [(подробное описание)](#communication) ||
|| **channelsNoAccess**
[`integer`](../../data-types.md) | Количество связанных каналов, недоступных текущему пользователю ||
|| **collabs[]**
[`array`](../../data-types.md) | Массив коллабов, связанных с отделом или командой [(подробное описание)](#communication) ||
|| **collabsNoAccess**
[`integer`](../../data-types.md) | Количество связанных коллабов, недоступных текущему пользователю ||
|#

Если модуль чатов недоступен, метод возвращает только пустые массивы `chats`, `channels` и `collabs` без полей `chatsNoAccess`, `channelsNoAccess` и `collabsNoAccess`.

#### Объект коммуникации {#communication}

Элементы массивов `chats`, `channels` и `collabs` содержат только коммуникации, доступные текущему пользователю, поэтому поле `hasAccess` в них всегда равно `true`. Количество недоступных коммуникаций возвращается в полях `chatsNoAccess`, `channelsNoAccess` и `collabsNoAccess`.

#|
|| **Название**
`тип` | **Описание** ||
|| **avatar**
[`string`](../../data-types.md) | Ссылка на аватар коммуникации. Если аватара нет, для чатов и каналов возвращается пустая строка, для коллабов — `null` ||
|| **color**
[`string`](../../data-types.md) | Цвет коммуникации. Поле возвращается для чатов и каналов ||
|| **dialogId**
[`string`](../../data-types.md) | Идентификатор диалога ||
|| **hasAccess**
[`boolean`](../../data-types.md) | Признак доступа текущего пользователя к коммуникации. В ответе метода всегда `true`, потому что недоступные коммуникации в массивы не попадают ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор коммуникации ||
|| **isExtranet**
[`boolean`](../../data-types.md) | Признак экстранет-коммуникации. Поле возвращается для чатов и каналов ||
|| **originalNodeId**
[`integer`](../../data-types.md) | Идентификатор отдела или команды, к которым коммуникация привязана напрямую, если она унаследована от другого отдела или команды. Если коммуникация привязана к запрошенному отделу или команде напрямую, возвращается `null` ||
|| **subtitle**
[`string`](../../data-types.md) | Подзаголовок коммуникации ||
|| **title**
[`string`](../../data-types.md) | Название коммуникации ||
|| **type**
[`string`](../../data-types.md) | Тип коммуникации.

Возможные значения:

- `CHAT` — чат
- `CHANNEL` — канал
- `COLLAB` — коллаб ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Parameter \"id\" is required.",
                "field": "MISSING_ID"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

Ошибки проверяются в таком порядке: обязательный параметр, существование отдела или команды, права пользователя.

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_ID` | Parameter "id" is required. | Передайте идентификатор отдела или команды в `id` ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999` не найдена | Отдела или команды с идентификатором из `id` нет. Укажите существующий идентификатор ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте право «Просмотр отделов» или «Просмотр команд» ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-communication-edit.md)
- [{#T}](./index.md)
