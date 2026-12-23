# Добавить бейдж crm.activity.badge.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с административным доступом к разделу CRM

Метод `crm.activity.badge.add` регистрирует бейдж — значок, который появится на карточке элемента в канбане.

Метод только регистрирует бейдж и не привязывает его к элементу CRM. Чтобы значок появился, код бейджа передают в поле `badgeCode` [конфигурируемого дела](../index.md) при вызове [crm.activity.configurable.add](../crm-activity-configurable-add.md) или [crm.activity.configurable.update](../crm-activity-configurable-update.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **code***
[`string`](../../../../../data-types.md) | Код бейджа, например `missedCall`. Не длиннее 30 символов и уникальный ||
|| **title***
[`string`\|`object`](../../../../../data-types.md) | Название бейджа. Строка или объект с переводами, где ключ — код языка ||
|| **value***
[`string`\|`object`](../../../../../data-types.md) | Текст внутри значка, выводится в верхнем регистре. Строка или объект с переводами ||
|| **type***
[`string`](../../../../../data-types.md) | [Тип бейджа](./index.md#tip-bejdzha). Определяет цвет значка: `success`, `failure`, `warning`, `primary` или `secondary` ||
|#

Занятые коды возвращает метод [crm.activity.badge.list](./crm-activity-badge-list.md).

В объекте с переводами ключами могут быть только коды языков, которые знает Битрикс24, например `ru`, `en`, `de`.

## Примеры кода

{% include [Сноска о примерах](../../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"code":"missedCall","title":"Статус звонка","value":"Пропущен","type":"failure"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.badge.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"code":"missedCall","title":"Статус звонка","value":"Пропущен","type":"failure","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.badge.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BadgeAddResult = {
      badge: {
        code: string
        // title и value приходят строкой или объектом с переводами
        title: string | Record<string, string>
        value: string | Record<string, string>
        type: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BadgeAddResult>({
        method: 'crm.activity.badge.add',
        params: {
          code: 'missedCall',
          title: 'Статус звонка',
          value: 'Пропущен',
          type: 'failure',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.badge)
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
      async function addActivityBadge() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.badge.add',
            params: {
              code: 'missedCall',
              title: 'Статус звонка',
              value: 'Пропущен',
              type: 'failure',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.badge)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addActivityBadge)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.badge.add(
            code="missedCall",
            title="Статус звонка",
            value="Пропущен",
            type="failure",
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
                'crm.activity.badge.add',
                [
                    'code'  => 'missedCall',
                    'title' => 'Статус звонка',
                    'value' => 'Пропущен',
                    'type'  => 'failure'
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
        "crm.activity.badge.add",
        {
            code: 'missedCall',
            title: 'Статус звонка',
            value: 'Пропущен',
            type: 'failure'
        }, result => {
            if (result.error())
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
        'crm.activity.badge.add',
        [
            'code' => 'missedCall',
            'title' => 'Статус звонка',
            'value' => 'Пропущен',
            'type' => 'failure'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.activity.badge.add", b24.Params{
    	"code":  "missedCall",
    	"title": "Статус звонка",
    	"value": "Пропущен",
    	"type":  "failure",
    })
    if err != nil {
    	return fmt.Errorf("crm.activity.badge.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "badge".
    raw, ok := b24.Unwrap(res.Result, "badge")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа badge")
    }

    var item struct {
    	Code string `json:"code"`
    	// Title и Value приходят строкой или объектом с переводами
    	Title any    `json:"title"`
    	Value any    `json:"value"`
    	Type  string `json:"type"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Code, item.Title)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "code": "missedCall",
        "title": "Статус звонка",
        "value": "Пропущен",
        "type": "failure"
    });
    let result: Value = client.call_json("crm.activity.badge.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "badge": {
            "code": "missedCall",
            "title": "Статус звонка",
            "value": "Пропущен",
            "type": "failure"
        }
    },
    "time": {
        "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../../../data-types.md) | Корневой элемент ответа с единственным ключом **badge** [(подробное описание)](#badge) ||
|| **time**
[`time`](../../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект badge {#badge}

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../../../../../data-types.md) | Код бейджа. Его передают в поле `badgeCode` конфигурируемого дела ||
|| **title**
[`string`\|`object`](../../../../../data-types.md) | Название бейджа в том виде, в котором его передали ||
|| **value**
[`string`\|`object`](../../../../../data-types.md) | Текст внутри значка ||
|| **type**
[`string`](../../../../../data-types.md) | [Тип бейджа](./index.md#tip-bejdzha) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "BX_INVALID_VALUE",
    "error_description": "Code must be unique"
}
```

{% include notitle [обработка ошибок](../../../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `ACCESS_DENIED` | Недостаточно прав: метод доступен только пользователю с административным доступом к разделу CRM ||
|| `100` | Не передан обязательный параметр. Его имя приходит в описании ошибки, например `Could not find value for parameter {title}` ||
|| `REQUIRED_ARG_MISSING` | Поле `title` или `value` пустое либо передано не строкой и не объектом ||
|| `WRONG_TYPE_VALUE` | Значение поля `type` не входит в список допустимых ||
|| `BX_INVALID_VALUE` | Бейдж с таким кодом уже зарегистрирован: `Code must be unique` ||
|| `0` | Общий код ошибки валидации. Причину называет `error_description`: `The length of the code field must not exceed 30 characters` — код длиннее 30 символов, `` Language `X` was not found `` — в объекте с переводами указан неизвестный код языка ||
|#

{% include [системные ошибки](../../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-activity-badge-get.md)
- [{#T}](./crm-activity-badge-list.md)
- [{#T}](./crm-activity-badge-delete.md)
- [{#T}](./index.md)
- [{#T}](../crm-activity-configurable-add.md)
