# Изменить банковский реквизит crm.requisite.bankdetail.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение контакта или компании — владельца реквизита

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.requisite.bankrequisite.update](../../rest-v3/requisites/crm-entity-requisite-bank-requisite-update-rest-v3.md).

{% endnote %}

Метод `crm.requisite.bankdetail.update` изменяет поля банковского реквизита. Переданные поля перезаписываются, остальные не меняются.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор банковского реквизита. 

Идентификаторы банковских реквизитов можно получить с помощью метода [`crm.requisite.bankdetail.list`](./crm-requisite-bank-detail-list.md) ||
|| **fields***
[`object`](../../../data-types.md) | Набор полей банковского реквизита — объект вида `{"поле": "значение"[, ...]}`, значения которых нужно изменить [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **COUNTRY_ID**
[`integer`](../../../data-types.md) | Идентификатор страны, которой соответствует набор полей банковского реквизита. Доступные значения возвращает метод [crm.requisite.preset.countries](../presets/crm-requisite-preset-countries.md) ||
|| **NAME**
[`string`](../../../data-types.md) | Название банковского реквизита. Пустую строку передать нельзя ||
|| **CODE**
[`string`](../../../data-types.md) | Символьный код реквизита ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний ключ. Используется для операций обмена. Идентификатор объекта внешней информационной базы. 

Назначение поля может меняться конечным разработчиком. Каждое приложение обеспечивает уникальность значений в этом поле. 

Рекомендуется использовать уникальный префикс для избежания коллизий с другими приложениями
||
|| **ACTIVE**
[`char`](../../../data-types.md) | Признак активности. Используются значения `Y` или `N`, по умолчанию `Y`. Любое другое значение сохраняется как `Y`.

Сейчас поле фактически ни на что не влияет ||
|| **SORT**
[`integer`](../../../data-types.md) | Сортировка, по умолчанию `500` ||
|| **RQ_BANK_NAME**
[`string`](../../../data-types.md) | Наименование банка ||
|| **RQ_BANK_ADDR**
[`string`](../../../data-types.md) | Адрес банка ||
|| **RQ_BANK_CODE**
[`string`](../../../data-types.md) | Код банка (`Código do banco`, для страны BR) ||
|| **RQ_BANK_ROUTE_NUM**
[`string`](../../../data-types.md) | Маршрутный номер банка (`Bank Routing Number`) ||
|| **RQ_BIK**
[`string`](../../../data-types.md) | БИК ||
|| **RQ_CODEB**
[`string`](../../../data-types.md) | Code Banque (для страны FR) ||
|| **RQ_CODEG**
[`string`](../../../data-types.md) | Code Guichet (для страны FR) ||
|| **RQ_RIB**
[`string`](../../../data-types.md) | Clé RIB (для страны FR) ||
|| **RQ_MFO**
[`string`](../../../data-types.md) | МФО ||
|| **RQ_ACC_NAME**
[`string`](../../../data-types.md) | Имя владельца банковского счета (`Bank Account Holder Name`) ||
|| **RQ_ACC_NUM**
[`string`](../../../data-types.md) | Номер банковского счета (`Bank Account Number`) ||
|| **RQ_ACC_TYPE**
[`string`](../../../data-types.md) | Тип счета (`Tipo da conta`, для страны BR) ||
|| **RQ_AGENCY_NAME**
[`string`](../../../data-types.md) | Название отделения банка (`Agência`, для страны BR) ||
|| **RQ_IIK**
[`string`](../../../data-types.md) | ИИК ||
|| **RQ_ACC_CURRENCY**
[`string`](../../../data-types.md) | Валюта счета ||
|| **RQ_COR_ACC_NUM**
[`string`](../../../data-types.md) | Корреспондентский счет ||
|| **RQ_IBAN**
[`string`](../../../data-types.md) | IBAN ||
|| **RQ_SWIFT**
[`string`](../../../data-types.md) | SWIFT ||
|| **RQ_BIC**
[`string`](../../../data-types.md) | BIC ||
|| **COMMENTS**
[`string`](../../../data-types.md) | Комментарий ||
|| **ORIGINATOR_ID**
[`string`](../../../data-types.md) | Идентификатор внешней информационной базы. Назначение поля может меняться конечным разработчиком ||
|#

Поле `ENTITY_ID` изменить нельзя: метод его игнорирует и возвращает `true`. Если передать пустой `fields`, метод вернет `true` без изменений. Поля `DATE_MODIFY` и `MODIFY_BY_ID` заполняются автоматически.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":357,"fields":{"NAME":"ПАО Супербанк (не использовать)","COMMENTS":"Устаревший","SORT":10000,"ACTIVE":"N"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.bankdetail.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":357,"fields":{"NAME":"ПАО Супербанк (не использовать)","COMMENTS":"Устаревший","SORT":10000,"ACTIVE":"N"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.bankdetail.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.requisite.bankdetail.update',
        params: {
          id: 357,
          fields: {
            NAME: 'ПАО Супербанк (не использовать)',
            COMMENTS: 'Устаревший',
            SORT: 10000,
            ACTIVE: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Bank detail updated:', result)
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
      async function updateBankDetail() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.bankdetail.update',
            params: {
              id: 357,
              fields: {
                NAME: 'ПАО Супербанк (не использовать)',
                COMMENTS: 'Устаревший',
                SORT: 10000,
                ACTIVE: 'N',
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
          console.info('Bank detail updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBankDetail)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.bankdetail.update(
            bitrix_id=357,
            fields={
                "NAME": "ПАО Супербанк (не использовать)",
                "COMMENTS": "Устаревший",
                "SORT": 10000,
                "ACTIVE": "N",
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

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.requisite.bankdetail.update',
                [
                    'id'     => 357,
                    'fields' => [
                        'NAME'     => 'ПАО Супербанк (не использовать)',
                        'COMMENTS' => 'Устаревший',
                        'SORT'     => 10000,
                        'ACTIVE'   => 'N',
                    ],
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
        "crm.requisite.bankdetail.update",
        {
            id: 357,
            fields:
            {
                "NAME": "ПАО Супербанк (не использовать)",
                "COMMENTS": "Устаревший",
                "SORT" : 10000,
                "ACTIVE": "N"
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.bankdetail.update',
        [
            'id' => 357,
            'fields' => [
                'NAME' => 'ПАО Супербанк (не использовать)',
                'COMMENTS' => 'Устаревший',
                'SORT' => 10000,
                'ACTIVE' => 'N'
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
    res, err := client.Core().Call(ctx, "crm.requisite.bankdetail.update", b24.Params{
    	"id": 357,
    	"fields": b24.Params{
    		"NAME":     "ПАО Супербанк (не использовать)",
    		"COMMENTS": "Устаревший",
    		"SORT":     10000,
    		"ACTIVE":   "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.bankdetail.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 357,
        "fields": {
            "NAME": "ПАО Супербанк (не использовать)",
            "COMMENTS": "Устаревший",
            "SORT": 10000,
            "ACTIVE": "N"
        }
    });
    let result: Value = client.call_json("crm.requisite.bankdetail.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1717509116.239588,
        "finish": 1717509116.78087,
        "duration": 0.5412819385528564,
        "processing": 0.173170804977417,
        "date_start": "2024-06-04T15:51:56+02:00",
        "date_finish": "2024-06-04T15:51:56+02:00",
        "operating": 0.17314410209655762
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Результат изменения банковского реквизита. При успехе возвращается `true`. Если изменить реквизит не удалось, метод возвращает ошибку ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The RequisiteBankDetail with ID '357' is not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|  
|| **Код** | **Текст ошибки** | **Описание** ||
|| Пустое значение | ID is not defined or invalid. | Не передан `id` или передано не число ||
|| Пустое значение | The RequisiteBankDetail with ID '357' is not found | Банковский реквизит с указанным идентификатором не найден ||
|| Пустое значение | Access denied. | Нет права на изменение контакта или компании — владельца реквизита ||
|| Пустое значение | Array | Передана пустая строка в `NAME` или значение поля не прошло проверку. Причина в тексте ошибки не передается ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-bank-detail-add.md)
- [{#T}](./crm-requisite-bank-detail-get.md)
- [{#T}](./crm-requisite-bank-detail-list.md)
- [{#T}](./crm-requisite-bank-detail-delete.md)
- [{#T}](./crm-requisite-bank-detail-fields.md)
- [{#T}](../events/on-crm-bank-detail-update.md)
