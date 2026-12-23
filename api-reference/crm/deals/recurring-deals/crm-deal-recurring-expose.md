# Создать новую сделку из шаблона crm.deal.recurring.expose

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «чтения» сделки-шаблона и правом «добавления» сделок в воронке шаблона

Метод `crm.deal.recurring.expose` создает новую сделку по шаблону регулярной сделки вне расписания.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Идентификатор настроек повторения `ID`, например `15`. Идентификатор сделки-шаблона `DEAL_ID` сюда не подходит.

Идентификатор можно получить с помощью методов [crm.deal.recurring.list](./crm-deal-recurring-list.md) или [crm.deal.recurring.add](./crm-deal-recurring-add.md) ||
|#

{% note info "" %}

Метод создает сделку и для неактивного шаблона с `ACTIVE = N` и не учитывает ограничения `IS_LIMIT`, `LIMIT_REPEAT` и `LIMIT_DATE`: при `LIMIT_REPEAT = 1` второй вызов тоже создаст сделку. Каждый вызов создает новую сделку, поэтому при повторе после сбоя сначала проверьте `COUNTER_REPEAT` и `LAST_EXECUTION` методом [crm.deal.recurring.get](./crm-deal-recurring-get.md).

Новая сделка попадает на стадию сделки-шаблона, если такая стадия есть в воронке `CATEGORY_ID`, иначе — на первую стадию воронки. Если воронки `CATEGORY_ID` не существует, сделка создается в общей воронке на первой стадии. Если `CATEGORY_ID = null`, сделка создается в воронке сделки-шаблона, а право «добавления» проверяется в общей воронке. Новая сделка получает поля, товары, контакты и наблюдателей сделки-шаблона `DEAL_ID`, воронку `CATEGORY_ID` шаблона и даты `BEGINDATE` и `CLOSEDATE`, рассчитанные от дня создания по смещениям `OFFSET_*` из `PARAMS`. После вызова `COUNTER_REPEAT` увеличивается на 1, а `LAST_EXECUTION` получает текущую дату. Дата следующего запуска по расписанию `NEXT_EXECUTION` не меняется.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.expose
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.expose
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmDealRecurringExposeResult = {
      DEAL_ID: number
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmDealRecurringExposeResult>({
        method: 'crm.deal.recurring.expose',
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
        console.info('Created deal id:', result.DEAL_ID)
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
      async function exposeRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.expose',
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
          console.info('Created deal id:', result.DEAL_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', exposeRecurringDeal)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.expose(bitrix_id=15).response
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
    $id = 15;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.recurring.expose',
                [
                    'id' => $id,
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
        'crm.deal.recurring.expose',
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
        'crm.deal.recurring.expose',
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.expose", b24.Params{
    	"id": 15,
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.expose: %w", err)
    }

    var item struct {
    	DealID b24.ID `json:"DEAL_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.DealID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("crm.deal.recurring.expose", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "DEAL_ID": 7589
    },
    "time": {
        "start": 1797939192.768107,
        "finish": 1797939193.138423,
        "duration": 0.3703160285949707,
        "processing": 0.3445107936859131,
        "date_start": "2026-12-22T14:33:12+03:00",
        "date_finish": "2026-12-22T14:33:13+03:00",
        "operating_reset_at": 1797939780,
        "operating": 0.34424805641174316
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит данные о созданной сделке ||
|| **result.DEAL_ID**
[`integer`](../../../data-types.md) | Идентификатор созданной сделки, например `7589`. Это обычная сделка с `IS_RECURRING = N`, ее можно получить методом [crm.deal.get](../crm-deal-get.md). Не путайте с полем `DEAL_ID` настроек повторения — там хранится идентификатор сделки-шаблона ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "ID is not defined or invalid."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Параметр `id` не передан, равен `0` или не является целым числом ||
|| `400` | Пустое значение | `Recurring is not allowed` | Регулярные сделки недоступны на тарифе Битрикс24 ||
|| `400` | Пустое значение | `Recurring deal is not found.` | Настроек повторения с переданным `id` нет ||
|| `400` | Пустое значение | `Access denied.` | Нет права «чтения» сделки-шаблона или права «добавления» сделок в воронке шаблона ||
|| `400` | Пустое значение | Текст ошибки сохранения сделки, например `Поле "Название" обязательно для заполнения` | Сделку не удалось создать: у сделки-шаблона не заполнены обязательные поля. Заполните их методом [crm.deal.update](../crm-deal-update.md) ||
|| `400` | Пустое значение | Строки, разделенные символом `\n`: сначала текст ошибки, например `Общая ошибка`, затем `Deal #ID has been created, but the recurring schedule was not saved.` | Сделка создана, но расписание повторов не сохранилось. Первые строки — ошибки сохранения на языке портала, последняя — пояснение, где `ID` — идентификатор созданной сделки. Не вызывайте метод повторно, чтобы не создать дубликат: проверьте сделку и настройки повторения шаблона ||
|| `400` | Пустое значение | `Общая ошибка` | Внутренняя ошибка при создании сделки. Текст приходит на языке портала. Если строки `Deal #ID has been created…` в ответе нет, сделка не создана ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](./events/on-crm-deal-recurring-expose.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-expose-rest-v3.md)
