# Создать шаблон регулярной сделки crm.deal.recurring.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «изменения» исходной сделки и правом «добавления» сделок

Метод `crm.deal.recurring.add` создает шаблон регулярной сделки на основе сделки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields^*^**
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
- `value_n` — значение поля настройки

Список доступных полей [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **DEAL_ID^*^**
[`integer`](../../../data-types.md) | Идентификатор сделки, на основе которой создается шаблон, например `7571`.

Если передать обычную сделку, Битрикс24 создаст ее копию — сделку-шаблон с `IS_RECURRING = Y`. Ее идентификатор вернется в поле `DEAL_ID` метода [crm.deal.recurring.get](./crm-deal-recurring-get.md), а `7571` — в поле `BASED_ID`. Повторный вызов с той же обычной сделкой создаст еще одну сделку-шаблон и еще одни настройки повторения. Если передать сделку-шаблон без настроек повторения, настройки привяжутся к ней без копирования, а `BASED_ID` будет `null`. В этом случае метод возвращает ошибку `INTERNAL_SERVER_ERROR`, хотя настройки создаются: проверьте их методом [crm.deal.recurring.list](./crm-deal-recurring-list.md) с фильтром по `DEAL_ID` и не повторяйте вызов.

Существование сделки метод заранее не проверяет: для несуществующего `DEAL_ID` он пытается создать копию из пустых полей и возвращает ошибки обязательных полей сделки.

Идентификатор сделки можно получить с помощью методов [crm.deal.list](../crm-deal-list.md) или [crm.deal.add](../crm-deal-add.md) ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Флаг активности шаблона. Возможные значения:
- `Y` — активен
- `N` — неактивен

При создании переданное значение не сохраняется: Битрикс24 ставит `Y`, если дата следующего запуска рассчитана и не вышла за ограничения `IS_LIMIT`, иначе `N`. Выключить шаблон можно методом [crm.deal.recurring.update](./crm-deal-recurring-update.md) ||
|| **CATEGORY_ID**
[`char`](../../../data-types.md) | Идентификатор воронки, в которой будут создаваться новые сделки, например `2`.

Если не передан, сделки создаются в воронке сделки-шаблона. Новая сделка попадает на стадию сделки-шаблона, а если такой стадии нет в воронке — на первую стадию воронки. Существование воронки метод не проверяет: несуществующий идентификатор сохраняется без ошибки, а сделки по шаблону создаются в общей воронке на первой стадии.

Список воронок можно получить методом [crm.category.list](../../universal/category/crm-category-list.md) с `entityTypeId = 2` ||
|| **IS_LIMIT**
[`char`](../../../data-types.md) | Ограничение на создание новых сделок. Возможные значения:
- `N` — без ограничений
- `D` — до даты `LIMIT_DATE`
- `T` — не больше `LIMIT_REPEAT` сделок

По умолчанию `N`. Любое другое значение приводится к `N`.

Если передать `T` без `LIMIT_REPEAT` или `D` без `LIMIT_DATE`, шаблон создается неактивным: `ACTIVE = N`, `NEXT_EXECUTION` пустой ||
|| **LIMIT_REPEAT**
[`integer`](../../../data-types.md) | Максимальное количество сделок, которые можно создать из шаблона. Учитывается при `IS_LIMIT = T` ||
|| **LIMIT_DATE**
[`date`](../../../data-types.md) | Дата, после которой сделки по шаблону не создаются, в формате `YYYY-MM-DD`. Учитывается при `IS_LIMIT = D` ||
|| **START_DATE**
[`date`](../../../data-types.md) | Дата, от которой рассчитывается следующий запуск, в формате `YYYY-MM-DD`.

По умолчанию — текущая дата.

Для `MODE = single` передавайте дату явно: от нее отсчитывается `SINGLE_BEFORE_START_DATE_VALUE`. Если рассчитанная дата уже прошла, например при `START_DATE` по умолчанию, шаблон создается с `ACTIVE = N` и пустым `NEXT_EXECUTION` ||
|| **PARAMS**
[`object`](../../../data-types.md) | Параметры периодичности [(подробное описание)](#params-fields).

Если не передан, шаблон создается без расписания: `NEXT_EXECUTION` остается пустым, а `ACTIVE` получает значение `N` ||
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

Если `MODE` не передан, шаблон создается без расписания: `ACTIVE = N`, `NEXT_EXECUTION` пустой ||
|| **MULTIPLE_TYPE**
[`string`](../../../data-types.md) | Единица интервала для `MODE = multiple`. Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц
- `year` — год ||
|| **MULTIPLE_INTERVAL**
[`integer`](../../../data-types.md) | Количество единиц `MULTIPLE_TYPE` между созданием сделок для `MODE = multiple`. Например, `MULTIPLE_TYPE = week` и `MULTIPLE_INTERVAL = 2` — раз в две недели.

Если не передан, сохраняется `0`: следующий запуск `NEXT_EXECUTION` приходится на дату `START_DATE` и после создания сделки не сдвигается. При `START_DATE` по умолчанию первая сделка создается в момент вызова метода. Передавайте значение явно ||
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

При копировании обычной сделки Битрикс24 проверяет обязательные поля сделки. Если у исходной сделки не заполнено обязательное пользовательское поле, шаблон не создается и метод возвращает ошибку с названием этого поля.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"DEAL_ID":7571,"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"DEAL_ID":7571,"CATEGORY_ID":"2","IS_LIMIT":"D","LIMIT_DATE":"2027-03-05","START_DATE":"2026-04-05","PARAMS":{"MODE":"multiple","MULTIPLE_TYPE":"month","MULTIPLE_INTERVAL":1,"OFFSET_BEGINDATE_TYPE":"day","OFFSET_BEGINDATE_VALUE":1,"OFFSET_CLOSEDATE_TYPE":"month","OFFSET_CLOSEDATE_VALUE":2}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.recurring.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'crm.deal.recurring.add',
        params: {
          fields: {
            DEAL_ID: 7571,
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
        console.info('Recurring deal settings id:', result)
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
      async function addRecurringDeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.recurring.add',
            params: {
              fields: {
                DEAL_ID: 7571,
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
          console.info('Recurring deal settings id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRecurringDeal)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    try:
        bitrix_response = client.crm.deal.recurring.add(fields={
            "DEAL_ID": 7571,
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
                'crm.deal.recurring.add',
                [
                    'fields' => [
                        'DEAL_ID'     => 7571,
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
        'crm.deal.recurring.add',
        {
            fields: {
                DEAL_ID: 7571,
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
                console.info('id настройки регулярной сделки:', result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.add',
        [
            'fields' => [
                'DEAL_ID' => 7571,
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.add", b24.Params{
    	"fields": b24.Params{
    		"DEAL_ID":     7571,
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
    	return fmt.Errorf("crm.deal.recurring.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "DEAL_ID": 7571,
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
    let result: Value = client.call_json("crm.deal.recurring.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 15,
    "time": {
        "start": 1772664456,
        "finish": 1772664457.379632,
        "duration": 1.3796319961547852,
        "processing": 1,
        "date_start": "2026-03-05T01:47:36+03:00",
        "date_finish": "2026-03-05T01:47:37+03:00",
        "operating_reset_at": 1772665056,
        "operating": 0.7352650165557861
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../../data-types.md) | Идентификатор настроек повторения `ID`, например `15`. Передавайте его в параметр `id` методов [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md) и [crm.deal.recurring.expose](./crm-deal-recurring-expose.md).

Идентификатор созданной сделки-шаблона метод не возвращает — получите его в поле `DEAL_ID` методом [crm.deal.recurring.get](./crm-deal-recurring-get.md) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Deal already have had recurring settings."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Parameter 'fields' must be array.` | В параметр `fields` передан не объект ||
|| `400` | Пустое значение | `Parameter 'params' must be array.` | В параметр верхнего уровня `params` передан не объект. Поле `fields.PARAMS` эту ошибку не вызывает ||
|| `400` | Пустое значение | `Deal ID is empty.` | Параметр `fields` или поле `fields.DEAL_ID` не передано, или в `DEAL_ID` передан `0` либо не число ||
|| `400` | Пустое значение | `Access denied.` | Нет права «изменения» сделки `DEAL_ID` или права «добавления» сделок ||
|| `400` | Пустое значение | `Deal already have had recurring settings.` | В `DEAL_ID` передана сделка-шаблон, у которой уже есть настройки повторения ||
|| `400` | Пустое значение | Список незаполненных обязательных полей сделки через запятую, например `Поле "Название" обязательно для заполнения`, `Поле "ID информационного блока" обязательно для заполнения`. Названия полей зависят от настроек Битрикс24 | Не удалось создать сделку-шаблон: у исходной сделки не заполнены обязательные поля или сделки с `DEAL_ID` не существует ||
|| `500` | `INTERNAL_SERVER_ERROR` | `Internal server error` | Метод возвращает эту ошибку при привязке настроек к готовой сделке-шаблону с `IS_RECURRING = Y`, хотя настройки создаются: проверьте их методом [crm.deal.recurring.list](./crm-deal-recurring-list.md) с фильтром по `DEAL_ID` и не повторяйте вызов ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-deal-recurring-update.md)
- [{#T}](./crm-deal-recurring-get.md)
- [{#T}](./crm-deal-recurring-list.md)
- [{#T}](./crm-deal-recurring-delete.md)
- [{#T}](./crm-deal-recurring-expose.md)
- [{#T}](./crm-deal-recurring-fields.md)
- [{#T}](./events/on-crm-deal-recurring-add.md)
- [{#T}](../../rest-v3/recurring/crm-entity-recurring-add-rest-v3.md)
