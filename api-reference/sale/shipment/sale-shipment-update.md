# Обновить отгрузку sale.shipment.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.shipment.update` изменяет поля отгрузки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`sale_order_shipment.id`](../data-types.md#sale_order_shipment) | Идентификатор отгрузки. Получить идентификаторы отгрузок можно методом [sale.shipment.list](./sale-shipment-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Значения полей отгрузки [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **allowDelivery***
[`string`](../../data-types.md) | Признак разрешения доставки. Возможные значения:
- `Y` — доставка разрешена
- `N` — доставка не разрешена

Любое другое значение сохраняется как `N`. При смене значения Битрикс24 обновляет `dateAllowDelivery` и `empAllowDeliveryId` ||
|| **deducted***
[`string`](../../data-types.md) | Признак отгруженности. Возможные значения:
- `Y` — отгружена
- `N` — не отгружена

При смене значения Битрикс24 обновляет `dateDeducted` и `empDeductedId` ||
|| **deliveryId***
[`sale_delivery_service.id`](../data-types.md#sale_delivery_service) | Идентификатор службы доставки. Получить идентификаторы служб доставки можно методом [sale.delivery.getlist](../delivery/delivery/sale-delivery-get-list.md) ||
|| **statusId**
[`sale_status.id`](../data-types.md#sale_status) | Идентификатор статуса доставки. Получить статусы доставки можно методом [sale.status.list](../status/sale-status-list.md) с фильтром `{"type": "D"}`. Существование статуса метод не проверяет.

Если не передан, текущий статус сохраняется ||
|| **deliveryDocDate**
[`datetime`](../../data-types.md) | Дата документа отгрузки в формате ISO 8601, например `2024-02-13T15:05:49+03:00`. Значение, которое не удается распознать как дату, молча пропускается.

Если не передана, текущее значение сохраняется ||
|| **deliveryDocNum**
[`string`](../../data-types.md) | Номер документа отгрузки.

Если не передан, значение очищается ||
|| **trackingNumber**
[`string`](../../data-types.md) | Идентификатор отправления.

Если не передан, значение очищается ||
|| **customPriceDelivery**
[`string`](../../data-types.md) | Признак стоимости доставки, заданной вручную. Возможные значения:
- `Y` — стоимость задана вручную, приоритет у `priceDelivery`: `basePriceDelivery` используется, только если `priceDelivery` не передана
- `N` — приоритет у `basePriceDelivery`: `priceDelivery` используется, только если `basePriceDelivery` не передана

В обоих режимах значение поля с приоритетом записывается одновременно в `basePriceDelivery` и в `priceDelivery`.

Логика отличается от [sale.shipment.add](./sale-shipment-add.md): там при `Y` поле `basePriceDelivery` игнорируется, а в `update` служит запасным значением.

Если не передан, значение сбрасывается в `N` ||
|| **basePriceDelivery**
[`double`](../../data-types.md) | Базовая стоимость доставки без скидок и наценок.

При `customPriceDelivery` = `N` значение записывается и в `basePriceDelivery`, и в `priceDelivery`. Если переданы оба поля, используется `basePriceDelivery`.

При `customPriceDelivery` = `Y` поле используется, только если `priceDelivery` не передана ||
|| **priceDelivery**
[`double`](../../data-types.md) | Стоимость доставки.

При `customPriceDelivery` = `N` значение записывается в обе цены, только если `basePriceDelivery` не передана.

При `customPriceDelivery` = `Y` значение записывается в обе цены. В этом режиме нужно передать число в `priceDelivery` или `basePriceDelivery`.

Если не передана ни `basePriceDelivery`, ни `priceDelivery`, обе цены становятся равны `0` ||
|| **comments**
[`string`](../../data-types.md) | Комментарий менеджера.

Если не передан, значение очищается ||
|| **companyId**
[`integer`](../../data-types.md) | Идентификатор компании из модуля Интернет-магазин. Значение сохраняется без проверки существования компании.

Если не передан или передан `0`, подставляется компания заказа. Если у заказа нет компании — `null` ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, ответственного за отгрузку. Получить идентификаторы пользователей можно методом [user.get](../../user/user-get.md). Существование пользователя метод не проверяет.

Если не передан, подставляется ответственный за заказ ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор отгрузки.

Если не передан, текущее значение сохраняется ||
|#

{% note warning "" %}

Метод не обновляет поля частично. В каждом вызове передавайте `allowDelivery`, `deducted`, `deliveryId` и все поля, значения которых нужно сохранить: `deliveryDocNum`, `trackingNumber`, `comments`, `responsibleId`, `companyId`, `customPriceDelivery`, а также стоимость доставки. Текущие значения можно получить методом [sale.shipment.get](./sale-shipment-get.md).

{% endnote %}

{% note tip "" %}

Заказ отгрузки изменить нельзя: поле `orderId` метод молча пропускает. Поля, которых нет в таблице, тоже молча пропускаются. Товары отгрузки метод не меняет — используйте методы [sale.shipmentitem.*](../shipment-item/index.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":2452,"fields":{"allowDelivery":"N","deducted":"N","deliveryId":3,"statusId":"DD","deliveryDocDate":"2024-02-13T15:05:49","deliveryDocNum":"MyDocumentNumber","trackingNumber":"MyTrackingNumber","basePriceDelivery":1999.99,"comments":"My new comment for manager","responsibleId":1,"xmlId":"myNewXmlId"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipment.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":2452,"fields":{"allowDelivery":"N","deducted":"N","deliveryId":3,"statusId":"DD","deliveryDocDate":"2024-02-13T15:05:49","deliveryDocNum":"MyDocumentNumber","trackingNumber":"MyTrackingNumber","basePriceDelivery":1999.99,"comments":"My new comment for manager","responsibleId":1,"xmlId":"myNewXmlId"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipment.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentUpdateResult = {
      shipment: {
        id: number
        orderId: number
        accountNumber: string
        deliveryId: number
        deliveryName: string
        statusId: string
        allowDelivery: string
        deducted: string
        canceled: string
        marked: string
        priceDelivery: number
        basePriceDelivery: number
        discountPrice: number
        currency: string
        comments: string
        trackingNumber: string
        deliveryDocNum: string
        deliveryDocDate: ISODate | null
        xmlId: string
        companyId: number | null
        responsibleId: number | null
        dateInsert: ISODate | null
        dateAllowDelivery: ISODate | null
        dateDeducted: ISODate | null
        shipmentItems: unknown[]
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentUpdateResult>({
        method: 'sale.shipment.update',
        params: {
          id: 2452,
          fields: {
            allowDelivery: 'N',
            deducted: 'N',
            deliveryId: 3,
            statusId: 'DD',
            deliveryDocDate: '2024-02-13T15:05:49',
            deliveryDocNum: 'MyDocumentNumber',
            trackingNumber: 'MyTrackingNumber',
            basePriceDelivery: 1999.99,
            comments: 'My new comment for manager',
            responsibleId: 1,
            xmlId: 'myNewXmlId',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated shipment id:', result.shipment.id, 'status:', result.shipment.statusId)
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
      async function updateShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipment.update',
            params: {
              id: 2452,
              fields: {
                allowDelivery: 'N',
                deducted: 'N',
                deliveryId: 3,
                statusId: 'DD',
                deliveryDocDate: '2024-02-13T15:05:49',
                deliveryDocNum: 'MyDocumentNumber',
                trackingNumber: 'MyTrackingNumber',
                basePriceDelivery: 1999.99,
                comments: 'My new comment for manager',
                responsibleId: 1,
                xmlId: 'myNewXmlId',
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
          console.info('Updated shipment id:', result.shipment.id, 'status:', result.shipment.statusId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "allowDelivery": "N",
        "deducted": "N",
        "deliveryId": 3,
        "statusId": "DD",
        "deliveryDocDate": "2024-02-13T15:05:49",
        "deliveryDocNum": "MyDocumentNumber",
        "trackingNumber": "MyTrackingNumber",
        "basePriceDelivery": 1999.99,
        "comments": "My new comment for manager",
        "responsibleId": 1,
        "xmlId": "myNewXmlId",
    }

    try:
        bitrix_response = client.sale.shipment.update(
            bitrix_id=2452,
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
                'sale.shipment.update',
                [
                    'id' => 2452,
                    'fields' => [
                        'allowDelivery'      => 'N',
                        'deducted'           => 'N',
                        'deliveryId'         => 3,
                        'statusId'           => 'DD',
                        'deliveryDocDate'    => '2024-02-13T15:05:49',
                        'deliveryDocNum'     => 'MyDocumentNumber',
                        'trackingNumber'     => 'MyTrackingNumber',
                        'basePriceDelivery'  => 1999.99,
                        'comments'           => 'My new comment for manager',
                        'responsibleId'      => 1,
                        'xmlId'              => 'myNewXmlId',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipment.update', {
            id: 2452,
            fields: {
                allowDelivery: 'N',
                deducted: 'N',
                deliveryId: 3,
                statusId: 'DD',
                deliveryDocDate: '2024-02-13T15:05:49',
                deliveryDocNum: 'MyDocumentNumber',
                trackingNumber: 'MyTrackingNumber',
                basePriceDelivery: 1999.99,
                comments: 'My new comment for manager',
                responsibleId: 1,
                xmlId: 'myNewXmlId',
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
        'sale.shipment.update',
        [
            'id' => 2452,
            'fields' => [
                'allowDelivery' => 'N',
                'deducted' => 'N',
                'deliveryId' => 3,
                'statusId' => 'DD',
                'deliveryDocDate' => '2024-02-13T15:05:49',
                'deliveryDocNum' => 'MyDocumentNumber',
                'trackingNumber' => 'MyTrackingNumber',
                'basePriceDelivery' => 1999.99,
                'comments' => 'My new comment for manager',
                'responsibleId' => 1,
                'xmlId' => 'myNewXmlId',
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
    res, err := client.Core().Call(ctx, "sale.shipment.update", b24.Params{
    	"id": 2452,
    	"fields": b24.Params{
    		"allowDelivery":     "N",
    		"deducted":          "N",
    		"deliveryId":        3,
    		"statusId":          "DD",
    		"deliveryDocDate":   "2024-02-13T15:05:49",
    		"deliveryDocNum":    "MyDocumentNumber",
    		"trackingNumber":    "MyTrackingNumber",
    		"basePriceDelivery": 1999.99,
    		"comments":          "My new comment for manager",
    		"responsibleId":     1,
    		"xmlId":             "myNewXmlId",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipment.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "shipment".
    raw, ok := b24.Unwrap(res.Result, "shipment")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа shipment")
    }

    var item struct {
    	ID            b24.ID  `json:"id"`
    	AccountNumber string  `json:"accountNumber"`
    	StatusID      string  `json:"statusId"`
    	Deducted      string  `json:"deducted"`
    	PriceDelivery float64 `json:"priceDelivery"`
    	Comments      string  `json:"comments"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.StatusID, item.PriceDelivery)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 2452,
        "fields": {
            "allowDelivery": "N",
            "deducted": "N",
            "deliveryId": 3,
            "statusId": "DD",
            "deliveryDocDate": "2024-02-13T15:05:49",
            "deliveryDocNum": "MyDocumentNumber",
            "trackingNumber": "MyTrackingNumber",
            "basePriceDelivery": 1999.99,
            "comments": "My new comment for manager",
            "responsibleId": 1,
            "xmlId": "myNewXmlId"
        }
    });
    let result: Value = client.call_json("sale.shipment.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "shipment": {
            "accountNumber": "2068/1",
            "allowDelivery": "N",
            "basePriceDelivery": 1999.99,
            "canceled": "N",
            "comments": "My new comment for manager",
            "companyId": null,
            "currency": "RUB",
            "customPriceDelivery": "N",
            "dateAllowDelivery": "2026-12-16T15:32:23+03:00",
            "dateCanceled": null,
            "dateDeducted": null,
            "dateInsert": "2026-12-16T15:32:15+03:00",
            "dateMarked": null,
            "dateResponsibleId": "2026-12-16T15:32:23+03:00",
            "deducted": "N",
            "deliveryDocDate": "2024-02-13T15:05:49+03:00",
            "deliveryDocNum": "MyDocumentNumber",
            "deliveryId": 3,
            "deliveryName": "Самовывоз",
            "deliveryXmlId": "",
            "discountPrice": 0,
            "empAllowDeliveryId": 1,
            "empCanceledId": null,
            "empDeductedId": null,
            "empMarkedId": null,
            "empResponsibleId": 1,
            "externalDelivery": "N",
            "id": 2452,
            "id1c": "",
            "marked": "N",
            "orderId": 2068,
            "priceDelivery": 1999.99,
            "reasonMarked": "",
            "reasonUndoDeducted": "",
            "responsibleId": 1,
            "shipmentItems": [],
            "statusId": "DD",
            "statusXmlId": "",
            "system": "N",
            "trackingDescription": "",
            "trackingLastCheck": "",
            "trackingNumber": "MyTrackingNumber",
            "trackingStatus": "",
            "updated1c": "N",
            "version1c": "",
            "xmlId": "myNewXmlId"
        }
    },
    "time": {
        "start": 1797424343,
        "finish": 1797424343.712408,
        "duration": 0.7124080657958984,
        "processing": 0,
        "date_start": "2026-12-16T15:32:23+03:00",
        "date_finish": "2026-12-16T15:32:23+03:00",
        "operating_reset_at": 1797424943,
        "operating": 0.41377806663513184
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
[`sale_order_shipment`](../data-types.md#sale_order_shipment) | Объект с данными отгрузки после изменения. Особенности ответа:
- в объекте все поля отгрузки, включая поля без значения
- `shipmentItems` — массив [товаров отгрузки](../data-types.md#sale_order_shipment_item). Если товаров нет, возвращается пустой массив

Описание всех полей — в типе [sale_order_shipment](../data-types.md#sale_order_shipment) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

В примере запрос меняет `allowDelivery` с `Y` на `N`, поэтому `dateAllowDelivery` и `empAllowDeliveryId` заполнены: Битрикс24 записывает в них дату и автора каждой смены значения — и на `Y`, и на `N`. Так же смена `deducted` обновляет `dateDeducted` и `empDeductedId`. Новая отгрузка создается со значением `N`, поэтому при создании с `Y` эти поля тоже заполняются. Если отгрузку создали с `N` и значение не меняли, в полях приходит `null` — как `dateDeducted` и `empDeductedId` в примере.

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: allowDelivery, deducted, deliveryId"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `201140400001` | shipment is not exists | Отгрузка с указанным `id` не найдена или отгрузка системная ||
|| `400` | `0` | Required fields: allowDelivery, deducted, deliveryId | Не переданы обязательные поля. В тексте перечислены недостающие поля ||
|| `400` | `0` | priceDelivery must be a finite number when customPriceDelivery is Y. | При `customPriceDelivery` = `Y` в `priceDelivery` передано не число ||
|| `400` | `0` | priceDelivery or basePriceDelivery must be a finite number when customPriceDelivery is Y. | При `customPriceDelivery` = `Y` не передана ни `priceDelivery`, ни `basePriceDelivery` ||
|| `400` | `SALE_SHIPMENT_WRONG_DELIVERY_SERVICE` | Указана неверная служба доставки | Служба доставки с указанным `deliveryId` не найдена ||
|| `400` | `OB_DELIVERY_NOT_FOUND` | Служба доставки не найдена | В `deliveryId` передан `0` ||
|| `400` | `200040300020` | Access Denied | Нет права изменять данные Интернет-магазина ||
|#

У трех ошибок код `0`. Различайте их по тексту в `error_description`.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-shipment-add.md)
- [{#T}](./sale-shipment-get.md)
- [{#T}](./sale-shipment-list.md)
- [{#T}](./sale-shipment-delete.md)
- [{#T}](./sale-shipment-get-fields.md)
