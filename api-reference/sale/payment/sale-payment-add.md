# Добавить оплату sale.payment.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом изменять данные Интернет-магазина

Метод `sale.payment.add` добавляет оплату в заказ.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для создания оплаты [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **orderId***
[`sale_order.id`](../data-types.md#sale_order) | Идентификатор заказа. Получить идентификаторы заказов можно методом [sale.order.list](../order/sale-order-list.md) ||
|| **paySystemId***
[`sale_paysystem.id`](../data-types.md#sale_paysystem) | Идентификатор платежной системы. Получить идентификаторы платежных систем можно методом [sale.paysystem.list](../../pay-system/sale-pay-system-list.md).

Передавайте идентификатор существующей платежной системы. Значение `0` метод принимает без ошибки, но оплату не создает, см. [Обработка ответа](#response-zero-paysystem) ||
|| **sum**
[`double`](../../data-types.md) | Сумма оплаты в валюте заказа.

По умолчанию — `0` ||
|| **paid**
[`string`](../../data-types.md) | Признак оплаты. Возможные значения:

- `Y` — оплачена
- `N` — не оплачена

При `Y` Битрикс24 записывает в `empPaidId` идентификатор текущего пользователя, а в `datePaid` — текущие дату и время, если `datePaid` не передан.

По умолчанию — `N` ||
|| **datePaid**
[`datetime`](../../data-types.md) | Дата оплаты в формате ISO 8601, например `2026-12-10T15:30:00+03:00` ||
|| **empPaidId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, который отметил оплату как оплаченную. При `paid` = `Y` значение заменяется идентификатором текущего пользователя ||
|| **datePayBefore**
[`datetime`](../../data-types.md) | Дата, до которой нужно оплатить счет, в формате ISO 8601. Сохраняется только дата, время обнуляется: `2026-12-20T18:00:00+03:00` сохранится как `2026-12-20T00:00:00+03:00` ||
|| **dateBill**
[`datetime`](../../data-types.md) | Дата выставления счета в формате ISO 8601.

По умолчанию — текущие дата и время ||
|| **companyId**
[`integer`](../../data-types.md) | Идентификатор компании из модуля Интернет-магазин, которая принимает оплату. Отдельного REST-метода для списка таких компаний нет: компания заказа приходит в поле `companyId` ответа [sale.order.get](../order/sale-order-get.md).

По умолчанию — компания заказа, если у заказа нет компании — `null` ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, ответственного за оплату. Получить идентификаторы пользователей можно методом [user.get](../../user/user-get.md).

По умолчанию — ответственный за заказ ||
|| **empResponsibleId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, назначившего ответственного.

По умолчанию — текущий пользователь ||
|| **comments**
[`string`](../../data-types.md) | Комментарий к оплате ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор оплаты для синхронизации с внешней системой.

По умолчанию Битрикс24 генерирует значение вида `bx_6b1af74034b0c` ||
|| **psStatus**
[`string`](../../data-types.md) | Признак успешной оплаты по данным платежной системы. Возможные значения:

- `Y` — оплата прошла успешно
- `N` — оплата не прошла

По умолчанию — пустая строка ||
|| **psStatusCode**
[`string`](../../data-types.md) | Код статуса платежной системы ||
|| **psStatusDescription**
[`string`](../../data-types.md) | Описание результата работы платежной системы ||
|| **psStatusMessage**
[`string`](../../data-types.md) | Сообщение от платежной системы ||
|| **psSum**
[`double`](../../data-types.md) | Сумма, которую вернула платежная система. По умолчанию — `null` ||
|| **psCurrency**
[`string`](../../data-types.md) | Валюта, которую вернула платежная система, например `RUB` ||
|| **psResponseDate**
[`datetime`](../../data-types.md) | Дата ответа платежной системы в формате ISO 8601 ||
|| **psInvoiceId**
[`string`](../../data-types.md) | Идентификатор оплаты в платежной системе ||
|| **payVoucherNum**
[`string`](../../data-types.md) | Номер платежного документа ||
|| **payVoucherDate**
[`datetime`](../../data-types.md) | Дата платежного документа в формате ISO 8601 ||
|| **priceCod**
[`double`](../../data-types.md) | Стоимость оплаты при доставке. Используется для наложенного платежа. По умолчанию — `0` ||
|| **isReturn**
[`string`](../../data-types.md) | Тип возврата. Возможные значения:

- `Y` — на внутренний счет покупателя
- `P` — через платежную систему
- `N` — без возврата

По умолчанию — `N` ||
|| **payReturnNum**
[`string`](../../data-types.md) | Номер документа возврата ||
|| **payReturnDate**
[`date`](../../data-types.md) | Дата документа возврата, например `2026-12-15` ||
|| **payReturnComment**
[`string`](../../data-types.md) | Комментарий к возврату ||
|| **empReturnId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, который выполнил возврат ||
|| **marked**
[`string`](../../data-types.md) | Признак проблемной оплаты. Возможные значения:

- `Y` — оплата отмечена как проблемная
- `N` — оплата не отмечена

По умолчанию — `N` ||
|| **reasonMarked**
[`string`](../../data-types.md) | Причина, по которой оплата отмечена как проблемная ||
|| **empMarkedId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, который отметил оплату как проблемную ||
|| **updated1c**
[`string`](../../data-types.md) | Признак обновления оплаты через 1С. Возможные значения:

- `Y` — обновлена
- `N` — не обновлена

По умолчанию — `N` ||
|| **id1c**
[`string`](../../data-types.md) | Идентификатор оплаты в 1С ||
|| **version1c**
[`string`](../../data-types.md) | Версия документа оплаты от 1С ||
|| **externalPayment**
[`string`](../../data-types.md) | Признак внешней оплаты. Используется при импорте из 1С через XML. Возможные значения:

- `Y` — внешняя оплата
- `F` — внешняя оплата, загружена вместе с заказом
- `N` — не внешняя оплата

По умолчанию — `N` ||
|#

Если необязательное поле не передано и значение по умолчанию у него не указано, оплата сохраняется с пустым значением: строковые поля `psStatusCode`, `psStatusDescription`, `psStatusMessage`, `psCurrency`, `psInvoiceId`, `payVoucherNum`, `payReturnNum`, `payReturnComment`, `reasonMarked`, `id1c`, `version1c` — пустая строка, даты `psResponseDate`, `payVoucherDate`, `payReturnDate`, `datePaid` и пользователи `empPaidId`, `empReturnId`, `empMarkedId` — `null`. Так их возвращает [sale.payment.get](./sale-payment-get.md).

{% note info "" %}

Если у новой оплаты нет своих привязок, метод сам привязывает ее ко всем несистемным отгрузкам заказа, которые уже есть. Проверить привязки можно методом [sale.paymentitemshipment.list](../payment-item-shipment/sale-payment-item-shipment-list.md). Отгрузку, добавленную позже оплаты, привяжите методом [sale.paymentitemshipment.add](../payment-item-shipment/sale-payment-item-shipment-add.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1161,"paySystemId":11,"sum":1500,"datePayBefore":"2026-12-20T00:00:00+03:00","comments":"Предоплата по счету"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.payment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1161,"paySystemId":11,"sum":1500,"datePayBefore":"2026-12-20T00:00:00+03:00","comments":"Предоплата по счету"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.payment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page).
    // The response contains only the fields that got a value on creation.
    type PaymentAddResult = {
      payment: {
        id: number
        orderId: number
        accountNumber: string
        paySystemId: number
        paySystemName: string
        paySystemXmlId: string
        paySystemIsCash: string
        sum: number
        currency: string
        paid: string
        isReturn: string
        dateBill: ISODate
        datePayBefore?: ISODate
        datePaid?: ISODate
        empPaidId?: number
        responsibleId: number
        empResponsibleId: number
        dateResponsibleId: ISODate
        comments?: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PaymentAddResult>({
        method: 'sale.payment.add',
        params: {
          fields: {
            orderId: 1161,
            paySystemId: 11,
            sum: 1500,
            datePayBefore: '2026-12-20T00:00:00+03:00',
            comments: 'Предоплата по счету',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added payment id:', result.payment.id, 'number:', result.payment.accountNumber)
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
      async function addPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.payment.add',
            params: {
              fields: {
                orderId: 1161,
                paySystemId: 11,
                sum: 1500,
                datePayBefore: '2026-12-20T00:00:00+03:00',
                comments: 'Предоплата по счету',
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
          console.info('Added payment id:', result.payment.id, 'number:', result.payment.accountNumber)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "orderId": 1161,
        "paySystemId": 11,
        "sum": 1500,
        "datePayBefore": "2026-12-20T00:00:00+03:00",
        "comments": "Предоплата по счету",
    }

    try:
        bitrix_response = client.sale.payment.add(
            fields=fields,
        ).response
        result = bitrix_response.result
        print(result["payment"]["id"])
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
                'sale.payment.add',
                [
                    'fields' => [
                        'orderId'       => 1161,
                        'paySystemId'   => 11,
                        'sum'           => 1500,
                        'datePayBefore' => '2026-12-20T00:00:00+03:00',
                        'comments'      => 'Предоплата по счету',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding payment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.payment.add',
        {
            fields: {
                orderId: 1161,
                paySystemId: 11,
                sum: 1500,
                datePayBefore: '2026-12-20T00:00:00+03:00',
                comments: 'Предоплата по счету',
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
        'sale.payment.add',
        [
            'fields' => [
                'orderId' => 1161,
                'paySystemId' => 11,
                'sum' => 1500,
                'datePayBefore' => '2026-12-20T00:00:00+03:00',
                'comments' => 'Предоплата по счету',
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
    res, err := client.Core().Call(ctx, "sale.payment.add", b24.Params{
        "fields": b24.Params{
            "orderId":       1161,
            "paySystemId":   11,
            "sum":           1500,
            "datePayBefore": "2026-12-20T00:00:00+03:00",
            "comments":      "Предоплата по счету",
        },
    })
    if err != nil {
        return fmt.Errorf("sale.payment.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "payment".
    raw, ok := b24.Unwrap(res.Result, "payment")
    if !ok {
        return fmt.Errorf("в ответе нет ключа payment")
    }

    var item struct {
        ID            b24.ID  `json:"id"`
        OrderID       b24.ID  `json:"orderId"`
        AccountNumber string  `json:"accountNumber"`
        PaySystemID   b24.ID  `json:"paySystemId"`
        Sum           float64 `json:"sum"`
        Currency      string  `json:"currency"`
        Paid          string  `json:"paid"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
        return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.AccountNumber, item.Sum, item.Currency)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "orderId": 1161,
            "paySystemId": 11,
            "sum": 1500,
            "datePayBefore": "2026-12-20T00:00:00+03:00",
            "comments": "Предоплата по счету"
        }
    });
    let result: Value = client.call_json("sale.payment.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "payment": {
            "accountNumber": "1161\/1",
            "comments": "Предоплата по счету",
            "currency": "RUB",
            "dateBill": "2026-12-10T22:02:24+03:00",
            "datePayBefore": "2026-12-20T00:00:00+03:00",
            "dateResponsibleId": "2026-12-10T22:02:24+03:00",
            "empResponsibleId": 1269,
            "id": 655,
            "isReturn": "N",
            "orderId": 1161,
            "paid": "N",
            "paySystemId": 11,
            "paySystemIsCash": "Y",
            "paySystemName": "Наличные",
            "paySystemXmlId": "bx_61372545d32ae",
            "responsibleId": 29,
            "sum": 1500,
            "xmlId": "bx_6b1af74034b0c"
        }
    },
    "time": {
        "start": 1796929344,
        "finish": 1796929344.412372,
        "duration": 0.4123721122741699,
        "processing": 0,
        "date_start": "2026-12-10T22:02:24+03:00",
        "date_finish": "2026-12-10T22:02:24+03:00",
        "operating_reset_at": 1796929920,
        "operating": 0.21367788314819336
    }
}
```

### Ответ при paySystemId = 0 {#response-zero-paysystem}

Если в `paySystemId` передан `0`, метод возвращает HTTP-статус 200 и объект `payment`, но оплату не сохраняет. В объекте нет `id` и `accountNumber`, `paySystemId` равен `0`, а `paySystemIsCash` и `paySystemXmlId` — пустые строки. Проверяйте наличие `id` в ответе, чтобы убедиться, что оплата создана.

```json
{
    "result": {
        "payment": {
            "currency": "RUB",
            "dateBill": "2026-12-10T22:29:42+03:00",
            "dateResponsibleId": "2026-12-10T22:29:42+03:00",
            "empResponsibleId": 1269,
            "isReturn": "N",
            "orderId": 1167,
            "paid": "N",
            "paySystemId": 0,
            "paySystemIsCash": "",
            "paySystemXmlId": "",
            "responsibleId": 29,
            "sum": 0,
            "xmlId": "bx_6b1afda68a613"
        }
    },
    "time": {
        "start": 1796930982,
        "finish": 1796930982.719134,
        "duration": 0.7191340923309326,
        "processing": 0,
        "date_start": "2026-12-10T22:29:42+03:00",
        "date_finish": "2026-12-10T22:29:42+03:00",
        "operating_reset_at": 1796931540,
        "operating": 0.34458184242248535
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит ключ `payment` — созданную оплату [(подробное описание)](#payment) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект payment {#payment}

Объект содержит только поля, которые получили значение при создании. Поля без значения, например `companyId`, `psStatus` или `marked`, в ответ не попадают. Полный набор полей возвращает метод [sale.payment.get](./sale-payment-get.md), описание всех полей — в типе [sale_order_payment](../data-types.md#sale_order_payment).

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`sale_order_payment.id`](../data-types.md#sale_order_payment) | Идентификатор созданной оплаты ||
|| **orderId**
[`sale_order.id`](../data-types.md#sale_order) | Идентификатор заказа ||
|| **accountNumber**
[`string`](../../data-types.md) | Номер оплаты в формате `<номер заказа>/<порядковый номер>`, например `1161/1` ||
|| **paySystemId**
[`sale_paysystem.id`](../data-types.md#sale_paysystem) | Идентификатор платежной системы ||
|| **paySystemName**
[`string`](../../data-types.md) | Название платежной системы ||
|| **paySystemXmlId**
[`string`](../../data-types.md) | Внешний идентификатор платежной системы. Приходит всегда, если значения нет — пустая строка ||
|| **paySystemIsCash**
[`string`](../../data-types.md) | Тип оплаты платежной системы — поле `IS_CASH` в [sale_paysystem](../data-types.md#sale_paysystem). Например, `Y` — наличный расчет ||
|| **sum**
[`double`](../../data-types.md) | Сумма оплаты ||
|| **currency**
[`string`](../../data-types.md) | Валюта оплаты, совпадает с валютой заказа ||
|| **paid**
[`string`](../../data-types.md) | Признак оплаты: `Y` или `N` ||
|| **datePaid**
[`datetime`](../../data-types.md) | Дата оплаты. Есть в ответе, если `paid` = `Y` или дата передана ||
|| **empPaidId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, который отметил оплату. Есть в ответе, если `paid` = `Y` ||
|| **dateBill**
[`datetime`](../../data-types.md) | Дата выставления счета ||
|| **datePayBefore**
[`datetime`](../../data-types.md) | Дата, до которой нужно оплатить счет. Есть в ответе, если передана ||
|| **isReturn**
[`string`](../../data-types.md) | Тип возврата, у новой оплаты `N` ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Идентификатор ответственного за оплату ||
|| **empResponsibleId**
[`user`](../../data-types.md#standart-objects) | Идентификатор пользователя, который назначил ответственного ||
|| **dateResponsibleId**
[`datetime`](../../data-types.md) | Дата назначения ответственного ||
|| **comments**
[`string`](../../data-types.md) | Комментарий к оплате. Есть в ответе, если передан ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор оплаты ||
|#

Остальные поля из [параметра fields](#fields), например `psStatus`, `payVoucherNum` или `marked`, есть в ответе, если их передали.

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: orderId, paySystemId"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | В `fields` передан не объект. В тексте указано переданное значение ||
|| `400` | `0` | Required fields: orderId, paySystemId | Не переданы обязательные поля. В тексте перечислены недостающие поля, например `Required fields: paySystemId` ||
|| `400` | `0` | Не удается загрузить заказ | Заказ с указанным `orderId` не найден ||
|| `400` | `0` | Не указан SITE_ID | В `orderId` передано нечисловое значение ||
|| `400` | `SALE_PAYMENT_WRONG_PAYMENT_SERVICE` | Указана неверная платежная система | Платежная система с указанным `paySystemId` не найдена ||
|| `400` | `200040300020` | Access Denied | Нет права изменять данные Интернет-магазина ||
|#

У трех ошибок код `0`. Различайте их по тексту в `error_description`.

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./sale-payment-update.md)
- [{#T}](./sale-payment-get.md)
- [{#T}](./sale-payment-list.md)
- [{#T}](./sale-payment-delete.md)
- [{#T}](./sale-payment-get-fields.md)
- [{#T}](../payment-item-shipment/sale-payment-item-shipment-add.md)
