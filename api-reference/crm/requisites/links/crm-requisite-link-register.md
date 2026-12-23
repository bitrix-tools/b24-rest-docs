# Зарегистрировать связь реквизитов с объектом crm.requisite.link.register

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение объекта CRM, для которого регистрируется связь

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте методы REST 3.0 [crm.<тип>.clientrequisite.set](../../rest-v3/requisites/crm-entity-client-requisite-set-rest-v3.md) и [crm.<тип>.mycompanyrequisite.set](../../rest-v3/requisites/crm-entity-my-company-requisite-set-rest-v3.md). Реквизит моей компании методы REST 3.0 выбирают только в сделке и счете, для предложений и смарт-процессов используйте этот метод.

{% endnote %}

Метод `crm.requisite.link.register` регистрирует связь реквизитов с объектом CRM. Повторный вызов для того же объекта перезаписывает связь переданными значениями.

Для успешной регистрации идентификаторы реквизитов должны принадлежать клиенту и продавцу, которые выбраны в связываемом объекте. Если какого-то реквизита нет, то его идентификатор передается как `0`. Можно даже указать все идентификаторы реквизитов нулевыми. Тогда считается, что к объекту реквизиты не привязаны. Банковский реквизит должен принадлежать выбранному реквизиту; нельзя указать банковский реквизит без соответствующего реквизита клиента или моей компании.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Набор полей связи реквизита — объект вида `{"поле": "значение"[, ...]}` [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY_TYPE_ID***
[`integer`](../../../data-types.md) | Идентификатор типа объекта, к которому относится связь.

Могут использоваться следующие типы:
- сделка (значение `2`)
- старый счет (значение `5`)
- предложение (значение `7`)
- новый счет (значение `31`)
- другие динамические объекты (для получения возможных значений смотрите метод [crm.type.list](../../universal/user-defined-object-types/crm-type-list.md))

Идентификаторы типов объектов CRM можно получить с помощью метода [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md) 
||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Идентификатор объекта, к которому относится связь. 

Идентификаторы объектов можно получить с помощью следующих методов: [crm.deal.list](../../deals/crm-deal-list.md), [crm.quote.list](../../quote/crm-quote-list.md), [crm.item.list](../../universal/crm-item-list.md) ||
|| **REQUISITE_ID***
[`integer`](../../../data-types.md) | Идентификатор реквизита клиента, выбранного для объекта. 

Идентификаторы реквизитов можно получить с помощью метода [crm.requisite.list](../universal/crm-requisite-list.md) ||
|| **BANK_DETAIL_ID***
[`integer`](../../../data-types.md) | Идентификатор банковского реквизита клиента, выбранного для объекта.

Идентификаторы банковских реквизитов можно получить с помощью метода [crm.requisite.bankdetail.list](../bank-detail/crm-requisite-bank-detail-list.md) ||
|| **MC_REQUISITE_ID***
[`integer`](../../../data-types.md) | Идентификатор реквизита моей компании, выбранного для объекта. 

Идентификаторы реквизитов можно получить с помощью метода [crm.requisite.list](../universal/crm-requisite-list.md) ||
|| **MC_BANK_DETAIL_ID***
[`integer`](../../../data-types.md) | Идентификатор банковского реквизита моей компании, выбранного для объекта. 

Идентификаторы банковских реквизитов можно получить с помощью метода [crm.requisite.bankdetail.list](../bank-detail/crm-requisite-bank-detail-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_TYPE_ID":31,"ENTITY_ID":315,"REQUISITE_ID":60,"BANK_DETAIL_ID":24,"MC_REQUISITE_ID":2,"MC_BANK_DETAIL_ID":2}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.link.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_TYPE_ID":31,"ENTITY_ID":315,"REQUISITE_ID":60,"BANK_DETAIL_ID":24,"MC_REQUISITE_ID":2,"MC_BANK_DETAIL_ID":2},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.link.register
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
        method: 'crm.requisite.link.register',
        params: {
          fields: {
            ENTITY_TYPE_ID: 31,
            ENTITY_ID: 315,
            REQUISITE_ID: 60,
            BANK_DETAIL_ID: 24,
            MC_REQUISITE_ID: 2,
            MC_BANK_DETAIL_ID: 2,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Link registered:', result)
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
      async function registerRequisiteLink() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.link.register',
            params: {
              fields: {
                ENTITY_TYPE_ID: 31,
                ENTITY_ID: 315,
                REQUISITE_ID: 60,
                BANK_DETAIL_ID: 24,
                MC_REQUISITE_ID: 2,
                MC_BANK_DETAIL_ID: 2,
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
          console.info('Link registered:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerRequisiteLink)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.link.register(
            fields={
                "ENTITY_TYPE_ID": 31,
                "ENTITY_ID": 315,
                "REQUISITE_ID": 60,
                "BANK_DETAIL_ID": 24,
                "MC_REQUISITE_ID": 2,
                "MC_BANK_DETAIL_ID": 2,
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
                'crm.requisite.link.register',
                [
                    'fields' => [
                        'ENTITY_TYPE_ID'  => 31,
                        'ENTITY_ID'       => 315,
                        'REQUISITE_ID'    => 60,
                        'BANK_DETAIL_ID'  => 24,
                        'MC_REQUISITE_ID' => 2,
                        'MC_BANK_DETAIL_ID' => 2,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error registering requisite link: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.link.register", {
            fields: {
                ENTITY_TYPE_ID: 31,
                ENTITY_ID: 315,
                REQUISITE_ID: 60,       // Идентификатор реквизита, принадлежащего покупателю
                BANK_DETAIL_ID: 24,     // Идентификатор банковского реквизита, принадлежащего покупателю
                MC_REQUISITE_ID: 2,     // Идентификатор реквизита, принадлежащего компании-продавцу
                MC_BANK_DETAIL_ID: 2    // Идентификатор банковского реквизита, принадлежащего компании-продавцу
            }
        },
        function (result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.link.register',
        [
            'fields' =>
            [
                'ENTITY_TYPE_ID' => 31,
                'ENTITY_ID' => 315,
                'REQUISITE_ID' => 60,
                'BANK_DETAIL_ID' => 24,
                'MC_REQUISITE_ID' => 2,
                'MC_BANK_DETAIL_ID' => 2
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
    res, err := client.Core().Call(ctx, "crm.requisite.link.register", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_TYPE_ID":    31,
    		"ENTITY_ID":         315,
    		"REQUISITE_ID":      60,
    		"BANK_DETAIL_ID":    24,
    		"MC_REQUISITE_ID":   2,
    		"MC_BANK_DETAIL_ID": 2,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.link.register: %w", err)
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
        "fields": {
            "ENTITY_TYPE_ID": 31,
            "ENTITY_ID": 315,
            "REQUISITE_ID": 60,
            "BANK_DETAIL_ID": 24,
            "MC_REQUISITE_ID": 2,
            "MC_BANK_DETAIL_ID": 2
        }
    });
    let result: Value = client.call_json("crm.requisite.link.register", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1718729280.575321,
        "finish": 1718729281.296214,
        "duration": 0.720893144607544,
        "processing": 0.1967611312866211,
        "date_start": "2024-06-18T18:48:00+02:00",
        "date_finish": "2024-06-18T18:48:01+02:00",
        "operating": 0.1967298984527588
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | `true` — запрос на регистрацию связи выполнен успешно ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "REQUISITE_ID is not defined or invalid."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ENTITY_TYPE_ID is not defined or invalid.` | Идентификатор типа объекта не задан или имеет недопустимое значение ||
|| `400` | Пустое значение | `ENTITY_ID is not defined or invalid.` | Идентификатор объекта не задан или имеет недопустимое значение ||
|| `400` | Пустое значение | `REQUISITE_ID is not defined or invalid.` | Идентификатор реквизита клиента не задан или имеет недопустимое значение ||
|| `400` | Пустое значение | `BANK_DETAIL_ID is not defined or invalid.` | Идентификатор банковского реквизита клиента не задан или имеет недопустимое значение ||
|| `400` | Пустое значение | `MC_REQUISITE_ID is not defined or invalid.` | Идентификатор реквизита моей компании не задан или имеет недопустимое значение ||
|| `400` | Пустое значение | `MC_BANK_DETAIL_ID is not defined or invalid.` | Идентификатор банковского реквизита моей компании не задан или имеет недопустимое значение ||
|| `400` | Пустое значение | `The Requisite with ID '60' is not found.` | Реквизит клиента с заданным идентификатором не найден ||
|| `400` | Пустое значение | `The Requisite with ID '60' is not assigned to Company with ID '5'.` | Реквизит клиента с заданным идентификатором не принадлежит клиенту, указанному в объекте ||
|| `400` | Пустое значение | `The BankDetail with ID '24' is not found.` | Банковский реквизит клиента с заданным идентификатором не найден ||
|| `400` | Пустое значение | `The BankDetail with ID '24' is not assigned to Requisite with ID '60'.` | Банковский реквизит клиента с заданным идентификатором не принадлежит указанному реквизиту ||
|| `400` | Пустое значение | `The Requisite of your company with ID '2' is not found.` | Реквизит моей компании с заданным идентификатором не найден ||
|| `400` | Пустое значение | `The Requisite with ID '2' is not assigned to your company with ID '3010'.` | Реквизит моей компании с заданным идентификатором не принадлежит моей компании, указанной в объекте ||
|| `400` | Пустое значение | `The BankDetail of your company with ID '2' is not found.` | Банковский реквизит моей компании с заданным идентификатором не найден ||
|| `400` | Пустое значение | `The BankDetail of your company with ID '2' is not assigned to Requisite of your company with ID '2'.` | Банковский реквизит моей компании с заданным идентификатором не принадлежит указанному реквизиту ||
|| `400` | Пустое значение | `Entity type is not defined or invalid.` | Тип объекта CRM не поддерживает связи реквизитов ||
|| `400` | Пустое значение | `Requisite with ID '60' can not be tied to the Deal in which the client is not selected.` | В объекте не выбран клиент, которому принадлежит реквизит ||
|| `400` | Пустое значение | `Requisite of your company with ID '60' can not be tied to the Deal in which your company is not selected.` | В объекте не выбрана моя компания. В тексте ошибки указывается значение `REQUISITE_ID`, а не `MC_REQUISITE_ID` ||
|| `400` | Пустое значение | `The BankDetail can not be assigned without Requisite.` | Указан банковский реквизит клиента без реквизита клиента ||
|| `400` | Пустое значение | `The BankDetail of your company can not be assigned without Requisite of your company.` | Указан банковский реквизит моей компании без реквизита моей компании ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права на изменение объекта CRM ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-link-get.md)
- [{#T}](./crm-requisite-link-list.md)
- [{#T}](./crm-requisite-link-unregister.md)
- [{#T}](./crm-requisite-link-fields.md)
- [{#T}](./index.md)
