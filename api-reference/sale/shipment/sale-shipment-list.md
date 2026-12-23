# Получить список отгрузок sale.shipment.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к Интернет-магазину и правом на чтение заказа в CRM

Метод `sale.shipment.list` получает список отгрузок по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив полей отгрузки, которые нужно вернуть. Доступные поля: `id`, `orderId`, `accountNumber`, `allowDelivery`, `dateAllowDelivery`, `empAllowDeliveryId`, `deducted`, `dateDeducted`, `empDeductedId`, `reasonUndoDeducted`, `system`, `deliveryId`, `deliveryName`, `deliveryXmlId`, `statusId`, `statusXmlId`, `canceled`, `dateCanceled`, `empCanceledId`, `marked`, `dateMarked`, `empMarkedId`, `reasonMarked`, `deliveryDocDate`, `deliveryDocNum`, `trackingNumber`, `trackingDescription`, `trackingLastCheck`, `trackingStatus`, `currency`, `customPriceDelivery`, `basePriceDelivery`, `priceDelivery`, `discountPrice`, `comments`, `companyId`, `responsibleId`, `dateResponsibleId`, `empResponsibleId`, `xmlId`, `externalDelivery`, `id1c`, `updated1c`, `version1c`, `dateInsert`. Описание полей — в типе [sale_order_shipment](../data-types.md#sale_order_shipment).

Неизвестные поля молча пропускаются. Если параметр не передан, передан пустой массив или в нем нет ни одного известного поля, возвращаются все поля.

Состав товаров отгрузки `shipmentItems` метод не возвращает — используйте [sale.shipment.get](./sale-shipment-get.md) или [sale.shipmentitem.list](../shipment-item/sale-shipment-item-list.md) ||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации отгрузок в формате `{"field_1": "value_1", ... "field_N": "value_N"}`.

Доступные поля те же, что в `select`. Например, все отгрузки заказа выбирает фильтр `{"orderId": 2070}`. Неизвестные поля молча пропускаются, и метод возвращает отгрузки без этого условия.

Ключу можно задать дополнительный префикс, уточняющий поведение фильтра. Возможные значения префикса:
- `=` — равно, точное совпадение (используется по умолчанию)
- `!=` или `!` — не равно, префиксы равнозначны
- `@` — входит в список значений. Значение передайте массивом, например `{"@orderId": [2069, 2070]}`
- `!@` — не входит в список значений. Значение передайте массивом
- `>` — больше
- `>=` — больше либо равно
- `<` — меньше
- `<=` — меньше либо равно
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

Даты передавайте в формате ISO 8601, например `{">=dateInsert": "2024-04-11T00:00:00+03:00"}`.

Префикс `><` (диапазон) не поддерживается: условие с ним молча пропускается ||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки отгрузок в формате `{"field_1": "order_1", ... "field_N": "order_N"}`.

Доступные поля те же, что в `select`. Неизвестные поля молча пропускаются. По умолчанию сортировка по `id` по возрастанию.

Возможные значения для `order`:
- `asc` — в порядке возрастания
- `desc` — в порядке убывания

Другое значение вернет ошибку `100` ||
|| **start**
[`integer`](../../data-types.md) | Параметр используется для управления постраничной навигацией.

Размер страницы результатов всегда статичный — 50 записей.

Чтобы выбрать вторую страницу результатов, передайте значение `50`. Чтобы выбрать третью страницу результатов — значение `100` и так далее.

Формула расчета значения параметра `start`:

`start = (N-1) * 50`, где `N` — номер нужной страницы.

Значение для следующей страницы приходит в поле `next` ответа. Если поля `next` в ответе нет, текущая страница последняя. Общее количество записей приходит в поле `total` ||
|#

{% note tip "" %}

Метод возвращает только отгрузки заказов, которые пользователь может просматривать в CRM. Если доступа нет, метод не вернет ошибку, а вернет пустой массив `shipments` и `total` = `0`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderId","accountNumber","deliveryId","statusId","deducted","priceDelivery"],"filter":{"@orderId":[2069,2070],">=id":2464},"order":{"id":"desc"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","orderId","accountNumber","deliveryId","statusId","deducted","priceDelivery"],"filter":{"@orderId":[2069,2070],">=id":2464},"order":{"id":"desc"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipment.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentListResult = {
      shipments: {
        id: number
        orderId: number
        accountNumber: string
        deliveryId: number
        statusId: string
        deducted: string
        priceDelivery: number
      }[]
    }

    try {
      // sale.shipment.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<ShipmentListResult>({
        method: 'sale.shipment.list',
        params: {
          select: [
            'id',
            'orderId',
            'accountNumber',
            'deliveryId',
            'statusId',
            'deducted',
            'priceDelivery',
          ],
          filter: {
            '>=id': 2464,
            '@orderId': [2069, 2070],
          },
          order: {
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
        console.info('Shipments fetched:', result.shipments.length, result.shipments)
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
      async function fetchShipmentList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.shipment.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipment.list',
            params: {
              select: [
                'id',
                'orderId',
                'accountNumber',
                'deliveryId',
                'statusId',
                'deducted',
                'priceDelivery',
              ],
              filter: {
                '>=id': 2464,
                '@orderId': [2069, 2070],
              },
              order: {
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
          console.info('Shipments fetched:', result.shipments.length, result.shipments)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchShipmentList)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipment.list(
            select=[
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            filter={
                "@orderId": [
                    2069,
                    2070,
                ],
                ">=id": 2464,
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
        bitrix_response = client.sale.shipment.list(
            select=[
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            filter={
                "@orderId": [
                    2069,
                    2070,
                ],
                ">=id": 2464,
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
        bitrix_response = client.sale.shipment.list(
            select=[
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            filter={
                "@orderId": [
                    2069,
                    2070,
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
                'sale.shipment.list',
                [
                    'select' => [
                        'id',
                        'orderId',
                        'accountNumber',
                        'deliveryId',
                        'statusId',
                        'deducted',
                        'priceDelivery',
                    ],
                    'filter' => [
                        '>=id'     => 2464,
                        '@orderId' => [2069, 2070],
                    ],
                    'order'  => [
                        'id' => 'desc',
                    ],
                    'start'  => 0,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching shipment list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipment.list", {
            "select": [
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            "filter": {
                ">=id": 2464,
                "@orderId": [2069, 2070],
            },
            "order": {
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
        'sale.shipment.list',
        [
            'select' => [
                "id",
                "orderId",
                "accountNumber",
                "deliveryId",
                "statusId",
                "deducted",
                "priceDelivery",
            ],
            'filter' => [
                ">=id" => 2464,
                "@orderId" => [2069, 2070],
            ],
            'order' => [
                "id" => "desc",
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
    res, err := client.Core().Call(ctx, "sale.shipment.list", b24.Params{
    	"select": []string{"id", "orderId", "accountNumber", "deliveryId", "statusId", "deducted", "priceDelivery"},
    	"filter": b24.Params{
    		"@orderId": []int{2069, 2070},
    		">=id":     2464,
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipment.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "shipments".
    raw, ok := b24.Unwrap(res.Result, "shipments")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа shipments")
    }

    var items []struct {
    	ID            b24.ID  `json:"id"`
    	OrderID       b24.ID  `json:"orderId"`
    	AccountNumber string  `json:"accountNumber"`
    	DeliveryID    b24.ID  `json:"deliveryId"`
    	StatusID      string  `json:"statusId"`
    	Deducted      string  `json:"deducted"`
    	PriceDelivery float64 `json:"priceDelivery"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.AccountNumber, it.StatusID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "id",
            "orderId",
            "accountNumber",
            "deliveryId",
            "statusId",
            "deducted",
            "priceDelivery"
        ],
        "filter": {"@orderId": [2069, 2070], ">=id": 2464},
        "order": {"id": "desc"},
        "start": 0
    });
    let page = client.call("sale.shipment.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
   "result":{
      "shipments":[
         {
            "accountNumber":"2070\/2",
            "deducted":"N",
            "deliveryId":1,
            "id":2467,
            "orderId":2070,
            "priceDelivery":0,
            "statusId":"DN"
         },
         {
            "accountNumber":"2069\/2",
            "deducted":"N",
            "deliveryId":2,
            "id":2465,
            "orderId":2069,
            "priceDelivery":600,
            "statusId":"DN"
         }
      ]
   },
   "total":2,
   "time":{
      "start":1712847615.641893,
      "finish":1712847615.857499,
      "duration":0.2156059741973877,
      "processing":0.02844095230102539,
      "date_start":"2024-04-11T18:00:15+03:00",
      "date_finish":"2024-04-11T18:00:15+03:00"
   }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **shipments**
[`sale_order_shipment[]`](../data-types.md#sale_order_shipment) | Массив объектов с данными отгрузок. Особенности ответа:
- каждый объект содержит поля из `select`
- системные отгрузки метод не возвращает
- `discountPrice` — если скидка не сохранялась, `null`. Метод [sale.shipment.get](./sale-shipment-get.md) для той же отгрузки возвращает `0`

Описание всех полей — в типе [sale_order_shipment](../data-types.md#sale_order_shipment) ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Возвращается, если найдено больше записей, чем уместилось на текущей странице ||
|| **total**
[`integer`](../../data-types.md) | Общее количество отгрузок, подходящих под фильтр, с учетом прав пользователя ||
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
|| `400` | `200040300010` | Access Denied | Нет права на чтение в модуле Интернет-магазин ||
|| `400` | `100` | Invalid order "WRONG" | В `order` передано направление сортировки, отличное от `asc` и `desc`. В тексте ошибки направление приводится в верхнем регистре ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-add.md)
- [{#T}](./sale-shipment-update.md)
- [{#T}](./sale-shipment-get.md)
- [{#T}](./sale-shipment-delete.md)
- [{#T}](./sale-shipment-get-fields.md)
