# Получить историю движения по стадиям crm.stagehistory.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../scopes/permissions.md)
>
> Кто может выполнять метод: `любой пользователь`

Метод `crm.stagehistory.list` возвращает записи о создании элементов, переходах между стадиями и сменах воронки. Каждая запись — один переход одного элемента. Метод работает с элементами:
- [лидов](./leads/index.md)
- [сделок](./deals/index.md)
- [старых счетов](./outdated/invoice/index.md)
- [новых счетов](./universal/invoice.md)
- [смарт-процессов](./universal/user-defined-object-types/index.md)

Метод возвращает записи только по тем элементам, которые пользователь может читать.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../data-types.md) | Идентификатор типа объекта. Может принимать значения:
- `1` — лид
- `2` — сделка
- `5` — счет (старый)
- `31` — счет (новый)
- числовой идентификатор [пользовательского типа](./universal/user-defined-object-types/index.md#id), например `130`

Для других типов, например контактов, компаний и предложений, метод вернет ошибку `ENTITY_TYPE_NOT_SUPPORTED`.

От типа объекта зависит набор полей, которые можно передать в `order`, `filter` и `select`:
- для всех типов — `ID`, `TYPE_ID`, `OWNER_ID`, `CREATED_TIME`
- для лидов и старых счетов дополнительно `STATUS_SEMANTIC_ID` и `STATUS_ID`
- для сделок, новых счетов и смарт-процессов дополнительно `CATEGORY_ID`, `STAGE_SEMANTIC_ID` и `STAGE_ID`

Значения полей описаны в разделе [Объект items](#items) ||
|| **order**
[`object`](../data-types.md)| Сортировка, где ключ — поле, а значение — `ASC` или `DESC`, например `{"ID": "DESC"}`. Направление можно писать в любом регистре.

Неизвестные поля метод пропускает без ошибки, любое направление кроме `DESC` считает `ASC` ||
|| **filter**
[`object`](../data-types.md) | Фильтр по полям записи, например `{"OWNER_ID": 1}` — история элемента с идентификатором `1`. Если передать поле, которого нет у выбранного типа объекта, метод вернет ошибку `INVALID_ARG_VALUE`. Значение `CREATED_TIME` передают в формате ISO 8601, например `2026-01-01T00:00:00+03:00`.

Фильтр поддерживает использование точных значений, массивов значений, а также модификаторы:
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
||
|| **select**
[`array`](../data-types.md)| Список получаемых полей, например `["ID", "STAGE_ID", "CREATED_TIME"]`. Поле `ID` метод возвращает всегда.

Неизвестные поля метод пропускает без ошибки. Если не передать `select` или передать только неизвестные поля, метод вернет все поля выбранного типа объекта ||
|| **start**
[`integer`](../data-types.md) | Сдвиг для постраничной навигации, по умолчанию `0`. Метод возвращает до 50 записей за вызов, чтобы получить следующие, передайте значение из поля `next` ответа. Логика работы с постраничной навигацией стандартная для [списочных методов](../../settings/how-to-call-rest-api/list-methods-pecularities.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

Получить историю движения по стадиям для сделки с `ID=1`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"order":{"ID":"ASC"},"filter":{"OWNER_ID":1},"select":["ID","STAGE_ID","CREATED_TIME"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.stagehistory.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"order":{"ID":"ASC"},"filter":{"OWNER_ID":1},"select":["ID","STAGE_ID","CREATED_TIME"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.stagehistory.list
    ```

- JS


    ```js
    // callListMethod: Получает все данные сразу. Используйте только для небольших выборок (< 1000 элементов) из-за высокой нагрузки на память.
    
    const parameters = {
        entityTypeId: 2,
        order: { "ID": "ASC" },
        filter: { "OWNER_ID": 1 },
        select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
    };
    
    try {
      const response = await $b24.callListMethod(
        'crm.stagehistory.list',
        parameters,
        (progress) => { console.log('Progress:', progress) }
      )
      const items = response.getData() || []
      for (const entity of items) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // fetchListMethod: Выбирает данные по частям с помощью итератора. Используйте для больших объемов данных для эффективного потребления памяти.
    
    try {
      const generator = $b24.fetchListMethod('crm.stagehistory.list', parameters, 'ID')
      for await (const page of generator) {
        for (const entity of page) { console.log('Entity:', entity) }
      }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // callMethod: Ручное управление постраничной навигацией через параметр start. Используйте для точного контроля над пакетами запросов. Для больших данных менее эффективен, чем fetchListMethod.
    
    try {
      const response = await $b24.callMethod('crm.stagehistory.list', parameters, 0)
      const result = response.getData().result || []
      for (const entity of result) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=2,
            order={
                "ID": "ASC",
            },
            filter={
                "OWNER_ID": 1,
            },
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=2,
            order={
                "ID": "ASC",
            },
            filter={
                "OWNER_ID": 1,
            },
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=2,
            order={
                "ID": "ASC",
            },
            filter={
                "OWNER_ID": 1,
            },
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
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
                'crm.stagehistory.list',
                [
                    'entityTypeId' => 2,
                    'order' => ['ID' => 'ASC'],
                    'filter' => ['OWNER_ID' => 1],
                    'select' => ['ID', 'STAGE_ID', 'CREATED_TIME'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing stage history: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.stagehistory.list",
        {
            entityTypeId: 2,
            order: { "ID": "ASC" },
            filter: { "OWNER_ID": 1 },
            select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.stagehistory.list',
        [
            'entityTypeId' => 2,
            'order' => ['ID' => 'ASC'],
            'filter' => ['OWNER_ID' => 1],
            'select' => ['ID', 'STAGE_ID', 'CREATED_TIME']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.stagehistory.list", b24.Params{
    	"entityTypeId": 2,
    	"order": b24.Params{
    		"ID": "ASC",
    	},
    	"filter": b24.Params{
    		"OWNER_ID": 1,
    	},
    	"select": []string{"ID", "STAGE_ID", "CREATED_TIME"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.stagehistory.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID              b24.ID `json:"ID"`
    	TypeID          b24.ID `json:"TYPE_ID"`
    	OwnerID         b24.ID `json:"OWNER_ID"`
    	CreatedTime     string `json:"CREATED_TIME"`
    	CategoryID      b24.ID `json:"CATEGORY_ID"`
    	StageSemanticID string `json:"STAGE_SEMANTIC_ID"`
    	StageID         string `json:"STAGE_ID"`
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
        "order": {"ID": "ASC"},
        "filter": {"OWNER_ID": 1},
        "select": ["ID", "STAGE_ID", "CREATED_TIME"]
    });
    let page = client.call("crm.stagehistory.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

Получить историю движения по стадиям для смарт-процесса с `entityTypeId=130` и элементом `OWNER_ID=29`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":130,"order":{"ID":"ASC"},"filter":{"OWNER_ID":29},"select":["ID","STAGE_ID","CREATED_TIME"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.stagehistory.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":130,"order":{"ID":"ASC"},"filter":{"OWNER_ID":29},"select":["ID","STAGE_ID","CREATED_TIME"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.stagehistory.list
    ```

- JS

    ```js
    // callListMethod: Получает все данные сразу. Используйте только для небольших выборок (< 1000 элементов) из-за высокой нагрузки на память.
    
    const parameters = {
        entityTypeId: 130,
        order: { "ID": "ASC" },
        filter: { "OWNER_ID": 29 },
        select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
    };
    
    try {
      const response = await $b24.callListMethod(
        'crm.stagehistory.list',
        parameters,
        (progress) => { console.log('Progress:', progress) }
      )
      const items = response.getData() || []
      for (const entity of items) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // fetchListMethod: Выбирает данные по частям с помощью итератора. Используйте для больших объемов данных для эффективного потребления памяти.
    
    try {
      const generator = $b24.fetchListMethod('crm.stagehistory.list', parameters, 'ID')
      for await (const page of generator) {
        for (const entity of page) { console.log('Entity:', entity) }
      }
    } catch (error) {
      console.error('Request failed', error)
    }
    
    // callMethod: Ручное управление постраничной навигацией через параметр start. Используйте для точного контроля над пакетами запросов. Для больших данных менее эффективен, чем fetchListMethod.
    
    try {
      const response = await $b24.callMethod('crm.stagehistory.list', parameters, 0)
      const result = response.getData().result || []
      for (const entity of result) { console.log('Entity:', entity) }
    } catch (error) {
      console.error('Request failed', error)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=130,
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
            filter={
                "OWNER_ID": 29,
            },
            order={
                "ID": "ASC",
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=130,
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
            filter={
                "OWNER_ID": 29,
            },
            order={
                "ID": "ASC",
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
        bitrix_response = client.crm.stagehistory.list(
            entity_type_id=130,
            select=[
                "ID",
                "STAGE_ID",
                "CREATED_TIME",
            ],
            filter={
                "OWNER_ID": 29,
            },
            order={
                "ID": "ASC",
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
                'crm.stagehistory.list',
                [
                    'entityTypeId' => 130,
                    'order' => ['ID' => 'ASC'],
                    'filter' => ['OWNER_ID' => 29],
                    'select' => ['ID', 'STAGE_ID', 'CREATED_TIME'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing stage history: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.stagehistory.list",
        {
            entityTypeId: 130,
            order: { "ID": "ASC" },
            filter: { "OWNER_ID": 29 },
            select: [ "ID", "STAGE_ID", "CREATED_TIME" ]
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.stagehistory.list',
        [
            'entityTypeId' => 130,
            'order' => ['ID' => 'ASC'],
            'filter' => ['OWNER_ID' => 29],
            'select' => ['ID', 'STAGE_ID', 'CREATED_TIME']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```


- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.stagehistory.list", b24.Params{
    	"entityTypeId": 130,
    	"order": b24.Params{
    		"ID": "ASC",
    	},
    	"filter": b24.Params{
    		"OWNER_ID": 29,
    	},
    	"select": []string{"ID", "STAGE_ID", "CREATED_TIME"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.stagehistory.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID              b24.ID `json:"ID"`
    	TypeID          b24.ID `json:"TYPE_ID"`
    	OwnerID         b24.ID `json:"OWNER_ID"`
    	CreatedTime     string `json:"CREATED_TIME"`
    	CategoryID      b24.ID `json:"CATEGORY_ID"`
    	StageSemanticID string `json:"STAGE_SEMANTIC_ID"`
    	StageID         string `json:"STAGE_ID"`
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
        "entityTypeId": 130,
        "order": {"ID": "ASC"},
        "filter": {"OWNER_ID": 29},
        "select": ["ID", "STAGE_ID", "CREATED_TIME"]
    });
    let page = client.call("crm.stagehistory.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
        {
            "ID": 35,
            "TYPE_ID": 1,
            "OWNER_ID": 21,
            "CREATED_TIME": "2024-04-25T14:59:11+03:00",
            "CATEGORY_ID": 0,
            "STAGE_SEMANTIC_ID": "P",
            "STAGE_ID": "NEW"
        }
        ]
    },
    "total": 1,
    "time": {
        "start": 1724106224.858572,
        "finish": 1724106225.344968,
        "duration": 0.48639607429504395,
        "processing": 0.11864185333251953,
        "date_start": "2024-08-15T22:15:44+00:00",
        "date_finish": "2024-08-15T22:15:45+00:00",
        "operating": 0.11855506896972656
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Корневой элемент ответа. Содержит массив записей `items`, поля записи описаны [ниже](#items) ||
|| **total**
[`integer`](../data-types.md) | Общее количество записей, подходящих под фильтр ||
|| **next**
[`integer`](../data-types.md) | Значение `start` для следующей страницы. Поле есть, если записей больше 50 ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../data-types.md) | Идентификатор записи ||
|| **TYPE_ID**
[`integer`](../data-types.md) | Тип записи. Может принимать значения:
- `1` — создание элемента
- `2` — перевод на промежуточную стадию
- `3` — перевод на финальную стадию
- `5` — смена воронки ||
|| **OWNER_ID**
[`integer`](../data-types.md) | Идентификатор объекта, в котором изменилась стадия ||
|| **CREATED_TIME**
[`datetime`](../data-types.md) | Дата и время записи: создания элемента, перевода на стадию или смены воронки. Приходит в часовом поясе портала, например `2024-04-25T14:59:11+03:00` ||
|#

Дополнительно есть специфичные для разных типов объектов поля:

{% list tabs %}

- для лидов и старых счетов

    #|
    || **Название**
    `тип` | **Описание** ||
    || **STATUS_SEMANTIC_ID**
    [`string`](../data-types.md) | Семантика стадии:
    - `P` — промежуточная стадия
    - `S` — успешная стадия
    - `F` — провальная стадия ||
    || **STATUS_ID**
    [`crm_status`](./data-types.md) | Идентификатор стадии лида или счета, например `NEW`. Список стадий возвращает метод [crm.status.list](./status/crm-status-list.md) ||
    |#

- для сделок, новых счетов и смарт-процессов

    #|
    || **Название**
    `тип` | **Описание** ||
    || **CATEGORY_ID**
    [`integer`](../data-types.md) | Идентификатор воронки. У основной воронки сделок — `0` ||
    || **STAGE_SEMANTIC_ID**
    [`string`](../data-types.md) | Семантика стадии:
    - `P` — промежуточная стадия
    - `S` — успешная стадия
    - `F` — провальная стадия ||
    || **STAGE_ID**
    [`crm_status`](./data-types.md) | Идентификатор стадии, например `C9:NEW`. Список стадий возвращает метод [crm.status.list](./status/crm-status-list.md) ||
    |#

{% endlist %}

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ENTITY_TYPE_NOT_SUPPORTED",
    "error_description": "Сущность CRM Контакт не поддерживается"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `100` | `Could not find value for parameter {entityTypeId}` | Не передан параметр `entityTypeId` ||
|| `ENTITY_TYPE_NOT_SUPPORTED` | `Сущность CRM Контакт не поддерживается` | Тип объекта в `entityTypeId` не поддерживается методом или не существует ||
|| `INVALID_ARG_VALUE` | `Invalid filter: field 'FOO' is not allowed in filter` | В `filter` передано поле, которого нет у выбранного типа объекта ||
|| `INVALID_ARG_VALUE` | `Invalid filter: field '>ID' has invalid value` | В `filter` передан массив с модификатором, который не принимает массивы, например `>ID`. Массив можно передать без модификатора или с `=`, `!=`, `@`, `!@` ||
|| `WRONG_DATETIME_FORMAT` | `Некорректный формат даты` | Значение `CREATED_TIME` в `filter` не распознано как дата ||
|| `allowed_only_intranet_user` | `Действие разрешено только интранет-пользователям` | Метод вызывает пользователь, который не является сотрудником, например экстранет-пользователь ||
|#

{% include [системные ошибки](./../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./rest-v3/history/crm-entity-stage-history-list-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./main-entities-fields.md)
