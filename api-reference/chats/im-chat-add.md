# Создать чат im.chat.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.chat.add` создает новый чат.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

Обязательных параметров у метода нет: без параметров он создает закрытый чат с автоматическим названием, где текущий пользователь — единственный участник и владелец.

#|
|| **Название**
`тип` | **Описание** ||
|| **USERS**
[`array`](../data-types.md) | Массив идентификаторов пользователей, которых нужно добавить в чат.

Создатель чата добавляется в чат автоматически в роли владельца ||
|| **TYPE**
[`string`](../data-types.md) | Тип чата:
- `OPEN` — открытый чат
- `CHAT` — закрытый чат

По умолчанию создается закрытый чат `CHAT` ||
|| **TITLE**
[`string`](../data-types.md) | Название чата.

Если не передать параметр, название сформируется автоматически по шаблону `#COLOR# чат №#NUMBER#` или `Чат с #USERS_NAMES#` ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Описание чата ||
|| **COLOR**
[`string`](../data-types.md) | Цвет чата. Возможные значения:
- `RED` — красный
- `GREEN` — зеленый
- `MINT` — мятный
- `LIGHT_BLUE` — светло-синий
- `DARK_BLUE` — темно-синий
- `PURPLE` — фиолетовый
- `AQUA` — аквамариновый
- `PINK` — розовый
- `LIME` — лаймовый
- `BROWN` — коричневый
- `AZURE` — лазурный
- `KHAKI` — хаки
- `SAND` — песочный
- `MARENGO` — маренго
- `GRAY` — серый
- `GRAPHITE` — графитовый

Если параметр не передан или значения нет в списке, цвет Битрикс24 выберет сам ||
|| **MESSAGE**
[`string`](../data-types.md) | Первое сообщение в чате ||
|| **AVATAR**
[`string`](../data-types.md) | Аватар чата в формате строки base64.

Максимальный размер изображения — 5000х5000.

{% note tip "Частые кейсы и сценарии" %}

- [Как загрузить файлы](../files/how-to-upload-files.md)

{% endnote %}

||
|| **ENTITY_TYPE**
[`string`](../data-types.md) | Тип объекта для связи чата с внешним контекстом.

Возможные значения:
- `VIDEOCONF` — чат видеоконференции
- `AI_ASSISTANT_PRIVATE` — приватный чат с AI-ассистентом. Если передать это значение, метод создаст не приватный, а групповой чат
- `LINES` — чат открытой линии со стороны оператора
- `LIVECHAT` — чат открытой линии со стороны клиента
- `ANNOUNCEMENT` — чат объявлений
- `CALENDAR` — чат, связанный с событием календаря
- `MAIL` — чат, связанный с почтовой перепиской
- `CRM` — чат, связанный с CRM-элементом
- `SONET_GROUP` — системный чат группы или проекта. Не используйте это значение для создания дополнительного чата внутри существующей группы
- `TASKS` — чат, связанный с задачей
- `CALL` — чат, связанный со звонком

||
|| **ENTITY_ID**
[`string`](../data-types.md) | Идентификатор объекта в рамках `ENTITY_TYPE`.

Передается строкой. Формат зависит от выбранного `ENTITY_TYPE`.

Поддерживаемые форматы для распространенных типов. Части значения разделяет вертикальная черта:
- `CRM` — тип элемента CRM, например `DEAL`, и его идентификатор. Для смарт-процессов тип — `DYNAMIC_<entityTypeId>`
- `LINES` — код коннектора, идентификатор открытой линии, идентификаторы чата и пользователя во внешнем мессенджере
- `LIVECHAT` — идентификатор открытой линии и идентификатор посетителя
- `TASKS` — идентификатор задачи, например `8293`
- `CALENDAR` — идентификатор события календаря
- `SONET_GROUP` — идентификатор группы. Пара `ENTITY_TYPE` со значением `SONET_GROUP` и `ENTITY_ID` со значением идентификатора группы должна указывать только на штатный чат этой группы

Примеры значений для `CRM`, `LINES` и `LIVECHAT`:

```text
LEAD|13
DEAL|1663
CONTACT|25
COMPANY|7
DYNAMIC_<entityTypeId>|<itemId>
telegrambot|2|209607941|744
<lineId>|<userId>
```

Для остальных `ENTITY_TYPE` формат определяется модулем или интеграцией.
||
|| **COPILOT_MAIN_ROLE**
[`string`](../data-types.md) | Код основной роли для BitrixGPT.

Возможные значения:
- `copilot_assistant` — универсальная роль по умолчанию
- любой код доступной роли BitrixGPT из библиотеки AI ||
|#

## Особенности работы с чатами групп и проектов

Для системного чата группы или проекта используется пара параметров:

```json
{
    "ENTITY_TYPE": "SONET_GROUP",
    "ENTITY_ID": "133"
}
```

В `ENTITY_TYPE` передается строковое значение `SONET_GROUP`. В `ENTITY_ID` передается идентификатор группы или проекта.

Если нужен дополнительный чат внутри существующей группы или проекта, не передавайте эту пару. Вызов с ней может создать второй системный чат с той же привязкой.

Дубль системного чата может нарушить работу чатов задач в этой группе:

- [tasks.task.add](../tasks/tasks-task-add.md) создает задачу без `chatId` и может вернуть ошибку `ERROR_UNKNOWN_ADD_TASK_ERROR: There was an error while saving task chat`
- [tasks.task.update](../tasks/tasks-task-update.md) и [tasks.task.delete](../tasks/tasks-task-delete.md) для такой задачи могут вернуть ошибку `0: There was an error while creating new task chat`

Чаты с привязкой `SONET_GROUP` используются как штатные чаты групп и проектов. Их нельзя переименовать, удалить, покинуть или перепривязать стандартными методами управления чатами.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"USERS":[103, 547],"TYPE":"CHAT","TITLE":"Чат по сделке","DESCRIPTION":"Здесь обсуждаем сделку","COLOR":"PINK","MESSAGE":"Добро пожаловать в чат сделки","ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.chat.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"USERS":[103, 547],"TYPE":"CHAT","TITLE":"Чат по сделке","DESCRIPTION":"Здесь обсуждаем сделку","COLOR":"PINK","MESSAGE":"Добро пожаловать в чат сделки","ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.chat.add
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
        method: 'im.chat.add',
        params: {
          USERS: [103, 547],
          TYPE: 'CHAT',
          TITLE: 'Chat about deal',
          DESCRIPTION: 'Discuss the deal here',
          COLOR: 'PINK',
          MESSAGE: 'Welcome to the deal chat',
          ENTITY_TYPE: 'CRM',
          ENTITY_ID: 'DEAL|1663',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created chat ID:', result)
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
      async function createChat() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.chat.add',
            params: {
              USERS: [103, 547],
              TYPE: 'CHAT',
              TITLE: 'Chat about deal',
              DESCRIPTION: 'Discuss the deal here',
              COLOR: 'PINK',
              MESSAGE: 'Welcome to the deal chat',
              ENTITY_TYPE: 'CRM',
              ENTITY_ID: 'DEAL|1663',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created chat ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createChat)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.chat.add(
            users=[
                103,
                547,
            ],
            type="CHAT",
            title="Чат по сделке",
            description="Здесь обсуждаем сделку",
            color="PINK",
            message="Добро пожаловать в чат сделки",
            entity_type="CRM",
            entity_id="DEAL|1663",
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
                'im.chat.add',
                [
                    'USERS' => [103, 547],
                    'TYPE' => 'CHAT',
                    'TITLE' => 'Чат по сделке',
                    'DESCRIPTION' => 'Здесь обсуждаем сделку',
                    'COLOR' => 'PINK',
                    'MESSAGE' => 'Добро пожаловать в чат сделки',
                    'ENTITY_TYPE' => 'CRM',
                    'ENTITY_ID' => 'DEAL|1663',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'CHAT_ID: ' . $result;
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.chat.add',
        {
            USERS: [103, 547],
            TYPE: 'CHAT',
            TITLE: 'Чат по сделке',
            DESCRIPTION: 'Здесь обсуждаем сделку',
            COLOR: 'PINK',
            MESSAGE: 'Добро пожаловать в чат сделки',
            ENTITY_TYPE: 'CRM',
            ENTITY_ID: 'DEAL|1663',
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
        'im.chat.add',
        [
            'USERS' => [103, 547],
            'TYPE' => 'CHAT',
            'TITLE' => 'Чат по сделке',
            'DESCRIPTION' => 'Здесь обсуждаем сделку',
            'COLOR' => 'PINK',
            'MESSAGE' => 'Добро пожаловать в чат сделки',
            'ENTITY_TYPE' => 'CRM',
            'ENTITY_ID' => 'DEAL|1663',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.chat.add", b24.Params{
    	"USERS":       []int{103, 547},
    	"TYPE":        "CHAT",
    	"TITLE":       "Чат по сделке",
    	"DESCRIPTION": "Здесь обсуждаем сделку",
    	"COLOR":       "PINK",
    	"MESSAGE":     "Добро пожаловать в чат сделки",
    	"ENTITY_TYPE": "CRM",
    	"ENTITY_ID":   "DEAL|1663",
    })
    if err != nil {
    	return fmt.Errorf("im.chat.add: %w", err)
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
        "USERS": [103, 547],
        "TYPE": "CHAT",
        "TITLE": "Чат по сделке",
        "DESCRIPTION": "Здесь обсуждаем сделку",
        "COLOR": "PINK",
        "MESSAGE": "Добро пожаловать в чат сделки",
        "ENTITY_TYPE": "CRM",
        "ENTITY_ID": "DEAL|1663"
    });
    let result: Value = client.call_json("im.chat.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 1417,
    "time": {
        "start": 1772009915,
        "finish": 1772009915.872788,
        "duration": 0.8727879524230957,
        "processing": 0,
        "date_start": "2026-02-25T11:58:35+03:00",
        "date_finish": "2026-02-25T11:58:35+03:00",
        "operating_reset_at": 1772010515,
        "operating": 0.20950984954833984
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../data-types.md) | Идентификатор созданного чата ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "INVALID_FORMAT",
    "error_description": "Parameter USERS has wrong type"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `INVALID_FORMAT` | Parameter USERS has wrong type | Элемент `USERS` — не число и не строка, например объект ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-chat-get.md)
- [{#T}](./im-dialog-get.md)
- [{#T}](./im-recent-get.md)
- [{#T}](./im-recent-list.md)
