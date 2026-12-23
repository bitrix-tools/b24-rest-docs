# Получить настройки пользователей voximplant.user.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`telephony`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом Настройки пользователя — Изменение

Метод `voximplant.user.get` возвращает настройки пользователей.

Метод работает только в контексте приложения. Вызов метода требует [подтверждения администратора](../../../scopes/confirmation.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **USER_ID***
[```integer | integer[]```](../../../data-types.md#compound-types) | Идентификатор пользователя или массив идентификаторов пользователей.

Идентификаторы пользователей, к которым нет доступа по праву Настройки пользователя — Изменение, исключаются из запроса без ошибки. Ошибка `ACCESS_DENIED` возникает, только если исключены все идентификаторы. Для несуществующих пользователей записи в ответе не возвращаются, ошибки при этом нет.

Получить идентификатор можно методом [user.get](../../../user/user-get.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":[1269, 1271],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/voximplant.user.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each user settings entry returned in result[]
    type VoximplantUserResult = {
      ID: string
      DEFAULT_LINE: string | null
      PHONE_ENABLED: string
      SIP_SERVER: string
      SIP_LOGIN: string
      SIP_PASSWORD: string | null
      INNER_NUMBER: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<VoximplantUserResult[]>({
        method: 'voximplant.user.get',
        params: {
          USER_ID: [1269, 1271],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('User settings count:', result.length, result)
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
      async function getUserSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'voximplant.user.get',
            params: {
              USER_ID: [1269, 1271],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('User settings count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getUserSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.voximplant.user.get(
            user_id=[
                1269,
                1271,
            ],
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
                'voximplant.user.get',
                [
                    'USER_ID' => [1269, 1271],
                ]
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

    ```js
    BX24.callMethod(
        'voximplant.user.get',
        {
            USER_ID: [1269, 1271]
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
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
        'voximplant.user.get',
        [
            'USER_ID' => [1269, 1271],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "voximplant.user.get", b24.Params{
    	"USER_ID": []int{1269, 1271},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("voximplant.user.get: %w", err)
    }

    var items []struct {
    	ID           b24.ID  `json:"ID"`
    	DefaultLine  *string `json:"DEFAULT_LINE"`
    	PhoneEnabled string  `json:"PHONE_ENABLED"`
    	SipServer    string  `json:"SIP_SERVER"`
    	SipLogin     string  `json:"SIP_LOGIN"`
    	SipPassword  *string `json:"SIP_PASSWORD"`
    	InnerNumber  *string `json:"INNER_NUMBER"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.PhoneEnabled)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"USER_ID": [1269, 1271]});
    let result: Value = client.call_json("voximplant.user.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
        "ID": "1269",
        "DEFAULT_LINE": null,
        "PHONE_ENABLED": "Y",
        "SIP_SERVER": "ip.b24-6059-1584795982.bitrixphone.com",
        "SIP_LOGIN": "phone1269",
        "SIP_PASSWORD": "28fec473a88a",
        "INNER_NUMBER": null
        },
        {
        "ID": "1271",
        "DEFAULT_LINE": null,
        "PHONE_ENABLED": "Y",
        "SIP_SERVER": "ip.b24-6059-158475982.bitrixphone.com",
        "SIP_LOGIN": "phone1271",
        "SIP_PASSWORD": null,
        "INNER_NUMBER": null
        }
    ],
    "time": {
        "start": 1773667386,
        "finish": 1773667386.23801,
        "duration": 0.23800992965698242,
        "processing": 0,
        "date_start": "2026-03-16T16:23:06+03:00",
        "date_finish": "2026-03-16T16:23:06+03:00",
        "operating_reset_at": 1773667986,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../../../data-types.md) | Массив настроек пользователей [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../../data-types.md) | Идентификатор пользователя ||
|| **DEFAULT_LINE**
[`string`](../../../data-types.md) | Исходящая линия пользователя. Обычно это идентификатор линии в формате ключей [voximplant.line.get](../lines/voximplant-line-get.md) или `LINK_BASE_NUMBER`.

Метод возвращает значение в том виде, в каком оно сохранено в настройках пользователя, поэтому у старых настроек здесь может быть текст, например `Номер по умолчанию`. `null`, если линия не выбрана ||
|| **PHONE_ENABLED**
[`string`](../../../data-types.md) | Признак наличия SIP-аппарата.

Возможные значения:

- `Y` — SIP-аппарат у пользователя активирован
- `N` — SIP-аппарат у пользователя не активирован ||
|| **SIP_SERVER**
[`string`](../../../data-types.md) | Адрес сервера для подключения SIP-аппарата ||
|| **SIP_LOGIN**
[`string`](../../../data-types.md) | Логин для подключения SIP-аппарата ||
|| **SIP_PASSWORD**
[`string`](../../../data-types.md) | Пароль для подключения SIP-аппарата. `null`, если пароль не задан ||
|| **INNER_NUMBER**
[`string`](../../../data-types.md) | Внутренний номер пользователя. Может быть `null` ||
|#

## Обработка ошибок

HTTP-статус: **401**

```json
{
    "error": "METHOD_CONFIRM_WAITING",
    "error_description": "Waiting for confirmation"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Parameter USER_ID is not set` | Не указан обязательный параметр `USER_ID` ||
|| `401` | `METHOD_CONFIRM_WAITING` | `Waiting for confirmation` | Ожидается подтверждение администратора Битрикс24 на вызов метода ||
|| `403` | `METHOD_CONFIRM_DENIED` | `Method call denied` | Администратор запретил вызов метода для текущего токена ||
|| `403` | `ACCESS_DENIED` | `Access denied! You have no permission to query selected users` | Недостаточно прав для получения настроек пользователей ||
|| `403` | `ACCESS_DENIED` | `Access denied! Application context required` | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./voximplant-user-activate-phone.md)
- [{#T}](./voximplant-user-deactivate-phone.md)
- [{#T}](../../../scopes/confirmation.md)
