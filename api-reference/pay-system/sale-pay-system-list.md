# Получить список платежных систем sale.paysystem.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.paysystem.list` возвращает список платежных систем: системных и созданных через REST-обработчики.

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **SELECT**
[`array`](../data-types.md) | Список полей объекта [`sale_paysystem`](../sale/data-types.md#sale_paysystem), которые нужно получить. Допустимые поля: `ID`, `PERSON_TYPE_ID`, `NAME`, `PSA_NAME`, `SORT`, `DESCRIPTION`, `ACTION_FILE`, `RESULT_FILE`, `NEW_WINDOW`, `TARIF`, `PS_MODE`, `HAVE_PAYMENT`, `HAVE_ACTION`, `HAVE_RESULT`, `HAVE_PREPAY`, `HAVE_PRICE`, `HAVE_RESULT_RECEIVE`, `ENCODING`, `ACTIVE`, `ALLOW_EDIT_PAYMENT`, `IS_CASH`, `AUTO_CHANGE_1C`, `CAN_PRINT_CHECK`, `ENTITY_REGISTRY_TYPE`, `XML_ID`. Поле `TARIF` можно указать и как `TARIFF`, в ответе оно приходит в ключе `TARIFF`.

Другое поле вызывает ошибку `ERROR_CHECK_FAILURE`. Например, логотип получить нельзя: поле `LOGOTYPE` метод переименовывает во внутреннее `LOGOTIP` и возвращает ошибку `LOGOTIP not allowed for select`.

Если параметр не передан или передан пустой массив, метод возвращает все допустимые поля ||
|| **FILTER**
[`object`](../data-types.md) | Фильтр в формате `{"поле": "значение"}`, например `{"ACTION_FILE": "resthandlerform", "ACTIVE": "Y"}`. Можно фильтровать по полям, допустимым в `SELECT`.

Каждое условие работает как точное совпадение. Чтобы выбрать несколько значений, передайте массив: `{"ID": [45, 47]}`. Условия по разным полям объединяются через И.

Префиксы операций в ключе, например `>`, `!`, `%`, `@`, метод принимает, но не применяет: `{">ID": 40}` работает как `{"ID": 40}`.

Другое поле вызывает ошибку `ERROR_CHECK_FAILURE`. По умолчанию фильтр не задан ||
|| **ORDER**
[`object`](../data-types.md) | Сортировка в формате `{"поле": "направление"}`, например `{"SORT": "ASC", "ID": "DESC"}`. Можно сортировать по полям, допустимым в `SELECT`.

Возможные направления:
- `ASC` — по возрастанию
- `DESC` — по убыванию

Другое поле вызывает ошибку `ERROR_CHECK_FAILURE`, другое направление — ошибку `ERROR_ARGUMENT`. По умолчанию порядок не задан ||
|#

Метод возвращает все подходящие записи одним ответом, постраничной навигации нет: параметр `start` игнорируется, ключей `next` и `total` в ответе нет.

Ключи параметров и названия полей можно передавать в любом регистре: метод приводит их к верхнему регистру.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"SELECT":["ID","PERSON_TYPE_ID","NAME","PSA_NAME","SORT","DESCRIPTION","ACTION_FILE","RESULT_FILE","NEW_WINDOW","TARIF","PS_MODE","HAVE_PAYMENT","HAVE_ACTION","HAVE_RESULT","HAVE_PREPAY","HAVE_PRICE","HAVE_RESULT_RECEIVE","ENCODING","ACTIVE","ALLOW_EDIT_PAYMENT","IS_CASH","AUTO_CHANGE_1C","CAN_PRINT_CHECK","ENTITY_REGISTRY_TYPE","XML_ID"],"FILTER":{"ID":[45,47]},"ORDER":{"SORT":"ASC","ID":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"SELECT":["ID","PERSON_TYPE_ID","NAME","PSA_NAME","SORT","DESCRIPTION","ACTION_FILE","RESULT_FILE","NEW_WINDOW","TARIF","PS_MODE","HAVE_PAYMENT","HAVE_ACTION","HAVE_RESULT","HAVE_PREPAY","HAVE_PRICE","HAVE_RESULT_RECEIVE","ENCODING","ACTIVE","ALLOW_EDIT_PAYMENT","IS_CASH","AUTO_CHANGE_1C","CAN_PRINT_CHECK","ENTITY_REGISTRY_TYPE","XML_ID"],"FILTER":{"ID":[45,47]},"ORDER":{"SORT":"ASC","ID":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each PaySystemItem returned in result[]
    type PaySystemItem = {
      ID: number
      PERSON_TYPE_ID: number
      NAME: string
      PSA_NAME: string
      SORT: number
      DESCRIPTION: string
      ACTION_FILE: string
      RESULT_FILE: string | null
      NEW_WINDOW: string
      TARIFF: string | null
      PS_MODE: string | null
      HAVE_PAYMENT: string
      HAVE_ACTION: string
      HAVE_RESULT: string
      HAVE_PREPAY: string
      HAVE_PRICE: string
      HAVE_RESULT_RECEIVE: string
      ENCODING: string | null
      ACTIVE: string
      ALLOW_EDIT_PAYMENT: string
      IS_CASH: string
      AUTO_CHANGE_1C: string
      CAN_PRINT_CHECK: string
      ENTITY_REGISTRY_TYPE: string
      XML_ID: string
    }

    try {
      // sale.paysystem.list returns all matching records in one response, without pagination
      const response = await $b24.actions.v2.call.make<PaySystemItem[]>({
        method: 'sale.paysystem.list',
        params: {
          SELECT: [
            'ID',
            'PERSON_TYPE_ID',
            'NAME',
            'PSA_NAME',
            'SORT',
            'DESCRIPTION',
            'ACTION_FILE',
            'RESULT_FILE',
            'NEW_WINDOW',
            'TARIF',
            'PS_MODE',
            'HAVE_PAYMENT',
            'HAVE_ACTION',
            'HAVE_RESULT',
            'HAVE_PREPAY',
            'HAVE_PRICE',
            'HAVE_RESULT_RECEIVE',
            'ENCODING',
            'ACTIVE',
            'ALLOW_EDIT_PAYMENT',
            'IS_CASH',
            'AUTO_CHANGE_1C',
            'CAN_PRINT_CHECK',
            'ENTITY_REGISTRY_TYPE',
            'XML_ID',
          ],
          FILTER: {
            ID: [45, 47],
          },
          ORDER: {
            SORT: 'ASC',
            ID: 'DESC',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pay systems fetched:', result.length, result[0]?.NAME)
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
      async function fetchPaySystemList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.paysystem.list returns all matching records in one response, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.list',
            params: {
              SELECT: [
                'ID',
                'PERSON_TYPE_ID',
                'NAME',
                'PSA_NAME',
                'SORT',
                'DESCRIPTION',
                'ACTION_FILE',
                'RESULT_FILE',
                'NEW_WINDOW',
                'TARIF',
                'PS_MODE',
                'HAVE_PAYMENT',
                'HAVE_ACTION',
                'HAVE_RESULT',
                'HAVE_PREPAY',
                'HAVE_PRICE',
                'HAVE_RESULT_RECEIVE',
                'ENCODING',
                'ACTIVE',
                'ALLOW_EDIT_PAYMENT',
                'IS_CASH',
                'AUTO_CHANGE_1C',
                'CAN_PRINT_CHECK',
                'ENTITY_REGISTRY_TYPE',
                'XML_ID',
              ],
              FILTER: {
                ID: [45, 47],
              },
              ORDER: {
                SORT: 'ASC',
                ID: 'DESC',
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
          console.info('Pay systems fetched:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPaySystemList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.list(
            select=[
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            filter={
                "ID": [
                    45,
                    47,
                ],
            },
            order={
                "SORT": "ASC",
                "ID": "DESC",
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
        bitrix_response = client.sale.paysystem.list(
            select=[
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            filter={
                "ID": [
                    45,
                    47,
                ],
            },
            order={
                "SORT": "ASC",
                "ID": "DESC",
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
                'sale.paysystem.list',
                [
                    'SELECT' => [
                        "ID",
                        "PERSON_TYPE_ID",
                        "NAME",
                        "PSA_NAME",
                        "SORT",
                        "DESCRIPTION",
                        "ACTION_FILE",
                        "RESULT_FILE",
                        "NEW_WINDOW",
                        "TARIF",
                        "PS_MODE",
                        "HAVE_PAYMENT",
                        "HAVE_ACTION",
                        "HAVE_RESULT",
                        "HAVE_PREPAY",
                        "HAVE_PRICE",
                        "HAVE_RESULT_RECEIVE",
                        "ENCODING",
                        "ACTIVE",
                        "ALLOW_EDIT_PAYMENT",
                        "IS_CASH",
                        "AUTO_CHANGE_1C",
                        "CAN_PRINT_CHECK",
                        "ENTITY_REGISTRY_TYPE",
                        "XML_ID",
                    ],
                    'FILTER' => [
                        "ID" => [45, 47],
                    ],
                    'ORDER' => [
                        'SORT' => "ASC",
                        'ID'   => "DESC",
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching paysystem list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paysystem.list', {
            SELECT: [
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            FILTER: {
                "ID": [45, 47],
            },
            ORDER: {
                SORT: "ASC",
                ID: "DESC",
            },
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
        'sale.paysystem.list',
        [
            'SELECT' => [
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            'FILTER' => [
                "ID" => [45, 47],
            ],
            'ORDER' => [
                "SORT" => "ASC",
                "ID" => "DESC",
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
    res, err := client.Core().Call(ctx, "sale.paysystem.list", b24.Params{
    	"SELECT": []string{"ID", "PERSON_TYPE_ID", "NAME", "PSA_NAME", "SORT", "DESCRIPTION", "ACTION_FILE", "RESULT_FILE", "NEW_WINDOW", "TARIF", "PS_MODE", "HAVE_PAYMENT", "HAVE_ACTION", "HAVE_RESULT", "HAVE_PREPAY", "HAVE_PRICE", "HAVE_RESULT_RECEIVE", "ENCODING", "ACTIVE", "ALLOW_EDIT_PAYMENT", "IS_CASH", "AUTO_CHANGE_1C", "CAN_PRINT_CHECK", "ENTITY_REGISTRY_TYPE", "XML_ID"},
    	"FILTER": b24.Params{
    		"ID": []int{45, 47},
    	},
    	"ORDER": b24.Params{
    		"SORT": "ASC",
    		"ID":   "DESC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paysystem.list: %w", err)
    }

    var items []struct {
    	Name        string `json:"NAME"`
    	PsaName     string `json:"PSA_NAME"`
    	Description string `json:"DESCRIPTION"`
    	ActionFile  string `json:"ACTION_FILE"`
    	NewWindow   string `json:"NEW_WINDOW"`
    	HavePayment string `json:"HAVE_PAYMENT"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name, it.PsaName)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "SELECT": [
            "ID",
            "PERSON_TYPE_ID",
            "NAME",
            "PSA_NAME",
            "SORT",
            "DESCRIPTION",
            "ACTION_FILE",
            "RESULT_FILE",
            "NEW_WINDOW",
            "TARIF",
            "PS_MODE",
            "HAVE_PAYMENT",
            "HAVE_ACTION",
            "HAVE_RESULT",
            "HAVE_PREPAY",
            "HAVE_PRICE",
            "HAVE_RESULT_RECEIVE",
            "ENCODING",
            "ACTIVE",
            "ALLOW_EDIT_PAYMENT",
            "IS_CASH",
            "AUTO_CHANGE_1C",
            "CAN_PRINT_CHECK",
            "ENTITY_REGISTRY_TYPE",
            "XML_ID"
        ],
        "FILTER": {"ID": [45, 47]},
        "ORDER": {"SORT": "ASC", "ID": "DESC"}
    });
    let result: Value = client.call_json("sale.paysystem.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result":[
        {
            "NAME":"Новая оплата картой",
            "PSA_NAME":"Новая оплата картой",
            "DESCRIPTION":"Оплата банковской картой на сайте",
            "ACTION_FILE":"resthandlerform",
            "RESULT_FILE":null,
            "NEW_WINDOW":"N",
            "PS_MODE":null,
            "HAVE_PAYMENT":"N",
            "HAVE_ACTION":"N",
            "HAVE_RESULT":"N",
            "HAVE_PREPAY":"N",
            "HAVE_PRICE":"N",
            "HAVE_RESULT_RECEIVE":"Y",
            "ENCODING":null,
            "ACTIVE":"Y",
            "ALLOW_EDIT_PAYMENT":"Y",
            "IS_CASH":"N",
            "AUTO_CHANGE_1C":"N",
            "CAN_PRINT_CHECK":"N",
            "ENTITY_REGISTRY_TYPE":"ORDER",
            "XML_ID":"my_ps_id_2",
            "ID":47,
            "PERSON_TYPE_ID":1,
            "SORT":100,
            "TARIFF":null
        },
        {
            "NAME":"Оплата картой онлайн",
            "PSA_NAME":"Оплата картой",
            "DESCRIPTION":"Оплата банковской картой на сайте",
            "ACTION_FILE":"resthandlerform",
            "RESULT_FILE":null,
            "NEW_WINDOW":"N",
            "PS_MODE":"",
            "HAVE_PAYMENT":"N",
            "HAVE_ACTION":"N",
            "HAVE_RESULT":"N",
            "HAVE_PREPAY":"N",
            "HAVE_PRICE":"N",
            "HAVE_RESULT_RECEIVE":"Y",
            "ENCODING":"windows-1251",
            "ACTIVE":"Y",
            "ALLOW_EDIT_PAYMENT":"Y",
            "IS_CASH":"N",
            "AUTO_CHANGE_1C":"N",
            "CAN_PRINT_CHECK":"N",
            "ENTITY_REGISTRY_TYPE":"ORDER",
            "XML_ID":"my_ps_id",
            "ID":45,
            "PERSON_TYPE_ID":1,
            "SORT":100,
            "TARIFF":null
        }
    ],
    "time":{
        "start":1714993577.419989,
        "finish":1714993577.621777,
        "duration":0.20178794860839844,
        "processing":0.027898073196411133,
        "date_start":"2024-05-06T14:06:17+03:00",
        "date_finish":"2024-05-06T14:06:17+03:00",
        "operating_reset_at":1714994177,
        "operating":0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`sale_paysystem[]`](../sale/data-types.md#sale_paysystem) | Массив платежных систем с полями из `SELECT`. Если подходящих платежных систем нет, возвращается пустой массив `[]`.

У платежных систем с REST-обработчиком в поле `ACTION_FILE` приходит код обработчика, у системных — код или путь системного обработчика, например `bill` ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "LOGOTIP not allowed for select"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | LOGOTIP not allowed for select | В `SELECT` передано недопустимое поле. В тексте ошибки — список таких полей ||
|| `400` | `ERROR_CHECK_FAILURE` | LOGOTIP not allowed for filter | В `FILTER` передано недопустимое поле ||
|| `400` | `ERROR_CHECK_FAILURE` | FOO not allowed for order | В `ORDER` передано недопустимое поле ||
|| `400` | `ERROR_ARGUMENT` | Invalid order "WRONG" | В `ORDER` передано направление, отличное от `ASC` и `DESC` ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
