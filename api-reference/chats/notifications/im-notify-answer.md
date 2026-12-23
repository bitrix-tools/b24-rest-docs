# Ответить на уведомление с быстрым ответом im.notify.answer

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.notify.answer` отправляет текстовый быстрый ответ на уведомление текущего пользователя.

{% note info "" %}

Ответ обрабатывает модуль, который отправил уведомление. Уведомления с быстрым ответом создают модули Битрикс24, методы [im.notify.personal.add](./im-notify-personal-add.md) и [im.notify.system.add](./im-notify-system-add.md) такие уведомления не создают

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **NOTIFY_ID***
[`integer`](../../data-types.md) | Идентификатор уведомления, которое поддерживает быстрый ответ. Получить идентификатор можно методом [im.notify.get](./im-notify-get.md).

Вместо `NOTIFY_ID` можно передать параметр `ID`. Если переданы оба, метод использует `ID` ||
|| **ANSWER_TEXT***
[`string`](../../data-types.md) | Текст быстрого ответа.

Метод добавляет в начало ответа упоминание автора уведомления, если автор — пользователь ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"NOTIFY_ID":270,"ANSWER_TEXT":"Приму участие"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.notify.answer
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"NOTIFY_ID":270,"ANSWER_TEXT":"Приму участие","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.notify.answer
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NotifyAnswerResult = {
      result_message: string[] | false
    }

    try {
      const response = await $b24.actions.v2.call.make<NotifyAnswerResult>({
        method: 'im.notify.answer',
        params: {
          NOTIFY_ID: 270,
          ANSWER_TEXT: 'Приму участие',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.result_message)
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
      async function notifyAnswer() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.notify.answer',
            params: {
              NOTIFY_ID: 270,
              ANSWER_TEXT: 'Приму участие',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.result_message)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', notifyAnswer)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.notify.answer(
            notify_id=270,
            answer_text="Приму участие",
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
        $response = $b24Service->core->call(
            'im.notify.answer',
            [
                'NOTIFY_ID' => 270,
                'ANSWER_TEXT' => 'Приму участие',
            ]
        );

        $result = $response->getResponseData()->getResult();

        print_r($result);
    } catch (Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.notify.answer',
        {
            NOTIFY_ID: 270,
            ANSWER_TEXT: 'Приму участие',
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
        'im.notify.answer',
        [
            'NOTIFY_ID' => 270,
            'ANSWER_TEXT' => 'Приму участие',
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        var_dump($result['result']);
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.notify.answer", b24.Params{
    	"NOTIFY_ID":   270,
    	"ANSWER_TEXT": "Приму участие",
    })
    if err != nil {
    	return fmt.Errorf("im.notify.answer: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "result_message".
    raw, ok := b24.Unwrap(res.Result, "result_message")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа result_message")
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"NOTIFY_ID": 270, "ANSWER_TEXT": "Приму участие"});
    let result: Value = client.call_json("im.notify.answer", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result_message": [
            "Ваш ответ успешно отправлен."
        ]
    },
    "time": {
        "start": 1794317469,
        "finish": 1794317469.716437,
        "duration": 0.7164371013641357,
        "processing": 0,
        "date_start": "2026-11-10T16:31:09+03:00",
        "date_finish": "2026-11-10T16:31:09+03:00",
        "operating_reset_at": 1794318060,
        "operating": 0
    }
}
```

Если уведомление не найдено среди уведомлений текущего пользователя, метод возвращает HTTP-статус **200** и `false` в поле `result_message`:

```json
{
    "result": {
        "result_message": false
    },
    "time": {
        "start": 1794317474,
        "finish": 1794317474.076111,
        "duration": 0.0761110782623291,
        "processing": 0,
        "date_start": "2026-11-10T16:31:14+03:00",
        "date_finish": "2026-11-10T16:31:14+03:00",
        "operating_reset_at": 1794318060,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с результатом отправки ответа [(подробное описание)](#result-object) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **result_message**
[`array`](../../data-types.md)
[`boolean`](../../data-types.md) | Результат отправки ответа:
- массив строк — сообщения модуля, который обработал ответ. Если модуль не вернул сообщение, массив содержит текст `Ваш ответ успешно отправлен.`
- `false` — уведомление с указанным идентификатором не найдено среди уведомлений текущего пользователя или `ANSWER_TEXT` состоит только из пробелов ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ANSWER_TEXT_ERROR",
    "error_description": "ANSWER_TEXT can't be empty"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ID_ERROR` | Notification ID can't be empty | Параметры `NOTIFY_ID` и `ID` не переданы или значение меньше или равно `0` ||
|| `400` | `ANSWER_TEXT_ERROR` | ANSWER_TEXT can't be empty | Параметр `ANSWER_TEXT` не передан или пустой ||
|#

{% include [Системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-notify.md)
- [{#T}](./im-notify-personal-add.md)
- [{#T}](./im-notify-system-add.md)
- [{#T}](./im-notify-get.md)
- [{#T}](./im-notify-schema-get.md)
- [{#T}](./im-notify-read-list.md)
- [{#T}](./im-notify-read.md)
- [{#T}](./im-notify-read-all.md)
- [{#T}](./im-notify-confirm.md)
- [{#T}](./im-notify-delete.md)
- [{#T}](./im-notify-history-search.md)
