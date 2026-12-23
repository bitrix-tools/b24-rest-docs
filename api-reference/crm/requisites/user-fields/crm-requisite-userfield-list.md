# Получить список пользовательских полей реквизита по фильтру crm.requisite.userfield.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение реквизитов

Метод `crm.requisite.userfield.list` возвращает список пользовательских полей реквизита по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`, например `{"SORT": "ASC"}`.

Поля для сортировки:
- `ID` — идентификатор
- `ENTITY_ID` — объект поля
- `FIELD_NAME` — символьный код
- `USER_TYPE_ID` — тип данных
- `XML_ID` — внешний код
- `SORT` — порядок сортировки

Направление:
- `ASC` — по возрастанию
- `DESC` — по убыванию

Любое другое значение направления метод обрабатывает как `DESC`, неизвестное поле сортировки не учитывает. Без `order` поля сортируются по возрастанию `SORT`, затем `ID` ||
|| **filter**
[`object`](../../../data-types.md) | Фильтр в формате `{"поле": "значение"}`, например `{"USER_TYPE_ID": "string"}`. Условия объединяются по И, каждое проверяет точное совпадение.

Поля для фильтрации:
- `ID` — идентификатор
- `FIELD_NAME` — символьный код с префиксом `UF_CRM_`
- `USER_TYPE_ID` — тип данных
- `XML_ID` — внешний код
- `SORT` — порядок сортировки
- `MULTIPLE` — `Y` или `N`
- `MANDATORY` — `Y` или `N`
- `SHOW_FILTER` — `N`, `I`, `E` или `S`
- `SHOW_IN_LIST` — `Y` или `N`
- `EDIT_IN_LIST` — `Y` или `N`
- `IS_SEARCHABLE` — `Y` или `N`
- `LANG` — код языка, например `ru`. Только с этим ключом метод возвращает подписи `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, `LIST_FILTER_LABEL`, `ERROR_MESSAGE` и `HELP_MESSAGE` — строками на указанном языке

Значение `ENTITY_ID` метод всегда подставляет сам — `CRM_REQUISITE`. Неизвестные ключи не учитываются ||
|#

{% note warning "" %}

Фильтр не поддерживает префиксы операций и маски. Ключ с префиксом, например `>SORT` или `%FIELD_NAME`, метод не учитывает и возвращает поля без этого условия. Значение с `%` ищется как обычная строка.

{% endnote %}

Метод возвращает все подходящие поля одним ответом, постраничной навигации и параметра `start` нет.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"SORT":"ASC"},"filter":{"MANDATORY":"N","LANG":"ru"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"SORT":"ASC"},"filter":{"MANDATORY":"N","LANG":"ru"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each UserFieldItem returned in result[]
    type UserFieldItem = {
      ID: string
      ENTITY_ID: string
      FIELD_NAME: string
      USER_TYPE_ID: string
      XML_ID: string | null
      SORT: string
      MULTIPLE: string
      MANDATORY: string
      SHOW_FILTER: string
      SHOW_IN_LIST: string
      EDIT_IN_LIST: string
      IS_SEARCHABLE: string
      SETTINGS: Record<string, unknown>
      EDIT_FORM_LABEL: string | null
      LIST_COLUMN_LABEL: string | null
      LIST_FILTER_LABEL: string | null
      ERROR_MESSAGE: string | null
      HELP_MESSAGE: string | null
    }

    try {
      // crm.requisite.userfield.list returns all matching fields in one response, without pagination
      const response = await $b24.actions.v2.call.make<UserFieldItem[]>({
        method: 'crm.requisite.userfield.list',
        params: {
          order: { SORT: 'ASC' },
          filter: { MANDATORY: 'N', LANG: 'ru' },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('User fields count:', result.length, 'First field:', result[0]?.FIELD_NAME)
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
      async function listRequisiteUserFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.requisite.userfield.list returns all matching fields in one response, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.list',
            params: {
              order: { SORT: 'ASC' },
              filter: { MANDATORY: 'N', LANG: 'ru' },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('User fields count:', result.length, 'First field:', result[0]?.FIELD_NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listRequisiteUserFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.list(
            order={
                "SORT": "ASC",
            },
            filter={
                "MANDATORY": "N",
                "LANG": "ru",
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
                'crm.requisite.userfield.list',
                [
                    'order' => ['SORT' => 'ASC'],
                    'filter' => ['MANDATORY' => 'N', 'LANG' => 'ru']
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing requisite user fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.userfield.list",
        {
            order: { "SORT": "ASC" },
            filter: { "MANDATORY": "N", "LANG": "ru" }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.userfield.list',
        [
            'order' => ['SORT' => 'ASC'],
            'filter' => ['MANDATORY' => 'N', 'LANG' => 'ru']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.list", b24.Params{
    	"order": b24.Params{
    		"SORT": "ASC",
    	},
    	"filter": b24.Params{
    		"MANDATORY": "N",
    		"LANG":      "ru",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.list: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   string `json:"ENTITY_ID"`
    	FieldName  string `json:"FIELD_NAME"`
    	UserTypeID string `json:"USER_TYPE_ID"`
    	Sort       string `json:"SORT"`
    	Multiple   string `json:"MULTIPLE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.EntityID)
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
        "order": {"SORT": "ASC"},
        "filter": {"MANDATORY": "N", "LANG": "ru"}
    });
    let page = client.call("crm.requisite.userfield.list", &params).await?;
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
        "ID": "232",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_VAT_PAYER",
        "USER_TYPE_ID": "boolean",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "DEFAULT_VALUE": 0,
            "DISPLAY": "CHECKBOX",
            "LABEL": [
            "",
            ""
            ],
            "LABEL_CHECKBOX": "Плательщик НДС"
        },
        "EDIT_FORM_LABEL": "Плательщик НДС",
        "LIST_COLUMN_LABEL": "Плательщик НДС",
        "LIST_FILTER_LABEL": "Плательщик НДС",
        "ERROR_MESSAGE": null,
        "HELP_MESSAGE": null
        },
        {
        "ID": "233",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CONTRACT_DATE",
        "USER_TYPE_ID": "datetime",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "DEFAULT_VALUE": {
            "TYPE": "NONE",
            "VALUE": ""
            },
            "USE_SECOND": "Y",
            "USE_TIMEZONE": "N"
        },
        "EDIT_FORM_LABEL": "Дата договора",
        "LIST_COLUMN_LABEL": "Дата договора",
        "LIST_FILTER_LABEL": "Дата договора",
        "ERROR_MESSAGE": null,
        "HELP_MESSAGE": null
        },
        {
        "ID": "234",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CREDIT_LIMIT",
        "USER_TYPE_ID": "double",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "PRECISION": 2,
            "SIZE": 20,
            "MIN_VALUE": 0,
            "MAX_VALUE": 0,
            "DEFAULT_VALUE": null
        },
        "EDIT_FORM_LABEL": "Кредитный лимит",
        "LIST_COLUMN_LABEL": "Кредитный лимит",
        "LIST_FILTER_LABEL": "Кредитный лимит",
        "ERROR_MESSAGE": null,
        "HELP_MESSAGE": null
        },
        {
        "ID": "235",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CONTRACT_NUMBER",
        "USER_TYPE_ID": "string",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "N",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "SIZE": 20,
            "ROWS": 1,
            "REGEXP": "",
            "MIN_LENGTH": 0,
            "MAX_LENGTH": 0,
            "DEFAULT_VALUE": ""
        },
        "EDIT_FORM_LABEL": "Номер договора",
        "LIST_COLUMN_LABEL": "Номер договора",
        "LIST_FILTER_LABEL": "Номер договора",
        "ERROR_MESSAGE": "UF_CRM_CONTRACT_NUMBER",
        "HELP_MESSAGE": "UF_CRM_CONTRACT_NUMBER"
        }
    ],
    "total": 4,
    "time": {
        "start": 1717754823.56747,
        "finish": 1717754823.938955,
        "duration": 0.37148499488830566,
        "processing": 0.007915973663330078,
        "date_start": "2024-06-07T12:07:03+02:00",
        "date_finish": "2024-06-07T12:07:03+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../../data-types.md) | Массив пользовательских полей реквизита [(подробное описание)](#result). Если подходящих полей нет — пустой массив ||
|| **total**
[`integer`](../../../data-types.md) | Количество найденных полей ||
|| **time**
[`time`](../../../data-types.md) | Информация о времени выполнения запроса ||
|#

#### Элемент массива result {#result}

Числовые значения `ID` и `SORT` метод возвращает строками.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Идентификатор объекта, к которому относится пользовательское поле. Для реквизитов всегда `CRM_REQUISITE` ||
|| **FIELD_NAME**
[`string`](../../../data-types.md) | Символьный код поля с префиксом `UF_CRM_`. Под этим ключом значение поля передается и возвращается в методах реквизитов [crm.requisite.*](../universal/index.md) ||
|| **USER_TYPE_ID**
[`string`](../../../data-types.md) | Тип данных, например `string`, `boolean`, `double`, `datetime`. Список типов — в описании [типов пользовательских полей](../../universal/user-defined-fields/crm-userfield-types.md) ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний код поля. Если не задан — `null` ||
|| **SORT**
[`integer`](../../../data-types.md) | Порядок сортировки поля ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Признак множественного поля. Возможные значения:
- `Y` — поле хранит несколько значений
- `N` — поле хранит одно значение
||
|| **MANDATORY**
[`char`](../../../data-types.md) | Признак обязательного поля. Возможные значения:
- `Y` — обязательное
- `N` — необязательное
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Режим поля в фильтре списка. Возможные значения:
- `N` — не показывать
- `I` — точное совпадение
- `E` — поиск по маске
- `S` — поиск по подстроке
||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Показывать ли поле в списке. Возможные значения:
- `Y` — показывать
- `N` — не показывать
||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Разрешать ли пользователю редактировать значение. Возможные значения:
- `Y` — разрешать
- `N` — не разрешать
||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения:
- `Y` — участвуют
- `N` — не участвуют
||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) | Подпись в форме редактирования на языке из `filter.LANG`. Если подпись на этом языке не задана — `null`.

Ключ возвращается, только если в фильтре передан `LANG`. Подписи на всех языках возвращает метод [crm.requisite.userfield.get](./crm-requisite-userfield-get.md) ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) | Заголовок колонки в списке. Возвращается как `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) | Подпись поля в фильтре. Возвращается как `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) | Сообщение об ошибке при заполнении. Возвращается как `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) | Подсказка к полю. Возвращается как `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Варианты значений. Возвращается только для поля типа `enumeration`. Каждый элемент содержит ключи:
- `ID` — идентификатор варианта
- `SORT` — порядок сортировки
- `VALUE` — текст варианта
- `DEF` — вариант по умолчанию: `Y` или `N`
- `XML_ID` — внешний код варианта
||
|| **SETTINGS**
[`object`](../../../data-types.md) | Настройки поля, набор ключей зависит от типа. Ключи описаны в [параметре SETTINGS метода crm.requisite.userfield.add](./crm-requisite-userfield-add.md#settings) и в методе [crm.userfield.settings.fields](../../universal/user-defined-fields/crm-userfield-settings-fields.md) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Parameter 'filter' must be array."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `Parameter 'order' must be array.` | Параметр `order` передан не объектом ||
|| `400` | Пустое значение | `Parameter 'filter' must be array.` | Параметр `filter` передан не объектом ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права на чтение реквизитов ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-requisite-userfield-add.md)
- [{#T}](./crm-requisite-userfield-update.md)
- [{#T}](./crm-requisite-userfield-get.md)
- [{#T}](./crm-requisite-userfield-delete.md)

