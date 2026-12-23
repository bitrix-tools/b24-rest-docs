# Получить параметры элемента или список элементов lists.element.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для нужного списка

Метод `lists.element.get` возвращает элемент или список элементов.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока.

Стандартные типы:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки рабочих групп и проектов, нужен параметр `SOCNET_GROUP_ID`

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Идентификатор инфоблока.

Идентификатор можно получить с помощью метода [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Символьный код инфоблока.

Код можно получить с помощью метода [lists.get](../lists/lists-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `IBLOCK_ID` или `IBLOCK_CODE`

{% endnote %} ||
|| **ELEMENT_ID**
[`integer`](../../data-types.md) | Идентификатор элемента. Передайте, чтобы получить один элемент.

Идентификатор возвращает метод [lists.element.add](./lists-element-add.md) при создании элемента ||
|| **ELEMENT_CODE**
[`string`](../../data-types.md) | Символьный код элемента. Передайте, чтобы получить один элемент по коду.

Если переданы `ELEMENT_ID` и `ELEMENT_CODE`, элемент должен совпасть по обоим значениям ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта. Обязателен для типа `lists_socnet`, в группе должен быть включен инструмент «Списки». Для типов `lists` и `bitrix_processes` не передавайте параметр, иначе метод вернет ошибку доступа.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|| **SELECT**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть. Если параметр не передан, возвращаются все поля списка и заполненные свойства.

Поля, которые можно выбрать всегда:
- `ID` — идентификатор элемента
- `IBLOCK_ID` — идентификатор списка
- `NAME` — название элемента
- `IBLOCK_SECTION_ID` — идентификатор раздела, в котором находится элемент
- `CREATED_BY` — идентификатор пользователя, создавшего элемент
- `BP_PUBLISHED` — признак публикации в рамках бизнес-процесса
- `CODE` — символьный код элемента

Поля, которые приходят, только если они добавлены в список:
- `DATE_CREATE` — дата создания элемента
- `TIMESTAMP_X` — дата изменения элемента
- `MODIFIED_BY` — идентификатор пользователя, изменившего элемент
- `CREATED_USER_NAME`, `USER_NAME` — имена создавшего и изменившего элемент пользователей, приходят вместе с полями «Кем создан» и «Кем изменен»
- `ACTIVE_FROM`, `ACTIVE_TO` — даты начала и окончания активности
- `SORT` — индекс сортировки
- `PREVIEW_TEXT`, `DETAIL_TEXT` — текст анонса и детальный текст
- `PREVIEW_PICTURE`, `DETAIL_PICTURE` — идентификаторы изображений

Свойства указывайте в формате `PROPERTY_PropertyId`, где `PropertyId` — числовой идентификатор свойства. Символьный код свойства в `SELECT` не поддерживается. Идентификатор свойства можно получить с помощью метода [lists.field.get](../fields/lists-field-get.md).

Поле `ID` приходит всегда. Поля и свойства, которых нет в списке, метод пропускает без ошибки ||
|| **FILTER**
[`object`](../../data-types.md) | Условия отбора элементов в формате `{"поле": "значение"}`. Если не передать `ELEMENT_ID`, `ELEMENT_CODE` и `FILTER`, метод вернет все элементы списка.

Поля для фильтрации:
- `ID` — идентификатор элемента
- `NAME` — название элемента
- `SECTION_ID` — идентификатор раздела. Поле `IBLOCK_SECTION_ID` в фильтре не поддерживается
- `CREATED_BY` — идентификатор пользователя, создавшего элемент
- `MODIFIED_BY` — идентификатор пользователя, изменившего элемент
- `DATE_CREATE` — дата создания элемента
- `TIMESTAMP_X` — дата изменения элемента
- `SORT` — индекс сортировки
- `ACTIVE_FROM`, `ACTIVE_TO` — даты начала и окончания активности
- `PREVIEW_TEXT`, `DETAIL_TEXT` — тексты анонса и детальный текст
- `PROPERTY_PropertyId` или `PROPERTY_CODE` — пользовательское свойство по числовому идентификатору или символьному коду

Даты передавайте в формате ISO 8601, например `2025-01-01T00:00:00+03:00`, или `2025-01-01`.

Префикс перед названием поля задает условие:
- без префикса — равно. Для строк можно использовать маску `%`: `"ноут%"` найдет значения, которые начинаются с «ноут». Если передать массив, метод найдет элементы с любым из значений
- `=` — точное совпадение
- `!` — не равно
- `>`, `>=`, `<`, `<=` — больше, больше или равно, меньше, меньше или равно
- `><` — в диапазоне, значение передается массивом `[от, до]`
- `!><` — вне диапазона, значение передается массивом `[от, до]`
- `%` — содержит подстроку без учета регистра. Символ `%` в значении передавать не нужно
- `!%` — не содержит подстроку

Префикс `*` метод принимает без ошибки, но находит только значения, которые полностью совпадают со строкой без учета регистра. Для поиска по части строки используйте `%`.

Префиксы `!=`, `@`, `!@`, `=%`, `!=%` метод не поддерживает и возвращает ошибку `ERROR_ARGUMENT`. Для отбора по списку значений передайте массив без префикса: `{"ID": [6983, 6999]}`
||
|| **ELEMENT_ORDER**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. По умолчанию элементы сортируются по `ID` по возрастанию.

Направление сортировки:
- `asc` — по возрастанию
- `desc` — по убыванию
- `nulls,asc`, `asc,nulls`, `nulls,desc`, `desc,nulls` — по возрастанию или убыванию, пустые значения в начале или в конце

Сортировать можно по `ID`, системным полям списка и одиночным свойствам. Не поддерживается сортировка по множественным свойствам, полям `IBLOCK_SECTION_ID`, `PREVIEW_TEXT`, `DETAIL_TEXT`, `PREVIEW_PICTURE`, `DETAIL_PICTURE`, служебным полям `BIZPROC` Бизнес-процессы и `COMMENTS` Комментарии и свойствам типов `S:Money` Деньги, `S:ECrm` Привязка к элементам CRM, `S:map_yandex` Привязка к Яндекс.Карте, `S:DiskFile` Файл (Диск).

Неподдерживаемые поля и направления метод пропускает без ошибки ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, необходимо передавать значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N - 1) * 50`, где `N` — номер нужной страницы ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"SELECT":["ID","CODE","NAME","IBLOCK_SECTION_ID","DATE_CREATE","PROPERTY_951","PROPERTY_1003"],"FILTER":{"NAME":"%ноутбук%","<=DATE_CREATE":"2025-12-31",">=DATE_CREATE":"2025-01-01"},"ELEMENT_ORDER":{"NAME":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"SELECT":["ID","CODE","NAME","IBLOCK_SECTION_ID","DATE_CREATE","PROPERTY_951","PROPERTY_1003"],"FILTER":{"NAME":"%ноутбук%","<=DATE_CREATE":"2025-12-31",">=DATE_CREATE":"2025-01-01"},"ELEMENT_ORDER":{"NAME":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each element returned in result[]
    type ElementData = {
      ID: string
      NAME: string
      CODE: string | null
      IBLOCK_SECTION_ID: string | null
      // Comes only if the list has the "Created on" field
      DATE_CREATE?: string
      // Properties without values are not returned
      PROPERTY_951?: Record<string, string>
      PROPERTY_1003?: Record<string, string>
    }

    try {
      // lists.element.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ElementData[]>({
        method: 'lists.element.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          SELECT: [
            'ID',
            'CODE',
            'NAME',
            'IBLOCK_SECTION_ID',
            'DATE_CREATE',
            'PROPERTY_951',
            'PROPERTY_1003',
          ],
          FILTER: {
            NAME: '%ноутбук%',
            '>=DATE_CREATE': '2025-01-01',
            '<=DATE_CREATE': '2025-12-31',
          },
          ELEMENT_ORDER: {
            NAME: 'asc',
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
        console.info('Fetched elements:', result.length, result[0]?.ID, result[0]?.NAME)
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
      async function getListElements() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // lists.element.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              SELECT: [
                'ID',
                'CODE',
                'NAME',
                'IBLOCK_SECTION_ID',
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003',
              ],
              FILTER: {
                NAME: '%ноутбук%',
                '>=DATE_CREATE': '2025-01-01',
                '<=DATE_CREATE': '2025-12-31',
              },
              ELEMENT_ORDER: {
                NAME: 'asc',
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
          console.info('Fetched elements:', result.length, result[0]?.ID, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getListElements)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "ID",
        "CODE",
        "NAME",
        "IBLOCK_SECTION_ID",
        "DATE_CREATE",
        "PROPERTY_951",
        "PROPERTY_1003",
    ]

    element_filter = {
        "NAME": "%ноутбук%",
        "<=DATE_CREATE": "2025-12-31",
        ">=DATE_CREATE": "2025-01-01",
    }

    element_order = {
        "NAME": "asc",
    }

    try:
        bitrix_response = client.lists.element.get(
            iblock_type_id='lists',
            iblock_id=47,
            select=select,
            filter=element_filter,
            element_order=element_order,
            start=0,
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

    Пример `as_list`: получение всех страниц одним списком

    ```python
    bitrix_response = client.lists.element.get(
        iblock_type_id='lists',
        iblock_id=47,
        select=select,
        filter=element_filter,
        element_order=element_order,
    ).as_list().response

    for element in bitrix_response.result:
        print(element["ID"], element["NAME"])
    ```

    Пример `as_list_fast`: обход по `ID` без своей сортировки

    ```python
    # ELEMENT_ORDER и start не передавайте: порядок и страницы задает SDK
    bitrix_response = client.lists.element.get(
        iblock_type_id='lists',
        iblock_id=47,
        select=select,
        filter=element_filter,
    ).as_list_fast(descending=True).response

    for element in bitrix_response.result:
        print(element["ID"], element["NAME"])
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'lists.element.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'SELECT' => [
                        'ID',
                        'CODE',
                        'NAME',
                        'IBLOCK_SECTION_ID',
                        'DATE_CREATE',
                        'PROPERTY_951',
                        'PROPERTY_1003'
                    ],
                    'FILTER' => [
                        'NAME' => '%ноутбук%',
                        '>=DATE_CREATE' => '2025-01-01',
                        '<=DATE_CREATE' => '2025-12-31'
                    ],
                    'ELEMENT_ORDER' => [
                        'NAME' => 'asc'
                    ],
                    'start' => 0
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching list element: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "lists.element.get",
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            SELECT: [
                'ID',
                'CODE',
                'NAME',
                'IBLOCK_SECTION_ID',
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003'
            ],
            FILTER: {
                NAME: '%ноутбук%',
                '>=DATE_CREATE': '2025-01-01',
                '<=DATE_CREATE': '2025-12-31'
            },
            ELEMENT_ORDER: {
                NAME: 'asc'
            },
            start: 0
        },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                console.log(res.data());

                if (res.more()) {
                    res.next();
                }
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'SELECT' => [
                'ID',
                'CODE',
                'NAME',
                'IBLOCK_SECTION_ID',
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003'
            ],
            'FILTER' => [
                'NAME' => '%ноутбук%',
                '>=DATE_CREATE' => '2025-01-01',
                '<=DATE_CREATE' => '2025-12-31'
            ],
            'ELEMENT_ORDER' => [
                'NAME' => 'asc'
            ],
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.element.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      47,
    	"SELECT":         []string{"ID", "CODE", "NAME", "IBLOCK_SECTION_ID", "DATE_CREATE", "PROPERTY_951", "PROPERTY_1003"},
    	"FILTER": b24.Params{
    		"NAME":          "%ноутбук%",
    		"<=DATE_CREATE": "2025-12-31",
    		">=DATE_CREATE": "2025-01-01",
    	},
    	"ELEMENT_ORDER": b24.Params{
    		"NAME": "asc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.element.get: %w", err)
    }

    var items []struct {
    	ID              b24.ID            `json:"ID"`
    	Name            string            `json:"NAME"`
    	Code            *string           `json:"CODE"`
    	IblockSectionID *string           `json:"IBLOCK_SECTION_ID"`
    	DateCreate      string            `json:"DATE_CREATE,omitempty"`
    	Property951     map[string]string `json:"PROPERTY_951,omitempty"`
    	Property1003    map[string]string `json:"PROPERTY_1003,omitempty"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 47,
        "SELECT": [
            "ID",
            "CODE",
            "NAME",
            "IBLOCK_SECTION_ID",
            "DATE_CREATE",
            "PROPERTY_951",
            "PROPERTY_1003"
        ],
        "FILTER": {
            "NAME": "%ноутбук%",
            "<=DATE_CREATE": "2025-12-31",
            ">=DATE_CREATE": "2025-01-01"
        },
        "ELEMENT_ORDER": {"NAME": "asc"},
        "start": 0
    });
    let result: Value = client.call_json("lists.element.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "6999",
            "NAME": "Закупка ноутбуков",
            "IBLOCK_SECTION_ID": null,
            "CODE": "laptop_purchase",
            "DATE_CREATE": "11/19/2025 01:59:20 pm",
            "PROPERTY_1003": {
                "3747": "12/31/2024 11:59:59 pm"
            },
            "PROPERTY_951": {
                "3743": "15",
                "3745": "27"
            }
        },
        {
            "ID": "7011",
            "NAME": "Закупка ноутбуков для бухгалтерии",
            "IBLOCK_SECTION_ID": "13",
            "CODE": "laptop_purchase_accounting",
            "DATE_CREATE": "11/18/2025 10:15:42 am",
            "PROPERTY_951": {
                "3761": "15"
            }
        }
    ],
    "total": 2,
    "time": {
        "start": 1763656328,
        "finish": 1763656328.442951,
        "duration": 0.442950963973999,
        "processing": 0,
        "date_start": "2025-11-19T14:32:08+03:00",
        "date_finish": "2025-11-19T14:32:08+03:00",
        "operating_reset_at": 1763656928,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Массив элементов. Если передан `ELEMENT_ID` или `ELEMENT_CODE`, в массиве один элемент [(подробное описание)](#element).

Пустой массив означает, что в списке нет элементов, элементы не соответствуют фильтру или элемента с указанным `ELEMENT_ID` или `ELEMENT_CODE` нет. Для несуществующего элемента пустой массив приходит пользователю с правом чтения всего списка. Если у пользователя есть права только на отдельные элементы, метод вернет ошибку `ACCESS_DENIED` ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Приходит, если найдено больше элементов, чем помещается на текущей странице ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных элементов. Если элементов нет, поле не возвращается ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент result {#element}

Состав полей зависит от `SELECT` и от полей, добавленных в список. Если `SELECT` не передан, приходят поля `ID`, `IBLOCK_ID`, `NAME`, `IBLOCK_SECTION_ID`, `CREATED_BY`, `BP_PUBLISHED`, `CODE`, остальные системные поля списка и все заполненные свойства. Значения полей приходят строками.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор элемента ||
|| **IBLOCK_ID**
[`string`](../../data-types.md) | Идентификатор списка ||
|| **NAME**
[`string`](../../data-types.md) | Название элемента ||
|| **IBLOCK_SECTION_ID**
[`string`](../../data-types.md) | Идентификатор раздела списка. `null`, если элемент не в разделе ||
|| **CREATED_BY**
[`string`](../../data-types.md) | Идентификатор пользователя, создавшего элемент ||
|| **CREATED_USER_NAME**
[`string`](../../data-types.md) | Имя пользователя, создавшего элемент. Приходит, если в списке есть поле «Кем создан» ||
|| **MODIFIED_BY**
[`string`](../../data-types.md) | Идентификатор пользователя, изменившего элемент. Приходит, если в списке есть поле «Кем изменен» ||
|| **USER_NAME**
[`string`](../../data-types.md) | Имя пользователя, изменившего элемент. Приходит вместе с `MODIFIED_BY` ||
|| **BP_PUBLISHED**
[`string`](../../data-types.md) | Признак публикации в рамках бизнес-процесса:
- `Y` — опубликован
- `N` — не опубликован ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код элемента. `null` или пустая строка, если код не задан ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Дата создания элемента в формате Битрикс24, например `12/09/2025 12:49:30 pm`. Приходит, если в списке есть поле «Дата создания» ||
|| **PROPERTY_PropertyId**
[`object`](../../data-types.md) | Значения пользовательского свойства с идентификатором `PropertyId` [(подробное описание)](#property) ||
|#

Поля `TIMESTAMP_X`, `ACTIVE_FROM`, `ACTIVE_TO`, `SORT`, `PREVIEW_TEXT`, `DETAIL_TEXT`, `PREVIEW_PICTURE`, `DETAIL_PICTURE` приходят, если они добавлены в список.

Если в `ELEMENT_ORDER` указано свойство, в каждый элемент добавляются служебные поля сортировки `PROPERTY_PropertyId_VALUE` и `PROPERTY_PropertyId_VALUE_ID`, для свойства типа Число — еще `PROPERTY_PropertyId_VALUE_NUM`. Они приходят, даже если свойства нет в `SELECT`.

#### Значения свойства PROPERTY_PropertyId {#property}

Значения свойства приходят объектом: ключ — идентификатор значения свойства, значение — само значение. У одиночного свойства в объекте один ключ, у множественного — по ключу на каждое значение. Идентификаторы значений нужны, чтобы изменить или удалить конкретное значение методом [lists.element.update](./lists-element-update.md).

```json
{
    "PROPERTY_951": {
        "3743": "15",
        "3745": "27"
    }
}
```

В примере свойство `951` типа «Привязка к сотруднику» хранит два значения: сотрудников `15` и `27`. У значений идентификаторы `3743` и `3745`.

Формат значения зависит от типа свойства:
- `S`, `N`, `L`, `E`, `S:employee`, `S:ECrm` — строка со значением, идентификатором варианта списка, элемента, сотрудника или объекта CRM. Число приходит строкой с точкой, например `"12.5"`
- `S:Date`, `S:DateTime` — строка с датой в формате Битрикс24
- `F` — строка с идентификатором файла. Ссылку на файл возвращает метод [lists.element.get.file.url](./lists-element-get-file-url.md)
- `S:DiskFile` — массив идентификаторов прикрепленных файлов Диска

Свойства без значений в ответ не попадают. Типы свойств списка возвращает метод [lists.field.get](../fields/lists-field-get.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Filter operation not allowed: @"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан параметр `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка либо `SOCNET_GROUP_ID` передан для списка не типа `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права читать элементы списка или элемент с указанным `ELEMENT_ID` или `ELEMENT_CODE` ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе из `SOCNET_GROUP_ID` выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы из `SOCNET_GROUP_ID` или группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_ARGUMENT` | Filter operation not allowed: @ | В `FILTER` передан неподдерживаемый префикс. В тексте ошибки — переданный префикс ||
|| `400` | `ERROR_ARGUMENT` | Filter field not allowed: IBLOCK_SECTION_ID | В `FILTER` передано поле, по которому нельзя фильтровать. В тексте ошибки — название поля ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
