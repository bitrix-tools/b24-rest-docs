# Изменить коммуникации отдела humanresources.node.communication.edit

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на управление коммуникацией нужного типа: «Управление чатами отдела», «Управление каналами отдела», «Управление коллабами отдела» или такое же право для команды

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.communication.edit` привязывает, отвязывает или создает чат, канал или коллаб для отдела или команды.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **nodeId***
[`integer`](../../data-types.md) | Идентификатор отдела или команды.

Идентификатор можно получить методом [humanresources.node.list](../node/humanresources-node-list.md) ||
|| **communicationType***
[`string`](../../data-types.md) | Тип коммуникации.

Возможные значения:

- `CHAT` — чат
- `CHANNEL` — канал
- `COLLAB` — коллаб

Значение принимается в любом регистре, например `chat` ||
|| **createDefault**
[`boolean`](../../data-types.md) | Создает коммуникацию по умолчанию для отдела или команды. Участниками становятся руководители отдела или команды. Если руководителя нет, коммуникация не создается

Возможные значения:

- `true` — создать коммуникацию по умолчанию
- `false` — не создавать коммуникацию по умолчанию

По умолчанию — `false` ||
|| **ids**
[`array`](../../data-types.md) | Массив числовых идентификаторов коммуникаций, которые нужно привязать, например `[22]`. По умолчанию — `[]`.

Идентификаторы чатов и каналов можно получить методом [im.recent.list](../../chats/im-recent-list.md), а идентификаторы коллабов — методом [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md) ||
|| **removeIds**
[`array`](../../data-types.md) | Массив числовых идентификаторов коммуникаций, которые нужно отвязать, например `[18]`. По умолчанию — `[]`.

Идентификаторы связанных коммуникаций можно получить методом [humanresources.node.communication.list](./humanresources-node-communication-list.md) ||
|| **withChildren**
[`boolean`](../../data-types.md) | Применяет изменение к дочерним отделам и командам.

Возможные значения:

- `true` — применить изменение к дочерним отделам и командам
- `false` — применить изменение только к отделу или команде из параметра `nodeId`

По умолчанию — `false` ||
|#

{% note warning "" %}

Метод не проверяет, что коммуникации из `ids` привязались. Несуществующие идентификаторы, коммуникации без доступа у текущего пользователя и коммуникации другого типа, например чат при `communicationType` = `CHANNEL`, пропускаются без ошибки, а метод возвращает `success: true`. Проверьте результат методом [humanresources.node.communication.list](./humanresources-node-communication-list.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{user_id}/{токен_вебхука}/humanresources.node.communication.edit`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"communicationType":"CHAT","ids":[22],"removeIds":[18],"createDefault":false,"withChildren":false}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.communication.edit
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"communicationType":"CHAT","ids":[22],"removeIds":[18],"createDefault":false,"withChildren":false,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.communication.edit
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeCommunicationEditResult = {
      success: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeCommunicationEditResult>({
        method: 'humanresources.node.communication.edit',
        params: {
          nodeId: 15,
          communicationType: 'CHAT',
          ids: [22],
          removeIds: [18],
          createDefault: false,
          withChildren: false,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Communication edited successfully:', result.success)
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
      async function editNodeCommunication() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.communication.edit',
            params: {
              nodeId: 15,
              communicationType: 'CHAT',
              ids: [22],
              removeIds: [18],
              createDefault: false,
              withChildren: false,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Communication edited successfully:', result.success)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', editNodeCommunication)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.communication.edit"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "nodeId": 15,
                "communicationType": "CHAT",
                "ids": [22],
                "removeIds": [18],
                "createDefault": False,
                "withChildren": False,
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
                'humanresources.node.communication.edit',
                [
                    'nodeId' => 15,
                    'communicationType' => 'CHAT',
                    'ids' => [22],
                    'removeIds' => [18],
                    'createDefault' => false,
                    'withChildren' => false,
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
        'humanresources.node.communication.edit',
        {
            nodeId: 15,
            communicationType: 'CHAT',
            ids: [22],
            removeIds: [18],
            createDefault: false,
            withChildren: false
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
        'humanresources.node.communication.edit',
        [
            'nodeId' => 15,
            'communicationType' => 'CHAT',
            'ids' => [22],
            'removeIds' => [18],
            'createDefault' => false,
            'withChildren' => false,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.communication.edit", b24.Params{
    	"nodeId":            15,
    	"communicationType": "CHAT",
    	"ids":               []int{22},
    	"removeIds":         []int{18},
    	"createDefault":     false,
    	"withChildren":      false,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.communication.edit: %w", err)
    }

    var item struct {
    	Success bool `json:"success"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Success)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "nodeId": 15,
        "communicationType": "CHAT",
        "ids": [22],
        "removeIds": [18],
        "createDefault": false,
        "withChildren": false
    });
    let result: Value = client.call_json("humanresources.node.communication.edit", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "success": true
    },
    "time": {
        "start": 1780407100,
        "finish": 1780407100.186404,
        "duration": 0.18640398979187012,
        "processing": 0.1328411102294922,
        "date_start": "2026-06-02T16:31:40+03:00",
        "date_finish": "2026-06-02T16:31:40+03:00",
        "operating_reset_at": 1780407700,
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
|| **success**
[`boolean`](../../data-types.md) | Значение `true`, если запрос обработан. Не подтверждает, что все коммуникации из `ids` привязаны ||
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
                "message": "Parameter \"communicationType\" is required.",
                "field": "MISSING_COMMUNICATIONTYPE"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

Ошибки проверяются в таком порядке: обязательные параметры, существование отдела или команды, права пользователя.

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `MISSING_NODEID` | Parameter "nodeId" is required. | Передайте идентификатор отдела или команды в `nodeId` ||
|| `MISSING_COMMUNICATIONTYPE` | Parameter "communicationType" is required. | Передайте тип коммуникации в `communicationType` ||
|| `INVALID_COMMUNICATIONTYPE` | Invalid "communicationType" value. Allowed: CHAT, CHANNEL, COLLAB. | Передайте в `communicationType` одно из значений `CHAT`, `CHANNEL`, `COLLAB` ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999` не найдена | Отдела или команды с идентификатором из `nodeId` нет. Укажите существующий идентификатор ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте право на управление коммуникацией нужного типа, например «Управление чатами отдела» или «Управление коллабами команды» ||
|#

#### Внутренняя ошибка при неверном формате ids

Если в `ids` или `removeIds` передать строку вместо массива или нечисловые значения, например `["abc"]`, метод возвращает HTTP-статус **500** и ошибку `INTERNAL_SERVER_ERROR` с текстом `Internal server error`. Передавайте массив чисел.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-communication-list.md)
- [{#T}](./index.md)
