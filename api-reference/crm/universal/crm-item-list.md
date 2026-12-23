# Получить список элементов crm.item.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Кто может выполнять метод: любой пользователь с правом «чтения» элементов объекта CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.list](../rest-v3/items/crm-entity-list-rest-v3.md). Для документов CRM и документов КЭДО аналога в REST 3.0 пока нет, для них используйте этот метод.

{% endnote %}

Метод `crm.item.list` получает список элементов определенного типа объекта CRM. Элементы, на чтение которых у пользователя нет прав, в выборку не попадают.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../../data-types.md) | Идентификатор [системного](../data-types.md#object_type) или [пользовательского типа](./user-defined-object-types/index.md), чьи элементы нужно получить.

Поддерживаемые системные типы: лид — `1`, сделка — `2`, контакт — `3`, компания — `4`, предложение — `7`, счет — `31`, документ CRM — `36`, документ КЭДО — `39`. Для остальных типов, например для старого счета `5`, метод возвращает ошибку `ENTITY_TYPE_NOT_SUPPORTED`. Все типы приведены в [справочнике типов объектов CRM](../data-types.md#object_type). Идентификатор `entityTypeId` смарт-процесса можно узнать методом [crm.type.list](./user-defined-object-types/crm-type-list.md) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые должны быть заполнены у элементов в выборке.

Может содержать в себе только названия полей элемента или `'*'`.

Список всех доступных полей для выборки можно узнать методом [`crm.item.fields`](./crm-item-fields.md). Перечень стандартных полей доступен в статье [Поля объектов CRM](./object-fields.md)

Поле `fm` (множественные поля: телефоны, e-mail, мессенджеры) можно запросить в `select` по имени, например `select: ['id', 'fm']`, или получить вместе со всеми полями через `select: ['*']`. Фильтровать и сортировать по `fm` нельзя
||
|| **filter**
[`object`](../../data-types.md) |
Объект формата:
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```
где
- `field_n` — название поля по которому будет отфильтрована выборка элементов
- `value_n` — значение фильтра

Фильтр может иметь неограниченную вложенность и количество условий.
По умолчанию все условия соединяются друг с другом как `AND` (логическое И). Если нужно использовать `OR` (Логическое ИЛИ), то можно передать специальный ключ `logic` со значением `OR`.

К ключам `field_n` можно добавить префикс, уточняющий работу фильтра.
Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `@` — IN, в качестве значения передается массив
- `!@` — NOT IN, в качестве значения передается массив
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, начинающиеся с «мол»
    - `"%мол"` — ищет значения, заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где «мол» может быть в любой позиции
- `%=` — LIKE (аналогично `=%`)
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск идет с обеих сторон
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, не начинающиеся с «мол»
    - `"%мол"` — ищет значения, не заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где подстроки «мол» нет в любой позиции
- `!%=` — NOT LIKE (аналогично `!=%`)
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно

Список всех доступных полей для фильтрации можно узнать методом [`crm.item.fields`](./crm-item-fields.md). Перечень стандартных полей доступен в статье [Поля объектов CRM](./object-fields.md)

Для некоторых предопределенных связей фильтр `parentIdN` возвращает ошибку `INVALID_ARG_VALUE`. Например, при фильтрации предложений по связи со сделкой метод возвращает `Invalid filter: field 'PARENT_ID_2' is not allowed in filter`. Для таких связей используйте собственное поле объекта: у предложений — `dealId`.

Для фильтрации по пользовательским полям типа `boolean` передавайте в `filter` значения `1` или `0`, даже если при получении или изменении элемента значение такого поля передается в формате `Y` или `N`. Например, для поля `ufCrm2_1234567890` используйте фильтр `{"ufCrm2_1234567890": 1}`. Формат `Y` или `N` в фильтре для пользовательских полей типа `boolean` не поддерживается.
||
|| **order**
[`object`](../../data-types.md) |
Объект формата:
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```
где
- `field_n` — название поля по которому будет произведена сортировка выборки элементов
- `value_n` — значение типа `string` равное:
  - `ASC` — сортировка по возрастанию
  - `DESC` — сортировка по убыванию

Список всех доступных полей для сортировки можно узнать методом [`crm.item.fields`](./crm-item-fields.md). Перечень стандартных полей доступен в статье [Поля объектов CRM](./object-fields.md)
||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы
||
|| **useOriginalUfNames**
[`char`](../../data-types.md) | Параметр для управления форматом имен пользовательских полей в запросе и ответе.   
Возможные значения:

- `Y` — оригинальные имена пользовательских полей, например `UF_CRM_2_1639669411830`
- `N` — имена пользовательских полей в camelCase, например `ufCrm2_1639669411830`

По умолчанию — `N` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Получить список лидов, у которых:

- заполнено имя или фамилия
- стадия «В работе» `IN_PROCESS` или «Не обработан» `NEW`
- источник «Реклама» `ADVERTISING` или «Сайт» `WEB`
- ответственный — пользователь с идентификатором `1` или `6`
- сумма от 5000 до 20000
- сумма рассчитывается вручную

Отсортировать выборку по фамилии и имени по возрастанию.

Выбрать только поля `id`, `title`, `name`, `lastName`, `stageId`, `sourceId`, `assignedById`, `opportunity`, `isManualOpportunity`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1,"select":["id","title","lastName","name","stageId","sourceId","assignedById","opportunity","isManualOpportunity"],"filter":{"0":{"logic":"OR","0":{"!=name":""},"1":{"!=lastName":""}},"@stageId":["NEW","IN_PROCESS"],"@sourceId":["WEB","ADVERTISING"],"@assignedById":[1,6],">=opportunity":5000,"<=opportunity":20000,"isManualOpportunity":"Y"},"order":{"lastName":"ASC","name":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":1,"select":["id","title","lastName","name","stageId","sourceId","assignedById","opportunity","isManualOpportunity"],"filter":{"0":{"logic":"OR","0":{"!=name":""},"1":{"!=lastName":""}},"@stageId":["NEW","IN_PROCESS"],"@sourceId":["WEB","ADVERTISING"],"@assignedById":[1,6],">=opportunity":5000,"<=opportunity":20000,"isManualOpportunity":"Y"},"order":{"lastName":"ASC","name":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CrmItem = {
      id: number
      assignedById: number
      stageId: string
      opportunity: number
      sourceId: string
      title: string
      name: string
      lastName: string | null
      isManualOpportunity: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmItemListResult = {
      items: CrmItem[]
    }

    try {
      // crm.item.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CrmItemListResult>({
        method: 'crm.item.list',
        params: {
          entityTypeId: 1,
          select: [
            'id',
            'title',
            'lastName',
            'name',
            'stageId',
            'sourceId',
            'assignedById',
            'opportunity',
            'isManualOpportunity',
          ],
          filter: {
            '0': {
              logic: 'OR',
              '0': {
                '!=name': '',
              },
              '1': {
                '!=lastName': '',
              },
            },
            '@stageId': ['NEW', 'IN_PROCESS'],
            '@sourceId': ['WEB', 'ADVERTISING'],
            '@assignedById': [1, 6],
            '>=opportunity': 5000,
            '<=opportunity': 20000,
            isManualOpportunity: 'Y',
          },
          order: {
            lastName: 'ASC',
            name: 'ASC',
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
        console.info('Fetched items:', result.items.length, result.items)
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
      async function getCrmItemList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.item.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.list',
            params: {
              entityTypeId: 1,
              select: [
                'id',
                'title',
                'lastName',
                'name',
                'stageId',
                'sourceId',
                'assignedById',
                'opportunity',
                'isManualOpportunity',
              ],
              filter: {
                '0': {
                  logic: 'OR',
                  '0': {
                    '!=name': '',
                  },
                  '1': {
                    '!=lastName': '',
                  },
                },
                '@stageId': ['NEW', 'IN_PROCESS'],
                '@sourceId': ['WEB', 'ADVERTISING'],
                '@assignedById': [1, 6],
                '>=opportunity': 5000,
                '<=opportunity': 20000,
                isManualOpportunity: 'Y',
              },
              order: {
                lastName: 'ASC',
                name: 'ASC',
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
          console.info('Fetched items:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getCrmItemList)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.list(
            entity_type_id=1,
            select=[
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        "!=name": "",
                    },
                    "1": {
                        "!=lastName": "",
                    },
                },
                "@stageId": [
                    "NEW",
                    "IN_PROCESS",
                ],
                "@sourceId": [
                    "WEB",
                    "ADVERTISING",
                ],
                "@assignedById": [
                    1,
                    6,
                ],
                ">=opportunity": 5000,
                "<=opportunity": 20000,
                "isManualOpportunity": "Y",
            },
            order={
                "lastName": "ASC",
                "name": "ASC",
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

    Пример `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.list(
            entity_type_id=1,
            select=[
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        "!=name": "",
                    },
                    "1": {
                        "!=lastName": "",
                    },
                },
                "@stageId": [
                    "NEW",
                    "IN_PROCESS",
                ],
                "@sourceId": [
                    "WEB",
                    "ADVERTISING",
                ],
                "@assignedById": [
                    1,
                    6,
                ],
                ">=opportunity": 5000,
                "<=opportunity": 20000,
                "isManualOpportunity": "Y",
            },
            order={
                "lastName": "ASC",
                "name": "ASC",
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
        bitrix_response = client.crm.item.list(
            entity_type_id=1,
            select=[
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        "!=name": "",
                    },
                    "1": {
                        "!=lastName": "",
                    },
                },
                "@stageId": [
                    "NEW",
                    "IN_PROCESS",
                ],
                "@sourceId": [
                    "WEB",
                    "ADVERTISING",
                ],
                "@assignedById": [
                    1,
                    6,
                ],
                ">=opportunity": 5000,
                "<=opportunity": 20000,
                "isManualOpportunity": "Y",
            },
            order={
                "lastName": "ASC",
                "name": "ASC",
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
        $entityTypeId = 1;
        $order = [
            'lastName' => 'ASC',
            'name'     => 'ASC',
        ];
        $filter = [
            '0' => [
                'logic' => 'OR',
                '0'     => ['!=name' => ''],
                '1'     => ['!=lastName' => ''],
            ],
            '@stageId'            => ['NEW', 'IN_PROCESS'],
            '@sourceId'           => ['WEB', 'ADVERTISING'],
            '@assignedById'       => [1, 6],
            '>=opportunity'       => 5000,
            '<=opportunity'       => 20000,
            'isManualOpportunity' => 'Y',
        ];
        $select = [
            'id',
            'title',
            'lastName',
            'name',
            'stageId',
            'sourceId',
            'assignedById',
            'opportunity',
            'isManualOpportunity',
        ];
        $startItem = 0;

        $itemsResult = $serviceBuilder
            ->getCRMScope()
            ->item()
            ->list($entityTypeId, $order, $filter, $select, $startItem);

        foreach ($itemsResult->getItems() as $item) {
            print("ID: " . $item->id . PHP_EOL);
            print("Title: " . $item->title . PHP_EOL);
            print("Stage ID: " . $item->stageId . PHP_EOL);
            print("Opportunity: " . $item->opportunity . PHP_EOL);
            print(PHP_EOL);
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage() . PHP_EOL);
    }
    ```

- BX24.js

    ```js
        BX24.callMethod(
            'crm.item.list',
            {
                entityTypeId: 1,
                select: [
                    "id", 
                    "title",
                    "lastName",
                    "name",
                    "stageId", 
                    "sourceId", 
                    "assignedById", 
                    "opportunity", 
                    "isManualOpportunity",
                ],
                filter: {
                    "0": {
                        logic: "OR",
                        "0": {
                            "!=name": "",
                        },
                        "1": {
                            "!=lastName": "",
                        },
                    },
                    "@stageId": ["NEW", "IN_PROCESS"],
                    "@sourceId": ['WEB', "ADVERTISING"],
                    "@assignedById": [1, 6],
                    ">=opportunity": 5000,
                    "<=opportunity": 20000,
                    "isManualOpportunity": "Y",
                },
                order: {
                    lastName: 'ASC',
                    name: 'ASC',
                },
            },
            (result) => {
                if (result.error())
                {
                    console.error(result.error());

                    return;
                }

                console.info(result.data());
            },
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.list',
        [
            'entityTypeId' => 1,
            'select' => [
                "id",
                "title",
                "lastName",
                "name",
                "stageId",
                "sourceId",
                "assignedById",
                "opportunity",
                "isManualOpportunity",
            ],
            'filter' => [
                "0" => [
                    "logic" => "OR",
                    "0" => [
                        "!=name" => "",
                    ],
                    "1" => [
                        "!=lastName" => "",
                    ],
                ],
                "@stageId" => ["NEW", "IN_PROCESS"],
                "@sourceId" => ['WEB', "ADVERTISING"],
                "@assignedById" => [1, 6],
                ">=opportunity" => 5000,
                "<=opportunity" => 20000,
                "isManualOpportunity" => "Y",
            ],
            'order' => [
                'lastName' => 'ASC',
                'name' => 'ASC',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.item.list", b24.Params{
    	"entityTypeId": 1,
    	"select":       []string{"id", "title", "lastName", "name", "stageId", "sourceId", "assignedById", "opportunity", "isManualOpportunity"},
    	"filter": b24.Params{
    		"0": b24.Params{
    			"logic": "OR",
    			"0": b24.Params{
    				"!=name": "",
    			},
    			"1": b24.Params{
    				"!=lastName": "",
    			},
    		},
    		"@stageId":            []string{"NEW", "IN_PROCESS"},
    		"@sourceId":           []string{"WEB", "ADVERTISING"},
    		"@assignedById":       []int{1, 6},
    		">=opportunity":       5000,
    		"<=opportunity":       20000,
    		"isManualOpportunity": "Y",
    	},
    	"order": b24.Params{
    		"lastName": "ASC",
    		"name":     "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.item.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	AssignedByID b24.ID `json:"assignedById"`
    	StageID      string `json:"stageId"`
    	Opportunity  int    `json:"opportunity"`
    	SourceID     string `json:"sourceId"`
    	Title        string `json:"title"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "entityTypeId": 1,
        "select": [
            "id",
            "title",
            "lastName",
            "name",
            "stageId",
            "sourceId",
            "assignedById",
            "opportunity",
            "isManualOpportunity"
        ],
        "filter": {
            "0": {
                "logic": "OR",
                "0": {"!=name": ""},
                "1": {"!=lastName": ""}
            },
            "@stageId": ["NEW", "IN_PROCESS"],
            "@sourceId": ["WEB", "ADVERTISING"],
            "@assignedById": [1, 6],
            ">=opportunity": 5000,
            "<=opportunity": 20000,
            "isManualOpportunity": "Y"
        },
        "order": {"lastName": "ASC", "name": "ASC"}
    });
    let page = client.call("crm.item.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

### Пример запроса с фильтром по дате с логикой OR

Получить сделки `entityTypeId = 2`, созданные в одну из двух дат. Для каждой даты задан диапазон от начала до конца суток. Выбрать только поля `id`, `title` и `createdTime`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"select":["id","title","createdTime"],"filter":{"0":{"logic":"OR","0":{">=createdTime":"2025-10-31T00:00:00+02:00","<createdTime":"2025-11-01T00:00:00+02:00"},"1":{">=createdTime":"2025-02-28T00:00:00+02:00","<createdTime":"2025-03-01T00:00:00+02:00"}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"select":["id","title","createdTime"],"filter":{"0":{"logic":"OR","0":{">=createdTime":"2025-10-31T00:00:00+02:00","<createdTime":"2025-11-01T00:00:00+02:00"},"1":{">=createdTime":"2025-02-28T00:00:00+02:00","<createdTime":"2025-03-01T00:00:00+02:00"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CrmItem = {
      id: number
      title: string
      createdTime: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CrmItemListResult = {
      items: CrmItem[]
    }

    try {
      // crm.item.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CrmItemListResult>({
        method: 'crm.item.list',
        params: {
          entityTypeId: 2,
          select: ['id', 'title', 'createdTime'],
          filter: {
            '0': {
              logic: 'OR',
              '0': {
                '>=createdTime': '2025-10-31T00:00:00+02:00',
                '<createdTime': '2025-11-01T00:00:00+02:00',
              },
              '1': {
                '>=createdTime': '2025-02-28T00:00:00+02:00',
                '<createdTime': '2025-03-01T00:00:00+02:00',
              },
            },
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
        console.info('Fetched items:', result.items.length, result.items)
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
      async function getCrmItemListByDate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.item.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.list',
            params: {
              entityTypeId: 2,
              select: ['id', 'title', 'createdTime'],
              filter: {
                '0': {
                  logic: 'OR',
                  '0': {
                    '>=createdTime': '2025-10-31T00:00:00+02:00',
                    '<createdTime': '2025-11-01T00:00:00+02:00',
                  },
                  '1': {
                    '>=createdTime': '2025-02-28T00:00:00+02:00',
                    '<createdTime': '2025-03-01T00:00:00+02:00',
                  },
                },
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
          console.info('Fetched items:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getCrmItemListByDate)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.list(
            entity_type_id=2,
            select=[
                "id",
                "title",
                "createdTime",
            ],
            filter={
                "0": {
                    "logic": "OR",
                    "0": {
                        ">=createdTime": "2025-10-31T00:00:00+02:00",
                        "<createdTime": "2025-11-01T00:00:00+02:00",
                    },
                    "1": {
                        ">=createdTime": "2025-02-28T00:00:00+02:00",
                        "<createdTime": "2025-03-01T00:00:00+02:00",
                    },
                },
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
        $entityTypeId = 2;
        $order = [];
        $filter = [
            "0" => [
                "logic" => "OR",
                "0" => [
                    ">=createdTime" => "2025-10-31T00:00:00+02:00",
                    "<createdTime" => "2025-11-01T00:00:00+02:00",
                ],
                "1" => [
                    ">=createdTime" => "2025-02-28T00:00:00+02:00",
                    "<createdTime" => "2025-03-01T00:00:00+02:00",
                ],
            ],
        ];
        $select = ['id', 'title', 'createdTime'];
        $startItem = 0;

        $itemsResult = $serviceBuilder
            ->getCRMScope()
            ->item()
            ->list($entityTypeId, $order, $filter, $select, $startItem);

        foreach ($itemsResult->getItems() as $item) {
            print("ID: " . $item->id . PHP_EOL);
            print("Title: " . $item->title . PHP_EOL);
            print("Created Time: " . $item->createdTime->format(DATE_ATOM) . PHP_EOL);
            print(PHP_EOL);
        }
    } catch (Throwable $e) {
        print("Error: " . $e->getMessage() . PHP_EOL);
    }
    ```

- BX24.js

    ```js
        BX24.callMethod(
            'crm.item.list',
            {
                entityTypeId: 2,
                select: ['id', 'title', 'createdTime'],
                filter: {
                    '0': {
                        logic: 'OR',
                        '0': {
                            '>=createdTime': '2025-10-31T00:00:00+02:00',
                            '<createdTime': '2025-11-01T00:00:00+02:00',
                        },
                        '1': {
                            '>=createdTime': '2025-02-28T00:00:00+02:00',
                            '<createdTime': '2025-03-01T00:00:00+02:00',
                        },
                    },
                },
            },
            function (result) {
                if (result.error()) {
                    console.error('crm.item.list error', result.error());
                    return;
                }

                const { items } = result.data();
                items.forEach((item) => {
                    console.log(`Deal #${item.id}: ${item.title} (${item.createdTime})`);
                });

                if (result.more()) {
                    result.next();
                }
            }
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.list',
        [
            'entityTypeId' => 2,
            'select' => ['id', 'title', 'createdTime'],
            'filter' => [
                "0" => [
                    "logic" => "OR",
                    "0" => [
                        ">=createdTime" => "2025-10-31T00:00:00+02:00",
                        "<createdTime" => "2025-11-01T00:00:00+02:00",
                    ],
                    "1" => [
                        ">=createdTime" => "2025-02-28T00:00:00+02:00",
                        "<createdTime" => "2025-03-01T00:00:00+02:00",
                    ],
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```


- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.item.list", b24.Params{
    	"entityTypeId": 2,
    	"select":       []string{"id", "title", "createdTime"},
    	"filter": b24.Params{
    		"0": b24.Params{
    			"logic": "OR",
    			"0": b24.Params{
    				">=createdTime": "2025-10-31T00:00:00+02:00",
    				"<createdTime":  "2025-11-01T00:00:00+02:00",
    			},
    			"1": b24.Params{
    				">=createdTime": "2025-02-28T00:00:00+02:00",
    				"<createdTime":  "2025-03-01T00:00:00+02:00",
    			},
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.item.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	AssignedByID b24.ID `json:"assignedById"`
    	StageID      string `json:"stageId"`
    	Opportunity  int    `json:"opportunity"`
    	SourceID     string `json:"sourceId"`
    	Title        string `json:"title"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "entityTypeId": 2,
        "select": ["id", "title", "createdTime"],
        "filter": {
            "0": {
                "logic": "OR",
                "0": {
                    ">=createdTime": "2025-10-31T00:00:00+02:00",
                    "<createdTime": "2025-11-01T00:00:00+02:00"
                },
                "1": {
                    ">=createdTime": "2025-02-28T00:00:00+02:00",
                    "<createdTime": "2025-03-01T00:00:00+02:00"
                }
            }
        }
    });
    let page = client.call("crm.item.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

Системные поля, закрытые для пользователя [настройкой видимости системных полей](../index.md#system-field-visibility), исключаются из ответа даже при указании в `select`. Условия `filter` и ключи `order` по закрытым полям молча отбрасываются без ошибки.

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 253,
                "assignedById": 6,
                "stageId": "NEW",
                "opportunity": 19000,
                "sourceId": "WEB",
                "title": "Лид #253",
                "name": "Админ",
                "lastName": null,
                "isManualOpportunity": "Y"
            },
            {
                "id": 255,
                "assignedById": 1,
                "stageId": "NEW",
                "opportunity": 19600,
                "sourceId": "WEB",
                "title": "Лид #255",
                "name": "Иван",
                "lastName": "Иванов",
                "isManualOpportunity": "Y"
            },
            {
                "id": 252,
                "assignedById": 1,
                "stageId": "NEW",
                "opportunity": 12000,
                "sourceId": "ADVERTISING",
                "title": "Лид #252",
                "name": "Иван",
                "lastName": "Котов",
                "isManualOpportunity": "Y"
            },
            {
                "id": 254,
                "assignedById": 6,
                "stageId": "IN_PROCESS",
                "opportunity": 19000,
                "sourceId": "ADVERTISING",
                "title": "Лид #254",
                "name": "Кот",
                "lastName": "Котов",
                "isManualOpportunity": "Y"
            }
        ]
    },
    "total": 4,
    "time": {
        "start": 1721724354.214286,
        "finish": 1721724354.805263,
        "duration": 0.5909769535064697,
        "processing": 0.24513697624206543,
        "date_start": "2024-07-23T10:45:54+02:00",
        "date_finish": "2024-07-23T10:45:54+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит единственный ключ `items` ||
|| **items**
[`item[]`](./object-fields.md) | Массив c информацией о найденных элементах.

Возвращаемые поля зависят от параметра `select`, [описание полей](./object-fields.md) ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных элементов ||
|| **next**
[`integer`](../../data-types.md) | Содержит значение, которое нужно передать в следующий запрос в параметр `start`, чтобы получить следующую порцию данных.

Параметр `next` появляется в ответе, если количество элементов, соответствующих вашему запросу, превышает значение `50`. ||
|| **time**
[`time`](../../data-types.md) | Информация о времени выполнения запроса ||
|#

{% note info " " %}

По умолчанию имена пользовательских полей передаются и возвращаются в camelCase, например `ufCrm2_1639669411830`.
При передаче параметра `useOriginalUfNames` со значением `Y` пользовательские поля будут возвращаться с оригинальными именами, например `UF_CRM_2_1639669411830`.

{% endnote %}

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "INVALID_ARG_VALUE",
    "error_description": "Invalid filter: field 'FIELD' is not allowed in filter"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код**                          | **Описание**                                             | **Значение**                                          ||
|| `403`      | `allowed_only_intranet_user`     | Действие разрешено только интранет-пользователям         | Пользователь не является интранет-пользователем       ||
|| `400`      | `ENTITY_TYPE_NOT_SUPPORTED` | Сущность CRM Счёт (старая версия) не поддерживается | Передан `entityTypeId` типа, с которым методы `crm.item.*` не работают. Название типа в тексте ошибки зависит от `entityTypeId`, для несуществующего типа оно пустое ||
|| `400`      | `NOT_FOUND`                      | Смарт-процесс не найден                                  | Смарт-процесса с переданным `entityTypeId` нет    ||
|| `400`      | `100` | Could not find value for parameter {entityTypeId} | Не передан обязательный параметр `entityTypeId` ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid filter: field '`field`' is not allowed in filter | Переданное в `filter` поле `field` недоступно для фильтрации ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid filter: field '`field`' has invalid value        | Переданное значение для поля `field` в `filter` некорректно ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid order: field '`field`' is not allowed in order   | Переданное в `order` поле `field` недоступно для сортировки ||
|| `400`      | `INVALID_ARG_VALUE`              | Invalid order: allowed sort directions are `ASC, DESC`. But got '`orderValue`' for field '`field`' | Переданное значение `orderValue` для поля `field` в параметр `order` некорректно ||
|#

{% include [системные ошибки](./../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](crm-item-add.md)
- [{#T}](crm-item-update.md)
- [{#T}](crm-item-get.md)
- [{#T}](crm-item-delete.md)
- [{#T}](crm-item-fields.md)
- [{#T}](./object-fields.md)
- [{#T}](../../../tutorials/tasks/how-to-connect-task-to-spa.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-elements-by-stage-filter.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/get-activity-list-by-deals.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-contractors.md)
  