# Получить идентификатор чата im.chat.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.chat.get` получает идентификатор чата.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY_TYPE***
[`string`](../data-types.md) | Тип объекта для связи чата с внешним контекстом. Передается строкой. Обязателен, если не передан `DIALOG_ID`.

Основные значения:
- `VIDEOCONF` — чат видеоконференции
- `AI_ASSISTANT_PRIVATE` — приватный чат с AI-ассистентом
- `LINES` — чат открытой линии со стороны оператора
- `LIVECHAT` — чат открытой линии со стороны клиента
- `ANNOUNCEMENT` — чат объявлений
- `CALENDAR` — чат, связанный с событием календаря
- `MAIL` — чат, связанный с почтовой перепиской
- `CRM` — системный чат «для обсуждения» CRM-элемента. Метод не вернет идентификаторы других чатов, связанных с элементом CRM
- `SONET_GROUP` — системный чат группы или проекта
- `TASKS_TASK` — чат задачи в [новой карточке задач](../tasks/tasks-new.md)
- `TASKS` — системный чат задачи в старой карточке задач
- `CALL` — чат, связанный со звонком
||
|| **ENTITY_ID***
[`string`](../data-types.md) | Идентификатор объекта в рамках `ENTITY_TYPE`. Обязателен, если не передан `DIALOG_ID`.

Передается строкой. Формат зависит от выбранного `ENTITY_TYPE`.

Поддерживаемые форматы для распространенных типов. Части значения разделяет вертикальная черта:
- `CRM` — тип элемента CRM, например `DEAL`, и его идентификатор. Для смарт-процессов тип — `DYNAMIC_<entityTypeId>`
- `LINES` — код коннектора, идентификатор открытой линии, идентификаторы чата и пользователя во внешнем мессенджере
- `LIVECHAT` — идентификатор открытой линии и идентификатор посетителя
- `TASKS`, `TASKS_TASK` — идентификатор задачи, например `8293`
- `CALENDAR` — идентификатор события календаря
- `SONET_GROUP` — идентификатор группы
- `MAIL` — идентификатор письма в модуле «Почта». Битрикс24 создает по письму один чат
- `CALL` — номер телефона из звонка или `UNIFY_CALL_CHAT`, если в настройках телефонии звонки собираются в один чат. У каждого сотрудника свой чат с этим номером. Метод вернет первый найденный
- `VIDEOCONF`, `AI_ASSISTANT_PRIVATE`, `ANNOUNCEMENT` — метод не найдет такие чаты: Битрикс24 создает их без `ENTITY_ID`. Найдется только чат, которому `ENTITY_ID` задали при создании через [im.chat.add](./im-chat-add.md)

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
|| **DIALOG_ID**
[`string`](../data-types.md) | Идентификатор диалога: `chatXXX` для чата, `sgXXX` для чата группы или проекта или идентификатор пользователя для личного диалога. Если параметр передан, метод не учитывает `ENTITY_TYPE` и `ENTITY_ID` и возвращает данные чата, как метод [im.dialog.get](./im-dialog-get.md) ||
|#

## Особенности поиска чатов групп и проектов

Метод рассчитан на поиск по уникальной паре `ENTITY_TYPE` и `ENTITY_ID`. Если в Битрикс24 есть несколько чатов с одинаковой парой значений, метод вернет один из найденных чатов.

Чтобы получить идентификатор штатного чата группы или проекта, передайте `ENTITY_TYPE` со значением `SONET_GROUP` и `ENTITY_ID` со значением идентификатора группы.

Если для группы создан дубль системного чата через [im.chat.add](./im-chat-add.md), этот метод может вернуть штатный чат, а [im.dialog.get](./im-dialog-get.md) с `DIALOG_ID=sg<идентификатор группы>` — другой чат.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.chat.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.chat.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ImChatGetResult = {
      ID: number
    } | null

    try {
      const response = await $b24.actions.v2.call.make<ImChatGetResult>({
        method: 'im.chat.get',
        params: {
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
        // result is null when the chat is not found
        console.info('Chat ID:', result ? result.ID : 'not found')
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
      async function getChatId() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.chat.get',
            params: {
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
          // result is null when the chat is not found
          console.info('Chat ID:', result ? result.ID : 'not found')
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getChatId)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.chat.get(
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
                'im.chat.get',
                [
                    'ENTITY_TYPE' => 'CRM',
                    'ENTITY_ID' => 'DEAL|1663',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'CHAT_ID: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.chat.get',
        {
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
        'im.chat.get',
        [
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
    res, err := client.Core().Call(ctx, "im.chat.get", b24.Params{
    	"ENTITY_TYPE": "CRM",
    	"ENTITY_ID":   "DEAL|1663",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.chat.get: %w", err)
    }

    // result is null when the chat is not found
    if string(res.Result) == "null" {
    	fmt.Println("chat not found")
    	return nil
    }

    var item struct {
    	ID b24.ID `json:"ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ENTITY_TYPE": "CRM", "ENTITY_ID": "DEAL|1663"});
    let result: Value = client.call_json("im.chat.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": 1437
    },
    "time": {
        "start": 1772028217,
        "finish": 1772028217.949613,
        "duration": 0.949613094329834,
        "processing": 0,
        "date_start": "2026-02-25T17:03:37+03:00",
        "date_finish": "2026-02-25T17:03:37+03:00",
        "operating_reset_at": 1772028817,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) \| `null` | При поиске по `ENTITY_TYPE` и `ENTITY_ID` — объект с одним полем `ID` [`integer`](../data-types.md), идентификатором чата. Если передан `DIALOG_ID` — объект с данными чата, как у метода [im.dialog.get](./im-dialog-get.md): идентификатор чата в нем — в поле `id`.

При поиске по `ENTITY_TYPE` и `ENTITY_ID` метод вернет `null`:
- если чат не найден
- не указаны обязательные параметры
- параметры заполнены неверно
||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "DIALOG_ID_EMPTY",
    "error_description": "Dialog ID can't be empty"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | В `DIALOG_ID` передано значение неверного формата. Только при поиске по `DIALOG_ID` ||
|| `403` | `ACCESS_ERROR` | You do not have access to the specified dialog | Нет доступа к диалогу `DIALOG_ID` или такого диалога нет. Только при поиске по `DIALOG_ID` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-chat-add.md)
- [{#T}](./im-dialog-get.md)
- [{#T}](./chat-update/index.md)
- [{#T}](./im-recent-get.md)
- [{#T}](./im-recent-list.md)
