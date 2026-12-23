# Получить список элементов справочника по фильтру crm.status.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение хотя бы одного объекта CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Для справочников используйте метод REST 3.0 [crm.dictionary.<справочник>.list](../rest-v3/dictionaries/crm-dictionary-list-rest-v3.md), для стадий сделок и смарт-процессов — [crm.<тип>.category.stage.list](../rest-v3/categories/crm-entity-category-stage-list-rest-v3.md), для стадий предложений — [crm.quote.stage.list](../rest-v3/categories/crm-quote-stage-list-rest-v3.md). Стадий лидов и счетов и справочника статусов обзвона в REST 3.0 нет, для них используйте этот метод.

{% endnote %}

Метод `crm.status.list` возвращает список элементов справочника по фильтру. Все подходящие элементы приходят одним ответом: постраничной навигации у метода нет, параметр `start` он не учитывает, а `total` равен числу элементов в `result`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **order** 
[`object`](../../data-types.md) | Объект формата:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — название поля, по которому будет произведена сортировка элементов справочника: `ID`, `ENTITY_ID`, `STATUS_ID`, `NAME`, `SORT`, `SYSTEM`, `CATEGORY_ID` или `SEMANTICS`. Регистр названия не важен
- `value_n` — значение типа `string`, равное:
    - `ASC` — сортировка по возрастанию
    - `DESC` — сортировка по убыванию

Регистр значения не важен, любое значение, кроме `ASC`, метод считает `DESC`. По умолчанию элементы сортируются по `SORT` по возрастанию ||
|| **filter** 
[`object`](../../data-types.md) | Объект формата:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — название поля, по которому будет отфильтрована выборка элементов
- `value_n` — значение фильтра

Поддерживаемые поля:
- `ENTITY_ID`, `STATUS_ID`, `SORT`, `SEMANTICS`, `ID` — точное совпадение. Для полей `ENTITY_ID`, `STATUS_ID`, `SORT`, `SEMANTICS` передавайте строку, массив вызовет ошибку
- `NAME` — поиск по части названия без учета регистра: `"звон"` найдет «Звонок» и «Обратный звонок»
- `SYSTEM` — `Y` или `N`
- `CATEGORY_ID` — идентификатор воронки. Одинаковый идентификатор бывает у воронок сделок и смарт-процессов, поэтому передавайте его вместе с `ENTITY_ID`

Префиксы операторов, например `=` или `%`, метод не поддерживает. Названия полей пишите в верхнем регистре ||
|#

{% note warning "" %}

Метод молча пропускает ключи фильтра, которых нет в списке выше: ключ в нижнем регистре, например `entity_id`, или с префиксом, например `=ENTITY_ID`. Если других условий нет, метод вернет элементы всех справочников — на Битрикс24 их могут быть сотни. Параметр `select` метод тоже не учитывает и всегда возвращает все поля.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"order":{"SORT":"ASC"},"filter":{"ENTITY_ID":"DEAL_STAGE"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"SORT":"ASC"},"filter":{"ENTITY_ID":"DEAL_STAGE"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each status object returned in result[]
    type CrmStatusListItem = {
      ID: string
      ENTITY_ID: string
      STATUS_ID: string
      NAME: string
      NAME_INIT: string
      SORT: string
      SYSTEM: string
      CATEGORY_ID: string | null
      COLOR: string | null
      SEMANTICS: string | null
      DESCRIPTION: string
      EXTRA?: {
        SEMANTICS: string
        COLOR: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusListItem[]>({
        method: 'crm.status.list',
        params: {
          order: {
            SORT: 'ASC',
          },
          filter: {
            ENTITY_ID: 'DEAL_STAGE',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Statuses:', result.length, result)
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
      async function listStatuses() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.list',
            params: {
              order: {
                SORT: 'ASC',
              },
              filter: {
                ENTITY_ID: 'DEAL_STAGE',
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
          console.info('Statuses:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listStatuses)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.list(
            order={
                "SORT": "ASC",
            },
            filter={
                "ENTITY_ID": "DEAL_STAGE",
            },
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
                'crm.status.list',
                [
                    'order' => ['SORT' => 'ASC'],
                    'filter' => ['ENTITY_ID' => 'DEAL_STAGE'],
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
        "crm.status.list",
        {
            order: { SORT: "ASC" },
            filter: { ENTITY_ID: "DEAL_STAGE" }
        },
        function(result) {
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
        'crm.status.list',
        [
            'order' => [ 'SORT' => 'ASC' ],
            'filter' => [ 'ENTITY_ID' => 'DEAL_STAGE' ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.status.list", b24.Params{
    	"order": b24.Params{
    		"SORT": "ASC",
    	},
    	"filter": b24.Params{
    		"ENTITY_ID": "DEAL_STAGE",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.status.list: %w", err)
    }

    var items []struct {
        ID         string  `json:"ID"`
        EntityID   string  `json:"ENTITY_ID"`
        StatusID   string  `json:"STATUS_ID"`
        Name       string  `json:"NAME"`
        NameInit   string  `json:"NAME_INIT"`
        Sort       string  `json:"SORT"`
        System     string  `json:"SYSTEM"`
        CategoryID *string `json:"CATEGORY_ID"`
        Color      string  `json:"COLOR"`
        Semantics  *string `json:"SEMANTICS"`
        Extra      struct {
            Semantics string `json:"SEMANTICS"`
            Color     string `json:"COLOR"`
        } `json:"EXTRA"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.EntityID)
    }

    // Метод отдает все элементы одним ответом, Total равен их числу.
    if res.Total != nil {
    	fmt.Println("всего:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"order": {"SORT": "ASC"}, "filter": {"ENTITY_ID": "DEAL_STAGE"}});
    let page = client.call("crm.status.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "101",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "NEW",
            "NAME": "Новая",
            "NAME_INIT": "Новая",
            "SORT": "10",
            "SYSTEM": "Y",
            "CATEGORY_ID": null,
            "COLOR": "#39A8EF",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#39A8EF"
            }
        },
        {
            "ID": "103",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "PREPARATION",
            "NAME": "Подготовка документов",
            "NAME_INIT": "",
            "SORT": "20",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#2FC6F6",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#2FC6F6"
            }
        },
        {
            "ID": "105",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "PREPAYMENT_INVOICE",
            "NAME": "Cчет на предоплату",
            "NAME_INIT": "",
            "SORT": "30",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#55D0E0",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#55D0E0"
            }
        },
        {
            "ID": "107",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "EXECUTING",
            "NAME": "В работе",
            "NAME_INIT": "",
            "SORT": "40",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#47E4C2",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#47E4C2"
            }
        },
        {
            "ID": "109",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "FINAL_INVOICE",
            "NAME": "Финальный счет",
            "NAME_INIT": "",
            "SORT": "50",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#FFA900",
            "SEMANTICS": null,
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "process",
                "COLOR": "#FFA900"
            }
        },
        {
            "ID": "111",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "WON",
            "NAME": "Сделка успешна",
            "NAME_INIT": "Сделка успешна",
            "SORT": "60",
            "SYSTEM": "Y",
            "CATEGORY_ID": null,
            "COLOR": "#7BD500",
            "SEMANTICS": "S",
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "success",
                "COLOR": "#7BD500"
            }
        },
        {
            "ID": "113",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "LOSE",
            "NAME": "Сделка провалена",
            "NAME_INIT": "Сделка провалена",
            "SORT": "70",
            "SYSTEM": "Y",
            "CATEGORY_ID": null,
            "COLOR": "#FF5752",
            "SEMANTICS": "F",
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "failure",
                "COLOR": "#FF5752"
            }
        },
        {
            "ID": "115",
            "ENTITY_ID": "DEAL_STAGE",
            "STATUS_ID": "APOLOGY",
            "NAME": "Анализ причины провала",
            "NAME_INIT": "",
            "SORT": "80",
            "SYSTEM": "N",
            "CATEGORY_ID": null,
            "COLOR": "#FF5752",
            "SEMANTICS": "F",
            "DESCRIPTION": "",
            "EXTRA": {
                "SEMANTICS": "apology",
                "COLOR": "#FF5752"
            }
        }
    ],
    "total": 8,
    "time": {
        "start": 1752146147.312812,
        "finish": 1752146147.354549,
        "duration": 0.04173684120178223,
        "processing": 0.00507807731628418,
        "date_start": "2025-07-10T14:15:47+03:00",
        "date_finish": "2025-07-10T14:15:47+03:00",
        "operating_reset_at": 1752146747,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив объектов с информацией об элементах справочника [(подробное описание)](#result) ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных элементов ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля объекта result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор элемента справочника. Его принимают методы [crm.status.get](./crm-status-get.md), [crm.status.update](./crm-status-update.md) и [crm.status.delete](./crm-status-delete.md) ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Код справочника, например `DEAL_STAGE` или `SOURCE` ||
|| **STATUS_ID**
[`string`](../../data-types.md) | Код значения статуса. Его передают в поля элементов CRM, например в `STAGE_ID` сделки ||
|| **NAME**
[`string`](../../data-types.md) | Название ||
|| **NAME_INIT**
[`string`](../../data-types.md) | Название системного значения по умолчанию. У несистемных значений пустая строка ||
|| **SORT**
[`string`](../../data-types.md) | Сортировка. Число приходит строкой ||
|| **SYSTEM**
[`string`](../../data-types.md) | Признак системного значения:

- `Y` — системное значение
- `N` — пользовательское значение ||
|| **CATEGORY_ID**
[`string`](../../data-types.md) | Идентификатор воронки, к которой относится стадия. Для значений без воронки приходит `0` или `null` ||
|| **COLOR**
[`string`](../../data-types.md) | Цвет стадии для канбана в формате HEX. Может быть пустой строкой или `null` ||
|| **SEMANTICS**
[`string`](../../data-types.md) | Группа стадий:

- `S` — успешная стадия
- `F` — провальная стадия
- `null` — стадия в работе или значение справочника без стадий ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание значения. Если описания нет, пустая строка ||
|| **EXTRA**
[`object`](../../data-types.md) | Дополнительные поля стадии [(подробное описание)](#extra). Возвращается только для стадий лидов, сделок и предложений ||
|#

#### Объект EXTRA {#extra}

#|
|| **Название**
`тип` | **Описание** ||
|| **SEMANTICS**
[`string`](../../data-types.md) | Семантика стадии для интерфейса:
- `process` — стадия в работе
- `success` — успешная стадия
- `failure` — основная провальная стадия, например `LOSE`
- `apology` — дополнительная провальная стадия ||
|| **COLOR**
[`string`](../../data-types.md) | Цвет стадии для интерфейса в формате HEX ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Filter by ENTITY_ID must be a string"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права на чтение объектов CRM ||
|| `400` | Пустое значение | `Parameter 'order' must be array.` | В параметр `order` передан не объект ||
|| `400` | Пустое значение | `Parameter 'filter' must be array.` | В параметр `filter` передан не объект ||
|| `400` | Пустое значение | `Filter by ENTITY_ID must be a string` | В фильтре `ENTITY_ID` передан массив ||
|| `400` | Пустое значение | `Filter by STATUS_ID must be a string` | В фильтре `STATUS_ID` передан массив ||
|| `400` | Пустое значение | `Filter by SORT must be a string` | В фильтре `SORT` передан массив ||
|| `400` | Пустое значение | `Filter by SEMANTICS must be a string` | В фильтре `SEMANTICS` передан массив ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-elements-by-stage-filter.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-stages-with-semantics.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)
