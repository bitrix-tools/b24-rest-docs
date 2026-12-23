# Получить настройки шаблона регулярной сделки по id crm.deal.recurring.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «чтения» сделки-шаблона

Метод `crm.deal.recurring.get` возвращает настройки повторения шаблона регулярной сделки по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Идентификатор настроек повторения `ID`, например `15`. Идентификатор сделки-шаблона `DEAL_ID` сюда не подходит.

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
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmDealRecurring = {
      ID: string
      DEAL_ID: string
      BASED_ID: string | null
      ACTIVE: string
      CATEGORY_ID: string | null
      IS_LIMIT: string
      COUNTER_REPEAT: string | null
      LIMIT_REPEAT: string | null
      LIMIT_DATE: ISODate | ''
      START_DATE: ISODate | ''
      NEXT_EXECUTION: ISODate | ''
      LAST_EXECUTION: ISODate | ''
      PARAMS: Record<string, string | number | null>
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmDealRecurring>({
        method: 'crm.deal.recurring.get',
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
        console.info('Recurring template:', result.ID, result.ACTIVE)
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
      async function getRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.get',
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
          console.info('Recurring template:', result.ID, result.ACTIVE)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecurringDeal)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.get(bitrix_id=15).response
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
                'crm.deal.recurring.get',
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
        'crm.deal.recurring.get',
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
        'crm.deal.recurring.get',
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.get", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.get: %w", err)
    }

    var item struct {
    	ID            b24.ID `json:"ID"`
    	DealID        b24.ID `json:"DEAL_ID"`
    	BasedID       string `json:"BASED_ID"`
    	Active        string `json:"ACTIVE"`
    	CategoryID    string `json:"CATEGORY_ID"`
    	IsLimit       string `json:"IS_LIMIT"`
    	NextExecution string `json:"NEXT_EXECUTION"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.DealID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("crm.deal.recurring.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "15",
        "DEAL_ID": "7575",
        "BASED_ID": "7571",
        "ACTIVE": "Y",
        "CATEGORY_ID": "2",
        "IS_LIMIT": "D",
        "COUNTER_REPEAT": "10",
        "LIMIT_REPEAT": null,
        "LIMIT_DATE": "2027-03-05T03:00:00+03:00",
        "START_DATE": "2026-04-05T03:00:00+03:00",
        "NEXT_EXECUTION": "2027-01-05T00:00:00+03:00",
        "LAST_EXECUTION": "2026-12-22T00:00:00+03:00",
        "PARAMS": {
            "MODE": "multiple",
            "SINGLE_BEFORE_START_DATE_TYPE": null,
            "SINGLE_BEFORE_START_DATE_VALUE": 0,
            "MULTIPLE_TYPE": "month",
            "MULTIPLE_INTERVAL": 1,
            "OFFSET_BEGINDATE_TYPE": "day",
            "OFFSET_BEGINDATE_VALUE": 1,
            "OFFSET_CLOSEDATE_TYPE": "month",
            "OFFSET_CLOSEDATE_VALUE": 2
        }
    },
    "time": {
        "start": 1797939291.005387,
        "finish": 1797939292.193278,
        "duration": 1.1878910064697266,
        "processing": 1.1647801399230957,
        "date_start": "2026-12-22T14:34:51+03:00",
        "date_finish": "2026-12-22T14:34:52+03:00",
        "operating_reset_at": 1797939840,
        "operating": 1.164543867111206
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`recurring_deal`](#recurring-deal) | Корневой элемент ответа. Содержит поля настройки шаблона регулярной сделки. Числовые поля, кроме полей `PARAMS`, приходят строками, например `"ID": "15"` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип recurring_deal {#recurring-deal}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор настроек повторения, например `15`. Передается в параметр `id` методов [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) и [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) ||
|| **DEAL_ID**
[`integer`](../../../data-types.md) | Идентификатор сделки-шаблона, например `7575`. Из нее копируются поля, товары и клиенты новых сделок. Передается в параметр `id` методов [crm.deal.get](../crm-deal-get.md) и [crm.deal.update](../crm-deal-update.md) ||
|| **BASED_ID**
[`integer`](../../../data-types.md) | Идентификатор исходной сделки, из которой сделали шаблон, например `7571`. `null`, если настройки привязали к готовой сделке-шаблону ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Флаг активности шаблона. Возможные значения:
- `Y` — активен, сделки создаются по расписанию
- `N` — неактивен ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Идентификатор воронки для создаваемых сделок. `null`, если воронка не задана: тогда сделки создаются в воронке сделки-шаблона ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Тип ограничения на создание сделок. Возможные значения:
- `N` — без ограничений
- `D` — до даты `LIMIT_DATE`
- `T` — не больше `LIMIT_REPEAT` сделок ||
|| **COUNTER_REPEAT**
[`integer`](../../../data-types.md) | Количество сделок, созданных по шаблону, включая созданные методом [crm.deal.recurring.expose](./crm-deal-recurring-expose.md). `null`, если сделок еще не было ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Максимальное количество создаваемых сделок. Учитывается при `IS_LIMIT = T`. `null`, если не задано ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Дата, после которой сделки не создаются. Учитывается при `IS_LIMIT = D`.

Возвращается в формате `YYYY-MM-DDTHH:MI:SS+TZD`, например `2027-03-05T03:00:00+03:00`. Значимая часть — дата, время добавляется при выводе и на расписание не влияет. Пустая строка, если не задана ||
|| **START_DATE**
[`date`](../../../data-types.md) | Дата, от которой рассчитывается следующий запуск.

Возвращается в формате `YYYY-MM-DDTHH:MI:SS+TZD`, например `2026-04-05T03:00:00+03:00`. Значимая часть — дата, время добавляется при выводе и на расписание не влияет. Если `START_DATE` не передавали при создании шаблона, приходит дата создания шаблона ||
|| **NEXT_EXECUTION**
[`datetime`](../../../data-types.md) | Дата следующего создания сделки по расписанию, например `2027-01-05T00:00:00+03:00`. Пустая строка, если расписание не задано или ограничения исчерпаны ||
|| **LAST_EXECUTION**
[`datetime`](../../../data-types.md) | Дата последнего создания сделки по шаблону. Пустая строка, если сделок еще не было ||
|| **PARAMS**
[`recurring_params`](#params-fields) | Параметры периодичности [(подробное описание)](#params-fields) ||
|#

#### Поля объекта PARAMS {#params-fields}

В ответе всегда приходят все девять полей. Незаданные поля возвращаются со значением `null` для `*_TYPE` и `0` для числовых полей. Поля другого режима могут быть заполнены, например `SINGLE_BEFORE_START_DATE_TYPE = day` при `MODE = multiple`, — на расписание они не влияют.

#|
|| **Название**
`тип` | **Описание** ||
|| **MODE**
[`string`](../../../data-types.md) | Режим повторения. Возможные значения:
- `multiple` — сделки создаются регулярно с интервалом `MULTIPLE_INTERVAL`
- `single` — создается одна сделка за `SINGLE_BEFORE_START_DATE_VALUE` до даты `START_DATE`

`null`, если периодичность не задана ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Единица интервала для `MODE = multiple`. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Количество единиц `MULTIPLE_TYPE` между созданием сделок для `MODE = multiple` ||
|| **SINGLE_BEFORE_START_DATE_TYPE**
[`string`](../../../data-types.md) | Единица смещения для `MODE = single`. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **SINGLE_BEFORE_START_DATE_VALUE**
[`integer`](../../../data-types.md) | За сколько единиц `SINGLE_BEFORE_START_DATE_TYPE` до даты `START_DATE` создается сделка для `MODE = single` ||
|| **OFFSET_BEGINDATE_TYPE**
[`string`](../../../data-types.md) | Единица смещения даты начала `BEGINDATE` новой сделки. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **OFFSET_BEGINDATE_VALUE**
[`integer`](../../../data-types.md) | Через сколько единиц `OFFSET_BEGINDATE_TYPE` после создания новой сделки наступает ее дата начала ||
|| **OFFSET_CLOSEDATE_TYPE**
[`string`](../../../data-types.md) | Единица смещения даты завершения `CLOSEDATE` новой сделки. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **OFFSET_CLOSEDATE_VALUE**
[`integer`](../../../data-types.md) | Через сколько единиц `OFFSET_CLOSEDATE_TYPE` после создания новой сделки наступает ее дата завершения ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Recurring deal is not found."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Параметр `id` не передан, равен `0` или не является целым числом ||
|| `400` | Пустое значение | `Recurring is not allowed` | Регулярные сделки недоступны на тарифе Битрикс24 ||
|| `400` | Пустое значение | `Recurring deal is not found.` | Настроек повторения с переданным `id` нет ||
|| `400` | Пустое значение | `Access denied.` | Нет права «чтения» сделки-шаблона `DEAL_ID` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](../crm-deal-get.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-get-rest-v3.md)
