# Получить параметры поля или список полей универсального списка lists.field.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Чтение» для нужного списка

Метод `lists.field.get` возвращает данные о поле или список полей.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока.

Стандартные типы:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки групп

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент
  
Идентификатор можно получить с помощью метода [lists.get.iblock.type.id](../lists/lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Идентификатор инфоблока.

Идентификатор можно получить с помощью метода [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Символьный код инфоблока.

Код можно получить с помощью метода [lists.get](../lists/lists-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `IBLOCK_ID` или `IBLOCK_CODE`

{% endnote %} ||
|| **FIELD_ID**
[`string`](../../data-types.md) | Идентификатор поля. Для пользовательского поля имеет вид `PROPERTY_PropertyId`. Для системного поля является его символьным кодом.

Если не указать, возвращаются все поля списка ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FieldsGetResult = Record<string, FieldItem>

    type FieldItem = {
      FIELD_ID: string
      SORT: number
      NAME: string
      IS_REQUIRED: string
      MULTIPLE: string
      DEFAULT_VALUE: string
      TYPE: string
      PROPERTY_TYPE: string
      PROPERTY_USER_TYPE: boolean | null
      CODE: string
      ID: string
      LINK_IBLOCK_ID: string | null
      ROW_COUNT: string
      COL_COUNT: string
      USER_TYPE_SETTINGS: unknown | null
      SETTINGS: Record<string, string>
      DISPLAY_VALUES_FORM: Record<string, string>
    }

    try {
      const response = await $b24.actions.v2.call.make<FieldsGetResult>({
        method: 'lists.field.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
          FIELD_ID: 'PROPERTY_1151',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result).map(key => `${key}: ${result[key].NAME}`))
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
      async function fetchFieldData() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
              FIELD_ID: 'PROPERTY_1151',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result).map(key => `${key}: ${result[key].NAME}`))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFieldData)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.field.get(
            iblock_type_id="lists",
            iblock_id=123,
            field_id="PROPERTY_1151",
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
                'lists.field.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123',
                    'FIELD_ID' => 'PROPERTY_1151'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.get',
        {
            'IBLOCK_TYPE_ID': 'lists', 
            'IBLOCK_ID': '123',        
            'FIELD_ID': 'PROPERTY_1151'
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
        'lists.field.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123',
            'FIELD_ID' => 'PROPERTY_1151'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "lists.field.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    	"FIELD_ID":       "PROPERTY_1151",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.field.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "L".
    raw, ok := b24.Unwrap(res.Result, "L")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа L")
    }

    var item struct {
    	FieldID      string `json:"FIELD_ID"`
    	Sort         int    `json:"SORT"`
    	Name         string `json:"NAME"`
    	IsRequired   string `json:"IS_REQUIRED"`
    	Multiple     string `json:"MULTIPLE"`
    	DefaultValue string `json:"DEFAULT_VALUE"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.FieldID, item.Sort)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": "123",
        "FIELD_ID": "PROPERTY_1151"
    });
    let result: Value = client.call_json("lists.field.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "L": {
            "FIELD_ID": "PROPERTY_1151",
            "SORT": 50,
            "NAME": "Статус задачи",
            "IS_REQUIRED": "N",
            "MULTIPLE": "N",
            "DEFAULT_VALUE": "1671",
            "TYPE": "L",
            "PROPERTY_TYPE": "L",
            "PROPERTY_USER_TYPE": false,
            "CODE": "PROJECT",
            "ID": "1151",
            "LINK_IBLOCK_ID": null,
            "ROW_COUNT": "1",
            "COL_COUNT": "30",
            "USER_TYPE_SETTINGS": null,
            "SETTINGS": {
                "SHOW_ADD_FORM": "Y",
                "SHOW_EDIT_FORM": "Y",
                "ADD_READ_ONLY_FIELD": "N",
                "EDIT_READ_ONLY_FIELD": "Y",
                "SHOW_FIELD_PREVIEW": "N"
            },
            "DISPLAY_VALUES_FORM": {
                "1669": "Планирование",
                "1671": "В активной работе",
                "1673": "Тестирование",
                "1675": "Завершен",
                "1677": "Отложен",
                "1679": "Архив"
            }
        }
    },
    "time": {
        "start": 1765375929,
        "finish": 1765375929.696936,
        "duration": 0.6969358921051025,
        "processing": 0,
        "date_start": "2025-12-10T12:12:09+03:00",
        "date_finish": "2025-12-10T12:12:09+03:00",
        "operating_reset_at": 1765376529,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Данные поля или полей списка.

Если передан `FIELD_ID`, ключ объекта — тип поля, например `L`. Если `FIELD_ID` не передан, ключи — идентификаторы полей, например `NAME`, `PROPERTY_1151`.

Значение по ключу — объект поля:
- `FIELD_ID` — идентификатор поля
- `SORT` — сортировка
- `NAME` — название
- `IS_REQUIRED` — обязательность, `Y` или `N`
- `MULTIPLE` — множественность, `Y` или `N`. Для системных полей всегда `N`
- `DEFAULT_VALUE` — значение по умолчанию. Для поля типа Список — идентификатор значения по умолчанию
- `TYPE` — тип поля, как в методе [lists.field.type.get](./lists-field-type-get.md)
- `PROPERTY_TYPE`, `PROPERTY_USER_TYPE` — базовый и пользовательский тип свойства. Для системных полей — `false`
- `SETTINGS` — настройки отображения
- `CODE`, `ID`, `LINK_IBLOCK_ID`, `ROW_COUNT`, `COL_COUNT`, `USER_TYPE_SETTINGS` — символьный код, идентификатор свойства, связанный список, высота, ширина и настройки пользовательского типа. Возвращаются только для пользовательских полей
- `DISPLAY_VALUES_FORM` — объект «идентификатор: название» с вариантами значения. Возвращается для полей типа Список, Привязка к разделам, Привязка к элементам и Привязка к элементам в виде списка

Для поля типа Счетчик в `USER_TYPE_SETTINGS.VALUE` возвращается следующее значение счетчика.

Если поле с указанным `FIELD_ID` не найдено, метод вернет пустой массив `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description":"Required parameter \"IBLOCK_TYPE_ID\" is missing"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан параметр `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права на чтение списка ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе, к которой относится список, выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./lists-field-add.md)
- [{#T}](./lists-field-update.md)
- [{#T}](./lists-field-delete.md)
- [{#T}](./lists-field-type-get.md)
