# Получить реквизит по идентификатору crm.requisite.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение контакта или компании — владельца реквизита

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.<тип>.requisite.get](../../rest-v3/requisites/crm-entity-requisite-get-rest-v3.md). Пользовательские поля реквизита в REST 3.0 пока недоступны.

{% endnote %}

Метод `crm.requisite.get` возвращает реквизит по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор реквизита.

Идентификатор можно получить методом [crm.requisite.list](./crm-requisite-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":27}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":27,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RequisiteGetResult = {
      ID: string
      ENTITY_TYPE_ID: string
      ENTITY_ID: string
      PRESET_ID: string
      DATE_CREATE: ISODate | null
      DATE_MODIFY: ISODate | null
      CREATED_BY_ID: string
      MODIFY_BY_ID: string | null
      NAME: string
      CODE: string | null
      XML_ID: string | null
      ORIGINATOR_ID: string | null
      ACTIVE: string
      ADDRESS_ONLY: string
      SORT: string
      RQ_COMPANY_NAME: string | null
      RQ_COMPANY_FULL_NAME: string | null
      RQ_COMPANY_REG_DATE: string | null
      RQ_DIRECTOR: string | null
      RQ_INN: string | null
      RQ_KPP: string | null
      RQ_OGRN: string | null
      RQ_VAT_PAYER: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<RequisiteGetResult>({
        method: 'crm.requisite.get',
        params: {
          id: 27,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.NAME, result.ENTITY_TYPE_ID)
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
      async function getRequisite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.get',
            params: {
              id: 27,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.NAME, result.ENTITY_TYPE_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRequisite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.get(bitrix_id=27).response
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
                'crm.requisite.get',
                [
                    'id' => 27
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
        "crm.requisite.get",
        {
            id: 27
        },
        function(result)
        {
            if(result.error())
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
        'crm.requisite.get',
        [
            'id' => 27
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.requisite.get", b24.Params{
    	"id": 27,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.get: %w", err)
    }

    var item struct {
    	ID           b24.ID `json:"ID"`
    	EntityTypeID b24.ID `json:"ENTITY_TYPE_ID"`
    	EntityID     b24.ID `json:"ENTITY_ID"`
    	PresetID     b24.ID `json:"PRESET_ID"`
    	DateCreate   string `json:"DATE_CREATE"`
    	DateModify   string `json:"DATE_MODIFY"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.EntityTypeID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 27});
    let result: Value = client.call_json("crm.requisite.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "27",
        "ENTITY_TYPE_ID": "4",
        "ENTITY_ID": "1",
        "PRESET_ID": "1",
        "DATE_CREATE": "2024-05-29T18:05:49+02:00",
        "DATE_MODIFY": "",
        "CREATED_BY_ID": "1",
        "MODIFY_BY_ID": null,
        "NAME": "Организация",
        "CODE": null,
        "XML_ID": "5e4641fd-1dd9-11e6-b2f2-005056c00008",
        "ORIGINATOR_ID": null,
        "ACTIVE": "Y",
        "ADDRESS_ONLY": "N",
        "SORT": "500",
        "RQ_NAME": null,
        "RQ_FIRST_NAME": null,
        "RQ_LAST_NAME": null,
        "RQ_SECOND_NAME": null,
        "RQ_COMPANY_ID": null,
        "RQ_COMPANY_NAME": "ООО \"1С-БИТРИКС\"",
        "RQ_COMPANY_FULL_NAME": "ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ \"1С-БИТРИКС\"",
        "RQ_COMPANY_REG_DATE": "06.04.2007",
        "RQ_DIRECTOR": "РЫЖИКОВ СЕРГЕЙ ВЛАДИМИРОВИЧ",
        "RQ_ACCOUNTANT": null,
        "RQ_CEO_NAME": null,
        "RQ_CEO_WORK_POS": null,
        "RQ_CONTACT": null,
        "RQ_EMAIL": null,
        "RQ_PHONE": null,
        "RQ_FAX": null,
        "RQ_IDENT_TYPE": null,
        "RQ_IDENT_DOC": null,
        "RQ_IDENT_DOC_SER": null,
        "RQ_IDENT_DOC_NUM": null,
        "RQ_IDENT_DOC_PERS_NUM": null,
        "RQ_IDENT_DOC_DATE": null,
        "RQ_IDENT_DOC_ISSUED_BY": null,
        "RQ_IDENT_DOC_DEP_CODE": null,
        "RQ_INN": "7717586110",
        "RQ_KPP": "770501001",
        "RQ_USRLE": null,
        "RQ_IFNS": null,
        "RQ_OGRN": "5077746476209",
        "RQ_OGRNIP": null,
        "RQ_OKPO": null,
        "RQ_OKTMO": null,
        "RQ_OKVED": null,
        "RQ_EDRPOU": null,
        "RQ_DRFO": null,
        "RQ_KBE": null,
        "RQ_IIN": null,
        "RQ_BIN": null,
        "RQ_ST_CERT_SER": null,
        "RQ_ST_CERT_NUM": null,
        "RQ_ST_CERT_DATE": null,
        "RQ_VAT_PAYER": "N",
        "RQ_VAT_ID": null,
        "RQ_VAT_CERT_SER": null,
        "RQ_VAT_CERT_NUM": null,
        "RQ_VAT_CERT_DATE": null,
        "RQ_RESIDENCE_COUNTRY": null,
        "RQ_BASE_DOC": null,
        "RQ_REGON": null,
        "RQ_KRS": null,
        "RQ_PESEL": null,
        "RQ_LEGAL_FORM": null,
        "RQ_SIRET": null,
        "RQ_SIREN": null,
        "RQ_CAPITAL": null,
        "RQ_RCS": null,
        "RQ_CNPJ": null,
        "RQ_STATE_REG": null,
        "RQ_MNPL_REG": null,
        "RQ_CPF": null,
        "RQ_TAX_REGIME": null
    },
    "time": {
        "start": 1717078089.78188,
        "finish": 1717078090.270494,
        "duration": 0.4886140823364258,
        "processing": 0.09770989418029785,
        "date_start": "2024-05-30T16:08:09+02:00",
        "date_finish": "2024-05-30T16:08:10+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект со значениями полей реквизита [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор реквизита ||
|| **ENTITY_TYPE_ID**
[`integer`](../../../data-types.md) | Идентификатор типа родительского объекта: `3` — контакт, `4` — компания ||
|| **ENTITY_ID**
[`integer`](../../../data-types.md) | Идентификатор родительского контакта или компании ||
|| **PRESET_ID**
[`integer`](../../../data-types.md) | Идентификатор шаблона реквизитов ||
|| **DATE_CREATE**
[`datetime`](../../../data-types.md) | Дата создания реквизита ||
|| **DATE_MODIFY**
[`datetime`](../../../data-types.md) | Дата последнего изменения реквизита ||
|| **CREATED_BY_ID**
[`user`](../../../data-types.md) | Идентификатор пользователя, который создал реквизит ||
|| **MODIFY_BY_ID**
[`user`](../../../data-types.md) | Идентификатор пользователя, который последним изменил реквизит ||
|| **NAME**
[`string`](../../../data-types.md) | Название реквизита ||
|| **CODE**
[`string`](../../../data-types.md) | Символьный код реквизита ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний ключ для операций обмена ||
|| **ORIGINATOR_ID**
[`string`](../../../data-types.md) | Идентификатор внешней информационной базы ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Признак активности. Возможные значения: `Y` и `N` ||
|| **ADDRESS_ONLY**
[`char`](../../../data-types.md) | Признак реквизита, который используется только для хранения адреса. Возможные значения: `Y` и `N` ||
|| **SORT**
[`integer`](../../../data-types.md) | Порядок в списке реквизитов родительского объекта ||
|| **RQ_...**
`string`, `char`, `crm_status` | Поля реквизита, состав которых зависит от страны и шаблона. Полный набор полей и их типы возвращает метод [crm.requisite.fields](./crm-requisite-fields.md#result-fields) ||
|| **UF_CRM_...**
различные | Пользовательские поля реквизита. Набор доступных полей и их типы возвращает метод [crm.requisite.fields](./crm-requisite-fields.md#result-fields) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "The Requisite with ID '27' is not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|  
|| **Код** | **Текст ошибки** | **Описание** ||
|| Пустое значение | ID is not defined or invalid. | Идентификатор реквизита не указан или имеет недопустимое значение ||
|| Пустое значение | The Requisite with ID '27' is not found | Реквизит с указанным идентификатором не найден ||
|| Пустое значение | Access denied. | Недостаточно прав доступа для получения реквизита ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-requisite-add.md)
- [{#T}](./crm-requisite-update.md)
- [{#T}](./crm-requisite-list.md)
- [{#T}](./crm-requisite-delete.md)
- [{#T}](./crm-requisite-fields.md)
