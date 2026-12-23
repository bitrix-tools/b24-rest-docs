# Получить список привязок элементов корзины к оплатам sale.paymentitembasket.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `sale.paymentitembasket.list` получает список привязок элементов корзины к оплатам.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей, которые нужно вернуть. Доступные поля:
- `id` — идентификатор привязки
- `paymentId` — идентификатор оплаты
- `basketId` — идентификатор элемента корзины
- `quantity` — количество
- `xmlId` — внешний идентификатор
- `dateInsert` — дата создания

Неизвестные поля молча пропускаются. Если параметр не передан или передан пустой массив, возвращаются все поля ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации выбранных привязок элементов корзины к оплатам в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Доступные поля те же, что в `select`. Неизвестные поля молча пропускаются, и метод возвращает привязки без этого условия.

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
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
|| **order**
[`object`](../../data-types.md) | Объект для сортировки выбранных привязок элементов корзины к оплатам в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Доступные поля те же, что в `select`. По умолчанию сортировка по `id` по возрастанию.

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания
||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","paymentId","basketId","quantity","xmlId","dateInsert"],"filter":{"paymentId":1025,">quantity":2},"order":{"quantity":"desc"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitembasket.list
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","paymentId","basketId","quantity","xmlId","dateInsert"],"filter":{"paymentId":1025,">quantity":2},"order":{"quantity":"desc"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitembasket.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaymentItemBasketListResult = {
      paymentItemsBasket: {
        id: number
        paymentId: number
        basketId: number
        quantity: number
        xmlId: string
        dateInsert: ISODate | null
      }[]
    }

    try {
      // sale.paymentitembasket.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<PaymentItemBasketListResult>({
        method: 'sale.paymentitembasket.list',
        params: {
          select: [
            'id',
            'paymentId',
            'basketId',
            'quantity',
            'xmlId',
            'dateInsert',
          ],
          filter: {
            paymentId: 1025,
            '>quantity': 2,
          },
          order: {
            quantity: 'desc',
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
        console.info('Payment items in basket:', result.paymentItemsBasket, 'count:', result.paymentItemsBasket.length)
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
      async function fetchPaymentItemsBasket() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.paymentitembasket.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitembasket.list',
            params: {
              select: [
                'id',
                'paymentId',
                'basketId',
                'quantity',
                'xmlId',
                'dateInsert',
              ],
              filter: {
                paymentId: 1025,
                '>quantity': 2,
              },
              order: {
                quantity: 'desc',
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
          console.info('Payment items in basket:', result.paymentItemsBasket, 'count:', result.paymentItemsBasket.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPaymentItemsBasket)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paymentitembasket.list(
            select=[
                "id",
                "paymentId",
                "basketId",
                "quantity",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
                ">quantity": 2,
            },
            order={
                "quantity": "desc",
            },
            start='1713344692.788531',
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
                'sale.paymentitembasket.list',
                [
                    'select' => [
                        "id",
                        "paymentId",
                        "basketId",
                        "quantity",
                        "xmlId",
                        "dateInsert",
                    ],
                    'filter' => [
                        "paymentId" => 1025,
                        ">quantity" => 2,
                    ],
                    'order' => [
                        "quantity" => "desc",
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching payment items from basket: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paymentitembasket.list', {
            select: [
                "id",
                "paymentId",
                "basketId",
                "quantity",
                "xmlId",
                "dateInsert",
            ],
            filter: {
                "paymentId": 1025,
                ">quantity": 2,
            },
            "order": {
                "quantity": "desc",
            }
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
        'sale.paymentitembasket.list',
        [
            'select' => [
                "id",
                "paymentId",
                "basketId",
                "quantity",
                "xmlId",
                "dateInsert",
            ],
            'filter' => [
                "paymentId" => 1025,
                ">quantity" => 2,
            ],
            'order' => [
                "quantity" => "desc",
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
    res, err := client.Core().Call(ctx, "sale.paymentitembasket.list", b24.Params{
    	"select": []string{"id", "paymentId", "basketId", "quantity", "xmlId", "dateInsert"},
    	"filter": b24.Params{
    		"paymentId": 1025,
    		">quantity": 2,
    	},
    	"order": b24.Params{
    		"quantity": "desc",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paymentitembasket.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "paymentItemsBasket".
    raw, ok := b24.Unwrap(res.Result, "paymentItemsBasket")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа paymentItemsBasket")
    }

    var items []struct {
    	BasketID   b24.ID `json:"basketId"`
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	Quantity   int    `json:"quantity"`
    	XmlID      string `json:"xmlId"`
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
        "select": [
            "id",
            "paymentId",
            "basketId",
            "quantity",
            "xmlId",
            "dateInsert"
        ],
        "filter": {"paymentId": 1025, ">quantity": 2},
        "order": {"quantity": "desc"}
    });
    let page = client.call("sale.paymentitembasket.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "paymentItemsBasket":[
            {
                "basketId":2722,
                "dateInsert":"2024-04-17T10:51:03+03:00",
                "id":1186,
                "paymentId":1025,
                "quantity":3,
                "xmlId":"myXmlId"
            }
        ]
    },
    "total":1,
    "time":{
        "start":1713344692.788531,
        "finish":1713344693.055679,
        "duration":0.2671480178833008,
        "processing":0.017076969146728516,
        "date_start":"2024-04-17T12:04:52+03:00",
        "date_finish":"2024-04-17T12:04:53+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит ключ `paymentItemsBasket` — массив привязок [(подробное описание)](#paymentitemsbasket) ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных записей ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент paymentItemsBasket {#paymentitemsbasket}

Элемент содержит поля из `select`.

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор привязки ||
|| **paymentId**
[`integer`](../../data-types.md) | Идентификатор оплаты ||
|| **basketId**
[`integer`](../../data-types.md) | Идентификатор элемента корзины ||
|| **quantity**
[`double`](../../data-types.md) | Количество товара в оплате ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор привязки ||
|| **dateInsert**
[`datetime`](../../data-types.md) | Дата создания привязки ||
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
|| `400` | `200040300010` | Access Denied | Нет права на чтение в модуле Интернет-магазин ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-basket-add.md)
- [{#T}](./sale-payment-item-basket-update.md)
- [{#T}](./sale-payment-item-basket-get.md)
- [{#T}](./sale-payment-item-basket-delete.md)
- [{#T}](./sale-payment-item-basket-get-fields.md)
