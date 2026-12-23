# Получить список бейджей crm.activity.badge.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `crm.activity.badge.list` возвращает список бейджей, зарегистрированных в Битрикс24. Каждый элемент списка содержит [поля бейджа](./index.md#badge-fields).

Метод возвращает все бейджи одним ответом: постраничного вывода у него нет, параметр `start` он не принимает. Общее количество бейджей приходит в поле `total`.

Список показывает занятые коды: его смотрят перед вызовом [crm.activity.badge.add](./crm-activity-badge-add.md).

## Параметры метода

Без параметров.

## Примеры кода

{% include [Сноска о примерах](../../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.badge.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.badge.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BadgeListResult = {
      badges: {
        code: string
        // title и value приходят строкой или объектом с переводами
        title: string | Record<string, string>
        value: string | Record<string, string>
        type: string
      }[]
    }

    try {
      // crm.activity.badge.list takes no parameters and returns every badge in one response
      const response = await $b24.actions.v2.call.make<BadgeListResult>({
        method: 'crm.activity.badge.list',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Badges:', result.badges, 'Count:', result.badges.length)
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
      async function loadBadgeList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.activity.badge.list takes no parameters and returns every badge in one response
          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.badge.list',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Badges:', result.badges, 'Count:', result.badges.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', loadBadgeList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.badge.list().response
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
                'crm.activity.badge.list',
                []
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
        "crm.activity.badge.list",
        {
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
        'crm.activity.badge.list',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.activity.badge.list", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.activity.badge.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "badges".
    raw, ok := b24.Unwrap(res.Result, "badges")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа badges")
    }

    var items []struct {
    	Code string `json:"code"`
    	// Title и Value приходят строкой или объектом с переводами
    	Title any    `json:"title"`
    	Value any    `json:"value"`
    	Type  string `json:"type"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Code)
    }
    ```

- Rust

    ```rust
    // REST v1
    let page = client.call("crm.activity.badge.list", &()).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "badges": [
            {
                "code": "missedCall",
                "title": "Статус звонка",
                "value": "Пропущен",
                "type": "failure"
            }
        ]
    },
    "total": 1,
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
[`object`](../../../../../data-types.md) | Корневой элемент ответа с единственным ключом **badges** [(подробное описание)](#badges) ||
|| **total**
[`integer`](../../../../../data-types.md) | Количество бейджей в ответе ||
|| **time**
[`time`](../../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Массив badges {#badges}

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../../../../../data-types.md) | Код бейджа. По нему бейдж указывают в поле `badgeCode` дела, получают методом [crm.activity.badge.get](./crm-activity-badge-get.md) и удаляют методом [crm.activity.badge.delete](./crm-activity-badge-delete.md) ||
|| **title**
[`string`\|`object`](../../../../../data-types.md) | Название бейджа. Строка или объект с переводами, если бейдж добавляли на нескольких языках ||
|| **value**
[`string`\|`object`](../../../../../data-types.md) | Текст внутри значка. Строка или объект с переводами ||
|| **type**
[`string`](../../../../../data-types.md) | [Тип бейджа](./index.md#tip-bejdzha): `success`, `failure`, `warning`, `primary` или `secondary` ||
|#

Если бейджей нет, метод вернет пустой массив и `total` со значением `0`. Порядок элементов в массиве не гарантируется — если нужен определенный порядок, отсортируйте список на своей стороне.

## Обработка ошибок

{% include notitle [обработка ошибок](../../../../../../_includes/error-info.md) %}

{% include [системные ошибки](../../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-activity-badge-add.md)
- [{#T}](./crm-activity-badge-get.md)
- [{#T}](./crm-activity-badge-delete.md)
- [{#T}](./index.md)
- [{#T}](../crm-activity-configurable-add.md)
