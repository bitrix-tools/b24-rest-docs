# Получить список значений свойств отгрузки sale.shipmentpropertyvalue.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к Интернет-магазину

Метод `sale.shipmentpropertyvalue.list` возвращает список значений свойств отгрузок с фильтрацией, сортировкой и постраничной навигацией.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей, которые нужно вернуть. Доступные поля:
- `id` — идентификатор значения свойства отгрузки
- `shipmentId` — идентификатор отгрузки
- `shipmentPropsId` — идентификатор свойства отгрузки
- `shipmentPropsXmlId` — внешний код свойства отгрузки
- `name` — название свойства
- `code` — символьный код свойства
- `value` — значение свойства

Неизвестные поля молча пропускаются. Если параметр не передан или передан пустой массив, возвращаются все поля ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации значений свойств в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Доступные поля: `id`, `shipmentId`, `shipmentPropsId`, `name`, `code`, `value`. Неизвестные поля молча пропускаются, и метод возвращает значения без этого условия. Фильтр по `shipmentPropsXmlId` возвращает ошибку `100`.

Чтобы получить значения свойств отгрузки, передайте `{"@shipmentId": [4120]}` — в массиве можно указать несколько отгрузок.

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `@` — IN, значение в списке. Значение передайте массивом, например `{"@shipmentId": [4120, 4121]}`
- `!@` — NOT IN, значение не входит в список. Значение передайте массивом
- `><` — BETWEEN, значение в диапазоне. Значение передайте массивом из двух элементов, например `{"><id": [38100, 38200]}`
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, начинающиеся с «мол»
    - `"%мол"` — ищет значения, заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где «мол» может быть в любой позиции
- `%=` — LIKE (аналогично `=%`)
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"мол%"` — ищет значения, не начинающиеся с «мол»
    - `"%мол"` — ищет значения, не заканчивающиеся на «мол»
    - `"%мол%"` — ищет значения, где подстроки «мол» нет в любой позиции
- `!%=` — NOT LIKE (аналогично `!=%`)
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно
||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки значений свойств в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Доступные поля те же, что в `select`. По умолчанию сортировка по `id` по возрастанию.

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания

Другое значение направления возвращает ошибку `100` ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее. Значение, не кратное 50, округляется вниз до начала страницы: `start` от `0` до `49` вернет первую страницу.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы ||
|#

{% note tip "" %}

Поле `total` считает не только значения свойств отгрузок, но и значения свойств заказов, подходящие под фильтр. Поэтому `total` может быть больше числа значений, которые вернет метод. Например, запрос без фильтра может вернуть 16 значений и `total`, равный `3153`, а фильтр `{"shipmentId": 1151}` — пустой `propertyValues` и `total`, равный `14`: это значения свойств заказа с тем же идентификатором.

Чтобы обойти все страницы, запрашивайте следующую, пока в ответе приходит 50 записей. Точное число значений дает, например, фильтр по `shipmentPropsId`. В Python SDK используйте `as_list_fast`: он не опирается на `total`. Режим `as_list` строит запросы до `total` и при завышенном значении отправляет лишние запросы с пустым результатом.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["code","id","name","shipmentId","shipmentPropsId","shipmentPropsXmlId","value"],"filter":{"@shipmentId":[4120]},"order":{"id":"asc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentpropertyvalue.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["code","id","name","shipmentId","shipmentPropsId","shipmentPropsXmlId","value"],"filter":{"@shipmentId":[4120]},"order":{"id":"asc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentpropertyvalue.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentPropertyValueResult = {
      propertyValues: {
        code: string | null
        id: number
        name: string
        shipmentId: number
        shipmentPropsId: number
        shipmentPropsXmlId: string
        value: string | string[] | Record<string, unknown> | null
      }[]
    }

    // sale.shipmentpropertyvalue.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<ShipmentPropertyValueResult>({
        method: 'sale.shipmentpropertyvalue.list',
        params: {
          select: [
            'code',
            'id',
            'name',
            'shipmentId',
            'shipmentPropsId',
            'shipmentPropsXmlId',
            'value',
          ],
          filter: {
            '@shipmentId': [4120],
          },
          order: {
            id: 'asc',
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
        console.info('Property values:', result.propertyValues, 'Count on page:', result.propertyValues.length)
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
      async function listShipmentPropertyValues() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.shipmentpropertyvalue.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentpropertyvalue.list',
            params: {
              select: [
                'code',
                'id',
                'name',
                'shipmentId',
                'shipmentPropsId',
                'shipmentPropsXmlId',
                'value',
              ],
              filter: {
                '@shipmentId': [4120],
              },
              order: {
                id: 'asc',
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
          console.info('Property values:', result.propertyValues, 'Count on page:', result.propertyValues.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listShipmentPropertyValues)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentpropertyvalue.list(
            select=[
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            filter={
                "@shipmentId": [
                    4120,
                ],
            },
            order={
                "id": "asc",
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
        bitrix_response = client.sale.shipmentpropertyvalue.list(
            select=[
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            filter={
                "@shipmentId": [
                    4120,
                ],
            },
            order={
                "id": "asc",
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
        bitrix_response = client.sale.shipmentpropertyvalue.list(
            select=[
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            filter={
                "@shipmentId": [
                    4120,
                ],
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
                'sale.shipmentpropertyvalue.list',
                [
                    'select' => [
                        'code',
                        'id',
                        'name',
                        'shipmentId',
                        'shipmentPropsId',
                        'shipmentPropsXmlId',
                        'value',
                    ],
                    'filter' => [
                        '@shipmentId' => [4120],
                    ],
                    'order' => [
                        'id' => 'asc',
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
        echo 'Error fetching shipment property values: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentpropertyvalue.list", {
            "select": [
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            "filter": {
                "@shipmentId": [4120],
            },
            "order": {
                "id": "asc",
            },
            "start": 0,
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
        'sale.shipmentpropertyvalue.list',
        [
            'select' => [
                "code",
                "id",
                "name",
                "shipmentId",
                "shipmentPropsId",
                "shipmentPropsXmlId",
                "value",
            ],
            'filter' => [
                "@shipmentId" => [4120],
            ],
            'order' => [
                "id" => "asc",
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
    res, err := client.Core().Call(ctx, "sale.shipmentpropertyvalue.list", b24.Params{
    	"select": []string{"code", "id", "name", "shipmentId", "shipmentPropsId", "shipmentPropsXmlId", "value"},
    	"filter": b24.Params{
    		"@shipmentId": []int{4120},
    	},
    	"order": b24.Params{
    		"id": "asc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentpropertyvalue.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "propertyValues".
    raw, ok := b24.Unwrap(res.Result, "propertyValues")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа propertyValues")
    }

    var items []struct {
    	ID                 b24.ID `json:"id"`
    	Name               string `json:"name"`
    	ShipmentID         b24.ID `json:"shipmentId"`
    	ShipmentPropsID    b24.ID `json:"shipmentPropsId"`
    	ShipmentPropsXmlID string `json:"shipmentPropsXmlId"`
    	// value: строка, массив или объект — зависит от типа свойства
    	Value              json.RawMessage `json:"value"`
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
        "select": [
            "code",
            "id",
            "name",
            "shipmentId",
            "shipmentPropsId",
            "shipmentPropsXmlId",
            "value"
        ],
        "filter": {"@shipmentId": [4120]},
        "order": {"id": "asc"},
        "start": 0
    });
    let page = client.call("sale.shipmentpropertyvalue.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "propertyValues":[
            {
                "code":"COURIER_COMMENT",
                "id":38164,
                "name":"Комментарий для курьера",
                "shipmentId":4120,
                "shipmentPropsId":105,
                "shipmentPropsXmlId":"bx_6661d1b6690d5",
                "value":"Позвонить за час до доставки"
            },
            {
                "code":null,
                "id":38165,
                "name":"Этаж",
                "shipmentId":4120,
                "shipmentPropsId":106,
                "shipmentPropsXmlId":"bx_6666cc212db52",
                "value":"5"
            }
        ]
    },
    "total":2,
    "time":{
        "start":1796891378,
        "finish":1796891378.387753,
        "duration":0.3877530097961426,
        "processing":0,
        "date_start":"2026-12-10T11:29:38+03:00",
        "date_finish":"2026-12-10T11:29:38+03:00",
        "operating_reset_at":1796891940,
        "operating":0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **propertyValues**
[`sale_shipment_property_value[]`](../data-types.md#sale_shipment_property_value) | Массив объектов с данными значений свойств отгрузок. Каждый элемент содержит поля из `select`.

Описание всех полей — в типе [sale_shipment_property_value](../data-types.md#sale_shipment_property_value) ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующего запроса. Приходит, если `total` больше числа уже полученных записей. Из-за завышенного `total` может прийти и на последней странице ||
|| **total**
[`integer`](../../data-types.md) | Количество найденных записей. Может быть больше фактического числа значений свойств отгрузок, подробнее — в плашке после таблицы параметров ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"100",
    "error_description":"Invalid order \"WRONG\""
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Invalid value {id} to match with parameter {select}. Should be value of type array. | `select` передан строкой, а не массивом ||
|| `400` | `100` | Invalid value {id} to match with parameter {filter}. Should be value of type array. | `filter` передан строкой, а не объектом ||
|| `400` | `100` | Invalid value {id} to match with parameter {order}. Should be value of type array. | `order` передан строкой, а не объектом ||
|| `400` | `100` | Invalid order "WRONG" | В `order` передано направление сортировки, отличное от `asc` и `desc` ||
|| `400` | `100` | Unknown field definition `ORDER_PROPS` (ORDER_PROPS.XML_ID) for \Bitrix\Sale\Internals\OrderPropsValue Entity. | В `filter` передано поле `shipmentPropsXmlId` ||
|| `400` | `200040300010` | Access Denied | Нет права на чтение в модуле Интернет-магазин ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-value-modify.md)
- [{#T}](./sale-shipment-property-value-get.md)
- [{#T}](./sale-shipment-propertyvalue-delete.md)
- [{#T}](./sale-shipment-property-value-get-fields.md)
