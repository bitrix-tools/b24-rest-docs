# Получить список типов плательщиков sale.persontype.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `sale.persontype.list` получает список типов плательщиков.

{% note info "" %}

Метод возвращает типы плательщиков для заказов Интернет-магазина. Для старых счетов CRM список типов плательщиков возвращает метод [crm.persontype.list](../../crm/outdated/invoice/crm-person-type-list.md).

{% endnote %}

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей, которые нужно получить: `id`, `name`, `code`, `sort`, `active`, `xmlId`. Описание полей — в объекте [sale_person_type](../data-types.md#sale_person_type).

Если параметр не передан или передан пустой массив, возвращаются все поля. Неизвестные поля игнорируются: если в массиве нет ни одного известного поля, возвращаются все поля ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации типов плательщиков в формате `{"field_1": "value_1", ... "field_N": "value_N"}`, например `{"=active": "Y"}`.

Возможные значения для `field`: `id`, `name`, `code`, `sort`, `active`, `xmlId`. Условия по неизвестным полям игнорируются. Без фильтра по `active` возвращаются и активные, и неактивные типы.

Ключу может быть задан дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `=` — равно (работает и с массивами)
- `%` — LIKE, поиск по подстроке в любой позиции строки. Символ % в значении фильтра передавать не нужно
- `>` — больше
- `<` — меньше
- `!=` — не равно
- `!%` — NOT LIKE, поиск по подстроке в любой позиции строки. Символ % в значении фильтра передавать не нужно
- `>=` — больше либо равно
- `<=` — меньше либо равно
- `=%` — LIKE, поиск по подстроке. Символ % нужно передавать в значении. Примеры: 
    - `"мол%"` — ищем значения начинающиеся с «мол»
    - `"%мол"` — ищем значения заканчивающиеся на «мол»
    - `"%мол%"` — ищем значения, где «мол» может быть в любой позиции
- `%=` — то же, что `=%`
- `!=%` — NOT LIKE, поиск по подстроке. Символ % нужно передавать в значении. Примеры:
    - `"мол%"` — ищем значения не начинающиеся с «мол»
    - `"%мол"` — ищем значения не заканчивающиеся на «мол»
    - `"%мол%"` — ищем значения, где подстроки «мол» нет в любой позиции
- `!%=` — то же, что `!=%`
 ||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки типов плательщиков в формате `{"field_1": "order_1", ... "field_N": "order_N"}`, например `{"sort": "ASC"}`.

Возможные значения для `field`: `id`, `name`, `code`, `sort`, `active`, `xmlId`. Неизвестные поля игнорируются.

Возможные значения для `order`:

- `asc` — в порядке возрастания
- `desc` — в порядке убывания

Регистр значения не важен. По умолчанию список отсортирован по `id` в порядке возрастания ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.
 
Размер страницы результатов всегда статичный: 50 записей.
 
Чтобы выбрать вторую страницу результатов, необходимо передавать значение `50`. Чтобы выбрать третью страницу результатов значение — `100` и так далее.
 
Формула расчета значения параметра `start`:
 
`start = (N-1) * 50`, где `N` — номер нужной страницы
 ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id", "name", "sort"],"filter":{"=active":"Y"},"order":{"sort":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.persontype.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id", "name", "sort"],"filter":{"=active":"Y"},"order":{"sort":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.persontype.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PersonTypeResult = {
      personTypes: Array<{
        id: number
        name: string
        sort: string
      }>
    }

    try {
      // sale.persontype.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PersonTypeResult>({
        method: 'sale.persontype.list',
        params: {
          select: ['id', 'name', 'sort'],
          filter: { '=active': 'Y' },
          order: { sort: 'ASC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Person types:', result.personTypes, 'Count:', result.personTypes.length)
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
      async function fetchPersonTypeList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.persontype.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.persontype.list',
            params: {
              select: ['id', 'name', 'sort'],
              filter: { '=active': 'Y' },
              order: { sort: 'ASC' },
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
          console.info('Person types:', result.personTypes, 'Count:', result.personTypes.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPersonTypeList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.persontype.list(
            select=[
                "id",
                "name",
                "sort",
            ],
            filter={
                "=active": "Y",
            },
            order={
                "sort": "ASC",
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

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'sale.persontype.list',
                [
                    'select' => ["id", "name", "sort"],
                    'filter' => ['=active' => 'Y'],
                    'order'  => ['sort' => 'ASC']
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
        'sale.persontype.list',
        {
            select: ["id", "name", "sort"],
            filter: {'=active': 'Y'},
            order: {'sort': 'ASC'}
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.persontype.list',
        [
            'select' => ["id", "name", "sort"],
            'filter' => ['=active' => 'Y'],
            'order' => ['sort' => 'ASC']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "sale.persontype.list", b24.Params{
    	"select": []string{"id", "name", "sort"},
    	"filter": b24.Params{
    		"=active": "Y",
    	},
    	"order": b24.Params{
    		"sort": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.persontype.list: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "name", "sort"],
        "filter": {"=active": "Y"},
        "order": {"sort": "ASC"}
    });
    let page = client.call("sale.persontype.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "personTypes": [
            {
                "id": 5,
                "name": "Физическое лицо",
                "sort": "100"
            },
            {
                "id": 7,
                "name": "Юридическое лицо",
                "sort": "110"
            },
            {
                "id": 9,
                "name": "Оптовый клиент",
                "sort": "200"
            }
        ]
    },
    "total": 3,
    "time": {
        "start": 1798537476.929517,
        "finish": 1798537476.96239,
        "duration": 0.032872915267944336,
        "processing": 0.0034110546112060547,
        "date_start": "2026-12-29T12:44:36+03:00",
        "date_finish": "2026-12-29T12:44:36+03:00",
        "operating_reset_at": 1798538040,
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
|| **personTypes**
[`sale_person_type[]`](../data-types.md#sale_person_type) | Массив типов плательщиков. Вложен в `result`. Каждый элемент содержит поля из `select` или все поля, если `select` не передан. Если ничего не найдено, возвращается пустой массив ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных записей ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Возвращается, если найдено больше записей, чем помещается на текущую страницу ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "Invalid order \"WRONG\""
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Invalid order "WRONG" | В `order` передано направление сортировки, отличное от `asc` и `desc` ||
|| `400` | `200040300010` | Access Denied | Нет права на чтение модуля магазина ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-person-type-add.md)
- [{#T}](./sale-person-type-update.md)
- [{#T}](./sale-person-type-get.md)
- [{#T}](./sale-person-type-delete.md)
- [{#T}](./sale-person-type-get-fields.md)
