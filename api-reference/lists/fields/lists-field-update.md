# Изменить поле универсального списка lists.field.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Полный доступ» для нужного списка

Метод `lists.field.update` обновляет поле списка.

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
|| **FIELDS***
[`array`](../../data-types.md) | Массив параметров.

[Подробное описание](#parametr-fields) ||
|| **FIELD_ID***
[`string`](../../data-types.md) | Идентификатор поля. Для пользовательского поля имеет вид `PROPERTY_PropertyId`. Для системного поля является его символьным кодом.

Идентификатор можно получить с помощью метода [lists.field.get](./lists-field-get.md) ||
|#

### Параметр FIELDS {#parametr-fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../../data-types.md) | Название поля ||
|| **TYPE***
[`string`](../../data-types.md) | Тип поля. Изменить тип нельзя, передавайте тот, который был задан при создании поля.

Пользовательские поля:
- `S` — Строка
- `N` — Число
- `L` — Список
- `F` — Файл
- `G` — Привязка к разделам
- `E` — Привязка к элементам
- `S:Date` — Дата
- `S:DateTime` — Дата/Время
- `S:HTML` — HTML/текст
- `E:EList` — Привязка к элементам в виде списка
- `N:Sequence` — Счетчик
- `S:ECrm` — Привязка к элементам CRM 
- `S:Money` — Деньги
- `S:DiskFile` — Файл (Диск)
- `S:map_yandex` — Привязка к Яндекс.Карте
- `S:employee` — Привязка к сотруднику

Системные поля:
- `SORT` — Сортировка
- `ACTIVE_FROM` — Начало активности
- `ACTIVE_TO` — Окончание активности
- `PREVIEW_PICTURE` — Изображение для анонса
- `PREVIEW_TEXT` — Текст анонса
- `DETAIL_PICTURE` — Детальное изображение
- `DETAIL_TEXT` — Детальный текст
- `DATE_CREATE` — Дата создания
- `CREATED_BY` — Кем создан
- `TIMESTAMP_X` — Дата изменения
- `MODIFIED_BY` — Кем изменен

Значения в полях Дата создания, Дата изменения, Кем создан и Кем изменен заполняются автоматически ||
|| **IS_REQUIRED**
[`string`](../../data-types.md) | Флаг обязательности поля. Возможные значения:
- `Y` — да
- `N` — нет

Для системного поля, если не передать `IS_REQUIRED`, обязательность снимается: значение сбрасывается в `N` ||
|| **MULTIPLE**
[`string`](../../data-types.md) | Флаг множественности поля. Возможные значения:
- `Y` — да
- `N` — нет  

Системные поля и поле типа Привязка к Яндекс.Карте не могут быть множественными ||
|| **SORT**
[`integer`](../../data-types.md) | Сортировка.

Если не передать, поле переносится в начало списка полей. Чтобы сохранить позицию, передайте текущее значение `SORT` из метода [lists.field.get](./lists-field-get.md) ||
|| **DEFAULT_VALUE** | Значение по умолчанию. Если включена настройка `ADD_READ_ONLY_FIELD` в `SETTINGS`, параметр становится обязательным.

Для полей типа Дата и Дата/Время передавайте дату в формате портала. Если дата некорректна, метод вернет ошибку `ERROR_SAVE_FIELD` ||
|| **LIST**
[`array`](../../data-types.md) | Значения для поля типа Список. Массив в формате `{'ID': { 'VALUE': 'Value_1', 'SORT': 10, 'DEF': 'N' }}`, где `'ID'` — идентификатор, `VALUE` — отображаемый текст, `SORT` — порядок сортировки, `DEF` — признак значения по умолчанию.

Значения с переданными идентификаторами обновляются, значения, которые не переданы, остаются без изменений. Чтобы удалить значение, передайте для его идентификатора пустой `VALUE`. Идентификаторы значений другого поля не обрабатываются.

Получить идентификаторы можно методом [lists.field.get](./lists-field-get.md) в объекте `DISPLAY_VALUES_FORM` ||
|| **LIST_TEXT_VALUES**
[`string`](../../data-types.md) | Альтернативный способ задания значений для поля типа Список. Строка, где значения разделены символом переноса `\n`.

Если передать `LIST_TEXT_VALUES` без `LIST`, строки добавляются как новые значения, даже если такое значение в поле уже есть, и в поле появляются дубли. Чтобы не создавать дубли, передавайте в `LIST` текущие значения поля

{% note info "" %}

При обновлении поля типа Список можно использовать либо `LIST`, либо `LIST_TEXT_VALUES`, либо оба параметра вместе. В этом случае значения из строки добавятся к тем, что уже есть в массиве

{% endnote %} ||
|| **LIST_DEF**
[`array`](../../data-types.md) | Значения по умолчанию для поля типа Список. Массив идентификаторов из `LIST`.

Учитываются только идентификаторы, которые есть среди ключей `LIST`. Если `LIST_DEF` передан, признак `DEF` из `LIST` не учитывается: значениям, которых нет в `LIST_DEF`, система ставит `DEF` = `N` ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код поля. Если не передать, текущий код сохраняется. Для системных полей не используется.

Код должен быть уникальным в списке ||
|| **SETTINGS**
[`array`](../../data-types.md) | Настройки отображения и поведения.

Поддерживаются значения:
- `SHOW_ADD_FORM` — показывать в форме добавления
- `SHOW_EDIT_FORM` — показывать в форме редактирования
- `ADD_READ_ONLY_FIELD` — только для чтения (форма добавления)
- `EDIT_READ_ONLY_FIELD` — только для чтения (форма редактирования)
- `SHOW_FIELD_PREVIEW` — показать поле при формировании ссылки на элемент списка
  
Для включения настройки используйте `Y`, для выключения — `N`.

`SETTINGS` заменяется целиком: передавайте все ключи, иначе непереданные настройки не сохранятся ||
|| **USER_TYPE_SETTINGS**
[`array`](../../data-types.md) | Настройки поля типа Привязка к элементам CRM `S:ECrm` в формате `{'VISIBLE': 'N', 'LEAD': 'N', 'CONTACT': 'Y', 'COMPANY': 'N', 'DEAL': 'N', 'DYNAMIC_174': 'Y'}`, где `VISIBLE` — видимость в карточке CRM, `LEAD` — лид, `CONTACT` — контакт, `COMPANY` — компания, `DEAL` — сделка, `SMART_INVOICE` — счет, `DYNAMIC_<entityTypeId>` — смарт-процесс с указанным идентификатором типа. Чтобы разрешить привязку к объекту, передайте `Y`. Ключи, которые не переданы, получают значение `N`.

Для полей других типов настройки через REST не применяются ||
|| **ROW_COUNT**
[`integer`](../../data-types.md) | Высота поля ||
|| **COL_COUNT**
[`integer`](../../data-types.md) | Ширина поля ||
|| **LINK_IBLOCK_ID**
[`integer`](../../data-types.md) | Идентификатор связанного списка. Обязателен для типов Привязка к разделам, Привязка к элементам и Привязка к элементам в виде списка.

Указывайте список того же типа инфоблока, что и в `IBLOCK_TYPE_ID`. Для типа Привязка к разделам нельзя указать текущий список. Если список не подходит, метод вернет ошибку `ERROR_SAVE_FIELD` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151","FIELDS":{"NAME":"Статус задачи","SORT":"50","IS_REQUIRED":"N","MULTIPLE":"N","TYPE":"L","LIST":{"1669":{"VALUE":"Планирование","SORT":10},"1671":{"VALUE":"В активной работе","SORT":20},"1673":{"VALUE":"Тестирование","SORT":30},"1675":{"VALUE":"Завершен","SORT":40},"1677":{"VALUE":"Отложен","SORT":50}},"LIST_TEXT_VALUES":"Архив","LIST_DEF":["1671"],"SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"Y","SHOW_FIELD_PREVIEW":"N"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151","FIELDS":{"NAME":"Статус задачи","SORT":"50","IS_REQUIRED":"N","MULTIPLE":"N","TYPE":"L","LIST":{"1669":{"VALUE":"Планирование","SORT":10},"1671":{"VALUE":"В активной работе","SORT":20},"1673":{"VALUE":"Тестирование","SORT":30},"1675":{"VALUE":"Завершен","SORT":40},"1677":{"VALUE":"Отложен","SORT":50}},"LIST_TEXT_VALUES":"Архив","LIST_DEF":["1671"],"SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"Y","SHOW_FIELD_PREVIEW":"N"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.update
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
        method: 'lists.field.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
          FIELD_ID: 'PROPERTY_1151',
          FIELDS: {
            NAME: 'Task status',
            SORT: '50',
            IS_REQUIRED: 'N',
            MULTIPLE: 'N',
            TYPE: 'L',
            LIST: {
              '1669': { VALUE: 'Planning', SORT: 10 },
              '1671': { VALUE: 'In progress', SORT: 20 },
              '1673': { VALUE: 'Testing', SORT: 30 },
              '1675': { VALUE: 'Done', SORT: 40 },
              '1677': { VALUE: 'On hold', SORT: 50 },
            },
            LIST_TEXT_VALUES: 'Archive',
            LIST_DEF: ['1671'],
            SETTINGS: {
              SHOW_ADD_FORM: 'Y',
              SHOW_EDIT_FORM: 'Y',
              ADD_READ_ONLY_FIELD: 'N',
              EDIT_READ_ONLY_FIELD: 'Y',
              SHOW_FIELD_PREVIEW: 'N',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Field updated successfully:', result)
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
      async function updateListField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
              FIELD_ID: 'PROPERTY_1151',
              FIELDS: {
                NAME: 'Task status',
                SORT: '50',
                IS_REQUIRED: 'N',
                MULTIPLE: 'N',
                TYPE: 'L',
                LIST: {
                  '1669': { VALUE: 'Planning', SORT: 10 },
                  '1671': { VALUE: 'In progress', SORT: 20 },
                  '1673': { VALUE: 'Testing', SORT: 30 },
                  '1675': { VALUE: 'Done', SORT: 40 },
                  '1677': { VALUE: 'On hold', SORT: 50 },
                },
                LIST_TEXT_VALUES: 'Archive',
                LIST_DEF: ['1671'],
                SETTINGS: {
                  SHOW_ADD_FORM: 'Y',
                  SHOW_EDIT_FORM: 'Y',
                  ADD_READ_ONLY_FIELD: 'N',
                  EDIT_READ_ONLY_FIELD: 'Y',
                  SHOW_FIELD_PREVIEW: 'N',
                },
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
          console.info('Field updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateListField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Статус задачи",
        "SORT": "50",
        "IS_REQUIRED": "N",
        "MULTIPLE": "N",
        "TYPE": "L",
        "LIST": {
            "1669": {
                "VALUE": "Планирование",
                "SORT": 10,
            },
            "1671": {
                "VALUE": "В активной работе",
                "SORT": 20,
            },
            "1673": {
                "VALUE": "Тестирование",
                "SORT": 30,
            },
            "1675": {
                "VALUE": "Завершен",
                "SORT": 40,
            },
            "1677": {
                "VALUE": "Отложен",
                "SORT": 50,
            },
        },
        "LIST_TEXT_VALUES": "Архив",
        "LIST_DEF": [
            "1671",
        ],
        "SETTINGS": {
            "SHOW_ADD_FORM": "Y",
            "SHOW_EDIT_FORM": "Y",
            "ADD_READ_ONLY_FIELD": "N",
            "EDIT_READ_ONLY_FIELD": "Y",
            "SHOW_FIELD_PREVIEW": "N",
        },
    }

    try:
        bitrix_response = client.lists.field.update(
            iblock_type_id="lists",
            iblock_id=123,
            field_id="PROPERTY_1151",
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
                'lists.field.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123',
                    'FIELD_ID' => 'PROPERTY_1151',
                    'FIELDS' => [
                        'NAME' => 'Статус задачи',
                        'SORT' => '50',
                        'IS_REQUIRED' => 'N',
                        'MULTIPLE' => 'N',
                        'TYPE' => 'L',
                        'LIST' => [
                            '1669' => ['VALUE' => 'Планирование', 'SORT' => 10],
                            '1671' => ['VALUE' => 'В активной работе', 'SORT' => 20],
                            '1673' => ['VALUE' => 'Тестирование', 'SORT' => 30],
                            '1675' => ['VALUE' => 'Завершен', 'SORT' => 40],
                            '1677' => ['VALUE' => 'Отложен', 'SORT' => 50]
                        ],
                        'LIST_TEXT_VALUES' => 'Архив',
                        'LIST_DEF' => ['1671'],
                        'SETTINGS' => [
                            'SHOW_ADD_FORM' => 'Y',
                            'SHOW_EDIT_FORM' => 'Y',
                            'ADD_READ_ONLY_FIELD' => 'N',
                            'EDIT_READ_ONLY_FIELD' => 'Y',
                            'SHOW_FIELD_PREVIEW' => 'N'
                        ]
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
        echo 'Error updating field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.update',
        {
            'IBLOCK_TYPE_ID': 'lists',
            'IBLOCK_ID': '123',
            'FIELD_ID': 'PROPERTY_1151',
            'FIELDS': {
                'NAME': 'Статус задачи',
                'SORT': '50',
                'IS_REQUIRED': 'N',
                'MULTIPLE': 'N',
                'TYPE': 'L', // Тип менять нельзя, используем тот, что есть
                'LIST': {
                    '1669': { 'VALUE': 'Планирование', 'SORT': 10 },
                    '1671': { 'VALUE': 'В активной работе', 'SORT': 20 },
                    '1673': { 'VALUE': 'Тестирование', 'SORT': 30 },
                    '1675': { 'VALUE': 'Завершен', 'SORT': 40 },
                    '1677': { 'VALUE': 'Отложен', 'SORT': 50 }
                },
                'LIST_TEXT_VALUES': 'Архив',
                'LIST_DEF': ['1671'], // Задаем новый вариант по умолчанию
                'SETTINGS': {
                    'SHOW_ADD_FORM': 'Y',
                    'SHOW_EDIT_FORM': 'Y',
                    'ADD_READ_ONLY_FIELD': 'N',
                    'EDIT_READ_ONLY_FIELD': 'Y',
                    'SHOW_FIELD_PREVIEW': 'N'
                }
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
        'lists.field.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123',
            'FIELD_ID' => 'PROPERTY_1151',
            'FIELDS' => [
                'NAME' => 'Статус задачи',
                'SORT' => '50',
                'IS_REQUIRED' => 'N',
                'MULTIPLE' => 'N',
                'TYPE' => 'L',
                'LIST' => [
                    '1669' => ['VALUE' => 'Планирование', 'SORT' => 10],
                    '1671' => ['VALUE' => 'В активной работе', 'SORT' => 20],
                    '1673' => ['VALUE' => 'Тестирование', 'SORT' => 30],
                    '1675' => ['VALUE' => 'Завершен', 'SORT' => 40],
                    '1677' => ['VALUE' => 'Отложен', 'SORT' => 50]
                ],
                'LIST_TEXT_VALUES' => 'Архив',
                'LIST_DEF' => ['1671'],
                'SETTINGS' => [
                    'SHOW_ADD_FORM' => 'Y',
                    'SHOW_EDIT_FORM' => 'Y',
                    'ADD_READ_ONLY_FIELD' => 'N',
                    'EDIT_READ_ONLY_FIELD' => 'Y',
                    'SHOW_FIELD_PREVIEW' => 'N'
                ]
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
    res, err := client.Core().Call(ctx, "lists.field.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    	"FIELD_ID":       "PROPERTY_1151",
    	"FIELDS": b24.Params{
    		"NAME":        "Статус задачи",
    		"SORT":        "50",
    		"IS_REQUIRED": "N",
    		"MULTIPLE":    "N",
    		"TYPE":        "L",
    		"LIST": b24.Params{
    			"1669": b24.Params{
    				"VALUE": "Планирование",
    				"SORT":  10,
    			},
    			"1671": b24.Params{
    				"VALUE": "В активной работе",
    				"SORT":  20,
    			},
    			"1673": b24.Params{
    				"VALUE": "Тестирование",
    				"SORT":  30,
    			},
    			"1675": b24.Params{
    				"VALUE": "Завершен",
    				"SORT":  40,
    			},
    			"1677": b24.Params{
    				"VALUE": "Отложен",
    				"SORT":  50,
    			},
    		},
    		"LIST_TEXT_VALUES": "Архив",
    		"LIST_DEF":         []string{"1671"},
    		"SETTINGS": b24.Params{
    			"SHOW_ADD_FORM":        "Y",
    			"SHOW_EDIT_FORM":       "Y",
    			"ADD_READ_ONLY_FIELD":  "N",
    			"EDIT_READ_ONLY_FIELD": "Y",
    			"SHOW_FIELD_PREVIEW":   "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.field.update: %w", err)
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
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": "123",
        "FIELD_ID": "PROPERTY_1151",
        "FIELDS": {
            "NAME": "Статус задачи",
            "SORT": "50",
            "IS_REQUIRED": "N",
            "MULTIPLE": "N",
            "TYPE": "L",
            "LIST": {
                "1669": {"VALUE": "Планирование", "SORT": 10},
                "1671": {"VALUE": "В активной работе", "SORT": 20},
                "1673": {"VALUE": "Тестирование", "SORT": 30},
                "1675": {"VALUE": "Завершен", "SORT": 40},
                "1677": {"VALUE": "Отложен", "SORT": 50}
            },
            "LIST_TEXT_VALUES": "Архив",
            "LIST_DEF": ["1671"],
            "SETTINGS": {
                "SHOW_ADD_FORM": "Y",
                "SHOW_EDIT_FORM": "Y",
                "ADD_READ_ONLY_FIELD": "N",
                "EDIT_READ_ONLY_FIELD": "Y",
                "SHOW_FIELD_PREVIEW": "N"
            }
        }
    });
    let result: Value = client.call_json("lists.field.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1765371241,
        "finish": 1765371241.084551,
        "duration": 0.08455109596252441,
        "processing": 0,
        "date_start": "2025-12-09T16:54:01+03:00",
        "date_finish": "2025-12-09T16:54:01+03:00",
        "operating_reset_at": 1765371841,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если поле обновлено успешно ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_UPDATE_FIELD",
    "error_description":"Error update the field"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан параметр `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "FIELD_ID" is missing | Не передан параметр `FIELD_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | В `FIELDS` не передано поле `NAME` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "TYPE" is missing | В `FIELDS` не передано поле `TYPE` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права изменять список ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе, к которой относится список, выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_UPDATE_FIELD` | Field type can not be changed | `TYPE` не совпадает с типом поля. Тип поля изменить нельзя ||
|| `400` | `ERROR_UPDATE_FIELD` | Error update the field | Поле с указанным `FIELD_ID` не найдено в списке или поле не удалось сохранить ||
|| `400` | `150` | Поле с таким кодом уже существует | В списке уже есть другое поле с таким `CODE` ||
|| `400` | `ERROR_SAVE_FIELD` | The default value of the field "Срок" is required | Включена настройка `ADD_READ_ONLY_FIELD`, но не передано `DEFAULT_VALUE`, в `DEFAULT_VALUE` поля типа Дата или Дата/Время передана некорректная дата, `LINK_IBLOCK_ID` не передан или указывает на список другого типа либо для типа Привязка к разделам указан текущий список. В тексте ошибки — название поля ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./lists-field-add.md)
- [{#T}](./lists-field-get.md)
- [{#T}](./lists-field-delete.md)
- [{#T}](./lists-field-type-get.md)
