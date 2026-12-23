# Добавить лог-запись crm.timeline.logmessage.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: `пользователь с правом на изменение элемента CRM, в который добавится запись`

Метод добавляет новую лог-запись таймлайна.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Значения полей (подробное описание приведено [ниже](#parametr-fields)) для добавления новой лог-записи в виде структуры:

```js
fields:
{
    entityTypeId: "значение",
    entityId: "значение",
    title: "значение",
    text: "значение",
    iconCode: "значение",
},
```
 ||
|#

### Параметр fields

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../../../data-types.md) | [Идентификатор типа сущности](../../data-types.md#object_type), в которой будет создана запись ||
|| **entityId***
[`integer`](../../../data-types.md) | Идентификатор элемента сущности, в которой будет создана запись ||
|| **title***
[`string`](../../../data-types.md) | Заголовок записи ||
|| **text***
[`string`](../../../data-types.md) | Текст записи ||
|| **iconCode***
[`string`](../../../data-types.md) | Код иконки.

Список доступных кодов можно получить методом [crm.timeline.icon.list](./icons/crm-timeline-icon-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"entityTypeId":1,"entityId":1,"title":"Test title","text":"Test text message","iconCode":"info"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.timeline.logmessage.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"entityTypeId":1,"entityId":1,"title":"Test title","text":"Test text message","iconCode":"info"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.timeline.logmessage.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type LogMessageAddResult = {
      logMessage: {
        id: number,
        created: ISODate,
        authorId: number,
        title: string,
        text: string,
        iconCode: string,
      },
    }

    try {
      const response = await $b24.actions.v2.call.make<LogMessageAddResult>({
        method: 'crm.timeline.logmessage.add',
        params: {
          fields: {
            entityTypeId: 1,
            entityId: 1,
            title: 'Test title',
            text: 'Test text message',
            iconCode: 'info',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.logMessage.id, result.logMessage.title)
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
      async function addLogMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.timeline.logmessage.add',
            params: {
              fields: {
                entityTypeId: 1,
                entityId: 1,
                title: 'Test title',
                text: 'Test text message',
                iconCode: 'info',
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
          console.info(result.logMessage.id, result.logMessage.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addLogMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.timeline.logmessage.add(
            fields={
                "entityTypeId": 1,
                "entityId": 1,
                "title": "Test title",
                "text": "Test text message",
                "iconCode": "info",
            },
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
                'crm.timeline.logmessage.add',
                [
                    'fields' => [
                        'entityTypeId' => 1,
                        'entityId'     => 1,
                        'title'        => 'Test title',
                        'text'         => 'Test text message',
                        'iconCode'     => 'info',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.timeline.logmessage.add",
        {
            fields: {
                entityTypeId: 1,
                entityId: 1,
                title: "Test title",
                text: "Test text message",
                iconCode: "info",
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.timeline.logmessage.add',
        [
            'fields' => [
                'entityTypeId' => 1,
                'entityId' => 1,
                'title' => 'Test title',
                'text' => 'Test text message',
                'iconCode' => 'info',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.timeline.logmessage.add", b24.Params{
    	"fields": b24.Params{
    		"entityTypeId": 1,
    		"entityId":     1,
    		"title":        "Test title",
    		"text":         "Test text message",
    		"iconCode":     "info",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.timeline.logmessage.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "logMessage".
    raw, ok := b24.Unwrap(res.Result, "logMessage")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа logMessage")
    }

    var item struct {
    	ID       b24.ID `json:"id"`
    	Created  string `json:"created"`
    	AuthorID b24.ID `json:"authorId"`
    	Title    string `json:"title"`
    	Text     string `json:"text"`
    	IconCode string `json:"iconCode"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Created)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "entityTypeId": 1,
            "entityId": 1,
            "title": "Test title",
            "text": "Test text message",
            "iconCode": "info"
        }
    });
    let result: Value = client.call_json("crm.timeline.logmessage.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "logMessage": {
            "id": 1,
            "created": "2024-04-03T10:26:32+02:00",
            "authorId": 1,
            "title": "Test title",
            "text": "Test note",
            "iconCode": "info"
        }
    },
    "time": {
        "start": 1712132792.910734,
        "finish": 1712132793.530359,
        "duration": 0.6196250915527344,
        "processing": 0.032338857650756836,
        "date_start": "2024-04-03T10:26:32+02:00",
        "date_finish": "2024-04-03T10:26:33+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа.

Поле `result` содержит объект [logMessage](#logMessage) ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Объект logMessage {#logMessage}

#|
|| **Название**
`тип` | **Описание**  ||
|| **id** 
[`integer`](../../../data-types.md)| Идентификатор записи таймлайна ||
|| **created** 
[`datetime`](../../../data-types.md)| Дата и время создания ||
|| **authorId** 
[`integer`](../../../data-types.md)| Пользователь, создавший запись ||
|| **title**
[`string`](../../../data-types.md)| Заголовок записи ||
|| **text** 
[`string`](../../../data-types.md)| Содержимое записи ||
|| **iconCode** 
[`string`](../../../data-types.md)| Код иконки ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Доступ запрещен"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `ACCESS_DENIED` | Доступ запрещен ||
|| `OWNER_NOT_FOUND` | Элемента сущности CRM с указанными `entityTypeId` и `entityId` не существует ||
|| `100` | Не переданы обязательные поля ||
|| `0` | Другие ошибки (например, фатальные) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./crm-timeline-logmessage-get.md)
- [{#T}](./crm-timeline-logmessage-list.md)
- [{#T}](./crm-timeline-logmessage-delete.md)