# Получить список настроек пользовательских полей userfieldconfig.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`userfieldconfig`](../../../scopes/permissions.md), scope модуля из `moduleId` (например, [`crm`](../../../scopes/permissions.md))
>
> Кто может выполнять метод: пользователь с правом чтения объекта, которому принадлежат поля, в модуле `moduleId`

Метод `userfieldconfig.list` возвращает список настроек пользовательских полей по фильтру.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../../../data-types.md) | Идентификатор модуля, в котором выполняется поиск полей ||
|| **select**
[`object`](../../../data-types.md) | Набор полей, которые нужно вернуть [(подробное описание)](#select). Имена полей можно передавать в camelCase, например `fieldName`, или в верхнем регистре, например `FIELD_NAME` ||
|| **order**
[`object`](../../../data-types.md) | Объект формата:
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — название поля, по которому будет произведена сортировка выборки
- `value_n` — значение типа `string`, равное:
  - `ASC` - сортировка по возрастанию
  - `DESC` - сортировка по убыванию

Список доступных полей для сортировки:
- `id` - идентификатор пользовательского поля
- `fieldName` - код пользовательского поля
- `userTypeId` - тип пользовательского поля
- `xmlId` - внешний код
- `sort` - индекс сортировки

По умолчанию:
```
{
    "sort": "ASC",
    "id": "ASC"
}
```
||
|| **filter**
[`object`](../../../data-types.md) | Объект формата:
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

- `field_n` — название поля, по которому будет отфильтрована выборка пользовательских полей
- `value_n` — значение фильтра

Все условия по отдельным полям соединяются с помощью `AND`. Перед названием поля можно указать оператор: `>sort` — больше, `<sort` — меньше, `%fieldName` — содержит подстроку. Без оператора проверяется точное совпадение.

Смотрите ниже [список доступных полей для фильтрации](#filterable)
||
|| **start**
[`integer`](../../../data-types.md) | Смещение для постраничной выборки.

Используйте значение параметра `next` из предыдущего ответа ||
|#

### Параметр select {#select}

#|
|| **Название**
`тип` | **Описание** ||
|| **\***
[`string`](../../../data-types.md) | Вернуть все стандартные поля настройки ||
|| **language**
[`string`](../../../data-types.md) | [Языковой идентификатор](../../data-types.md#lang-ids), например `ru` или `en`. Передается как ключ объекта: `"language": "ru"`. Если параметр передан, метод возвращает языковые поля на выбранном языке:
- `languageId` — языковой идентификатор
- `editFormLabel` — подпись в форме редактирования
- `listColumnLabel` — заголовок в списке
- `listFilterLabel` — подпись фильтра в списке
- `errorMessage` — сообщение об ошибке
- `helpMessage` — помощь ||
|| **id**
[`string`](../../../data-types.md) | Идентификатор настройки поля ||
|| **entityId**
[`string`](../../../data-types.md) | Идентификатор объекта ||
|| **fieldName**
[`string`](../../../data-types.md) | Код поля ||
|| **userTypeId**
[`string`](../../../data-types.md) | Тип поля ||
|| **xmlId**
[`string`](../../../data-types.md) | Внешний идентификатор ||
|| **sort**
[`string`](../../../data-types.md) | Индекс сортировки ||
|| **multiple**
[`string`](../../../data-types.md) | Является ли пользовательское поле множественным. Возможные значения: `Y` или `N` ||
|| **mandatory**
[`string`](../../../data-types.md) | Является ли пользовательское поле обязательным. Возможные значения: `Y` или `N` ||
|| **showFilter**
[`string`](../../../data-types.md) | Показывать ли поле в фильтре списка. Возможные значения: `N`, `I`, `E`, `S` ||
|| **showInList**
[`string`](../../../data-types.md) | Показывать ли поле в списке. Возможные значения: `Y` или `N` ||
|| **editInList**
[`string`](../../../data-types.md) | Разрешать ли редактирование значения в списке. Возможные значения: `Y` или `N` ||
|| **isSearchable**
[`string`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения: `Y` или `N` ||
|| **settings**
[`string`](../../../data-types.md) | Дополнительные настройки поля ||
|#

### Доступные для фильтрации поля {#filterable}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля ||
|| **entityId**
[`string`](../../../data-types.md) или [`array`](../../../data-types.md) | Идентификатор объекта, например `CRM_DEAL`, или массив идентификаторов. Объекты, которые не относятся к модулю из `moduleId`, метод отбрасывает. Если не передать, метод вернет поля всех доступных объектов модуля ||
|| **fieldName**
[`string`](../../../data-types.md) | Код пользовательского поля ||
|| **userTypeId**
[`string`](../../../data-types.md) | Тип пользовательского поля ||
|| **xmlId**
[`string`](../../../data-types.md) | Внешний код ||
|| **sort**
[`integer`](../../../data-types.md) | Индекс сортировки ||
|| **multiple**
[`boolean`](../../../data-types.md) | Является ли пользовательское поле множественным. Возможные значения: `Y` или `N` ||
|| **mandatory**
[`boolean`](../../../data-types.md) | Является ли пользовательское поле обязательным. Возможные значения: `Y` или `N` ||
|| **showFilter**
[`char`](../../../data-types.md) | Показывать ли в фильтре списка. Возможные значения: `N`, `I`, `E`, `S` ||
|| **showInList**
[`boolean`](../../../data-types.md) | Показывать ли в списке. Возможные значения: `Y` или `N` ||
|| **editInList**
[`boolean`](../../../data-types.md) | Разрешать ли редактирование пользователем. Возможные значения: `Y` или `N` ||
|| **isSearchable**
[`boolean`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения: `Y` или `N` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","select":{"0":"*","language":"ru"},"order":{"id":"DESC"},"filter":{"multiple":"Y"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/userfieldconfig.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","select":{"0":"*","language":"ru"},"order":{"id":"DESC"},"filter":{"multiple":"Y"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/userfieldconfig.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type UserFieldConfig = {
      id: string
      fieldName: string
      userTypeId: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserFieldConfigListResult = {
      fields: UserFieldConfig[]
    }

    // userfieldconfig.list returns a single page (max 50 records). For the whole result set
    // use a list helper: $b24.actions.v2.callList.make() returns every record as one
    // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
    // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
    // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
    try {
      const response = await $b24.actions.v2.call.make<UserFieldConfigListResult>({
        method: 'userfieldconfig.list',
        params: {
          moduleId: 'crm',
          select: ['*'],
          order: {
            id: 'DESC',
          },
          filter: {
            multiple: 'Y',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(`Loaded ${result.fields.length} field config(s) on this page`)
        console.info(result.fields)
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
      async function listUserFieldConfigs() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // userfieldconfig.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'userfieldconfig.list',
            params: {
              moduleId: 'crm',
              select: ['*'],
              order: {
                id: 'DESC',
              },
              filter: {
                multiple: 'Y',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(`Loaded ${result.fields.length} field config(s) on this page`)
          console.info(result.fields)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listUserFieldConfigs)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.userfieldconfig.list(
            module_id="crm",
            select={
                0: "*",
                "language": "ru",
            },
            order={
                "id": "DESC",
            },
            filter={
                "multiple": "Y",
            },
            start=0,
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
                'userfieldconfig.list',
                [
                    'moduleId' => 'crm',
                    'select' => [
                        0 => '*',
                        'language' => 'ru',
                    ],
                    'order' => [
                        'id' => 'DESC',
                    ],
                    'filter' => [
                        'multiple' => 'Y',
                    ],
                    'start' => 0,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Result: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'userfieldconfig.list',
        {
            moduleId: 'crm',
            select: {
                0: '*',
                language: 'ru',
            },
            order: {
                id: 'DESC',
            },
            filter: {
                multiple: 'Y',
            },
        },
        (result) => {
            if (result.error()) {
                console.error(result.error());
                return;
            }

            console.info(result.data());

            if (result.more()) {
                result.next();
            }
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'userfieldconfig.list',
        [
            'moduleId' => 'crm',
            'select' => [
                0 => '*',
                'language' => 'ru',
            ],
            'order' => [
                'id' => 'DESC',
            ],
            'filter' => [
                'multiple' => 'Y',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "userfieldconfig.list", b24.Params{
    	"moduleId": "crm",
    	"select": b24.Params{
    		"0":        "*",
    		"language": "ru",
    	},
    	"order": b24.Params{
    		"id": "DESC",
    	},
    	"filter": b24.Params{
    		"multiple": "Y",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("userfieldconfig.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "fields".
    raw, ok := b24.Unwrap(res.Result, "fields")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа fields")
    }

    var items []struct {
    	ID         b24.ID `json:"id"`
    	EntityID   string `json:"entityId"`
    	FieldName  string `json:"fieldName"`
    	UserTypeID string `json:"userTypeId"`
    	Sort       string `json:"sort"`
    	Multiple   string `json:"multiple"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "crm",
        "select": {"0": "*", "language": "ru"},
        "order": {"id": "DESC"},
        "filter": {"multiple": "Y"},
        "start": 0
    });
    let page = client.call("userfieldconfig.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "fields": [
            {
                "id": "7095",
                "entityId": "CRM_7",
                "fieldName": "UF_CRM_7_NEW_REST_LIST_2026",
                "userTypeId": "enumeration",
                "xmlId": null,
                "sort": "100",
                "multiple": "Y",
                "mandatory": "N",
                "showFilter": "N",
                "showInList": "Y",
                "editInList": "Y",
                "isSearchable": "N",
                "settings": {
                    "DISPLAY": "LIST",
                    "LIST_HEIGHT": 1,
                    "CAPTION_NO_VALUE": "",
                    "SHOW_NO_VALUE": "Y"
                },
                "languageId": {
                    "ru": "ru"
                },
                "editFormLabel": {
                    "ru": "Список характеристик"
                },
                "listColumnLabel": null,
                "listFilterLabel": null,
                "errorMessage": null,
                "helpMessage": null
            }
        ]
    },
    "next": 50,
    "total": 94,
    "time": {
        "start": 1724239307.903115,
        "finish": 1724239308.567422,
        "duration": 0.6643068790435791,
        "processing": 0.20090818405151367,
        "date_start": "2024-08-21T13:21:47+02:00",
        "date_finish": "2024-08-21T13:21:48+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **total**
[`integer`](../../../data-types.md) | Общее количество найденных настроек ||
|| **next**
[`integer`](../../../data-types.md) | Смещение следующей страницы.

Поле возвращается, если количество найденных элементов больше 50 ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields**
[`object[]`](../../../data-types.md) | Список найденных настроек пользовательских полей [(подробное описание)](#result_fields) ||
|#

##### Объект fields[] {#result_fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор пользовательского поля ||
|| **entityId**
[`string`](../../../data-types.md) | Идентификатор объекта, к которому относится пользовательское поле ||
|| **fieldName**
[`string`](../../../data-types.md) | Код пользовательского поля ||
|| **userTypeId**
[`string`](../../../data-types.md) | Тип пользовательского поля ||
|| **xmlId**
[`string`](../../../data-types.md) | Внешний код ||
|| **sort**
[`integer`](../../../data-types.md) | Индекс сортировки ||
|| **multiple**
[`boolean`](../../../data-types.md) | Является ли пользовательское поле множественным. Возможные значения: `Y` или `N` ||
|| **mandatory**
[`boolean`](../../../data-types.md) | Является ли пользовательское поле обязательным. Возможные значения: `Y` или `N` ||
|| **showFilter**
[`char`](../../../data-types.md) | Режим отображения в фильтре.

Возможные значения: `N`, `I`, `E`, `S` ||
|| **showInList**
[`boolean`](../../../data-types.md) | Показывать ли поле в списке. Возможные значения: `Y` или `N` ||
|| **editInList**
[`boolean`](../../../data-types.md) | Разрешать ли редактирование значения в списке. Возможные значения: `Y` или `N` ||
|| **isSearchable**
[`boolean`](../../../data-types.md) | Участвуют ли значения поля в поиске. Возможные значения: `Y` или `N` ||
|| **settings**
[`object`](../../../data-types.md) | Дополнительные настройки поля.

Состав ключей зависит от `userTypeId` ||
|| **languageId**
[`object`](../../../data-types.md) | Языковые идентификаторы, для которых заданы подписи ||
|| **editFormLabel**
[`lang_map`](../../data-types.md) | Подписи в форме редактирования ||
|| **listColumnLabel**
[`lang_map`](../../data-types.md) | Заголовок в списке ||
|| **listFilterLabel**
[`lang_map`](../../data-types.md) | Подпись фильтра в списке ||
|| **errorMessage**
[`lang_map`](../../data-types.md) | Сообщение об ошибке ||
|| **helpMessage**
[`lang_map`](../../data-types.md) | Подсказка ||
|| **enum**
[`object[]`](../../../data-types.md) | Элементы списка для `userTypeId = enumeration`.

Поле может отсутствовать для других типов ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Вы не можете просматривать настройки пользовательских полей"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `0` | `Вы не можете просматривать настройки пользовательских полей` | Нет права на чтение полей, или ни один `entityId` из фильтра не относится к модулю из `moduleId` ||
|| `100` | `Internal server error.` | В `select` или `order` передано поле, которого нет в [списке](#select), например `languageId` ||
|| `insufficient_scope` | `The current method required more scopes. (crm)` | У приложения или вебхука нет scope модуля из `moduleId`. В скобках — недостающий scope ||
|| `0` | `No settings for UserFieldAccess` | Модуль из `moduleId` не поддерживает методы `userfieldconfig.*` или не установлен ||
|| `100` | `Could not find value for parameter {moduleId}` | Не передан `moduleId` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./userfieldconfig-add.md)
- [{#T}](./userfieldconfig-update.md)
- [{#T}](./userfieldconfig-get.md)
- [{#T}](./userfieldconfig-delete.md)
- [{#T}](./userfieldconfig-get-types.md)
