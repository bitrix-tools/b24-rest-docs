# Проверить коды доступа пользователя user.access

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`базовый`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `user.access` проверяет, есть ли у текущего пользователя хотя бы один из кодов доступа, переданных в параметре `ACCESS`.

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **ACCESS**
[`string[]`](../../data-types.md)\|[`string`](../../data-types.md) | Список кодов доступа, которые нужно проверить, например `["D1", "SG1_K"]`. Один код можно передать строкой, например `"D1"`.

Форматы кодов:

- `U<id>` — пользователь, например `U1`
- `G<id>` — группа пользователей, например `G1`. Код `G2` — «Все посетители», с ним метод всегда возвращает `true`
- `AU` — все авторизованные пользователи. При вызове через REST пользователь всегда авторизован, поэтому с `AU` метод всегда возвращает `true`
- `D<id>` — отдел, в котором состоит пользователь, например `D1`
- `DR<id>` — отдел вместе со всеми подотделами, например `DR1`
- `IU<id>` — сотрудник и его руководители: `true`, если текущий пользователь — сотрудник `<id>` или его руководитель
- `SG<id>_A` — владелец группы или проекта, `SG<id>_E` — владелец и модераторы, `SG<id>_K` — все участники, например `SG1_K`

Код `CR` (автор) в Битрикс24 не закрепляется за пользователем, поэтому с ним метод возвращает `false` всем, кроме администратора. Названия кодов получает метод [access.name](../system/access-name.md).

Если параметр не передан, пуст или содержит только несуществующие коды, метод не возвращает ошибку: администратору вернет `true`, остальным — `false` ||
|#

{% note info "" %}

Для администратора Битрикс24 метод всегда возвращает `true`, независимо от переданных кодов доступа. Права администратора проверяет метод [user.admin](./user-admin.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["D1", "SG1_K"]
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/user.access
    ```

- cURL (OAuth)

    ```curl
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "ACCESS": ["D1", "SG1_K"],
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/user.access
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
        method: 'user.access',
        params: {
          ACCESS: ['D1', 'SG1_K'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Has access:', result)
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
      async function checkUserAccess() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'user.access',
            params: {
              ACCESS: ['D1', 'SG1_K'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Has access:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', checkUserAccess)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.user.access(
            access=[
                "D1",
                "SG1_K",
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
                'user.access',
                [
                    'ACCESS' => ["D1", "SG1_K"]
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
        "user.access",
        {
            "ACCESS": ["D1", "SG1_K"]
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'user.access',
        [
            'ACCESS' => ['D1','SG1_K']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "user.access", b24.Params{
    	"ACCESS": []string{"D1", "SG1_K"},
    })
    if err != nil {
    	return fmt.Errorf("user.access: %w", err)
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
    let params = json!({"ACCESS": ["D1", "SG1_K"]});
    let result: Value = client.call_json("user.access", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1722001311.94644,
        "finish": 1722001311.98622,
        "duration": 0.0397801399230957,
        "processing": 0.000041961669921875,
        "date_start": "2024-07-26T13:41:51+00:00",
        "date_finish": "2024-07-26T13:41:51+00:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращается `true`, если текущий пользователь обладает хотя бы одним из перечисленных в параметре `ACCESS` кодов доступа или является администратором Битрикс24, `false` — в противном случае ||
|| **time**
[`time`](../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

Собственных ошибок у метода нет.

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./user-admin.md)
- [{#T}](./profile.md)
- [{#T}](../system/access-name.md)