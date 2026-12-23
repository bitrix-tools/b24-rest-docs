# Получить ревизии API imbot.v2.Revision.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imbot`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `imbot.v2.Revision.get` возвращает номера ревизий REST API и клиентских протоколов мессенджера. Ревизия — номер версии: чем он больше, тем новее API. По ней видно, какие методы и возможности поддерживает конкретный Битрикс24.

## Зачем нужен метод

Облачный и коробочный Битрикс24 могут иметь разные ревизии API. Облако обновляется автоматически. Коробка может отставать, тогда новых методов и полей в ней нет.

Проверяйте ревизию перед тем, как использовать новый метод или поле. Так бот обойдется без них, если в этом Битрикс24 их еще нет.

Сам метод появился в ревизии 33. Если имя метода указано верно, а вместо ответа пришла ошибка `ERROR_METHOD_NOT_FOUND`, ревизия Битрикс24 ниже 33.

## Параметры метода

Без параметров. Метод не требует `botId` и `botToken`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Revision.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Revision.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RevisionGetResult = {
      rest: number
      web: number
      mobile: number
      desktop: number
    }

    try {
      const response = await $b24.actions.v2.call.make<RevisionGetResult>({
        method: 'imbot.v2.Revision.get',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('REST revision:', result.rest)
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
      async function getRevision() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Revision.get',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('REST revision:', result.rest)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRevision)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.revision.get().response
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
            ->call('imbot.v2.Revision.get');

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: ' . print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: ' . $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.Revision.get',
        {},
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

    $result = CRest::call('imbot.v2.Revision.get');

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'REST revision: ' . $result['result']['rest'];
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imbot.v2.Revision.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imbot.v2.Revision.get: %w", err)
    }

    var item struct {
    	Rest    int `json:"rest"`
    	Web     int `json:"web"`
    	Mobile  int `json:"mobile"`
    	Desktop int `json:"desktop"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Rest, item.Web)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("imbot.v2.Revision.get", &()).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "rest": 35,
        "web": 131,
        "mobile": 34,
        "desktop": 6
    },
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T09:00:00+03:00",
        "date_finish": "2024-10-11T09:00:00+03:00"
    }
}
```

## Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Номера ревизий API и клиентских протоколов [(подробное описание)](#revision-object) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

### Поля объекта Revision {#revision-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **rest**
[`integer`](../../../data-types.md) | Ревизия серверного REST API. По ней проверяйте, доступны ли метод или поле ||
|| **web**
[`integer`](../../../data-types.md) | Ревизия протокола веб-клиента мессенджера ||
|| **mobile**
[`integer`](../../../data-types.md) | Ревизия протокола мобильного клиента ||
|| **desktop**
[`integer`](../../../data-types.md) | Ревизия протокола десктопного приложения ||
|#

## Проверка совместимости перед вызовом

Типичный сценарий — сверить ревизию перед использованием метода или поля, которое появилось в одной из следующих ревизий. Например, сменить `botToken` методом [imbot.v2.Bot.update](./bots/bot-update.md) можно с ревизии 35:

```js
let restRevision = 0;

try {
    const response = await $b24.actions.v2.call.make({
        method: 'imbot.v2.Revision.get',
        params: {}
    });
    restRevision = response.getData().result.rest;
} catch (error) {
    // метода еще нет — ревизия ниже 33, остальные ошибки обрабатываем как обычно
    if (error.code !== 'ERROR_METHOD_NOT_FOUND') {
        throw error;
    }
}

if (restRevision >= 35) {
    // смена токена поддерживается
    await $b24.actions.v2.call.make({
        method: 'imbot.v2.Bot.update',
        params: {
            botId: 456,
            botToken: 'my_bot_token',
            fields: { botToken: 'new_bot_token' }
        }
    });
} else {
    // на этом Битрикс24 бот продолжает работать с прежним токеном
}
```

Номер ревизии, начиная с которой доступно конкретное изменение, указан в [Журнале изменений API imbot.v2](../change-log.md).

## Обработка ошибок

HTTP-статус: **401**

```json
{
    "error": "NO_AUTH_FOUND",
    "error_description": "Wrong authorization data"
}
```

У метода нет собственных кодов ошибок — возможны только системные ошибки REST API.

{% include notitle [Обработка ошибок](../../../../_includes/error-info.md) %}

{% include [Системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [Журнал изменений API imbot.v2](../change-log.md)
- [{#T}](../index.md)
- [{#T}](./bots/bot-register.md)
- [{#T}](./bots/bot-update.md)
