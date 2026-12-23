# Получить список оплат crm.item.payment.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: требуется право на чтение объекта CRM, из которого выбираются оплаты

Метод `crm.item.payment.list` возвращает все оплаты сделки или счета одним ответом, без постраничной навигации.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityId***
[`integer`](../../../../api-reference/data-types.md) | Идентификатор сделки или счета. Получить идентификатор можно методом [crm.item.list](../crm-item-list.md) ||
|| **entityTypeId***
[`integer`](../../../../api-reference/data-types.md) | Идентификатор [типа объекта CRM](../../data-types.md#object_type). Оплаты есть только у двух типов:
- `2` — сделка
- `31` — счет

Для других типов метод возвращает пустой массив ||
|| **filter**
[`object`](../../../../api-reference/data-types.md) | Фильтр по полям оплаты в формате `{"поле": "значение"}`. Можно отбирать по полям из [ответа метода](#sale_order_payment_crm_simple): `id`, `accountNumber`, `paid`, `datePaid`, `empPaidId`, `paySystemId`, `sum`, `currency`, `paySystemName`.

К ключу можно добавить префикс оператора:
- `=` — равно, используется по умолчанию
- `!=` — не равно
- `>`, `>=`, `<`, `<=` — больше, больше или равно, меньше, меньше или равно
- `@` — входит в массив значений

Например, `{"paid": "Y", ">sum": 1000}` вернет оплаченные оплаты на сумму больше 1000. Если передать поле, которого нет в оплате, метод вернет ошибку `Internal server error.`

Даты, например в `datePaid`, передавайте в формате ISO 8601 — `2026-11-01` или `2026-11-01T10:00:00+03:00`. Значение в другом формате, например `01.11.2026`, метод не принимает и возвращает ошибку `INVALID_ARG_VALUE` ||
|| **order**
[`object`](../../../../api-reference/data-types.md) | Сортировка в формате `{"поле": "направление"}`. Поля те же, что в `filter`. Направление:
- `ASC` — по возрастанию
- `DESC` — по убыванию

По умолчанию `{"id": "ASC"}` ||
|#

Метод не поддерживает параметр `start`: все оплаты объекта возвращаются в одном ответе.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityId":13123,"entityTypeId":2,"filter":{"@id":[1036,1037]}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.payment.list
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityId":13123,"entityTypeId":2,"filter":{"@id":[1036,1037]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.payment.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each payment item returned in result[]
    type PaymentItem = {
      id: number
      accountNumber: string
      paid: 'Y' | 'N'
      datePaid: ISODate | null
      empPaidId: number | null
      paySystemId: number
      sum: number
      currency: string
      paySystemName: string
    }

    try {
      // crm.item.payment.list returns all records in one response, without pagination
      const response = await $b24.actions.v2.call.make<PaymentItem[]>({
        method: 'crm.item.payment.list',
        params: {
          entityId: 13123,
          entityTypeId: 2,
          filter: {
            '@id': [1036, 1037],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Payments:', result.length, result)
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
      async function loadPaymentList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.item.payment.list returns all records in one response, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.payment.list',
            params: {
              entityId: 13123,
              entityTypeId: 2,
              filter: {
                '@id': [1036, 1037],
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
          console.info('Payments:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', loadPaymentList)
    </script>
    ```

- Python

    Пример

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.payment.list(
            entity_id=13123,
            entity_type_id=2,
            filter={
                "@id": [
                    1036,
                    1037,
                ],
            },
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
        bitrix_response = client.crm.item.payment.list(
            entity_id=13123,
            entity_type_id=2,
            filter={
                "@id": [
                    1036,
                    1037,
                ],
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.item.payment.list',
                [
                    'entityId'     => 13123,
                    'entityTypeId' => 2,
                    'filter'       => [
                        "@id" => [1036, 1037]
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching payment list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.item.payment.list', {
            entityId: 13123,
            entityTypeId: 2,
            filter: {
                "@id": [1036, 1037]
            },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.payment.list',
        [
            'entityId' => 13123,
            'entityTypeId' => 2,
            'filter' => [
                '@id' => [1036, 1037]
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
    res, err := client.Core().Call(ctx, "crm.item.payment.list", b24.Params{
    	"entityId":     13123,
    	"entityTypeId": 2,
    	"filter": b24.Params{
    		"@id": []int{1036, 1037},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.item.payment.list: %w", err)
    }

    var items []struct {
    	ID            b24.ID `json:"id"`
    	AccountNumber string `json:"accountNumber"`
    	Paid          string `json:"paid"`
    	DatePaid      string `json:"datePaid"`
    	EmpPaidID     b24.ID `json:"empPaidId"`
    	PaySystemID   b24.ID `json:"paySystemId"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.AccountNumber)
    }

    // Total и Next заполняют списочные методы; для полного
    // обхода списка есть client.Core().Pages и Scan.
    if res.Total != nil {
    	fmt.Println("всего:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "entityId": 13123,
        "entityTypeId": 2,
        "filter": {"@id": [1036, 1037]}
    });
    let page = client.call("crm.item.payment.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "id": 1036,
            "accountNumber": "1049/1",
            "paid": "Y",
            "datePaid": "2026-10-28T18:59:33+03:00",
            "empPaidId": 1,
            "paySystemId": 11,
            "sum": 3000,
            "currency": "RUB",
            "paySystemName": "Наличные"
        },
        {
            "id": 1037,
            "accountNumber": "1049/2",
            "paid": "N",
            "datePaid": null,
            "empPaidId": null,
            "paySystemId": 19,
            "sum": 3000,
            "currency": "RUB",
            "paySystemName": "ЮKassa"
        }
    ],
    "time": {
        "start": 1793203179,
        "finish": 1793203179.129769,
        "duration": 0.12976908683776855,
        "processing": 0,
        "date_start": "2026-10-28T18:59:39+03:00",
        "date_finish": "2026-10-28T18:59:39+03:00",
        "operating_reset_at": 1793203740,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`sale_order_payment_crm_simple[]`](#sale_order_payment_crm_simple) | Массив оплат объекта CRM [(подробное описание)](#sale_order_payment_crm_simple). Если оплат нет, возвращается пустой массив ||
|| **time**
[`time`](../../../../api-reference/data-types.md) | Информация о времени выполнения запроса ||
|#

#### sale_order_payment_crm_simple {#sale_order_payment_crm_simple}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`sale_order_payment.id`](../../../sale/data-types.md#sale_order_payment) | Идентификатор оплаты ||
|| **accountNumber**
[`string`](../../../../api-reference/data-types.md) | Номер оплаты в формате `номер заказа/порядковый номер оплаты`, например `1045/1` ||
|| **paid**
[`string`](../../../../api-reference/data-types.md) | Статус оплаты:
- `Y` — оплачена
- `N` — не оплачена ||
|| **datePaid**
[`datetime`](../../../../api-reference/data-types.md) | Дата и время, когда оплату последний раз отметили оплаченной. `null`, если оплату ни разу не проводили.

После [crm.item.payment.unpay](./crm-item-payment-unpay.md) значение сохраняется ||
|| **empPaidId**
[`user.id`](../../../../api-reference/data-types.md) | Идентификатор пользователя, который последним отметил оплату оплаченной. `null`, если оплату ни разу не проводили.

После [crm.item.payment.unpay](./crm-item-payment-unpay.md) значение сохраняется ||
|| **paySystemId**
[`sale_paysystem.id`](../../../sale/data-types.md#sale_paysystem) | Идентификатор платежной системы ||
|| **sum**
[`double`](../../../../api-reference/data-types.md) | Сумма оплаты. Пересчитывается автоматически, когда в оплату добавляют или из нее удаляют товары и доставку ||
|| **currency**
[`string`](../../../../api-reference/data-types.md) | Валюта оплаты ||
|| **paySystemName**
[`string`](../../../../api-reference/data-types.md) | Название платежной системы ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {entityId}"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {`имя параметра`} | Не передан обязательный параметр `entityId` или `entityTypeId` ||
|| `400` | `100` | Internal server error. | В `filter` или `order` передано поле, которого нет в оплате ||
|| `400` | `INVALID_ARG_VALUE` | Invalid filter: field '>=DATE_PAID' has invalid value | Дата в `filter` передана в неподдерживаемом формате. В тексте ошибки указан ключ фильтра с префиксом ||
|| `400` | `ACCESS_DENIED` | Access denied | Нет права на чтение объекта CRM ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./products-in-payment/index.md)
- [{#T}](./delivery-in-payment/index.md)
- [{#T}](./crm-item-payment-update.md)
- [{#T}](./crm-item-payment-delete.md)
- [{#T}](./crm-item-payment-get.md)
- [{#T}](./crm-item-payment-pay.md)
- [{#T}](./crm-item-payment-unpay.md)
- [{#T}](./crm-item-payment-add.md)
- [{#T}](../../../../tutorials/crm/how-to-edit-crm-objects/how-to-set-paid-date-to-deal.md)