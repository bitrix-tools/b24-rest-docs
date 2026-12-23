# Передать диалог другому оператору или в другую линию imopenlines.operator.transfer

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: участник чата открытой линии или пользователь с правом «Подключение к разговору» на эту линию

Метод `imopenlines.operator.transfer` передает диалог другому оператору или в очередь другой открытой линии.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **CHAT_ID***
[`integer`](../../../data-types.md) | Числовой идентификатор чата открытой линии без префикса `chat`.

Идентификатор можно получить методом [imopenlines.session.open](../sessions/imopenlines-session-open.md) или [imopenlines.dialog.get](../sessions/imopenlines-dialog-get.md) ||
|| **TRANSFER_ID**
[`string`](../../../data-types.md)\|[`integer`](../../../data-types.md) | Универсальный параметр для передачи диалога.

Допустимые форматы: идентификатор сотрудника, например `15`, или строка `queue<ID линии>`, например `queue3`.

Идентификатор пользователя можно получить методами [user.get](../../../user/user-get.md) и [user.search](../../../user/user-search.md), идентификатор линии — методом [imopenlines.config.list.get](../imopenlines-config-list-get.md) ||
|| **USER_ID**
[`integer`](../../../data-types.md) | Идентификатор оператора, которому нужно передать диалог.

Идентификатор пользователя можно получить методами [user.get](../../../user/user-get.md) и [user.search](../../../user/user-search.md) ||
|| **QUEUE_ID**
[`integer`](../../../data-types.md) | Идентификатор линии, в очередь которой нужно передать диалог.

`QUEUE_ID` можно получить методом [imopenlines.config.list.get](../imopenlines-config-list-get.md) из поля `ID` ||
|#

Передайте один из параметров: `TRANSFER_ID`, `USER_ID` или `QUEUE_ID`. Если передать несколько, метод выберет получателя не по порядку в запросе: например, при `USER_ID` и `QUEUE_ID` диалог перейдет сотруднику.

Сотрудник, которому передается диалог, должен быть активным. Передать диалог себе нельзя: чтобы забрать диалог, используйте метод [imopenlines.operator.answer](./imopenlines-operator-answer.md). После передачи пользователь, который вызвал метод, выходит из чата.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":2043,"USER_ID":15}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.operator.transfer
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":2043,"USER_ID":15,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imopenlines.operator.transfer
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'imopenlines.operator.transfer',
        params: {
          CHAT_ID: 2043,
          USER_ID: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Диалог передан:', result)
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
      async function transferOperatorDialog() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.operator.transfer',
            params: {
              CHAT_ID: 2043,
              USER_ID: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Диалог передан:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', transferOperatorDialog)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.operator.transfer(
            chat_id=2043,
            transfer_id=15,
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
                'imopenlines.operator.transfer',
                [
                    'CHAT_ID' => 2043,
                    'USER_ID' => 15,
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
        'imopenlines.operator.transfer',
        {
            CHAT_ID: 2043,
            USER_ID: 15,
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
        'imopenlines.operator.transfer',
        [
            'CHAT_ID' => 2043,
            'USER_ID' => 15,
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
    res, err := client.Core().Call(ctx, "imopenlines.operator.transfer", b24.Params{
    	"CHAT_ID": 2043,
    	"USER_ID": 15,
    })
    if err != nil {
    	return fmt.Errorf("imopenlines.operator.transfer: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"CHAT_ID": 2043, "USER_ID": 15});
    let result: Value = client.call_json("imopenlines.operator.transfer", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773663032,
        "finish": 1773663032.493037,
        "duration": 0.49303698539733887,
        "processing": 0,
        "date_start": "2026-03-16T15:10:32+03:00",
        "date_finish": "2026-03-16T15:10:32+03:00",
        "operating_reset_at": 1773663632,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Возвращает `true`, если диалог успешно передан ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "TRANSFER_ID_EMPTY",
    "error_description": "Queue ID or User ID can't be empty"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `CHAT_ID_EMPTY` | Chat ID can't be empty | Не передан `CHAT_ID` или передано значение меньше `1` ||
|| `400` | `USER_ID_EMPTY` | User ID can't be empty | `USER_ID` или числовой `TRANSFER_ID` не число или меньше `1` ||
|| `400` | `QUEUE_ID_EMPTY` | QUEUE ID can't be empty | `QUEUE_ID` или номер линии в `TRANSFER_ID` вида `queue<ID линии>` не число или меньше `1` ||
|| `400` | `TRANSFER_ID_EMPTY` | Queue ID or User ID can't be empty | Не переданы `TRANSFER_ID`, `USER_ID` и `QUEUE_ID` ||
|| `400` | `OPERATOR_WRONG` | You can not redirect to this operator | Перевести диалог нельзя, если:
- чат не найден или не является чатом открытой линии
- у пользователя нет доступа к диалогу
- в чате нет активного диалога
- получатель — не активный сотрудник, например бот или пользователь экстранета
- линия не найдена или неактивна

Вернуть диалог в очередь его текущей линии можно всегда ||
|| `400` | `SELF_TRANSFER_FAIL` | You can not redirect the dialog to yourself, use imopenlines.operator.answer to take it | В `USER_ID` или `TRANSFER_ID` передан идентификатор пользователя, который вызывает метод ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./imopenlines-operator-answer.md)
- [{#T}](./imopenlines-operator-finish.md)
- [{#T}](./imopenlines-operator-another-finish.md)
- [{#T}](./imopenlines-operator-skip.md)
- [{#T}](./imopenlines-operator-spam.md)
