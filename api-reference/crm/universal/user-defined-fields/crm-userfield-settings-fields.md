# Получить описание полей настроек для типа пользовательского поля crm.userfield.settings.fields

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `crm.userfield.settings.fields` возвращает описание настроек для указанного типа пользовательского поля.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../../data-types.md) | Код типа пользовательского поля из ответа метода [crm.userfield.types](./crm-userfield-types.md), например `string` или `enumeration`. Значение чувствительно к регистру: для `String` метод вернет пустой массив.

Настройки по типам [(подробное описание)](#settings) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"double"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.userfield.settings.fields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"double","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.userfield.settings.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type UserfieldSettingsItem = {
      type: string
      title: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserfieldSettingsResult = Record<string, UserfieldSettingsItem>

    try {
      const response = await $b24.actions.v2.call.make<UserfieldSettingsResult>({
        method: 'crm.userfield.settings.fields',
        params: {
          type: 'double',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result), result)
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
      async function fetchUserfieldSettingsFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.userfield.settings.fields',
            params: {
              type: 'double',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result), result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchUserfieldSettingsFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.userfield.settings.fields(
            type="double",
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
                'crm.userfield.settings.fields',
                [
                    'type' => 'double'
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
        "crm.userfield.settings.fields",
        {
            type: "double"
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
        'crm.userfield.settings.fields',
        [
            'type' => 'double'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.userfield.settings.fields", b24.Params{
    	"type": "double",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.userfield.settings.fields: %w", err)
    }

    // Для типов без настроек, например date, result — пустой массив []
    if b24.IsEmpty(res.Result) {
    	fmt.Println("у типа нет настроек")
    	return nil
    }
    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("ожидался объект в ответе")
    }
    fmt.Println("настроек в ответе:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"type": "double"});
    let result: Value = client.call_json("crm.userfield.settings.fields", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "DEFAULT_VALUE": {
            "type": "double",
            "title": "Значение по умолчанию"
        },
        "PRECISION": {
            "type": "int",
            "title": "Точность"
        }
    },
    "time": {
        "start": 1752132864.335154,
        "finish": 1752132864.366912,
        "duration": 0.03175783157348633,
        "processing": 0.002053976058959961,
        "date_start": "2025-07-10T10:34:24+03:00",
        "date_finish": "2025-07-10T10:34:24+03:00",
        "operating_reset_at": 1752133464,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Описание настроек для типа `type`: ключ — код настройки, значение — описание настройки [(подробное описание)](#descriptor).

Если у типа нет настроек, которые описывает метод, или тип неизвестен, возвращается пустой массив `[]` [(подробное описание)](#settings) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Настройки по типам полей {#settings}

Состав ключей `result` зависит от типа поля. Ключи передают в `SETTINGS` при создании или изменении поля, например в [crm.deal.userfield.add](../../deals/user-defined-fields/crm-deal-userfield-add.md). Метод REST 3.0 [crm.<тип>.field.custom.add](../../rest-v3/fields/crm-entity-field-custom-add-rest-v3.md) принимает те же настройки в camelCase, например `iblockId` вместо `IBLOCK_ID`. Поля типов `enumeration`, `file` и типов приложений он не создает.

#|
|| **Тип поля** | **Ключи result** ||
|| `string` | `DEFAULT_VALUE` (`string`) — значение по умолчанию, `ROWS` (`int`) — количество строк в поле ввода ||
|| `integer` | `DEFAULT_VALUE` (`int`) — значение по умолчанию ||
|| `double` | `DEFAULT_VALUE` (`double`) — значение по умолчанию, `PRECISION` (`int`) — точность ||
|| `boolean` | `DEFAULT_VALUE` (`int`) — значение по умолчанию, `DISPLAY` (`string`) — внешний вид ||
|| `datetime` | `DEFAULT_VALUE` (`datetime`) — значение по умолчанию ||
|| `enumeration` | `DISPLAY` (`string`) — внешний вид, `LIST_HEIGHT` (`int`) — высота списка. Элементы списка описывает метод [crm.userfield.enumeration.fields](./crm-userfield-enumeration-fields.md) ||
|| `iblock_section`, `iblock_element` | `DEFAULT_VALUE` (`int`) — значение по умолчанию, `IBLOCK_ID` (`int`) — идентификатор инфоблока, `IBLOCK_TYPE_ID` (`string`) — идентификатор типа инфоблока, `DISPLAY` (`string`) — внешний вид, `LIST_HEIGHT` (`int`) — высота списка, `ACTIVE_FILTER` (`char`) — показывать только активные элементы ||
|| `crm_status` | `ENTITY_TYPE` (`string`) — справочник CRM, к которому привязано поле ||
|| `crm` | `LEAD`, `CONTACT`, `COMPANY`, `DEAL` (`char`) — к каким объектам CRM можно привязать значение ||
|| `date`, `money`, `url`, `address`, `file`, `employee`, типы приложений | Пустой массив `[]` ||
|#

#### Описание настройки {#descriptor}

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../../../data-types.md) | Тип значения настройки: `string`, `int`, `double`, `datetime` или `char` ||
|| **title**
[`string`](../../../data-types.md) | Название настройки на языке интерфейса Битрикс24 ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Parameter 'type' is not specified or empty."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Parameter 'type' is not specified or empty | Не передан параметр `type` или передано пустое значение ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-userfield-types.md)
- [{#T}](./crm-userfield-fields.md)
- [{#T}](./crm-userfield-enumeration-fields.md)
- [{#T}](../../deals/user-defined-fields/crm-deal-userfield-add.md)
- [{#T}](../../rest-v3/fields/crm-entity-field-custom-add-rest-v3.md)
- [{#T}](./index.md)
