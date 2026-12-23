# Активировать триггер crm.automation.trigger

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом на изменение целевого объекта `target`

Метод `crm.automation.trigger` запускает webhook-триггер автоматизации CRM для объекта. Триггер «Отследить входящий вебхук» настраивают в автоматизации CRM, и Битрикс24 выдает для него готовый URL вида

```bash
https://mydomain.bitrix24.com/rest/1/not_var{{PASSWORD}}/crm.automation.trigger/?target=DEAL_not_var{{ID}}&code=nwly5
```

Обращение к этому URL из внешнего источника передает вызов в автоматизацию CRM. Если подходящий триггер сработает, объект CRM перейдет на стадию, к которой он привязан.

URL работает через [локальный входящий вебхук](../../../local-integrations/local-webhooks.md), который Битрикс24 создает для триггера.

Метод можно вызывать через входящий вебхук и из [локальных](../../../local-integrations/local-apps.md) и [тиражных](../../../market/index.md) приложений. Собственные триггеры приложения, зарегистрированные методом [crm.automation.trigger.add](./triggers/crm-automation-trigger-add.md), запускают методом [crm.automation.trigger.execute](./triggers/crm-automation-trigger-execute.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **target***
[`string`](../../data-types.md) | Целевой объект для автоматизации в виде [`TYPENAME_ID`](../data-types.md#object_type), например `LEAD_25` или `DEAL_57`. Для элемента смарт-процесса — `DYNAMIC_<entityTypeId>_<ID>`, например `DYNAMIC_174_1` ||
|| **code**
[`string`](../../data-types.md) | Символьный код триггера, настроенного в автоматизации CRM на конкретную стадию или статус. Значение берут из параметра `code` в URL триггера в его настройках. Триггер с заданным кодом подходит для вызова только при совпадении `code`. Триггер без кода подходит при любом значении `code` и без него ||
|#

{% note info %}

В редких случаях для указанного в `target` объекта может быть обнаружено несколько триггеров. Так происходит, если:

- не передать в запрос `code` и в Битрикс24 есть старые триггеры, которым не выдан `code`
- передать `code`, который окажется одинаковым для нескольких триггеров
- передать `code`, когда кроме триггера с этим `code` для объекта настроен триггер без кода

В таком случае сработает первый подходящий триггер в порядке стадий, если его условия выполнены и переход на его стадию разрешен.

На срабатывание триггера влияют также его «Условия» и опция «Разрешить переходить на предыдущий статус».

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"target":"DEAL_57","code":"c5u4m"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automation.trigger
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"target":"DEAL_57","code":"c5u4m","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.automation.trigger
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
        method: 'crm.automation.trigger',
        params: {
          target: 'DEAL_57',
          code: 'c5u4m',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Request accepted:', result)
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
      async function triggerAutomation() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.automation.trigger',
            params: {
              target: 'DEAL_57',
              code: 'c5u4m',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Request accepted:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', triggerAutomation)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.automation.trigger(
            target="DEAL_57",
            code="c5u4m",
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
                'crm.automation.trigger',
                [
                    'target' => 'DEAL_57',
                    'code'   => 'c5u4m',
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
        "crm.automation.trigger",
        {
            target: 'DEAL_57',
            code: 'c5u4m',
        },
        function(result) 
        {
            if(result.error())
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
        'crm.automation.trigger',
        [
            'target' => 'DEAL_57',
            'code' => 'c5u4m'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.automation.trigger", b24.Params{
    	"target": "DEAL_57",
    	"code":   "c5u4m",
    })
    if err != nil {
    	return fmt.Errorf("crm.automation.trigger: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("запрос принят:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"target": "DEAL_57", "code": "c5u4m"});
    let result: Value = client.call_json("crm.automation.trigger", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start":1718809827.810153,
        "finish":1718809828.541046,
        "duration":0.7308928966522217,
        "processing":0.09834408760070801,
        "date_start":"2024-06-19T15:10:27+00:00",
        "date_finish":"2024-06-19T15:10:28+00:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true` — запрос принят. Значение не подтверждает, что объект сменил стадию: `true` приходит, например, если триггера с таким `code` или объекта с таким `ID` нет. Проверить переход можно по полю стадии объекта, например методом [crm.<тип>.get](../rest-v3/items/crm-entity-get-rest-v3.md) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"",
    "error_description":"Target is not set."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Target is not set. | Не передали обязательный параметр `target` ||
|| `400` | Пустое значение | Incorrect target format. | В `target` нет разделителя `_` между типом и идентификатором. Нужен формат `TYPENAME_ID` ||
|| `400` | Пустое значение | Target is not found. | В `target` передали неизвестный тип `TYPENAME` или идентификатор, который после преобразования в целое число равен нулю, например `DEAL_abc` или `DEAL_0` ||
|| `403` | `ACCESS_DENIED` | Access denied! There is no permissions to update the entity. | У пользователя нет права на изменение объекта из `target` ||
|| `400` | Пустое значение | Access denied. | У пользователя нет доступа к CRM ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./triggers/index.md)
- [{#T}](../rest-v3/items/crm-entity-get-rest-v3.md)