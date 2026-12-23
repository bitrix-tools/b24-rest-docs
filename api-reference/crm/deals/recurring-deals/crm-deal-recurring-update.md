# Изменить настройку шаблона регулярной сделки crm.deal.recurring.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «чтения» и правом «изменения» сделки-шаблона

Метод `crm.deal.recurring.update` изменяет настройки повторения шаблона регулярной сделки: расписание, ограничения, воронку и активность.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id^*^**
[`integer`](../../../data-types.md) | Идентификатор настроек повторения `ID`, например `15`.

Идентификатор можно получить с помощью методов [crm.deal.recurring.list](./crm-deal-recurring-list.md) или [crm.deal.recurring.add](./crm-deal-recurring-add.md) ||
|| **fields**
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
- `field_n` — название поля настройки
- `value_n` — новое значение поля настройки

Передавайте только поля, которые нужно изменить. Если `fields` не передан или пуст, метод для существующего `id` вернет `true` без изменений, а для несуществующего — ошибку `Recurring deal is not found.`

Список доступных полей [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

Поля `ID`, `DEAL_ID`, `BASED_ID`, `COUNTER_REPEAT`, `NEXT_EXECUTION` и `LAST_EXECUTION` изменить нельзя: метод их не сохраняет.

#|
|| **Название**
`тип` | **Описание** ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Флаг активности шаблона. Возможные значения:
- `Y` — активен
- `N` — неактивен

Если в том же вызове передать `PARAMS`, `IS_LIMIT`, `LIMIT_REPEAT`, `LIMIT_DATE` или `START_DATE`, Битрикс24 пересчитает дату следующего запуска и сам выставит `ACTIVE`. Чтобы гарантированно выключить шаблон, передайте `ACTIVE = N` отдельным вызовом ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Идентификатор воронки, в которой будут создаваться новые сделки, например `2`.

Существование воронки метод не проверяет: несуществующий идентификатор сохраняется без ошибки, а сделки по шаблону создаются в общей воронке на первой стадии.

Список воронок можно получить методом [crm.category.list](../../universal/category/crm-category-list.md) с `entityTypeId = 2` ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Ограничение на создание новых сделок. Возможные значения:
- `N` — без ограничений
- `D` — до даты `LIMIT_DATE`
- `T` — не больше `LIMIT_REPEAT` сделок

Передавайте только эти значения: в отличие от [crm.deal.recurring.add](./crm-deal-recurring-add.md), метод сохраняет другое значение как есть, и при расчете расписания оно действует как `N` — без ограничений.

Если передать `T` без `LIMIT_REPEAT` или `D` без `LIMIT_DATE`, шаблон становится неактивным: `ACTIVE = N`, `NEXT_EXECUTION` пустой ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Максимальное количество сделок, которые можно создать из шаблона. Учитывается при `IS_LIMIT = T` ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Дата, после которой сделки по шаблону не создаются, в формате `YYYY-MM-DD`. Учитывается при `IS_LIMIT = D` ||
|| **START_DATE**
[`date`](../../../data-types.md) | Дата, от которой рассчитывается следующий запуск, в формате `YYYY-MM-DD` ||
|| **PARAMS**
[`object`](../../../data-types.md) | Параметры периодичности [(подробное описание)](#params-fields).

Объект заменяется целиком: поля, которые не переданы, сбрасываются. Например, если передать только `MODE` и `MULTIPLE_TYPE`, смещения `OFFSET_*` станут пустыми ||
|#

### Параметр PARAMS {#params-fields}

Набор полей зависит от режима `MODE`. В режиме `multiple` заполняйте `MULTIPLE_TYPE` и `MULTIPLE_INTERVAL`, в режиме `single` — `SINGLE_BEFORE_START_DATE_TYPE` и `SINGLE_BEFORE_START_DATE_VALUE`. Поля `OFFSET_*` работают в обоих режимах.

#|
|| **Название**
`тип` | **Описание** ||
|| **MODE**
[`string`](../../../data-types.md) | Режим повторения. Возможные значения:
- `multiple` — создавать сделки регулярно с интервалом `MULTIPLE_INTERVAL`
- `single` — создать одну сделку за `SINGLE_BEFORE_START_DATE_VALUE` до даты `START_DATE`

Если `MODE` не передан, шаблон остается без расписания: `ACTIVE = N`, `NEXT_EXECUTION` пустой ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Единица интервала для `MODE = multiple`. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Количество единиц `MULTIPLE_TYPE` между созданием сделок для `MODE = multiple`. Например, `MULTIPLE_TYPE = week` и `MULTIPLE_INTERVAL = 2` — раз в две недели.

Если не передан, сохраняется `0`: следующий запуск `NEXT_EXECUTION` приходится на дату `START_DATE` и после создания сделки не сдвигается. Передавайте значение явно ||
|| **SINGLE_BEFORE_START_DATE_TYPE**
[`string`](../../../data-types.md) | Единица смещения для `MODE = single`. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **SINGLE_BEFORE_START_DATE_VALUE**
[`integer`](../../../data-types.md) | За сколько единиц `SINGLE_BEFORE_START_DATE_TYPE` до даты `START_DATE` создать сделку для `MODE = single`. Например, `START_DATE = 2027-02-01`, `week` и `1` — сделка будет создана 25 января 2027 года ||
|| **OFFSET_BEGINDATE_TYPE**
[`string`](../../../data-types.md) | Единица смещения даты начала `BEGINDATE` новой сделки. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год

Если не передан, дата начала не рассчитывается ||
|| **OFFSET_BEGINDATE_VALUE**
[`integer`](../../../data-types.md) | Через сколько единиц `OFFSET_BEGINDATE_TYPE` после создания новой сделки наступает ее дата начала ||
|| **OFFSET_CLOSEDATE_TYPE**
[`string`](../../../data-types.md) | Единица смещения даты завершения `CLOSEDATE` новой сделки. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год

Если не передан, дата завершения не рассчитывается ||
|| **OFFSET_CLOSEDATE_VALUE**
[`integer`](../../../data-types.md) | Через сколько единиц `OFFSET_CLOSEDATE_TYPE` после создания новой сделки наступает ее дата завершения ||
|#

{% note info "" %}

Значения полей будущих сделок — название, сумму, ответственного, товары — метод не меняет. Они хранятся в сделке-шаблоне: передайте ее идентификатор `DEAL_ID` в метод [crm.deal.update](../crm-deal-update.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.update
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
        method: 'crm.deal.recurring.update',
        params: {
          id: 15,
          fields: {
            CATEGORY_ID: '2',
            IS_LIMIT: 'D',
            LIMIT_DATE: '2027-03-05',
            START_DATE: '2026-04-05',
            PARAMS: {
              MODE: 'multiple',
              MULTIPLE_TYPE: 'month',
              MULTIPLE_INTERVAL: 1,
              OFFSET_BEGINDATE_TYPE: 'day',
              OFFSET_BEGINDATE_VALUE: 1,
              OFFSET_CLOSEDATE_TYPE: 'month',
              OFFSET_CLOSEDATE_VALUE: 2,
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recurring setting updated:', result)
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
      async function updateRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.update',
            params: {
              id: 15,
              fields: {
                CATEGORY_ID: '2',
                IS_LIMIT: 'D',
                LIMIT_DATE: '2027-03-05',
                START_DATE: '2026-04-05',
                PARAMS: {
                  MODE: 'multiple',
                  MULTIPLE_TYPE: 'month',
                  MULTIPLE_INTERVAL: 1,
                  OFFSET_BEGINDATE_TYPE: 'day',
                  OFFSET_BEGINDATE_VALUE: 1,
                  OFFSET_CLOSEDATE_TYPE: 'month',
                  OFFSET_CLOSEDATE_VALUE: 2,
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recurring setting updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateRecurringDeal)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    try:
        bitrix_response = client.crm.deal.recurring.update(bitrix_id=15, fields={
            "CATEGORY_ID": "2",
            "IS_LIMIT": "D",
            "LIMIT_DATE": "2027-03-05",
            "START_DATE": "2026-04-05",
            "PARAMS": {
                "MODE": "multiple",
                "MULTIPLE_TYPE": "month",
                "MULTIPLE_INTERVAL": 1,
                "OFFSET_BEGINDATE_TYPE": "day",
                "OFFSET_BEGINDATE_VALUE": 1,
                "OFFSET_CLOSEDATE_TYPE": "month",
                "OFFSET_CLOSEDATE_VALUE": 2,
            },
        }).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print('Ошибка Bitrix API', f'error: {error.error}', f'error_description: {error.error_description}', sep='\n')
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
                'crm.deal.recurring.update',
                [
                    'id' => 15,
                    'fields' => [
                        'CATEGORY_ID' => '2',
                        'IS_LIMIT'    => 'D',
                        'LIMIT_DATE'  => '2027-03-05',
                        'START_DATE'  => '2026-04-05',
                        'PARAMS'      => [
                            'MODE'                   => 'multiple',
                            'MULTIPLE_TYPE'          => 'month',
                            'MULTIPLE_INTERVAL'      => 1,
                            'OFFSET_BEGINDATE_TYPE'  => 'day',
                            'OFFSET_BEGINDATE_VALUE' => 1,
                            'OFFSET_CLOSEDATE_TYPE'  => 'month',
                            'OFFSET_CLOSEDATE_VALUE' => 2,
                        ],
                    ],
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
        'crm.deal.recurring.update',
        {
            id: 15,
            fields: {
                CATEGORY_ID: '2',
                IS_LIMIT: 'D',
                LIMIT_DATE: '2027-03-05',
                START_DATE: '2026-04-05',
                PARAMS: {
                    MODE: 'multiple',
                    MULTIPLE_TYPE: 'month',
                    MULTIPLE_INTERVAL: 1,
                    OFFSET_BEGINDATE_TYPE: 'day',
                    OFFSET_BEGINDATE_VALUE: 1,
                    OFFSET_CLOSEDATE_TYPE: 'month',
                    OFFSET_CLOSEDATE_VALUE: 2
                }
            }
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.info('Шаблон обновлен:', result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.update',
        [
            'id' => 15,
            'fields' => [
                'CATEGORY_ID' => '2',
                'IS_LIMIT' => 'D',
                'LIMIT_DATE' => '2027-03-05',
                'START_DATE' => '2026-04-05',
                'PARAMS' => [
                    'MODE' => 'multiple',
                    'MULTIPLE_TYPE' => 'month',
                    'MULTIPLE_INTERVAL' => 1,
                    'OFFSET_BEGINDATE_TYPE' => 'day',
                    'OFFSET_BEGINDATE_VALUE' => 1,
                    'OFFSET_CLOSEDATE_TYPE' => 'month',
                    'OFFSET_CLOSEDATE_VALUE' => 2
                ]
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.recurring.update", b24.Params{
    	"id": 15,
    	"fields": b24.Params{
    		"CATEGORY_ID": "2",
    		"IS_LIMIT":    "D",
    		"LIMIT_DATE":  "2027-03-05",
    		"START_DATE":  "2026-04-05",
    		"PARAMS": b24.Params{
    			"MODE":                   "multiple",
    			"MULTIPLE_TYPE":          "month",
    			"MULTIPLE_INTERVAL":      1,
    			"OFFSET_BEGINDATE_TYPE":  "day",
    			"OFFSET_BEGINDATE_VALUE": 1,
    			"OFFSET_CLOSEDATE_TYPE":  "month",
    			"OFFSET_CLOSEDATE_VALUE": 2,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.update: %w", err)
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
    let params = json!({
        "id": 15,
        "fields": {
            "ACTIVE": "Y",
            "CATEGORY_ID": "2",
            "IS_LIMIT": "D",
            "LIMIT_DATE": "2027-03-05",
            "START_DATE": "2026-04-05",
            "PARAMS": {
                "MODE": "multiple",
                "MULTIPLE_TYPE": "month",
                "MULTIPLE_INTERVAL": 1,
                "OFFSET_BEGINDATE_TYPE": "day",
                "OFFSET_BEGINDATE_VALUE": 1,
                "OFFSET_CLOSEDATE_TYPE": "month",
                "OFFSET_CLOSEDATE_VALUE": 2
            }
        }
    });
    let result: Value = client.call_json("crm.deal.recurring.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1772731825,
        "finish": 1772731825.579511,
        "duration": 0.5795109272003174,
        "processing": 0,
        "date_start": "2026-03-05T20:30:25+03:00",
        "date_finish": "2026-03-05T20:30:25+03:00",
        "operating_reset_at": 1772732425,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа. Для успешного обновления возвращается `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
|| `400` | Пустое значение | `Parameter 'fields' must be array.` | В параметр `fields` передан не объект ||
|| `400` | Пустое значение | `Parameter 'params' must be array.` | В параметр верхнего уровня `params` передан не объект. Поле `fields.PARAMS` эту ошибку не вызывает ||
|| `400` | Пустое значение | `Recurring is not allowed` | Регулярные сделки недоступны на тарифе Битрикс24 ||
|| `400` | Пустое значение | `Recurring deal is not found.` | Настроек повторения с переданным `id` нет ||
|| `400` | Пустое значение | `Access denied.` | Нет права «чтения» или «изменения» сделки-шаблона `DEAL_ID` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-deal-recurring-add.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](./events/on-crm-deal-recurring-update.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-update-rest-v3.md)
