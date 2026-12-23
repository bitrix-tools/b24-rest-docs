# Получить список групп свойств sale.propertygroup.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к Интернет-магазину

Метод `sale.propertygroup.list` возвращает список групп свойств с фильтрацией, сортировкой и постраничной навигацией.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей, которые нужно вернуть. Доступные поля:
- `id` — идентификатор группы
- `name` — название группы
- `personTypeId` — идентификатор типа плательщика
- `sort` — порядок вывода группы

Если параметр не передан, передан пустой массив или в массиве нет ни одного известного поля, возвращаются все поля ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации групп свойств в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Доступные поля те же, что в `select`. Имена полей передавайте в camelCase: неизвестные поля и поля в верхнем регистре, например `PERSON_TYPE_ID`, молча пропускаются, и метод возвращает группы без этого условия.

Ключу может быть задан префикс, уточняющий поведение фильтра:
- без префикса — равно, точное совпадение
- `!` — не равно
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `@` — входит в список, значение передается массивом
- `!@` — не входит в список, значение передается массивом
- `%` — содержит подстроку без учета регистра, символ `%` в значении передавать не нужно
- `+` — равно или значение не задано (`null`)

Другие префиксы, например `!=`, `~`, `=%`, `><`, не поддерживаются: условие молча пропускается. Префикс `!%` работает как `%`, отрицание не применяется ||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки групп свойств в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Доступные поля те же, что в `select`. По умолчанию сортировка по `id` по возрастанию.

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания

Неизвестные поля молча пропускаются. Любое значение, кроме `asc`, сортирует по убыванию без ошибки. Если `order` или `filter` переданы не объектом, параметр молча игнорируется ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный: 50 записей.

Чтобы выбрать вторую страницу результатов, необходимо передавать значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы.

Значение для следующей страницы приходит в поле `next` ответа. Если поля `next` в ответе нет, текущая страница последняя.

Значение, не кратное 50, округляется вниз до начала страницы: `start = 70` вернет вторую страницу. При `start = -1` метод возвращает первые 50 записей без подсчета `total` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","name","personTypeId","sort"],"filter":{"personTypeId":7},"order":{"name":"asc","id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertygroup.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","name","personTypeId","sort"],"filter":{"personTypeId":7},"order":{"name":"asc","id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertygroup.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PropertyGroup = {
      id: number
      name: string
      personTypeId: number
      sort: number | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyGroupListResult = {
      propertyGroups: PropertyGroup[]
    }

    try {
      // sale.propertygroup.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PropertyGroupListResult>({
        method: 'sale.propertygroup.list',
        params: {
          select: ['id', 'name', 'personTypeId', 'sort'],
          filter: {
            personTypeId: 7,
          },
          order: {
            name: 'asc',
            id: 'desc',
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
        console.info(result.propertyGroups.length, result.propertyGroups)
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
      async function fetchPropertyGroups() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.propertygroup.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertygroup.list',
            params: {
              select: ['id', 'name', 'personTypeId', 'sort'],
              filter: {
                personTypeId: 7,
              },
              order: {
                name: 'asc',
                id: 'desc',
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
          console.info(result.propertyGroups.length, result.propertyGroups)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPropertyGroups)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.propertygroup.list(
            select=[
                "id",
                "name",
                "personTypeId",
                "sort",
            ],
            filter={
                "personTypeId": 7,
            },
            order={
                "name": "asc",
                "id": "desc",
            },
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

    Пример `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.propertygroup.list(
            select=[
                "id",
                "name",
                "personTypeId",
                "sort",
            ],
            filter={
                "personTypeId": 7,
            },
            order={
                "name": "asc",
                "id": "desc",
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
        bitrix_response = client.sale.propertygroup.list(
            select=[
                "id",
                "name",
                "personTypeId",
                "sort",
            ],
            filter={
                "personTypeId": 7,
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
                'sale.propertygroup.list',
                [
                    'select' => ['id', 'name', 'personTypeId', 'sort'],
                    'filter' => [
                        'personTypeId' => 7,
                    ],
                    'order' => [
                        'name' => 'asc',
                        'id'   => 'desc',
                    ],
                    'start' => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching property groups: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertygroup.list", {
            "select": ["id", "name", "personTypeId", "sort"],
            "filter": {
                "personTypeId": 7,
            },
            "order": {
                "name": "asc",
                "id": "desc",
            },
            "start": 0
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.propertygroup.list',
        [
            'select' => ['id', 'name', 'personTypeId', 'sort'],
            'filter' => ['personTypeId' => 7],
            'order' => [
                'name' => 'asc',
                'id' => 'desc',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.propertygroup.list", b24.Params{
    	"select": []string{"id", "name", "personTypeId", "sort"},
    	"filter": b24.Params{
    		"personTypeId": 7,
    	},
    	"order": b24.Params{
    		"name": "asc",
    		"id":   "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.propertygroup.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "propertyGroups".
    raw, ok := b24.Unwrap(res.Result, "propertyGroups")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа propertyGroups")
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	PersonTypeID b24.ID `json:"personTypeId"`
    	Sort         *int   `json:"sort"`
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
        "select": ["id", "name", "personTypeId", "sort"],
        "filter": {"personTypeId": 7},
        "order": {"name": "asc", "id": "desc"},
        "start": 0
    });
    let page = client.call("sale.propertygroup.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "propertyGroups": [
            {
                "id": 14,
                "name": "Данные компании",
                "personTypeId": 7,
                "sort": 300
            },
            {
                "id": 15,
                "name": "Контактная информация",
                "personTypeId": 7,
                "sort": 400
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1796891328,
        "finish": 1796891328.632952,
        "duration": 0.6329519748687744,
        "processing": 0,
        "date_start": "2026-12-10T11:28:48+03:00",
        "date_finish": "2026-12-10T11:28:48+03:00",
        "operating_reset_at": 1796891880,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **propertyGroups**
[`sale_order_property_group[]`](../data-types.md#sale_order_property_group) | Массив объектов с данными групп свойств. Особенности:
- каждый объект содержит поля из `select`
- если ничего не найдено, массив пустой
- список может содержать группы типов плательщиков, которых уже нет в [sale.persontype.list](../person-type/sale-person-type-list.md)
- чтобы отфильтровать группы, у которых `sort` приходит `null`, передайте в фильтре `"sort": 0` ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных групп. Не возвращается при `start = -1` ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Приходит, только если найдено больше записей, чем вернулось в ответе ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200040300010",
    "error_description": "Access Denied"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Internal server error. | В `select` передана строка вместо массива ||
|| `400` | `200040300010` | Access Denied | Нет права на чтение в модуле Интернет-магазин ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-property-group-add.md)
- [{#T}](./sale-property-group-update.md)
- [{#T}](./sale-property-group-get.md)
- [{#T}](./sale-property-group-delete.md)
- [{#T}](./sale-property-group-get-fields.md)
