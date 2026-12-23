# Добавить отгрузку sale.shipment.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.shipment.add` добавляет отгрузку в заказ.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для создания отгрузки [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **orderId***
[`sale_order.id`](../data-types.md#sale_order) | Идентификатор заказа. Получить идентификаторы заказов можно методом [sale.order.list](../order/sale-order-list.md) ||
|| **allowDelivery***
[`string`](../../data-types.md) | Признак разрешения доставки. Возможные значения:
- `Y` — доставка разрешена
- `N` — доставка не разрешена

Новая отгрузка создается со значением `N`, поэтому при `Y` значение меняется и Битрикс24 заполняет `dateAllowDelivery` и `empAllowDeliveryId`. При `N` эти поля остаются `null`. Любое другое значение сохраняется как `N` ||
|| **deducted***
[`string`](../../data-types.md) | Признак отгруженности. Возможные значения:
- `Y` — отгружена
- `N` — не отгружена

Новая отгрузка создается со значением `N`, поэтому при `Y` значение меняется и Битрикс24 заполняет `dateDeducted` и `empDeductedId`. При `N` эти поля остаются `null` ||
|| **deliveryId***
[`sale_delivery_service.id`](../data-types.md#sale_delivery_service) | Идентификатор службы доставки. Получить идентификаторы служб доставки можно методом [sale.delivery.getlist](../delivery/delivery/sale-delivery-get-list.md) ||
|| **statusId**
[`sale_status.id`](../data-types.md#sale_status) | Идентификатор статуса доставки. Получить статусы доставки можно методом [sale.status.list](../status/sale-status-list.md) с фильтром `{"type": "D"}`. Существование статуса метод не проверяет.

По умолчанию — `DN` ||
|| **deliveryDocDate**
[`datetime`](../../data-types.md) | Дата документа отгрузки в формате ISO 8601, например `2026-12-10T14:05:48+03:00`. Значение, которое не удается распознать как дату, молча пропускается ||
|| **deliveryDocNum**
[`string`](../../data-types.md) | Номер документа отгрузки ||
|| **trackingNumber**
[`string`](../../data-types.md) | Идентификатор отправления ||
|| **basePriceDelivery**
[`double`](../../data-types.md) | Базовая стоимость доставки без скидок и наценок.

Если передана при `customPriceDelivery` = `N`, это же значение записывается в `priceDelivery`. Если не передана, обе цены рассчитываются по службе доставки.

При `customPriceDelivery` = `Y` поле игнорируется: в обе цены записывается `priceDelivery` ||
|| **customPriceDelivery**
[`string`](../../data-types.md) | Признак стоимости доставки, заданной вручную. Возможные значения:
- `Y` — стоимость доставки берется из `priceDelivery`
- `N` — стоимость берется из `basePriceDelivery` или рассчитывается по службе доставки

По умолчанию — `N` ||
|| **priceDelivery**
[`double`](../../data-types.md) | Стоимость доставки. Обязательна при `customPriceDelivery` = `Y`: передайте число. Значение записывается и в `priceDelivery`, и в `basePriceDelivery`.

При `customPriceDelivery` = `N` поле игнорируется ||
|| **comments**
[`string`](../../data-types.md) | Комментарий менеджера ||
|| **companyId**
[`integer`](../../data-types.md) | Идентификатор компании из модуля Интернет-магазин. Значение сохраняется без проверки существования компании.

Если не передан, берется компания заказа. Если у заказа нет компании, в отгрузке сохраняется `null` ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, ответственного за отгрузку. Получить идентификаторы пользователей можно методом [user.get](../../user/user-get.md). Существование пользователя метод не проверяет.

По умолчанию — ответственный за заказ ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор отгрузки для синхронизации с внешней системой.

По умолчанию Битрикс24 генерирует значение вида `bx_6617e02cae2a1` ||
|#

{% note tip "" %}

Поля, которых нет в таблице, метод молча пропускает. Товары в отгрузку добавляйте после ее создания методом [sale.shipmentitem.add](../shipment-item/sale-shipment-item-add.md). Если в заказе уже есть оплата, привяжите к ней новую отгрузку вручную методом [sale.paymentitemshipment.add](../payment-item-shipment/sale-payment-item-shipment-add.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1163,"allowDelivery":"Y","deducted":"Y","deliveryId":1,"statusId":"DN","deliveryDocDate":"2026-12-10T14:05:48+03:00","deliveryDocNum":"DOC-000125","trackingNumber":"TRK-4815162342","basePriceDelivery":999.99,"comments":"Deliver after 18:00","responsibleId":25,"xmlId":"shipment-ext-1001"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1163,"allowDelivery":"Y","deducted":"Y","deliveryId":1,"statusId":"DN","deliveryDocDate":"2026-12-10T14:05:48+03:00","deliveryDocNum":"DOC-000125","trackingNumber":"TRK-4815162342","basePriceDelivery":999.99,"comments":"Deliver after 18:00","responsibleId":25,"xmlId":"shipment-ext-1001"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentAddResult = {
      shipment: {
        accountNumber: string
        allowDelivery: string
        basePriceDelivery: number
        canceled: string
        comments: string
        companyId?: number
        currency: string
        customPriceDelivery: string
        dateAllowDelivery?: ISODate
        dateDeducted?: ISODate
        dateInsert: ISODate | null
        dateResponsibleId: ISODate | null
        deducted: string
        deliveryDocDate?: ISODate
        deliveryDocNum: string
        deliveryId: number
        deliveryName: string
        deliveryXmlId: string
        empAllowDeliveryId?: number
        empDeductedId?: number
        empResponsibleId: number
        id: number
        marked: string
        orderId: number
        priceDelivery: number
        responsibleId: number
        shipmentItems: unknown[]
        statusId: string
        statusXmlId: string
        system: string
        trackingNumber: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentAddResult>({
        method: 'sale.shipment.add',
        params: {
          fields: {
            orderId: 1163,
            allowDelivery: 'Y',
            deducted: 'Y',
            deliveryId: 1,
            statusId: 'DN',
            deliveryDocDate: '2026-12-10T14:05:48+03:00',
            deliveryDocNum: 'DOC-000125',
            trackingNumber: 'TRK-4815162342',
            basePriceDelivery: 999.99,
            comments: 'Deliver after 18:00',
            responsibleId: 25,
            xmlId: 'shipment-ext-1001',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added shipment id:', result.shipment.id, result.shipment)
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
      async function addShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipment.add',
            params: {
              fields: {
                orderId: 1163,
                allowDelivery: 'Y',
                deducted: 'Y',
                deliveryId: 1,
                statusId: 'DN',
                deliveryDocDate: '2026-12-10T14:05:48+03:00',
                deliveryDocNum: 'DOC-000125',
                trackingNumber: 'TRK-4815162342',
                basePriceDelivery: 999.99,
                comments: 'Deliver after 18:00',
                responsibleId: 25,
                xmlId: 'shipment-ext-1001',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Added shipment id:', result.shipment.id, result.shipment)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "orderId": 1163,
        "allowDelivery": "Y",
        "deducted": "Y",
        "deliveryId": 1,
        "statusId": "DN",
        "deliveryDocDate": "2026-12-10T14:05:48+03:00",
        "deliveryDocNum": "DOC-000125",
        "trackingNumber": "TRK-4815162342",
        "basePriceDelivery": 999.99,
        "comments": "Deliver after 18:00",
        "responsibleId": 25,
        "xmlId": "shipment-ext-1001",
    }

    try:
        bitrix_response = client.sale.shipment.add(
            fields=fields,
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
                'sale.shipment.add',
                [
                    'fields' => [
                        'orderId'           => 1163,
                        'allowDelivery'     => 'Y',
                        'deducted'          => 'Y',
                        'deliveryId'        => 1,
                        'statusId'          => 'DN',
                        'deliveryDocDate'   => '2026-12-10T14:05:48+03:00',
                        'deliveryDocNum'    => 'DOC-000125',
                        'trackingNumber'    => 'TRK-4815162342',
                        'basePriceDelivery' => 999.99,
                        'comments'          => 'Deliver after 18:00',
                        'responsibleId'     => 25,
                        'xmlId'             => 'shipment-ext-1001',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipment.add', {
            fields: {
                orderId: 1163,
                allowDelivery: 'Y',
                deducted: 'Y',
                deliveryId: 1,
                statusId: 'DN',
                deliveryDocDate: '2026-12-10T14:05:48+03:00',
                deliveryDocNum: 'DOC-000125',
                trackingNumber: 'TRK-4815162342',
                basePriceDelivery: 999.99,
                comments: 'Deliver after 18:00',
                responsibleId: 25,
                xmlId: 'shipment-ext-1001',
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
        'sale.shipment.add',
        [
            'fields' => [
                'orderId' => 1163,
                'allowDelivery' => 'Y',
                'deducted' => 'Y',
                'deliveryId' => 1,
                'statusId' => 'DN',
                'deliveryDocDate' => '2026-12-10T14:05:48+03:00',
                'deliveryDocNum' => 'DOC-000125',
                'trackingNumber' => 'TRK-4815162342',
                'basePriceDelivery' => 999.99,
                'comments' => 'Deliver after 18:00',
                'responsibleId' => 25,
                'xmlId' => 'shipment-ext-1001',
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
    res, err := client.Core().Call(ctx, "sale.shipment.add", b24.Params{
    	"fields": b24.Params{
    		"orderId":           1163,
    		"allowDelivery":     "Y",
    		"deducted":          "Y",
    		"deliveryId":        1,
    		"statusId":          "DN",
    		"deliveryDocDate":   "2026-12-10T14:05:48+03:00",
    		"deliveryDocNum":    "DOC-000125",
    		"trackingNumber":    "TRK-4815162342",
    		"basePriceDelivery": 999.99,
    		"comments":          "Deliver after 18:00",
    		"responsibleId":     25,
    		"xmlId":             "shipment-ext-1001",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipment.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "shipment".
    raw, ok := b24.Unwrap(res.Result, "shipment")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа shipment")
    }

    var item struct {
    	ID            b24.ID  `json:"id"`
    	OrderID       b24.ID  `json:"orderId"`
    	AccountNumber string  `json:"accountNumber"`
    	StatusID      string  `json:"statusId"`
    	PriceDelivery float64 `json:"priceDelivery"`
    	Currency      string  `json:"currency"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.AccountNumber, item.PriceDelivery)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "orderId": 1163,
            "allowDelivery": "Y",
            "deducted": "Y",
            "deliveryId": 1,
            "statusId": "DN",
            "deliveryDocDate": "2026-12-10T14:05:48+03:00",
            "deliveryDocNum": "DOC-000125",
            "trackingNumber": "TRK-4815162342",
            "basePriceDelivery": 999.99,
            "comments": "Deliver after 18:00",
            "responsibleId": 25,
            "xmlId": "shipment-ext-1001"
        }
    });
    let result: Value = client.call_json("sale.shipment.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "shipment": {
            "accountNumber": "1163/5",
            "allowDelivery": "Y",
            "basePriceDelivery": 999.99,
            "canceled": "N",
            "comments": "Deliver after 18:00",
            "companyId": 1,
            "currency": "RUB",
            "customPriceDelivery": "N",
            "dateAllowDelivery": "2026-12-10T22:27:11+03:00",
            "dateDeducted": "2026-12-10T22:27:11+03:00",
            "dateInsert": "2026-12-10T22:27:11+03:00",
            "dateResponsibleId": "2026-12-10T22:27:11+03:00",
            "deducted": "Y",
            "deliveryDocDate": "2026-12-10T14:05:48+03:00",
            "deliveryDocNum": "DOC-000125",
            "deliveryId": 1,
            "deliveryName": "Доставка курьером",
            "deliveryXmlId": "",
            "empAllowDeliveryId": 1,
            "empDeductedId": 1,
            "empResponsibleId": 1,
            "id": 1333,
            "marked": "N",
            "orderId": 1163,
            "priceDelivery": 999.99,
            "responsibleId": 25,
            "shipmentItems": [],
            "statusId": "DN",
            "statusXmlId": "",
            "system": "N",
            "trackingNumber": "TRK-4815162342",
            "xmlId": "shipment-ext-1001"
        }
    },
    "time": {
        "start": 1796930831,
        "finish": 1796930831.658797,
        "duration": 0.658797025680542,
        "processing": 0,
        "date_start": "2026-12-10T22:27:11+03:00",
        "date_finish": "2026-12-10T22:27:11+03:00",
        "operating_reset_at": 1796931360,
        "operating": 1.4294729232788086
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **shipment**
[`sale_order_shipment`](../data-types.md#sale_order_shipment) | Объект с данными созданной отгрузки. Особенности ответа:
- в объекте только поля, которые получили значение при создании. Поля без значения, например `dateCanceled`, `discountPrice` или `companyId` у заказа без компании, в ответ не попадают. Полный набор полей возвращает метод [sale.shipment.get](./sale-shipment-get.md)
- `dateAllowDelivery`, `empAllowDeliveryId` — есть в ответе, если `allowDelivery` = `Y`
- `dateDeducted`, `empDeductedId` — есть в ответе, если `deducted` = `Y`
- `deliveryDocDate` — есть в ответе, если передана
- `deliveryXmlId`, `statusXmlId` — приходят всегда, если значения нет — пустая строка
- `canceled`, `marked` — у новой отгрузки `N`
- `shipmentItems` — у новой отгрузки всегда пустой массив

Описание всех полей — в типе [sale_order_shipment](../data-types.md#sale_order_shipment) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: allowDelivery, deducted"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `0` | Required fields: allowDelivery, deducted | Не переданы обязательные поля. В тексте перечислены недостающие поля из `orderId`, `allowDelivery`, `deducted`, `deliveryId` ||
|| `400` | `0` | priceDelivery must be a finite number when customPriceDelivery is Y. | При `customPriceDelivery` = `Y` поле `priceDelivery` не передано или не является числом ||
|| `400` | `0` | Не удается загрузить заказ | Заказ с указанным `orderId` не найден ||
|| `400` | `SALE_SHIPMENT_WRONG_DELIVERY_SERVICE` | Указана неверная служба доставки | Служба доставки с указанным `deliveryId` не найдена ||
|| `400` | `OB_DELIVERY_NOT_FOUND` | Служба доставки не найдена | В `deliveryId` передан `0` ||
|| `400` | `200040300020` | Access Denied | Нет права изменять данные Интернет-магазина ||
|#

У трех ошибок код `0`. Различайте их по тексту в `error_description`.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-update.md)
- [{#T}](./sale-shipment-get.md)
- [{#T}](./sale-shipment-list.md)
- [{#T}](./sale-shipment-delete.md)
- [{#T}](./sale-shipment-get-fields.md)
