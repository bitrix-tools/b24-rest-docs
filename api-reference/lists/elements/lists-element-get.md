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
- `lists_socnet` — списки групп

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
[`integer`](../../data-types.md) | Идентификатор элемента.

Идентификатор можно получить с помощью метода [lists.element.get](./lists-element-get.md) ||
|| **ELEMENT_CODE**
[`string`](../../data-types.md) | Символьный код элемента.

Код можно получить с помощью метода [lists.element.get](./lists-element-get.md)

{% note info "" %}

Чтобы получить данные элемента, необходимо указать хотя бы один из параметров: `ELEMENT_ID` и `ELEMENT_CODE`

{% endnote %} ||
|| **SELECT**
[`array`](../../data-types.md) | Массив содержит список полей, которые необходимо выбрать. Если поля не указаны, возвращаются все доступные по умолчанию.

Доступные поля:
- `ID` — идентификатор элемента
- `CODE` — код элемента
- `NAME` — название элемента
- `IBLOCK_SECTION_ID` — идентификатор раздела, в который добавляется элемент
- `CREATED_BY` — идентификатор пользователя, создавшего элемент
- `CREATED_USER_NAME` — имя пользователя, создавшего элемент (устаревшее)
- `ACTIVE_TO` — дата окончания активности (устаревшее)
- `BP_PUBLISHED` — публикация в рамках бизнес-процесса (устаревшее)
- `DATE_CREATE` — дата создания элемента
- `PREVIEW_TEXT` — текст анонса (устаревшее)
- `DETAIL_TEXT` — детальный текст (устаревшее)
- `SORT` — сортировка
- `PREVIEW_TEXT_TYPE` — тип текста анонса (устаревшее)
- `DETAIL_TEXT_TYPE` — тип детального текста (устаревшее)
- `PROPERTY_PropertyId` — пользовательские свойства

  Идентификатор свойства можно получить с помощью метода [lists.field.get](../fields/lists-field-get.md).

Поле `ID` приходит всегда. Поля и свойства, которых нет в списке, метод пропускает без ошибки
||
|| **FILTER**
[`object`] | Объект для фильтрации полей элементов в формате `{"field_1": "value_1", ... "field_N": "value_N"}`. Фильтруемое поле может принимать значения:

- `ID` — идентификатор элемента
- `NAME` — название элемента
- `IBLOCK_SECTION_ID` — идентификатор раздела, в который добавляется элемент
- `CREATED_BY` — идентификатор пользователя, создавшего элемент
- `ACTIVE_TO` — дата окончания активности (устаревшее)
- `BP_PUBLISHED` — публикация в рамках бизнес-процесса (устаревшее)
- `DATE_CREATE` — дата создания элемента
- `PREVIEW_TEXT` — текст анонса (устаревшее)
- `DETAIL_TEXT` — детальный текст (устаревшее)
- `SORT` — сортировка
- `PREVIEW_TEXT_TYPE` — тип текста анонса (устаревшее)
- `DETAIL_TEXT_TYPE` — тип детального текста (устаревшее)
- `PROPERTY_PropertyId` — пользовательские свойства

  Идентификатор свойства можно получить с помощью метода [lists.field.get](../fields/lists-field-get.md).

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `=` — равно, точное совпадение. Используется по умолчанию
- `!=`, `!` — не равно
- `@` — IN, в качестве значения передается массив
- `!@` — NOT IN, в качестве значения передается массив
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, начинающиеся с «мол»
    - `"%мол"` — ищет значения, заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где «мол» может быть в любой позиции
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск идет с обеих сторон
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, не начинающиеся с «мол»
    - `"%мол"` — ищет значения, не заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где подстроки «мол» нет в любой позиции

Для поля `ID` поддерживаются префиксы `=`, `!`, `>`, `>=`, `<`, `<=`. Операторы `!=`, `@`, `!@`, `=%`, `!=%` для него не поддерживаются. Если передать неподдерживаемый оператор, метод вернет ошибку `ERROR_ARGUMENT`.

Фильтр `{"FILTER": {">=ID": 6983}}` вернет элементы с идентификатором `6983` и больше. Чтобы получить один конкретный элемент, укажите его идентификатор в параметре `ELEMENT_ID`.

Если не передать идентификатор элемента и не задать условия для фильтрации, будут возвращены все элементы списка
||
|| **ELEMENT_ORDER**
[`object`](../../data-types.md) | Объект для сортировки полей элементов в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Направление сортировки может принимать значения:
- `asc` — по возрастанию
- `desc` — по убыванию
  
Не поддерживается сортировка множественных свойств, а также свойств:
- `S:Money` — тип деньги
- `PREVIEW_TEXT`
- `DETAIL_TEXT`
- `S:ECrm` — тип привязка к элементам CRM
- `S:map_yandex` — тип привязка к Яндекс.Карте
- `S:DiskFile` — тип Файл (Диск)
- `IBLOCK_SECTION_ID` ||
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
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_ID":6999,"SELECT":["ID","CODE","NAME","IBLOCK_SECTION_ID","DATE_CREATE","PROPERTY_951","PROPERTY_1003"],"FILTER":{"NAME":"%Тестовый%","<=DATE_CREATE":"2025-12-31",">=DATE_CREATE":"2025-01-01"},"ELEMENT_ORDER":{"NAME":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_ID":6999,"SELECT":["ID","CODE","NAME","IBLOCK_SECTION_ID","DATE_CREATE","PROPERTY_951","PROPERTY_1003"],"FILTER":{"NAME":"%Тестовый%","<=DATE_CREATE":"2025-12-31",">=DATE_CREATE":"2025-01-01"},"ELEMENT_ORDER":{"NAME":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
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
      CODE: string
      IBLOCK_SECTION_ID: string | null
      CREATED_BY: string
      PROPERTY_951: Record<string, string>
      PROPERTY_1003: Record<string, string>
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
          ELEMENT_ID: 6999,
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
            NAME: '%Test%',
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
              ELEMENT_ID: 6999,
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
                NAME: '%Test%',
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

    filter = {
        "NAME": "%Тестовый%",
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
            element_id=6999,
            select=select,
            filter=filter,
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
                    'ELEMENT_ID' => 6999,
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
                        'NAME' => '%Тестовый%',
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
        processData($result);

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
            ELEMENT_ID: 6999,
            SELECT: [
                'ID',
                'CODE',
                'NAME',
                `IBLOCK_SECTION_ID`,
                'DATE_CREATE',
                'PROPERTY_951',
                'PROPERTY_1003'
            ],
            FILTER: {
                NAME: '%Тестовый%',
                '>=DATE_CREATE': '2025-01-01',
                '<=DATE_CREATE': '2025-12-31'
            },
            ELEMENT_ORDER: {
                NAME: 'asc'
            }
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
            'ELEMENT_ID' => 6999,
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
                'NAME' => '%Тестовый%',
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
    	"ELEMENT_ID":     6999,
    	"SELECT":         []string{"ID", "CODE", "NAME", "IBLOCK_SECTION_ID", "DATE_CREATE", "PROPERTY_951", "PROPERTY_1003"},
    	"FILTER": b24.Params{
    		"NAME":          "%Тестовый%",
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
    	ID        b24.ID `json:"ID"`
    	Name      string `json:"NAME"`
    	CreatedBy string `json:"CREATED_BY"`
    	Code      string `json:"CODE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
        "ID": "6999",
        "NAME": "Тестовый элемент",
        "IBLOCK_SECTION_ID": null,
        "CREATED_BY": "1269",
        "CODE": "test_element",
        "PROPERTY_951": {
            "3743": "1269",
            "3745": "1271"
        },
        "PROPERTY_1003": {
            "3747": "12/31/2024 11:59:59 pm"
        }
        }
    ],
    "total": 1,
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

Пустой массив означает, что в списке нет элементов, элементы не соответствуют фильтру или элемента с указанным `ELEMENT_ID` нет. Ошибки в этом случае метод не возвращает ||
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
[`string`](../../data-types.md) | Символьный код элемента. `null`, если код не задан ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Дата создания элемента в формате Битрикс24, например `12/09/2025 12:49:30 pm`. Приходит, если в списке есть поле «Дата создания» ||
|| **PROPERTY_PropertyId**
[`object`](../../data-types.md) | Значения пользовательского свойства с идентификатором `PropertyId` [(подробное описание)](#property) ||
|#

Поля `ACTIVE_FROM`, `ACTIVE_TO`, `SORT`, `PREVIEW_TEXT`, `DETAIL_TEXT`, `PREVIEW_TEXT_TYPE`, `DETAIL_TEXT_TYPE` приходят, если они добавлены в список.

#### Значения свойства PROPERTY_PropertyId {#property}

Значения свойства приходят объектом: ключ — идентификатор значения свойства, значение — само значение. У одиночного свойства в объекте один ключ, у множественного — по ключу на каждое значение. Идентификаторы значений нужны, чтобы изменить или удалить конкретное значение методом [lists.element.update](./lists-element-update.md).

```json
{
    "PROPERTY_951": {
        "3743": "1269",
        "3745": "1271"
    }
}
```

В примере свойство `951` типа «Привязка к сотруднику» хранит два значения: сотрудников `1269` и `1271`. У значений идентификаторы `3743` и `3745`.

Формат значения зависит от типа свойства:
- `S`, `N`, `L`, `E`, `S:employee`, `S:ECrm` — строка с значением, идентификатором варианта списка, элемента, сотрудника или объекта CRM
- `S:Date`, `S:DateTime` — строка с датой в формате Битрикс24
- `F` — строка с идентификатором файла. Ссылку на файл возвращает метод [lists.element.get.file.url](./lists-element-get-file-url.md)
- `S:DiskFile` — массив идентификаторов прикрепленных файлов Диска

Свойства без значений в ответ не попадают. Типы свойств списка возвращает метод [lists.field.get](../fields/lists-field-get.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description":"Required parameter is missing"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter `X` is missing | Обязательный параметр не передан ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Инфоблок не найден ||
|| `400` | `ACCESS_DENIED` | Access denied | Недостаточно прав для чтения коллекции элементов или элемента с указанным `ELEMENT_ID`/`ELEMENT_CODE` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
