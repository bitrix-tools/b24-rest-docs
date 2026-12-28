# Создать новый банковский реквизит crm.requisite.bankdetail.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на добавление контактов или компаний и правом на изменение контакта или компании — владельца реквизита

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.requisite.bankrequisite.add](../../rest-v3/requisites/crm-entity-requisite-bank-requisite-add-rest-v3.md).

{% endnote %}

Метод `crm.requisite.bankdetail.add` создает банковский реквизит и привязывает его к реквизиту контакта или компании.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Набор полей — объект вида `{"поле": "значение"[, ...]}` для добавления банковского реквизита [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Идентификатор родительского объекта. Сейчас может быть только идентификатор реквизита. Идентификаторы реквизитов можно получить с помощью метода [`crm.requisite.list`](../universal/crm-requisite-list.md) ||
|| **COUNTRY_ID**
[`integer`](../../../data-types.md) | Идентификатор страны, которой соответствует набор полей банковского реквизита. Доступные значения возвращает метод [crm.requisite.preset.countries](../presets/crm-requisite-preset-countries.md).

Если поле не передать при создании, сохранится `0`. Метод не сверяет значение со страной шаблона реквизита ||
|| **NAME***
[`string`](../../../data-types.md) | Название банковского реквизита ||
|| **CODE**
[`string`](../../../data-types.md) | Символьный код реквизита ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний ключ. Используется для операций обмена. Идентификатор объекта внешней информационной базы. 

Назначение поля может меняться конечным разработчиком. Каждое приложение обеспечивает уникальность значений в этом поле. 

Рекомендуется использовать уникальный префикс для избежания коллизий с другими приложениями ||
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

Метод сохраняет поля `RQ_*` при любом значении `COUNTRY_ID`. Поля `ID`, `DATE_CREATE`, `CREATED_BY_ID` заполняются автоматически, переданные значения игнорируются.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_ID":27,"COUNTRY_ID":1,"NAME":"Супербанк","RQ_BANK_NAME":"ПАО Супербанк","RQ_BANK_ADDR":"123456, г. Москва, ул. Примерная, д. 1","RQ_BIK":"044525999","RQ_ACC_NUM":"40702810938000060473","RQ_ACC_CURRENCY":"RUR","RQ_COR_ACC_NUM":"30101810000000000999","XML_ID":"1e4641fd-2dd9-31e6-b2f2-105056c00008","ACTIVE":"Y","SORT":600}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.bankdetail.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_ID":27,"COUNTRY_ID":1,"NAME":"Супербанк","RQ_BANK_NAME":"ПАО Супербанк","RQ_BANK_ADDR":"123456, г. Москва, ул. Примерная, д. 1","RQ_BIK":"044525999","RQ_ACC_NUM":"40702810938000060473","RQ_ACC_CURRENCY":"RUR","RQ_COR_ACC_NUM":"30101810000000000999","XML_ID":"1e4641fd-2dd9-31e6-b2f2-105056c00008","ACTIVE":"Y","SORT":600},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.bankdetail.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'crm.requisite.bankdetail.add',
        params: {
          fields: {
            ENTITY_ID: 27,           // Requisite ID
            COUNTRY_ID: 1,           // Country code (Russia)
            NAME: 'Супербанк',       // Bank detail name
            RQ_BANK_NAME: 'ПАО Супербанк',  // Bank name
            RQ_BANK_ADDR: '123456, г. Москва, ул. Примерная, д. 1',
            RQ_BIK: '044525999',
            RQ_ACC_NUM: '40702810938000060473',
            RQ_ACC_CURRENCY: 'RUR',
            RQ_COR_ACC_NUM: '30101810000000000999',
            XML_ID: '1e4641fd-2dd9-31e6-b2f2-105056c00008',
            ACTIVE: 'Y',
            SORT: 600,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created bank detail with ID:', result)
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
      async function addBankDetail() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.bankdetail.add',
            params: {
              fields: {
                ENTITY_ID: 27,           // Requisite ID
                COUNTRY_ID: 1,           // Country code (Russia)
                NAME: 'Супербанк',       // Bank detail name
                RQ_BANK_NAME: 'ПАО Супербанк',  // Bank name
                RQ_BANK_ADDR: '123456, г. Москва, ул. Примерная, д. 1',
                RQ_BIK: '044525999',
                RQ_ACC_NUM: '40702810938000060473',
                RQ_ACC_CURRENCY: 'RUR',
                RQ_COR_ACC_NUM: '30101810000000000999',
                XML_ID: '1e4641fd-2dd9-31e6-b2f2-105056c00008',
                ACTIVE: 'Y',
                SORT: 600,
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
          console.info('Created bank detail with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addBankDetail)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.bankdetail.add(
            fields={
                "ENTITY_ID": 27,
                "COUNTRY_ID": 1,
                "NAME": "Супербанк",
                "RQ_BANK_NAME": "ПАО Супербанк",
                "RQ_BANK_ADDR": "123456, г. Москва, ул. Примерная, д. 1",
                "RQ_BIK": "044525999",
                "RQ_ACC_NUM": "40702810938000060473",
                "RQ_ACC_CURRENCY": "RUR",
                "RQ_COR_ACC_NUM": "30101810000000000999",
                "XML_ID": "1e4641fd-2dd9-31e6-b2f2-105056c00008",
                "ACTIVE": "Y",
                "SORT": 600,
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
                'crm.requisite.bankdetail.add',
                [
                    'fields' => [
                        'ENTITY_ID'       => 27,
                        'COUNTRY_ID'      => 1,
                        'NAME'            => 'Супербанк',
                        'RQ_BANK_NAME'    => 'ПАО Супербанк',
                        'RQ_BANK_ADDR'    => '123456, г. Москва, ул. Примерная, д. 1',
                        'RQ_BIK'          => '044525999',
                        'RQ_ACC_NUM'      => '40702810938000060473',
                        'RQ_ACC_CURRENCY' => 'RUR',
                        'RQ_COR_ACC_NUM'  => '30101810000000000999',
                        'XML_ID'          => '1e4641fd-2dd9-31e6-b2f2-105056c00008',
                        'ACTIVE'          => 'Y',
                        'SORT'            => 600,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Создан банковский реквизит с ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating bank detail: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.bankdetail.add",
        {
            fields:
            {
                "ENTITY_ID": 27,                 // Идентификатор реквизита
                "COUNTRY_ID": 1,                 // Код страны (Россия)
                "NAME": "Супербанк",              // Название банковского реквизита
                "RQ_BANK_NAME": "ПАО Супербанк",  // Наименование банка
                "RQ_BANK_ADDR": "123456, г. Москва, ул. Примерная, д. 1",
                "RQ_BIK": "044525999",
                "RQ_ACC_NUM": "40702810938000060473",
                "RQ_ACC_CURRENCY": "RUR",
                "RQ_COR_ACC_NUM": "30101810000000000999",
                "XML_ID":"1e4641fd-2dd9-31e6-b2f2-105056c00008",
                "ACTIVE":"Y",
                "SORT":600
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("Создан банковский реквизит с ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.bankdetail.add',
        [
            'fields' => [
                'ENTITY_ID' => 27,
                'COUNTRY_ID' => 1,
                'NAME' => 'Супербанк',
                'RQ_BANK_NAME' => 'ПАО Супербанк',
                'RQ_BANK_ADDR' => '123456, г. Москва, ул. Примерная, д. 1',
                'RQ_BIK' => '044525999',
                'RQ_ACC_NUM' => '40702810938000060473',
                'RQ_ACC_CURRENCY' => 'RUR',
                'RQ_COR_ACC_NUM' => '30101810000000000999',
                'XML_ID' => '1e4641fd-2dd9-31e6-b2f2-105056c00008',
                'ACTIVE' => 'Y',
                'SORT' => 600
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
    res, err := client.Core().Call(ctx, "crm.requisite.bankdetail.add", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_ID":       27,
    		"COUNTRY_ID":      1,
    		"NAME":            "Супербанк",
    		"RQ_BANK_NAME":    "ПАО Супербанк",
    		"RQ_BANK_ADDR":    "123456, г. Москва, ул. Примерная, д. 1",
    		"RQ_BIK":          "044525999",
    		"RQ_ACC_NUM":      "40702810938000060473",
    		"RQ_ACC_CURRENCY": "RUR",
    		"RQ_COR_ACC_NUM":  "30101810000000000999",
    		"XML_ID":          "1e4641fd-2dd9-31e6-b2f2-105056c00008",
    		"ACTIVE":          "Y",
    		"SORT":            600,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.bankdetail.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "ENTITY_ID": 27,
            "COUNTRY_ID": 1,
            "NAME": "Супербанк",
            "RQ_BANK_NAME": "ПАО Супербанк",
            "RQ_BANK_ADDR": "123456, г. Москва, ул. Примерная, д. 1",
            "RQ_BIK": "044525999",
            "RQ_ACC_NUM": "40702810938000060473",
            "RQ_ACC_CURRENCY": "RUR",
            "RQ_COR_ACC_NUM": "30101810000000000999",
            "XML_ID": "1e4641fd-2dd9-31e6-b2f2-105056c00008",
            "ACTIVE": "Y",
            "SORT": 600
        }
    });
    let result: Value = client.call_json("crm.requisite.bankdetail.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 357,
    "time": {
        "start": 1717429942.060649,
        "finish": 1717429942.626925,
        "duration": 0.5662760734558105,
        "processing": 0.09111285209655762,
        "date_start": "2024-06-03T17:52:22+02:00",
        "date_finish": "2024-06-03T17:52:22+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../../data-types.md) | Идентификатор созданного банковского реквизита ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "ENTITY_ID is not defined or invalid."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|  
|| **Код** | **Текст ошибки** | **Описание** ||
|| Пустое значение | ENTITY_ID is not defined or invalid. | Не передан `ENTITY_ID` или передано не число ||
|| Пустое значение | Access denied. | Нет права на добавление объектов типа владельца реквизита или на изменение самого владельца, либо реквизит с переданным `ENTITY_ID` не найден ||
|| Пустое значение | Array | Не передано поле `NAME`, передана пустая строка или значение поля не прошло проверку. Причина в тексте ошибки не передается ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-bank-detail-update.md)
- [{#T}](./crm-requisite-bank-detail-get.md)
- [{#T}](./crm-requisite-bank-detail-list.md)
- [{#T}](./crm-requisite-bank-detail-delete.md)
- [{#T}](./crm-requisite-bank-detail-fields.md)
- [{#T}](../events/on-crm-bank-detail-add.md)
