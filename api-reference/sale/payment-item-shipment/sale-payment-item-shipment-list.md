# Получить список привязок оплат к отгрузкам sale.paymentitemshipment.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к Интернет-магазину

Метод `sale.paymentitemshipment.list` возвращает список привязок оплат к отгрузкам по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей, которые нужно вернуть. Доступные поля:
- `id` — идентификатор привязки
- `paymentId` — идентификатор оплаты
- `shipmentId` — идентификатор отгрузки
- `xmlId` — внешний идентификатор привязки
- `dateInsert` — дата создания привязки

Если параметр не передан или передан пустой массив, возвращаются все поля.

Неизвестные поля молча пропускаются. Если в массиве нет ни одного известного поля, метод возвращает все поля, кроме `shipmentId` ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации привязок в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Доступные поля те же, что в `select`. Имена полей передавайте в camelCase: неизвестные поля и поля в верхнем регистре, например `PAYMENT_ID`, молча пропускаются, и метод возвращает привязки без этого условия.

Чтобы отобрать привязки по нескольким значениям, передайте массив: `{"paymentId": [1025, 1027]}`.

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `%` — LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск ищет подстроку в любой позиции строки
- `=%` — LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"bx_%"` — ищет значения, начинающиеся с `bx_`
    - `"%_1c"` — ищет значения, заканчивающиеся на `_1c`
    - `"%order%"` — ищет значения, где `order` может быть в любой позиции
- `%=` — LIKE (аналогично `=%`)
- `!%` — NOT LIKE, поиск по подстроке. Символ `%` в значении фильтра передавать не нужно. Поиск идет с обеих сторон
- `!=%` — NOT LIKE, поиск по подстроке. Символ `%` нужно передавать в значении. Примеры:
    - `"bx_%"` — ищет значения, не начинающиеся с `bx_`
    - `"%_1c"` — ищет значения, не заканчивающиеся на `_1c`
    - `"%order%"` — ищет значения, где подстроки `order` нет в любой позиции
- `!%=` — NOT LIKE (аналогично `!=%`)
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` — не равно
- `!` — не равно

Значение `dateInsert` передавайте в формате ISO 8601, например `2026-12-01T00:00:00+03:00` ||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки привязок в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Доступные поля те же, что в `select`. Неизвестные поля молча пропускаются. По умолчанию сортировка по `id` по возрастанию.

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания

Регистр значения не важен. Другое значение вернет ошибку `100` ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы.

Значение, не кратное 50, округляется вниз до начала страницы: `start: 20` вернет первую страницу. Отрицательное или нечисловое значение тоже вернет первую страницу ||
|#

{% note tip "" %}

Привязки одной оплаты удобно получать фильтром по `paymentId`, привязки одной отгрузки — фильтром по `shipmentId`. Идентификаторы оплат заказа возвращает метод [sale.payment.list](../payment/sale-payment-list.md), идентификаторы отгрузок — метод [sale.shipment.list](../shipment/sale-shipment-list.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","shipmentId","paymentId","xmlId","dateInsert"],"filter":{"paymentId":1025},"order":{"shipmentId":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitemshipment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","shipmentId","paymentId","xmlId","dateInsert"],"filter":{"paymentId":1025},"order":{"shipmentId":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitemshipment.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaymentItemShipmentListResult = {
      paymentItemsShipment: {
        id: number
        shipmentId: number
        paymentId: number
        xmlId: string | null
        dateInsert: ISODate | null
      }[]
    }

    // sale.paymentitemshipment.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<PaymentItemShipmentListResult>({
        method: 'sale.paymentitemshipment.list',
        params: {
          select: [
            'id',
            'shipmentId',
            'paymentId',
            'xmlId',
            'dateInsert',
          ],
          filter: {
            paymentId: 1025,
          },
          order: {
            shipmentId: 'desc',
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
        console.info('Items:', result.paymentItemsShipment, 'Count:', result.paymentItemsShipment.length)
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
      async function fetchPaymentItemShipments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.paymentitemshipment.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitemshipment.list',
            params: {
              select: [
                'id',
                'shipmentId',
                'paymentId',
                'xmlId',
                'dateInsert',
              ],
              filter: {
                paymentId: 1025,
              },
              order: {
                shipmentId: 'desc',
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
          console.info('Items:', result.paymentItemsShipment, 'Count:', result.paymentItemsShipment.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPaymentItemShipments)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paymentitemshipment.list(
            select=[
                "id",
                "shipmentId",
                "paymentId",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
            },
            order={
                "shipmentId": "desc",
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
        bitrix_response = client.sale.paymentitemshipment.list(
            select=[
                "id",
                "shipmentId",
                "paymentId",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
            },
            order={
                "shipmentId": "desc",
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
        bitrix_response = client.sale.paymentitemshipment.list(
            select=[
                "id",
                "shipmentId",
                "paymentId",
                "xmlId",
                "dateInsert",
            ],
            filter={
                "paymentId": 1025,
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
                'sale.paymentitemshipment.list',
                [
                    'select' => [
                        'id',
                        'shipmentId',
                        'paymentId',
                        'xmlId',
                        'dateInsert',
                    ],
                    'filter' => [
                        'paymentId' => 1025,
                    ],
                    'order' => [
                        'shipmentId' => 'desc',
                    ],
                    'start' => 0,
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
        'sale.paymentitemshipment.list', {
            select: [
                'id',
                'shipmentId',
                'paymentId',
                'xmlId',
                'dateInsert',
            ],
            filter: {
                paymentId: 1025,
            },
            order: {
                shipmentId: 'desc',
            },
            start: 0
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
        'sale.paymentitemshipment.list',
        [
            'select' => [
                'id',
                'shipmentId',
                'paymentId',
                'xmlId',
                'dateInsert',
            ],
            'filter' => [
                'paymentId' => 1025,
            ],
            'order' => [
                'shipmentId' => 'desc',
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
    res, err := client.Core().Call(ctx, "sale.paymentitemshipment.list", b24.Params{
    	"select": []string{"id", "shipmentId", "paymentId", "xmlId", "dateInsert"},
    	"filter": b24.Params{
    		"paymentId": 1025,
    	},
    	"order": b24.Params{
    		"shipmentId": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paymentitemshipment.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "paymentItemsShipment".
    raw, ok := b24.Unwrap(res.Result, "paymentItemsShipment")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа paymentItemsShipment")
    }

    var items []struct {
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	ShipmentID b24.ID `json:"shipmentId"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.DateInsert)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": ["id", "shipmentId", "paymentId", "xmlId", "dateInsert"],
        "filter": {"paymentId": 1025},
        "order": {"shipmentId": "desc"},
        "start": 0
    });
    let page = client.call("sale.paymentitemshipment.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":{
        "paymentItemsShipment":[
            {
                "dateInsert":"2026-12-10T11:28:20+03:00",
                "id":1183,
                "paymentId":1025,
                "shipmentId":2472,
                "xmlId":"bx_6b1a62a4c0417"
            },
            {
                "dateInsert":"2026-12-10T11:27:56+03:00",
                "id":1181,
                "paymentId":1025,
                "shipmentId":2471,
                "xmlId":"1c-shipment-2471-v2"
            }
        ]
    },
    "total":2,
    "time":{
        "start":1796891340.112145,
        "finish":1796891340.364073,
        "duration":0.2519280910491943,
        "processing":0,
        "date_start":"2026-12-10T11:29:00+03:00",
        "date_finish":"2026-12-10T11:29:00+03:00",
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
|| **paymentItemsShipment**
[`sale_payment_item_shipment[]`](../data-types.md#sale_payment_item_shipment) | Массив объектов с данными привязок оплат к отгрузкам:
- каждый объект содержит поля из `select`
- если подходящих привязок нет, массив пустой ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных привязок ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Возвращается, если найдено больше записей, чем вошло в текущую страницу ||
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
|| `400` | `100` | Invalid order "WRONG" | В `order` передано направление сортировки, отличное от `asc` и `desc`. В тексте указано переданное значение в верхнем регистре ||
|| `400` | `100` | Invalid value {abc} to match with parameter {filter}. Should be value of type array. | В `filter` передан не объект. В тексте указано переданное значение ||
|| `400` | `100` | Invalid value {id} to match with parameter {select}. Should be value of type array. | В `select` передан не массив ||
|| `400` | `100` | Invalid value {id} to match with parameter {order}. Should be value of type array. | В `order` передан не объект ||
|| `400` | `200040300010` | Access Denied | Нет доступа на чтение к Интернет-магазину ||
|#

Значение неподходящего типа в `filter`, например `{"paymentId": "abc"}`, не вызывает ошибку — метод вернет пустой список.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-shipment-add.md)
- [{#T}](./sale-payment-item-shipment-update.md)
- [{#T}](./sale-payment-item-shipment-get.md)
- [{#T}](./sale-payment-item-shipment-delete.md)
- [{#T}](./sale-payment-item-shipment-get-fields.md)
