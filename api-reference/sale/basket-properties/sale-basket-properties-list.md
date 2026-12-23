# Получить список свойств позиции корзины sale.basketproperties.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к Интернет-магазину

Метод `sale.basketproperties.list` возвращает список свойств позиций корзины по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей, которые нужно вернуть: `id`, `basketId`, `name`, `value`, `code`, `sort`, `xmlId`.

Если массив не передан или передан пустым, метод вернет все поля ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации свойств в формате `{"field_1": "value_1", ... "field_N": "value_N"}`. Если не передать, метод вернет свойства всех позиций корзины.

Возможные значения для `field`: `id`, `basketId`, `name`, `value`, `code`, `sort`, `xmlId`. Чтобы получить свойства одной позиции, передайте `{"basketId": 6806}`.

К ключу можно добавить префикс, который меняет условие фильтра:
- `=` — равно, используется по умолчанию
- `!=` или `!` — не равно
- `>`, `>=`, `<`, `<=` — больше, больше или равно, меньше, меньше или равно
- `@` — входит в список, значение передается массивом, например `{"@id": [17, 18]}`
- `!@` — не входит в список, значение передается массивом
- `%` — содержит подстроку, символ `%` в значении не нужен, например `{"%code": "XML"}`
- `!%` — не содержит подстроку
- `=%` или `%=` — соответствует шаблону, символ `%` передается в значении, например `{"=%code": "MYAPP_%"}`
- `!=%` или `!%=` — не соответствует шаблону
||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки выбранных свойств в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.
Возможные значения для `field`: `id`, `basketId`, `name`, `value`, `code`, `sort`, `xmlId`.

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания

Если `order` не передать, свойства придут по возрастанию `id`, а не по полю `sort`. Чтобы получить свойства в порядке `sort`, передайте `{"sort": "asc", "id": "asc"}`
||
|| **start**
[`integer`](../../data-types.md) | Смещение для постраничной навигации. Размер страницы — 50 записей, изменить его нельзя.

Значение считается по формуле `start = (N - 1) * 50`, где `N` — номер нужной страницы: для второй страницы передайте `50`, для третьей — `100`. Если в ответе есть поле `next`, передайте его значение в `start` следующего вызова.

Если не передать, метод вернет первую страницу ||
|#

{% note warning "" %}

Неизвестные поля в `select`, `filter` и `order` метод пропускает без ошибки. Если ошибиться в имени поля фильтра, например написать `basketid` вместо `basketId`, метод вернет свойства всех позиций корзины.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","basketId","value","name","code"],"filter":{"basketId":6806},"order":{"id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketproperties.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","basketId","value","name","code"],"filter":{"basketId":6806},"order":{"id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketproperties.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketPropertiesListResult = {
      basketProperties: {
        id: number
        basketId: number
        name: string
        code: string
        value: string
      }[]
    }

    // sale.basketproperties.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<BasketPropertiesListResult>({
        method: 'sale.basketproperties.list',
        params: {
          select: [
            'id',
            'basketId',
            'value',
            'name',
            'code',
          ],
          filter: { basketId: 6806 },
          order: { id: 'desc' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Basket properties count:', result.basketProperties.length)
        console.info('First basket property:', result.basketProperties[0])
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
      async function getBasketPropertiesList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.basketproperties.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketproperties.list',
            params: {
              select: [
                'id',
                'basketId',
                'value',
                'name',
                'code',
              ],
              filter: { basketId: 6806 },
              order: { id: 'desc' },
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
          console.info('Basket properties count:', result.basketProperties.length)
          console.info('First basket property:', result.basketProperties[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBasketPropertiesList)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.basketproperties.list(
            select=[
                "id",
                "basketId",
                "value",
                "name",
                "code",
            ],
            filter={
                "basketId": 6806,
            },
            order={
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
        bitrix_response = client.sale.basketproperties.list(
            select=[
                "id",
                "basketId",
                "value",
                "name",
                "code",
            ],
            filter={
                "basketId": 6806,
            },
            order={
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
        bitrix_response = client.sale.basketproperties.list(
            select=[
                "id",
                "basketId",
                "value",
                "name",
                "code",
            ],
            filter={
                "basketId": 6806,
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
                'sale.basketproperties.list',
                [
                    'select' => [
                        'id',
                        'basketId',
                        'value',
                        'name',
                        'code',
                    ],
                    'filter' => [
                        'basketId' => 6806,
                    ],
                    'order' => [
                        'id' => 'desc',
                    ],
                    'start' => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketproperties.list",
        {
            select: [
                'id',
                'basketId',
                'value',
                'name',
                'code',
            ],
            filter: {
                'basketId': 6806,
            },
            order: {
                id: 'desc',
            },
            start: 0,
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());

                if (result.more())
                {
                    result.next();
                }
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.basketproperties.list',
        [
            'select' => ['id', 'basketId', 'value', 'name', 'code'],
            'filter' => ['basketId' => 6806],
            'order' => ['id' => 'desc'],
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
    res, err := client.Core().Call(ctx, "sale.basketproperties.list", b24.Params{
    	"select": []string{"id", "basketId", "value", "name", "code"},
    	"filter": b24.Params{
    		"basketId": 6806,
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.basketproperties.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "basketProperties".
    raw, ok := b24.Unwrap(res.Result, "basketProperties")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа basketProperties")
    }

    var items []struct {
    	BasketID b24.ID `json:"basketId"`
    	Code     string `json:"code"`
    	ID       b24.ID `json:"id"`
    	Name     string `json:"name"`
    	Value    string `json:"value"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.BasketID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "basketId", "value", "name", "code"],
        "filter": {"basketId": 6806},
        "order": {"id": "desc"},
        "start": 0
    });
    let page = client.call("sale.basketproperties.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Пример ответа для позиции, добавленной не из каталога. У позиции из каталога в выдаче будут также служебные свойства с кодами `CATALOG.XML_ID` и `PRODUCT.XML_ID`.

```json
{
    "result": {
        "basketProperties": [
            {
                "basketId": 6806,
                "code": "PARTNUM",
                "id": 18,
                "name": "Номер партии",
                "value": "Ф45ТК266"
            },
            {
                "basketId": 6806,
                "code": "ARTICUL",
                "id": 17,
                "name": "Артикул",
                "value": "123-456-789"
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1796891671,
        "finish": 1796891671.939133,
        "duration": 0.9391329288482666,
        "processing": 0,
        "date_start": "2026-12-10T11:34:31+03:00",
        "date_finish": "2026-12-10T11:34:31+03:00",
        "operating_reset_at": 1796892240,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит ключ `basketProperties` [(подробное описание)](#result) ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных свойств ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Приходит, только если найдено больше записей, чем вернулось в ответе ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **basketProperties**
[`sale_basket_item_property[]`](../data-types.md#sale_basket_item_property) | Массив объектов со свойствами позиций корзины:
- набор полей в каждом объекте задает параметр `select`. Если `select` не передан, приходят все поля
- у позиций из каталога в массиве есть служебные свойства с кодами `CATALOG.XML_ID` и `PRODUCT.XML_ID`, Битрикс24 добавляет их сам
- если свойств не найдено, массив пустой ||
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
|| `400` | `100` | Invalid order "WRONG" | В `order` передано направление сортировки, отличное от `asc` и `desc`. В тексте приходит переданное значение в верхнем регистре ||
|| `400` | `100` | Invalid value {id} to match with parameter {select}. Should be value of type array. | В `select` передан не массив, а строка. Вместо `{id}` в тексте приходит переданное значение `select` ||
|| `400` | `200040300010` | Access Denied | Нет доступа к Интернет-магазину ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-basket-properties-add.md)
- [{#T}](./sale-basket-properties-update.md)
- [{#T}](./sale-basket-properties-get.md)
- [{#T}](./sale-basket-properties-delete.md)
- [{#T}](./sale-basket-properties-get-fields.md)
