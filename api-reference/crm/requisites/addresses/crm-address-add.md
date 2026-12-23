# Добавить адрес crm.address.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение контакта, компании или лида, к которому относится адрес

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте методы REST 3.0: адреса контактов, компаний и лидов — в группе [Адреса](../../rest-v3/addresses/index.md), адреса реквизитов — в группе [Реквизиты](../../rest-v3/requisites/index.md).

{% endnote %}

Метод `crm.address.add` добавляет новый адрес для реквизита или лида. Для пользователя такой адрес выглядит как адрес контакта, компании или лида.

Может быть создано несколько адресов разного [типа](../../auxiliary/enum/crm-enum-address-type.md), привязанных к одному реквизиту.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Объект с полями для добавления адреса [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TYPE_ID***
[`integer`](../../../data-types.md) | Идентификатор типа адреса. Элемент перечисления «Тип адреса».

Элементы перечисления «Тип адреса» можно получить с помощью метода [crm.enum.addresstype](../../auxiliary/enum/crm-enum-address-type.md)
||
|| **ENTITY_TYPE_ID***
[`integer`](../../../data-types.md) | Идентификатор типа родительского объекта.

Идентификаторы типов объектов можно получить с помощью метода [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md).

Адрес можно привязать к реквизиту (`8`) или лиду (`1`). Для обратной совместимости можно передать компанию (`4`) или контакт (`3`): адрес сохранится в реквизите, где у этой компании или контакта уже есть основной адрес того же типа. Если такого нет — в реквизите, выбранном в карточке, иначе в первом реквизите по возрастанию `SORT` и `ID`. Если реквизитов нет, Битрикс24 создаст новый
||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Идентификатор родительского объекта: [реквизита](../universal/index.md) или [лида](../../leads/index.md). При `ENTITY_TYPE_ID=4` или `3` передайте идентификатор компании или контакта соответственно ||
|| **ADDRESS_1**
[`string`](../../../data-types.md) | Улица, дом, корпус, строение ||
|| **ADDRESS_2**
[`string`](../../../data-types.md) | Квартира / офис ||
|| **CITY**
[`string`](../../../data-types.md) | Город ||
|| **POSTAL_CODE**
[`string`](../../../data-types.md) | Почтовый индекс ||
|| **REGION**
[`string`](../../../data-types.md) | Район ||
|| **PROVINCE**
[`string`](../../../data-types.md) | Область ||
|| **COUNTRY**
[`string`](../../../data-types.md) | Страна ||
|| **COUNTRY_CODE**
[`string`](../../../data-types.md) | Код страны. Сохраняется только при точном совпадении `COUNTRY` с названием страны для этого кода. Если `COUNTRY` не передан или не совпадает, код очищается
||
|| **LOC_ADDR_ID**
[`integer`](../../../data-types.md) | Идентификатор адреса местоположения.

Позволяет использовать существующий адрес модуля `location`, в том числе данные, которых нет в полях адреса CRM. Если адрес местоположения уже связан с другим объектом, создается его копия.

Если строковые поля адреса не переданы, они заполняются из адреса местоположения; для создания адреса CRM хотя бы одно из них должно быть непустым. Если передано хотя бы одно из полей `ADDRESS_1`, `ADDRESS_2`, `CITY`, `POSTAL_CODE`, `REGION`, `PROVINCE`, `COUNTRY`, в CRM сохраняются только переданные поля. Они также обновляют соответствующие поля адреса местоположения
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"TYPE_ID":1,"ENTITY_TYPE_ID":8,"ENTITY_ID":1,"ADDRESS_1":"проспект Мира, 4","ADDRESS_2":"Калининградский областной драматический театр","CITY":"Калининград","POSTAL_CODE":"236036","REGION":"городской округ Калининград","PROVINCE":"Калининградская область","COUNTRY":"Россия"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.address.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"TYPE_ID":1,"ENTITY_TYPE_ID":8,"ENTITY_ID":1,"ADDRESS_1":"проспект Мира, 4","ADDRESS_2":"Калининградский областной драматический театр","CITY":"Калининград","POSTAL_CODE":"236036","REGION":"городской округ Калининград","PROVINCE":"Калининградская область","COUNTRY":"Россия"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.address.add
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
        method: 'crm.address.add',
        params: {
          fields: {
            TYPE_ID: 1,            // Address type, see crm.enum.addresstype
            ENTITY_TYPE_ID: 8,     // Parent object type (requisite or lead)
            ENTITY_ID: 1,          // Requisite identifier
            ADDRESS_1: 'проспект Мира, 4',
            ADDRESS_2: 'Калининградский областной драматический театр',
            CITY: 'Калининград',
            POSTAL_CODE: '236036',
            REGION: 'городской округ Калининград',
            PROVINCE: 'Калининградская область',
            COUNTRY: 'Россия',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Address added:', result)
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
      async function addAddress() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.address.add',
            params: {
              fields: {
                TYPE_ID: 1,            // Address type, see crm.enum.addresstype
                ENTITY_TYPE_ID: 8,     // Parent object type (requisite or lead)
                ENTITY_ID: 1,          // Requisite identifier
                ADDRESS_1: 'проспект Мира, 4',
                ADDRESS_2: 'Калининградский областной драматический театр',
                CITY: 'Калининград',
                POSTAL_CODE: '236036',
                REGION: 'городской округ Калининград',
                PROVINCE: 'Калининградская область',
                COUNTRY: 'Россия',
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
          console.info('Address added:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addAddress)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.address.add(
            fields={
                "TYPE_ID": 1,
                "ENTITY_TYPE_ID": 8,
                "ENTITY_ID": 1,
                "ADDRESS_1": "проспект Мира, 4",
                "ADDRESS_2": "Калининградский областной драматический театр",
                "CITY": "Калининград",
                "POSTAL_CODE": "236036",
                "REGION": "городской округ Калининград",
                "PROVINCE": "Калининградская область",
                "COUNTRY": "Россия",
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
                'crm.address.add',
                [
                    'fields' => [
                        'TYPE_ID'        => 1,
                        'ENTITY_TYPE_ID' => 8,
                        'ENTITY_ID'      => 1,
                        'ADDRESS_1'      => 'проспект Мира, 4',
                        'ADDRESS_2'      => 'Калининградский областной драматический театр',
                        'CITY'           => 'Калининград',
                        'POSTAL_CODE'    => '236036',
                        'REGION'         => 'городской округ Калининград',
                        'PROVINCE'       => 'Калининградская область',
                        'COUNTRY'        => 'Россия',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding address: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.address.add",
        {
            fields:
            {
                "TYPE_ID": 1,            // Тип адреса, см. crm.enum.addresstype
                "ENTITY_TYPE_ID": 8,     // Тип объекта (реквизит или лид)
                "ENTITY_ID": 1,          // Идентификатор реквизита
                "ADDRESS_1": "проспект Мира, 4",
                "ADDRESS_2": "Калининградский областной драматический театр",
                "CITY": "Калининград",
                "POSTAL_CODE": "236036",
                "REGION": "городской округ Калининград",
                "PROVINCE": "Калининградская область",
                "COUNTRY": "Россия",
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.address.add',
        [
            'fields' => [
                'TYPE_ID' => 1,
                'ENTITY_TYPE_ID' => 8,
                'ENTITY_ID' => 1,
                'ADDRESS_1' => 'проспект Мира, 4',
                'ADDRESS_2' => 'Калининградский областной драматический театр',
                'CITY' => 'Калининград',
                'POSTAL_CODE' => '236036',
                'REGION' => 'городской округ Калининград',
                'PROVINCE' => 'Калининградская область',
                'COUNTRY' => 'Россия',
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
    res, err := client.Core().Call(ctx, "crm.address.add", b24.Params{
    	"fields": b24.Params{
    		"TYPE_ID":        1,
    		"ENTITY_TYPE_ID": 8,
    		"ENTITY_ID":      1,
    		"ADDRESS_1":      "проспект Мира, 4",
    		"ADDRESS_2":      "Калининградский областной драматический театр",
    		"CITY":           "Калининград",
    		"POSTAL_CODE":    "236036",
    		"REGION":         "городской округ Калининград",
    		"PROVINCE":       "Калининградская область",
    		"COUNTRY":        "Россия",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.address.add: %w", err)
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
            "TYPE_ID": 1,
            "ENTITY_TYPE_ID": 8,
            "ENTITY_ID": 1,
            "ADDRESS_1": "проспект Мира, 4",
            "ADDRESS_2": "Калининградский областной драматический театр",
            "CITY": "Калининград",
            "POSTAL_CODE": "236036",
            "REGION": "городской округ Калининград",
            "PROVINCE": "Калининградская область",
            "COUNTRY": "Россия"
        }
    });
    let result: Value = client.call_json("crm.address.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712922620.724857,
        "finish": 1712922623.393783,
        "duration": 2.6689260005950928,
        "processing": 2.210068941116333,
        "date_start": "2024-04-12T14:50:20+03:00",
        "date_finish": "2024-04-12T14:50:23+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Значение `true` означает, что запрос выполнен без ошибки.

Если передать только `TYPE_ID`, `ENTITY_TYPE_ID` и `ENTITY_ID`, метод вернет `true`, но адрес не создастся. Передайте непустое текстовое поле адреса или `LOC_ADDR_ID` адреса местоположения с непустыми полями адреса, затем проверьте результат методом [crm.address.list](./crm-address-list.md)
||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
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
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | TYPE_ID is not defined or invalid. | Тип адреса не указан или недопустим ||
|| `400` | Пустое значение | ENTITY_TYPE_ID is not defined or invalid. | Тип родительского объекта не указан или недопустим ||
|| `400` | Пустое значение | ENTITY_ID is not defined or invalid. | Идентификатор родительского объекта не указан или не является положительным числом ||
|| `400` | Пустое значение | TypeAddress exists. | У родительского объекта уже есть адрес с таким типом ||
|| `400` | Пустое значение | Access denied. | Нет права на изменение владельца адреса или тип родительского объекта не поддерживает добавление адреса ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-address-update.md)
- [{#T}](./crm-address-list.md)
- [{#T}](./crm-address-delete.md)
- [{#T}](./crm-address-fields.md)
- [{#T}](./index.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-company-with-requisite.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-contact-with-requisite.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-deal-with-choice-of-requisite.md)
