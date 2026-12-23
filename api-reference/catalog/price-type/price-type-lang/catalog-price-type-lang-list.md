# Получить список переводов названий типов цен по фильтру catalog.priceTypeLang.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр каталога товаров» или «Управление типами цен»

Метод `catalog.priceTypeLang.list` возвращает список переводов названий типов цен по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) |
Массив со списком полей, которые необходимо выбрать (смотрите поля объекта [catalog_price_type_lang](../../data-types.md#catalog_price_type_lang)).

Если массив не передан или же передан пустой массив, то будут выбраны все доступные поля переводов названий типов цен
||
|| **filter**
[`object`](../../../data-types.md) | Объект для фильтрации выбранных переводов названий типов цен в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Возможные значения для `field` соответствуют полям объекта [catalog_price_type_lang](../../data-types.md#catalog_price_type_lang).

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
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
- `!` — не равно ||
|| **order**
[`object`](../../../data-types.md) |
Объект для сортировки выбранных переводов названий типов цен в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Возможные значения для `field` соответствуют полям объекта [catalog_price_type_lang](../../data-types.md#catalog_price_type_lang).

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания
||
|| **start**
[`integer`](../../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","lang"],"filter":{"catalogGroupId":1,"@lang":["en","ru"]},"order":{"lang":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.priceTypeLang.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","lang"],"filter":{"catalogGroupId":1,"@lang":["en","ru"]},"order":{"lang":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.priceTypeLang.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PriceTypeLangListResult = {
      priceTypeLangs: {
        lang: string
        name: string
      }[]
    }

    try {
      // catalog.priceTypeLang.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PriceTypeLangListResult>({
        method: 'catalog.priceTypeLang.list',
        params: {
          select: ['name', 'lang'],
          filter: { catalogGroupId: 1, '@lang': ['en', 'ru'] },
          order: { lang: 'ASC' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Price type language translations:', result.priceTypeLangs.length, result.priceTypeLangs)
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
      async function fetchPriceTypeLangList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // catalog.priceTypeLang.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'catalog.priceTypeLang.list',
            params: {
              select: ['name', 'lang'],
              filter: { catalogGroupId: 1, '@lang': ['en', 'ru'] },
              order: { lang: 'ASC' },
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
          console.info('Price type language translations:', result.priceTypeLangs.length, result.priceTypeLangs)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPriceTypeLangList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price_type_lang.list(
            select=[
                "name",
                "lang",
            ],
            filter={
                "catalogGroupId": 1,
                "@lang": ["en", "ru"],
            },
            order={
                "lang": "ASC",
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
                'catalog.priceTypeLang.list',
                [
                    'select' => [
                        'name',
                        'lang',
                    ],
                    'filter' => ['catalogGroupId' => 1, '@lang' => ['en', 'ru']],
                    'order' => [
                        'lang' => 'ASC',
                    ],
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
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.priceTypeLang.list',
        {
            select:[
                'name',
                'lang'
            ],
            filter:{'catalogGroupId': 1, '@lang': ['en', 'ru']},
            order:{
                'lang': 'ASC'
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
            result.next();
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.priceTypeLang.list',
        [
            'select' => [
                'name',
                'lang'
            ],
            'filter' => ['catalogGroupId' => 1, '@lang' => ['en', 'ru']],
            'order' => [
                'lang' => 'ASC'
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
    res, err := client.Core().Call(ctx, "catalog.priceTypeLang.list", b24.Params{
    	"select": []string{"name", "lang"},
    	"filter": b24.Params{"catalogGroupId": 1, "@lang": []string{"en", "ru"}},
    	"order": b24.Params{
    		"lang": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.priceTypeLang.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "priceTypeLangs".
    raw, ok := b24.Unwrap(res.Result, "priceTypeLangs")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа priceTypeLangs")
    }

    var items []struct {
    	Lang string `json:"lang"`
    	Name string `json:"name"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Lang)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["name", "lang"],
        "filter": {"catalogGroupId": 1, "@lang": ["en", "ru"]},
        "order": {"lang": "ASC"}
    });
    let page = client.call("catalog.priceTypeLang.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "priceTypeLangs": [
            {
                "lang": "en",
                "name": "Retail price"
            },
            {
                "lang": "ru",
                "name": "Розничная цена"
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1793700558,
        "finish": 1793700558.291934,
        "duration": 0.2919340133666992,
        "processing": 0,
        "date_start": "2026-11-03T13:09:18+03:00",
        "date_finish": "2026-11-03T13:09:18+03:00",
        "operating_reset_at": 1793701140,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа ||
|| **result.priceTypeLangs**
[`catalog_price_type_lang[]`](../../data-types.md#catalog_price_type_lang) | Массив объектов с информацией о выбранных переводах названий типов цен ||
|| **total**
[`integer`](../../../data-types.md) | Общее количество найденных записей ||
|| **next**
[`integer`](../../../data-types.md) | Значение параметра `start` для получения следующей страницы. Поле отсутствует, если получена последняя страница ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200040300010",
    "error_description": "Access Denied"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300010` | Access Denied | У пользователя нет права «Просмотр каталога товаров» или «Управление типами цен» ||
|| `400` | `100` | Invalid order "<VALUE>" | В `order` передано направление сортировки, отличное от `asc` и `desc` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-price-type-lang-add.md)
- [{#T}](./catalog-price-type-lang-update.md)
- [{#T}](./catalog-price-type-lang-get.md)
- [{#T}](./catalog-price-type-lang-delete.md)
- [{#T}](./catalog-price-type-lang-get-languages.md)
- [{#T}](./catalog-price-type-lang-get-fields.md)
