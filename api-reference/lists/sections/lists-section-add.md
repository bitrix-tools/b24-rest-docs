# Создать раздел универсального списка lists.section.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Изменение» для нужного списка

Метод `lists.section.add` создает раздел списка.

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

В коробочной версии можно также указать идентификатор произвольного существующего типа инфоблоков. `IBLOCK_ID` или `IBLOCK_CODE` должен указывать на инфоблок этого типа. Доступ к операции определяется стандартными правами пользователя на инфоблок, раздел или элемент ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Идентификатор инфоблока.

Идентификатор можно получить с помощью метода [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Символьный код инфоблока.

Код можно получить с помощью метода [lists.get](../lists/lists-get.md)

{% note info "" %}

Необходимо указать хотя бы один из параметров: `IBLOCK_ID` или `IBLOCK_CODE`

{% endnote %} ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Идентификатор родительского раздела.

Если параметр не передается, раздел создается в корне списка. Значение по умолчанию — `0`.

Родительский раздел можно передать и в `FIELDS.IBLOCK_SECTION_ID`. Если переданы оба параметра, используется значение из `FIELDS`.

Раздел должен существовать в этом же списке. Если раздела нет или он относится к другому списку, метод вернет ошибку `ACCESS_DENIED`.

Идентификатор можно получить с помощью метода [lists.section.get](./lists-section-get.md) ||
|| **SECTION_CODE***
[`string`](../../data-types.md) | Символьный код раздела.

Код не проверяется на уникальность: в списке можно создать несколько разделов с одинаковым кодом. Если в `FIELDS` передан `CODE`, используется значение из `FIELDS` ||
|| **FIELDS***
[`array`](../../data-types.md) | Массив полей.

[Подробное описание](#parametr-fields) ||
|#

### Параметр FIELDS {#parametr-fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../../data-types.md) | Название раздела ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код раздела. Перекрывает значение параметра `SECTION_CODE` ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Идентификатор родительского раздела. Перекрывает значение параметра `IBLOCK_SECTION_ID` верхнего уровня ||
|| **EXTERNAL_ID**
[`string`](../../data-types.md) | Внешний идентификатор раздела. Синоним `XML_ID`: значение записывается в `XML_ID` и перезаписывает его, поэтому передавайте только одно из этих полей ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний идентификатор (XML ID) ||
|| **SORT**
[`integer`](../../data-types.md) | Сортировка ||
|| **ACTIVE**
[`string`](../../data-types.md) | Признак активности. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **PICTURE**
[`array`](../../data-types.md) | Устаревший.

Картинка. Массив в формате `["имя файла", "содержимое в base64"]`, например `["logo.png", "iVBORw0KGgo..."]`. Имя файла указывайте с расширением.

Формат `{fileData: [...]}` не работает: картинка не сохраняется ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Устаревший.

Описание ||
|| **DESCRIPTION_TYPE**
[`string`](../../data-types.md) | Устаревший.

Тип описания. Возможные значения:
- `text` — текст
- `html` — HTML

По умолчанию устанавливается `text` ||
|| **SECTION_PROPERTY**
[`array`](../../data-types.md) | Устаревший.

Привязка свойств списка к разделу для умного фильтра. Объект, где ключ — идентификатор свойства, значение — настройки привязки. Привязка сохраняется, только если в инфоблоке включены свойства разделов ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"IBLOCK_SECTION_ID":0,"SECTION_CODE":"marketing_documents","FIELDS":{"NAME":"Документы отдела маркетинга","EXTERNAL_ID":"ext_marketing_docs_001","SORT":500,"ACTIVE":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.section.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"IBLOCK_SECTION_ID":0,"SECTION_CODE":"marketing_documents","FIELDS":{"NAME":"Документы отдела маркетинга","EXTERNAL_ID":"ext_marketing_docs_001","SORT":500,"ACTIVE":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.section.add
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
        method: 'lists.section.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 95,
          IBLOCK_SECTION_ID: 0,
          SECTION_CODE: 'marketing_documents',
          FIELDS: {
            NAME: 'Marketing department documents',
            EXTERNAL_ID: 'ext_marketing_docs_001',
            SORT: 500,
            ACTIVE: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created section ID:', result)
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
      async function addListsSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.section.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 95,
              IBLOCK_SECTION_ID: 0,
              SECTION_CODE: 'marketing_documents',
              FIELDS: {
                NAME: 'Marketing department documents',
                EXTERNAL_ID: 'ext_marketing_docs_001',
                SORT: 500,
                ACTIVE: 'Y',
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
          console.info('Created section ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addListsSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Документы отдела маркетинга",
        "EXTERNAL_ID": "ext_marketing_docs_001",
        "SORT": 500,
        "ACTIVE": "Y",
    }

    try:
        bitrix_response = client.lists.section.add(
            iblock_type_id='lists',
            iblock_id=95,
            iblock_section_id=0,
            section_code='marketing_documents',
            fields=fields,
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
                'lists.section.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 95,
                    'IBLOCK_SECTION_ID' => 0,
                    'SECTION_CODE' => 'marketing_documents',
                    'FIELDS' => [
                        'NAME' => 'Документы отдела маркетинга',
                        'EXTERNAL_ID' => 'ext_marketing_docs_001',
                        'SORT' => 500,
                        'ACTIVE' => 'Y',
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.section.add',
        {
            IBLOCK_TYPE_ID: 'lists', 
            IBLOCK_ID: 95,                              
            IBLOCK_SECTION_ID: 0,
            SECTION_CODE: 'marketing_documents',  

            FIELDS: {
                NAME: 'Документы отдела маркетинга',                     
                EXTERNAL_ID: 'ext_marketing_docs_001', 
                SORT: 500,                         
                ACTIVE: 'Y',                                                                        
            }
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
        'lists.section.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 95,
            'IBLOCK_SECTION_ID' => 0,
            'SECTION_CODE' => 'marketing_documents',
            'FIELDS' => [
                'NAME' => 'Документы отдела маркетинга',
                'EXTERNAL_ID' => 'ext_marketing_docs_001',
                'SORT' => 500,
                'ACTIVE' => 'Y',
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
    res, err := client.Core().Call(ctx, "lists.section.add", b24.Params{
    	"IBLOCK_TYPE_ID":    "lists",
    	"IBLOCK_ID":         95,
    	"IBLOCK_SECTION_ID": 0,
    	"SECTION_CODE":      "marketing_documents",
    	"FIELDS": b24.Params{
    		"NAME":        "Документы отдела маркетинга",
    		"EXTERNAL_ID": "ext_marketing_docs_001",
    		"SORT":        500,
    		"ACTIVE":      "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.section.add: %w", err)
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
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 95,
        "IBLOCK_SECTION_ID": 0,
        "SECTION_CODE": "marketing_documents",
        "FIELDS": {
            "NAME": "Документы отдела маркетинга",
            "EXTERNAL_ID": "ext_marketing_docs_001",
            "SORT": 500,
            "ACTIVE": "Y"
        }
    });
    let result: Value = client.call_json("lists.section.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 169,
    "time": {
        "start": 1761554216,
        "finish": 1761554216.280577,
        "duration": 0.2805769443511963,
        "processing": 0,
        "date_start": "2025-10-27T11:36:56+03:00",
        "date_finish": "2025-10-27T11:36:56+03:00",
        "operating_reset_at": 1761554816,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного раздела ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description": "Required parameter \"NAME\" is missing"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_ID" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "SECTION_CODE" is missing | Не передан параметр `SECTION_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | В `FIELDS` не передано поле `NAME` ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не передан, не существует или не совпадает с типом списка либо списка с `IBLOCK_ID` нет ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права добавлять разделы в список или в родительский раздел ||
|| `400` | `ACCESS_DENIED` | Access denied | Родительский раздел из `IBLOCK_SECTION_ID` или `FIELDS.IBLOCK_SECTION_ID` не найден в списке, передан не числом или отрицательным числом ||
|| `400` | `ACCESS_DENIED` | Access denied | В `FIELDS.IBLOCK_ID` передан идентификатор другого списка ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_ADD_SECTION` | Не введено название раздела.<br> | В `FIELDS.NAME` передана пустая строка. С этим кодом метод возвращает и другие ошибки проверки полей раздела, в конце текста приходит HTML-тег `<br>` ||
|| `400` | `0` | Internal error adding list section. Try adding again. | Ошибка базы данных при создании раздела. Повторите запрос ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./lists-section-update.md)
- [{#T}](./lists-section-get.md)
- [{#T}](./lists-section-delete.md)
