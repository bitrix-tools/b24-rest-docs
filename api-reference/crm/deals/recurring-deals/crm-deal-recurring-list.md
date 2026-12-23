# Получить список настроек шаблонов регулярных сделок crm.deal.recurring.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «чтения» сделок

Метод `crm.deal.recurring.list` возвращает список настроек шаблонов регулярных сделок по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **order**
[`object`](../../../data-types.md) | Объект формата:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

где:
- `field_n` — название поля для сортировки
- `value_n` — направление сортировки: `ASC` или `DESC`

Сортировать можно по полям `ID`, `DEAL_ID`, `BASED_ID`, `ACTIVE`, `CATEGORY_ID`, `IS_LIMIT`, `COUNTER_REPEAT`, `LIMIT_REPEAT`, `LIMIT_DATE`, `START_DATE`, `NEXT_EXECUTION`, `LAST_EXECUTION`. Названия полей пишите в верхнем регистре: ключи в другом регистре, например `deal_id`, и поле `PARAMS` игнорируются без ошибки.

По умолчанию — `{"ID": "ASC"}`. Если `ID` нет в `order`, Битрикс24 добавляет сортировку `ID` по возрастанию последним ключом ||
|| **filter**
[`object`](../../../data-types.md) | Объект фильтра формата:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

где:
- `field_n` — название поля, по которому будет отфильтрована выборка элементов
- `value_n` — значение фильтра

К ключам `field_n` можно добавить префикс, уточняющий работу фильтра.
Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `@` — IN, в качестве значения передается массив
- `!@` — NOT IN, в качестве значения передается массив
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно

Фильтровать можно по тем же полям, что и сортировать. Примеры:
- `{"DEAL_ID": 7575}` — настройки конкретной сделки-шаблона
- `{"BASED_ID": 7571}` — все шаблоны, созданные из исходной сделки
- `{"=ACTIVE": "Y", ">COUNTER_REPEAT": 0}` — активные шаблоны, по которым уже создавались сделки
- `{">=NEXT_EXECUTION": "2027-01-01"}` — шаблоны со следующим запуском не раньше даты. Дату в фильтре передавайте в формате `YYYY-MM-DD`, формат `YYYY-MM-DDTHH:MI:SS+TZD` из ответа тоже принимается
- `{"@ID": [5, 15]}` — настройки с идентификаторами 5 и 15

Названия полей в фильтре пишите в верхнем регистре. Ключи в другом регистре, например `{"deal_id": 7575}`, игнорируются без ошибки, и метод возвращает все доступные записи. Поле `PARAMS` в фильтре тоже игнорируется и не влияет на результат выборки ||
|| **start**
[`integer`](../../../data-types.md) | Параметр постраничной навигации.

Размер страницы фиксирован: `50` записей.

Формула для получения N-й страницы:
`start = (N - 1) * 50` ||
|#

{% note info "" %}

Параметр `select` метод не поддерживает: каждая запись содержит все поля настроек. Если у пользователя нет права «чтения» сделок совсем, метод возвращает ошибку `Access denied.` Если право есть, но не на все сделки, в список попадают только настройки доступных сделок-шаблонов, остальные пропускаются без ошибки.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"DEAL_ID":"ASC"},"filter":{"=ACTIVE":"Y",">COUNTER_REPEAT":0}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"DEAL_ID":"ASC"},"filter":{"=ACTIVE":"Y",">COUNTER_REPEAT":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each recurring-deal setting returned in result[]
    type CrmDealRecurringListItem = {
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
      // crm.deal.recurring.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CrmDealRecurringListItem[]>({
        method: 'crm.deal.recurring.list',
        params: {
          order: {
            DEAL_ID: 'ASC',
          },
          filter: {
            '=ACTIVE': 'Y',
            '>COUNTER_REPEAT': 0,
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recurring templates on this page:', result.length, result)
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
      async function listRecurringDeals() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.deal.recurring.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.list',
            params: {
              order: {
                DEAL_ID: 'ASC',
              },
              filter: {
                '=ACTIVE': 'Y',
                '>COUNTER_REPEAT': 0,
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recurring templates on this page:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listRecurringDeals)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    try:
        bitrix_response = client.crm.deal.recurring.list(filter={
            "=ACTIVE": "Y",
            ">COUNTER_REPEAT": 0,
        }, order={
            "DEAL_ID": "ASC",
        }, start=0).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print('Ошибка Bitrix API', f'error: {error.error}', f'error_description: {error.error_description}', sep='\n')
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

    Пример `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.list(
            filter={
                "=ACTIVE": "Y",
                ">COUNTER_REPEAT": 0,
            },
            order={
                "DEAL_ID": "ASC",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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

    Пример `as_list_fast`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.recurring.list(
            filter={
                "=ACTIVE": "Y",
                ">COUNTER_REPEAT": 0,
            },
        ).as_list_fast(descending=True).response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'crm.deal.recurring.list',
                [
                    'order' => ['DEAL_ID' => 'ASC'],
                    'filter' => ['=ACTIVE' => 'Y', '>COUNTER_REPEAT' => 0],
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
        'crm.deal.recurring.list',
        {
            order: { DEAL_ID: 'ASC' },
            filter: { '=ACTIVE': 'Y', '>COUNTER_REPEAT': 0 }
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
            {
                console.info(result.data());
                if (result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.list',
        [
            'order' => ['DEAL_ID' => 'ASC'],
            'filter' => ['=ACTIVE' => 'Y', '>COUNTER_REPEAT' => 0],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.recurring.list", b24.Params{
    	"order": b24.Params{
    		"DEAL_ID": "ASC",
    	},
    	"filter": b24.Params{
    		"=ACTIVE":         "Y",
    		">COUNTER_REPEAT": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.list: %w", err)
    }

    var items []struct {
    	ID            b24.ID `json:"ID"`
    	DealID        b24.ID `json:"DEAL_ID"`
    	BasedID       string `json:"BASED_ID"`
    	Active        string `json:"ACTIVE"`
    	IsLimit       string `json:"IS_LIMIT"`
    	NextExecution string `json:"NEXT_EXECUTION"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.DealID)
    }

    // Total и Next заполняют списочные методы; для полного
    // обхода списка есть client.Core().Pages и Scan.
    if res.Total != nil {
    	fmt.Println("всего:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"order": {"DEAL_ID": "ASC"}, "filter": {"=ACTIVE": "Y", ">COUNTER_REPEAT": 0}});
    let page = client.call("crm.deal.recurring.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

В примере два активных шаблона. Шаблон `ID = 5` каждый день создает сделку из сделки-шаблона `6555`, которую скопировали из сделки `6531`. Шаблон `ID = 15` раз в месяц создает сделку из сделки-шаблона `7575` в воронке `2` до 5 марта 2027 года.

```json
{
    "result": [
        {
            "ID": "5",
            "DEAL_ID": "6555",
            "BASED_ID": "6531",
            "ACTIVE": "Y",
            "CATEGORY_ID": "9",
            "IS_LIMIT": "N",
            "COUNTER_REPEAT": "762",
            "LIMIT_REPEAT": null,
            "LIMIT_DATE": "",
            "START_DATE": "2024-11-21T03:00:00+03:00",
            "NEXT_EXECUTION": "2026-12-23T00:00:00+03:00",
            "LAST_EXECUTION": "2026-12-22T00:00:00+03:00",
            "PARAMS": {
                "MODE": "multiple",
                "SINGLE_BEFORE_START_DATE_TYPE": "day",
                "SINGLE_BEFORE_START_DATE_VALUE": 0,
                "MULTIPLE_TYPE": "day",
                "MULTIPLE_INTERVAL": 1,
                "OFFSET_BEGINDATE_TYPE": "day",
                "OFFSET_BEGINDATE_VALUE": 0,
                "OFFSET_CLOSEDATE_TYPE": "day",
                "OFFSET_CLOSEDATE_VALUE": 0
            }
        },
        {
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
        }
    ],
    "total": 2,
    "time": {
        "start": 1797939928.01656,
        "finish": 1797939928.062402,
        "duration": 0.04584193229675293,
        "processing": 0.009150981903076172,
        "date_start": "2026-12-22T14:45:28+03:00",
        "date_finish": "2026-12-22T14:45:28+03:00",
        "operating_reset_at": 1797940500,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`recurring_deal[]`](./crm-deal-recurring-get.md#recurring-deal) | Массив настроек шаблонов регулярных сделок, не больше 50 записей.

Каждый элемент содержит поля `ID`, `DEAL_ID`, `BASED_ID`, `ACTIVE`, `CATEGORY_ID`, `IS_LIMIT`, `COUNTER_REPEAT`, `LIMIT_REPEAT`, `LIMIT_DATE`, `START_DATE`, `NEXT_EXECUTION`, `LAST_EXECUTION` и `PARAMS` — так же, как ответ метода [crm.deal.recurring.get](./crm-deal-recurring-get.md). Описание полей — в разделе [Тип recurring_deal](./crm-deal-recurring-get.md#recurring-deal) ||
|| **total**
[`integer`](../../../data-types.md) | Общее количество найденных записей. Учитывает только записи, доступные пользователю: фильтр по правам применяется в самом запросе ||
|| **next**
[`integer`](../../../data-types.md) | Значение, которое нужно передать в параметр `start` следующего запроса, чтобы получить следующую страницу.

Поле присутствует, если есть следующая страница результатов ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Access denied."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Access denied.` | Нет права «чтения» сделок ||
|| `400` | Пустое значение | `Parameter 'order' must be array.` | В параметр `order` передан не объект ||
|| `400` | Пустое значение | `Parameter 'filter' must be array.` | В параметр `filter` передан не объект ||
|| `400` | Пустое значение | `Failed to get list. General error.` | Не удалось получить список из-за внутренней ошибки ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-list-rest-v3.md)

