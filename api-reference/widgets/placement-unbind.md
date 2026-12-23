# Удалить обработчик виджета placement.unbind

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`placement`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор, сотрудник с правом создавать приложения или владелец персонального приложения

Метод `placement.unbind` удаляет зарегистрированный обработчик виджета.

Удалить обработчик могут те же пользователи, что и зарегистрировать его методом [placement.bind](./placement-bind.md):

- администратор Битрикс24 — в любом приложении
- сотрудник с правом *Кому разрешить создавать приложения для всех* — в локальном приложении, к которому у него есть доступ
- владелец персонального приложения — в своем приложении, если у него есть право *Встройки в свои приложения*. По умолчанию право есть у всех пользователей. В коробочной версии администратор ограничивает его в настройках модуля `rest`

{% note info "" %}

Метод работает только в контексте [приложения](../../settings/app-installation/index.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **PLACEMENT**^*^
[`string`](../data-types.md) | Код точки встраивания.

`PLACEMENT` можно получить:
- методом [placement.list](./placement-list.md)
- методом [placement.get](./placement-get.md) в поле `placement` ||
|| **HANDLER**
[`string`](../data-types.md) | URL обработчика виджета.

`HANDLER` можно получить методом [placement.get](./placement-get.md) в поле `handler`.

Если параметр не передан или передан пустым, метод удаляет обработчики указанной точки встраивания, зарегистрированные приложением. Администратор удаляет все такие обработчики, другой пользователь — общие и свои персональные ||
|| **USER_ID**
[`integer`](../data-types.md) | Идентификатор пользователя Битрикс24, для которого был зарегистрирован обработчик.

`USER_ID` можно получить:
- методом [user.get](../user/user-get.md)
- методом [user.current](../user/user-current.md) для текущего пользователя

Если параметр передан, метод удаляет только обработчики указанного пользователя. При значении `0` метод удаляет только общие обработчики, без привязки к пользователю. Другой пользователь может передать только `0` или свой идентификатор. Персональные обработчики бывают только у точки [PAGE_BACKGROUND_WORKER](./universal/background-worker.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

Пример удаления зарегистрированного обработчика виджета, где:
- `PLACEMENT` — код точки встраивания
- `HANDLER` — URL обработчика виджета

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "PLACEMENT": "CRM_LEAD_DETAIL_TAB",
        "HANDLER": "https://www.myapplicationhost.com/placement/",
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/placement.unbind.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PlacementUnbindResult = {
      count: number
    }

    try {
      const response = await $b24.actions.v2.call.make<PlacementUnbindResult>({
        method: 'placement.unbind',
        params: {
          PLACEMENT: 'CRM_LEAD_DETAIL_TAB',
          HANDLER: 'https://www.myapplicationhost.com/placement/',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Unbound handlers count:', result.count)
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
      async function unbindPlacement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.unbind',
            params: {
              PLACEMENT: 'CRM_LEAD_DETAIL_TAB',
              HANDLER: 'https://www.myapplicationhost.com/placement/',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Unbound handlers count:', result.count)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', unbindPlacement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.placement.unbind(
            placement="CRM_LEAD_DETAIL_TAB",
            handler="https://www.myapplicationhost.com/placement/",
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
                'placement.unbind',
                [
                    'PLACEMENT' => 'CRM_LEAD_DETAIL_TAB',
                    'HANDLER' => 'https://www.myapplicationhost.com/placement/',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error unbinding placement: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'placement.unbind',
        {
            PLACEMENT: 'CRM_LEAD_DETAIL_TAB',
            HANDLER: 'https://www.myapplicationhost.com/placement/'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    $result = CRest::call(
        'placement.unbind',
        [
            'PLACEMENT' => 'CRM_LEAD_DETAIL_TAB',
            'HANDLER' => 'https://www.myapplicationhost.com/placement/',
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "placement.unbind", b24.Params{
    	"PLACEMENT": "CRM_LEAD_DETAIL_TAB",
    	"HANDLER":   "https://www.myapplicationhost.com/placement/",
    })
    if err != nil {
    	return fmt.Errorf("placement.unbind: %w", err)
    }

    var item struct {
    	Count int `json:"count"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Count)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "CRM_LEAD_DETAIL_TAB",
        "HANDLER": "https://app.example/placement/"
    });
    let result: Value = client.call_json("placement.unbind", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "count": 1
    },
    "time": {
        "start": 1775058296,
        "finish": 1775058296.998083,
        "duration": 0.9980831146240234,
        "processing": 0,
        "date_start": "2026-04-01T18:44:56+03:00",
        "date_finish": "2026-04-01T18:44:56+03:00",
        "operating_reset_at": 1775058896,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с результатом удаления:

- **count** [`integer`](../data-types.md) — число удаленных обработчиков. В примере выше удален один обработчик с указанным адресом. Без `HANDLER` метод удалит все подходящие обработчики точки, и `count` может быть больше `1`. Если подходящих обработчиков нет, например точка указана с опечаткой, в `result.count` будет `0`, ошибки нет ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **403**

```json
{
    "error": "WRONG_AUTH_TYPE",
    "error_description": "Current authorization type is denied for this method Application context required"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | Вызов метода не из контекста приложения ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет права удалять виджеты приложения или не администратор передал в `USER_ID` другого пользователя ||
|| `400` | `ERROR_ARGUMENT` | Argument 'PLACEMENT' is null or empty | В `PLACEMENT` передана пустая строка ||
|| `400` | `ERROR_ARGUMENT` | The value of an argument 'PLACEMENT' must be of type string | Параметр `PLACEMENT` не передан или передан не строкой ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./placements.md)
- [{#T}](./placement-list.md)
- [{#T}](./placement-bind.md)
- [{#T}](./placement-get.md)
- [{#T}](./ui-interaction/index.md)
