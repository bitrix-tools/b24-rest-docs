# Пригласить пользователей в группу sonet_group.user.invite

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sonet_group`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом Приглашать в группу или проект. Пригласить конкретного пользователя можно, если это разрешают его настройки приватности. Для администратора эта проверка не применяется

Метод `sonet_group.user.invite` отправляет приглашения пользователям в рабочую группу или проект.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **GROUP_ID***
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта.

Идентификатор можно получить с помощью метода [sonet_group.get](../sonet-group-get.md) ||
|| **USER_ID***
[```integer | integer[]```](../../data-types.md#compound-types) | Идентификатор пользователя или массив идентификаторов пользователей.

Идентификаторы можно получить с помощью метода [user.get](../../user/user-get.md) ||
|| **MESSAGE**
[`string`](../../data-types.md) | Текст приглашения. Если параметр не передан или пуст, используется стандартный текст приглашения с названием группы или проекта ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":69,"USER_ID":1271,"MESSAGE":"Присоединяйтесь к проекту"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sonet_group.user.invite
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"GROUP_ID":69,"USER_ID":1271,"MESSAGE":"Присоединяйтесь к проекту","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sonet_group.user.invite
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number[]>({
        method: 'sonet_group.user.invite',
        params: {
          GROUP_ID: 69,
          USER_ID: 1271,
          MESSAGE: 'Присоединяйтесь к проекту',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Invited user IDs:', result)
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
      async function inviteGroupUser() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sonet_group.user.invite',
            params: {
              GROUP_ID: 69,
              USER_ID: 1271,
              MESSAGE: 'Присоединяйтесь к проекту',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Invited user IDs:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', inviteGroupUser)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sonet_group.user.invite(
            group_id=69,
            user_id=1271,
            message="Присоединяйтесь к проекту",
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
                'sonet_group.user.invite',
                [
                    'GROUP_ID' => 69,
                    'USER_ID' => 1271,
                    'MESSAGE' => 'Присоединяйтесь к проекту'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error inviting user to group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sonet_group.user.invite',
        {
            GROUP_ID: 69,
            USER_ID: 1271,
            MESSAGE: 'Присоединяйтесь к проекту'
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
        'sonet_group.user.invite',
        [
            'GROUP_ID' => 69,
            'USER_ID' => 1271,
            'MESSAGE' => 'Присоединяйтесь к проекту'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sonet_group.user.invite", b24.Params{
    	"GROUP_ID": 69,
    	"USER_ID":  1271,
    	"MESSAGE":  "Присоединяйтесь к проекту",
    })
    if err != nil {
    	return fmt.Errorf("sonet_group.user.invite: %w", err)
    }

    var items []b24.ID
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("получено:", len(items))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "GROUP_ID": 69,
        "USER_ID": 1271,
        "MESSAGE": "Присоединяйтесь к проекту"
    });
    let result: Value = client.call_json("sonet_group.user.invite", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [1271],
    "time": {
        "start": 1773846932,
        "finish": 1773846933.077318,
        "duration": 1.0773179531097412,
        "processing": 0,
        "date_start": "2026-03-18T18:15:32+03:00",
        "date_finish": "2026-03-18T18:15:33+03:00",
        "operating_reset_at": 1773847533,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив идентификаторов пользователей, которые были успешно приглашены. Идентификаторы возвращаются в том виде, в каком переданы в `USER_ID`: числа в JSON-теле — числами, значения из формы или строки запроса — строками.

Пустой массив означает, что не удалось пригласить ни одного из переданных пользователей. Например, пользователь уже состоит в группе или у текущего пользователя нет прав на приглашение ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Wrong user IDs"
}
```

{% include notitle [Обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Wrong group ID` | Не передан `GROUP_ID` или его значение при приведении к целому не больше нуля ||
|| `400` | Пустое значение | `Wrong user IDs` | Не передан `USER_ID`, передано одиночное значение, которое при приведении к целому не больше нуля, или передан пустой массив ||
|| `400` | Пустое значение | `Socialnetwork group not found` | Группа или проект не найдены или недоступны текущему пользователю ||
|| `400` | Пустое значение | `Не установлены обязательные модули: extranet` | Группа — коллаб, модуль `extranet` не установлен, а в `USER_ID` передан пользователь не из числа сотрудников ||
|#

{% include [Системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sonet-group-user-add.md)
- [{#T}](./sonet-group-user-update.md)
- [{#T}](./sonet-group-user-get.md)
- [{#T}](./sonet-group-user-delete.md)
- [{#T}](./sonet-group-user-request.md)
