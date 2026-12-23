# Удалить настройку шаблона регулярной сделки crm.deal.recurring.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «удаления» сделки-шаблона

Метод `crm.deal.recurring.delete` удаляет настройки повторения шаблона регулярной сделки.

{% note warning "" %}

В текущей реализации метод всегда возвращает ошибку. Для существующих настроек он отвечает `Deleting is impossible. Connected recurring deal exists.`, потому что сделка-шаблон `DEAL_ID` существует, а без нее настроек уже нет. Чтобы удалить шаблон, удалите сделку-шаблон методом [crm.deal.delete](../crm-deal-delete.md): настройки повторения удаляются вместе с ней, и после этого [crm.deal.recurring.get](./crm-deal-recurring-get.md) возвращает `Recurring deal is not found.` Исходная сделка `BASED_ID` и сделки, уже созданные по шаблону, при этом не удаляются.

Чтобы остановить создание сделок и сохранить шаблон, передайте `ACTIVE = N` в метод [crm.deal.recurring.update](./crm-deal-recurring-update.md) без полей `PARAMS`, `IS_LIMIT`, `LIMIT_REPEAT`, `LIMIT_DATE` и `START_DATE`.

Примеры кода ниже показывают формат вызова, а ответ на него — ошибка из раздела «Обработка ошибок».

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Идентификатор настроек повторения `ID`, например `15`.

Идентификатор можно получить с помощью методов [crm.deal.recurring.list](./crm-deal-recurring-list.md) или [crm.deal.recurring.add](./crm-deal-recurring-add.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.delete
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
        method: 'crm.deal.recurring.delete',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Method response:', result)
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
      async function deleteRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.delete',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Method response:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteRecurringDeal)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.delete(bitrix_id=15).response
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
                'crm.deal.recurring.delete',
                [
                    'id' => 15,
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
        'crm.deal.recurring.delete',
        {
            id: 15
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.info(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.delete',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.recurring.delete", b24.Params{
    	"id": 15,
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.delete: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("ответ метода:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("crm.deal.recurring.delete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Такой ответ предусмотрен кодом метода, но в текущей реализации метод его не возвращает: реальный ответ на вызов с существующим `id` — ошибка `Deleting is impossible. Connected recurring deal exists.`, ее пример приведен ниже.

```json
{
    "result": true,
    "time": {
        "start": 1772759802,
        "finish": 1772759802.471347,
        "duration": 0.4713470935821533,
        "processing": 0.10933709144592285,
        "date_start": "2026-03-06T04:16:42+03:00",
        "date_finish": "2026-03-06T04:16:42+03:00",
        "operating_reset_at": 1772760402,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа. Для успешного удаления возвращается `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Deleting is impossible. Connected recurring deal exists."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Параметр `id` не передан, равен `0` или не является целым числом ||
|| `400` | Пустое значение | `Recurring is not allowed` | Регулярные сделки недоступны на тарифе Битрикс24 ||
|| `400` | Пустое значение | `Recurring deal is not found.` | Настроек повторения с переданным `id` нет, например их уже удалили вместе со сделкой-шаблоном ||
|| `400` | Пустое значение | `Access denied.` | Нет права «удаления» сделки-шаблона. Право проверяется раньше связи со сделкой-шаблоном, поэтому без него на существующий `id` приходит эта ошибка, а не `Deleting is impossible. Connected recurring deal exists.` ||
|| `400` | Пустое значение | `Deleting is impossible. Connected recurring deal exists.` | Ответ на вызов с существующим `id`: сделка-шаблон `DEAL_ID` существует. Удалите ее методом [crm.deal.delete](../crm-deal-delete.md) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](../crm-deal-delete.md)
- [{#T}](./events/on-crm-deal-recurring-delete.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-delete-rest-v3.md)
