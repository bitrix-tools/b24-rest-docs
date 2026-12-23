# Изменить порядок отдела humanresources.node.changeorder

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Редактирование отделов» или «Редактирование команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.changeorder` передвигает отдел или команду среди соседних отделов и команд того же родителя. Родитель не меняется: к другому родителю отдел или команду переносит метод [humanresources.node.move](./humanresources-node-move.md).

Методы [humanresources.node.list](./humanresources-node-list.md) и [humanresources.node.children](./humanresources-node-children.md) возвращают отделы и команды в этом порядке.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор отдела или команды, положительное число.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **direction***
[`integer`](../../data-types.md) | Направление, в котором нужно передвинуть отдел или команду.

Возможные значения:

- `-1` — выше, ближе к началу списка
- `1` — ниже, ближе к концу списка ||
|| **count***
[`integer`](../../data-types.md) | На сколько позиций передвинуть, от `1` до `2147483647`.

Если позиций в этом направлении меньше, отдел или команда встанет первым или последним в списке. Если отдел или команда уже первые или последние, метод вернет `true` и порядок не изменит ||
|#

Другие параметры метод не принимает: например, `parentId` вызывает ошибку `Only id, direction and count are allowed.`

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.changeorder`

{% endnote %}

Примеры передвигают отдел `44` на одну позицию выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":44,"direction":-1,"count":1}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.changeorder
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"id":44,"direction":-1,"count":1}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.changeorder
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeChangeOrderResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeChangeOrderResult>({
        method: 'humanresources.node.changeorder',
        params: {
          id: 44,
          direction: -1,
          count: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Order changed:', result.result)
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
      async function changeNodeOrder() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.changeorder',
            params: {
              id: 44,
              direction: -1,
              count: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Order changed:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', changeNodeOrder)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `call_method` токена клиента с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.changeorder"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 44,
                "direction": -1,
                "count": 1,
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
                'humanresources.node.changeorder',
                [
                    'id' => 44,
                    'direction' => -1,
                    'count' => 1,
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error changing node order: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.changeorder',
        {
            id: 44,
            direction: -1,
            count: 1
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.changeorder',
        [
            'id' => 44,
            'direction' => -1,
            'count' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.changeorder", b24.Params{
    	"id":        44,
    	"direction": -1,
    	"count":     1,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.changeorder: %w", err)
    }

    var changed struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &changed); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(changed.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 44, "direction": -1, "count": 1});
    let result: Value = client.call_json("humanresources.node.changeorder", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797330021,
        "finish": 1797330021.512664,
        "duration": 0.5126638412475586,
        "processing": 0.4583420753479004,
        "date_start": "2026-12-15T13:20:21+03:00",
        "date_finish": "2026-12-15T13:20:21+03:00",
        "operating_reset_at": 1797330621,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа.

Содержит объект с ключом `result` и значением `true`, если запрос выполнен, в том числе когда порядок не изменился ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `44` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В части ошибок в ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id`
`direction`
`count` | Обязательное поле `#FIELD#` не указано | Добавьте указанное поле в тело запроса ||
|| `id` | В поле `id` требуется тип данных `positive integer` для такого запроса | Передайте идентификатор положительным целым числом ||
|| `direction` | В поле `direction` требуется тип данных `-1 or 1` для такого запроса | Передайте `-1` или `1` ||
|| `count` | В поле `count` требуется тип данных `integer from 1 to 2147483647` для такого запроса | Передайте целое число от `1` до `2147483647` ||
|| `-` | Only id, direction and count are allowed. | Уберите из запроса другие параметры ||
|| `ROOT_NODE_ORDER_FORBIDDEN` | The root node cannot be reordered. | Корневой отдел структуры передвинуть нельзя ||
|| `NODE_ORDER_FAILED` | Could not change the node order. | Порядок не изменен. Повторите запрос позже ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права редактировать отдел или команду ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте scope `humanresources` ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `#ID#` не найдена | Отдела или команды с таким `id` нет. Проверьте идентификатор методом [humanresources.node.list](./humanresources-node-list.md) ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-move.md)
- [{#T}](./humanresources-node-children.md)
- [{#T}](./index.md)
