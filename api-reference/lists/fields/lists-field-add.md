# Создать поле универсального списка lists.field.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Полный доступ» для нужного списка

Метод `lists.field.add` создает поле списка.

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
|#

{% note info "" %}

Список доступных типов полей для универсального списка можно узнать с помощью метода [lists.field.type.get](./lists-field-type-get.md)

{% endnote %}

### Параметр FIELDS {#parametr-fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../../data-types.md) | Название поля ||
|| **TYPE***
[`string`](../../data-types.md) | Тип поля. После создания тип поля изменить будет нельзя.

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
  
Значения в полях Дата создания, Дата изменения, Кем создан и Кем изменен заполняются автоматически

{% note info "" %}

Системные поля не добавляются в новый список по умолчанию. Чтобы они отображались в интерфейсе списка, их также необходимо явно создать

{% endnote %}
||
|| **IS_REQUIRED**
[`string`](../../data-types.md) | Флаг обязательности поля. Возможные значения:
- `Y` — да
- `N` — нет
  
По умолчанию — `N` ||
|| **MULTIPLE**
[`string`](../../data-types.md) | Флаг множественности поля. Возможные значения:
- `Y` — да
- `N` — нет  

По умолчанию — `N`.

Системные поля и поле типа Привязка к Яндекс.Карте не могут быть множественными ||
|| **SORT**
[`integer`](../../data-types.md) | Сортировка.

Если не передать, поле встает первым в списке полей, а позиции всех полей пересчитываются с шагом 10 ||
|| **DEFAULT_VALUE** | Значение по умолчанию. Если включена настройка `ADD_READ_ONLY_FIELD` в `SETTINGS`, параметр становится обязательным.

Для полей типа Дата и Дата/Время передавайте дату в формате портала. Если дата некорректна, метод вернет ошибку `ERROR_SAVE_FIELD` ||
|| **LIST**
[`array`](../../data-types.md) | Значения для поля типа Список. Массив в формате `{'ID': { 'VALUE': 'Value_1', 'SORT': 10, 'DEF': 'N' }}`, где `'ID'` — временный идентификатор, `VALUE` — отображаемый текст, `SORT` — порядок сортировки, `DEF` — признак значения по умолчанию.

Временные идентификаторы передавайте строками, например `n0`, `n1`. Если передать малые числовые ключи, например `1`, `2`, `3`, часть значений не сохранится.

После создания поля система заменит временные идентификаторы на постоянные ||
|| **LIST_TEXT_VALUES**
[`string`](../../data-types.md) | Альтернативный способ задания значений для поля типа Список. Строка, где значения разделены символом переноса `\n`

{% note info "" %}

При создании поля типа Список можно использовать либо `LIST`, либо `LIST_TEXT_VALUES`, либо оба параметра вместе. В этом случае значения из строки добавятся к тем, что уже есть в массиве

{% endnote %} ||
|| **LIST_DEF**
[`array`](../../data-types.md) | Значения по умолчанию для поля типа Список. Массив временных идентификаторов из `LIST`, например `["10"]`.

Учитываются только идентификаторы — целые положительные числа, которые есть среди ключей `LIST`. Если `LIST_DEF` передан, признак `DEF` из `LIST` не учитывается: значениям, которых нет в `LIST_DEF`, система ставит `DEF` = `N`. Если ключи `LIST` строковые, например `n0`, задавайте значение по умолчанию через `DEF` в `LIST` ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код поля. Обязателен для пользовательских полей: без него метод вернет ошибку `Please fill the code fields`, но поле при этом будет создано. Перед повторным вызовом проверьте поля списка методом [lists.field.get](./lists-field-get.md). Для системных полей не используется.

Код должен быть уникальным в списке, может состоять только из латинских букв, цифр и знака подчеркивания и не может начинаться с цифры ||
|| **SETTINGS**
[`array`](../../data-types.md) | Настройки отображения и поведения.

Поддерживаются значения:
- `SHOW_ADD_FORM` — показывать в форме добавления
- `SHOW_EDIT_FORM` — показывать в форме редактирования
- `ADD_READ_ONLY_FIELD` — только для чтения (форма добавления)
- `EDIT_READ_ONLY_FIELD` — только для чтения (форма редактирования)
- `SHOW_FIELD_PREVIEW` — показать поле при формировании ссылки на элемент списка
  
Для включения настройки используйте `Y`, для выключения — `N`.

По умолчанию: `SHOW_ADD_FORM` — `Y`, `SHOW_EDIT_FORM` — `Y`, `ADD_READ_ONLY_FIELD` — `N`, `EDIT_READ_ONLY_FIELD` — `N`, `SHOW_FIELD_PREVIEW` — `N` ||
|| **USER_TYPE_SETTINGS**
[`array`](../../data-types.md) | Настройки поля типа Привязка к элементам CRM `S:ECrm` в формате `{'VISIBLE': 'N', 'LEAD': 'N', 'CONTACT': 'Y', 'COMPANY': 'N', 'DEAL': 'N', 'DYNAMIC_174': 'Y'}`, где `VISIBLE` — видимость в карточке CRM, `LEAD` — лид, `CONTACT` — контакт, `COMPANY` — компания, `DEAL` — сделка, `SMART_INVOICE` — счет, `DYNAMIC_<entityTypeId>` — смарт-процесс с указанным идентификатором типа. Чтобы разрешить привязку к объекту, передайте `Y`. Ключи, которые не переданы, получают значение `N`.

Для полей других типов настройки через REST не применяются ||
|| **ROW_COUNT**
[`integer`](../../data-types.md) | Высота поля.

По умолчанию — `1` ||
|| **COL_COUNT**
[`integer`](../../data-types.md) | Ширина поля.

По умолчанию — `30` ||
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
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELDS":{"NAME":"Проект","IS_REQUIRED":"Y","MULTIPLE":"N","TYPE":"L","SORT":"10","CODE":"PROJECT","LIST":{"10":{"VALUE":"Планирование","SORT":10,"DEF":"Y"},"20":{"VALUE":"В разработке","SORT":20,"DEF":"N"}},"LIST_TEXT_VALUES":"Тестирование\nЗавершен\nОтложен","SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"N","SHOW_FIELD_PREVIEW":"N"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELDS":{"NAME":"Проект","IS_REQUIRED":"Y","MULTIPLE":"N","TYPE":"L","SORT":"10","CODE":"PROJECT","LIST":{"10":{"VALUE":"Планирование","SORT":10,"DEF":"Y"},"20":{"VALUE":"В разработке","SORT":20,"DEF":"N"}},"LIST_TEXT_VALUES":"Тестирование\nЗавершен\nОтложен","SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"N","SHOW_FIELD_PREVIEW":"N"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string>({
        method: 'lists.field.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
          FIELDS: {
            NAME: 'Project',
            IS_REQUIRED: 'Y',
            MULTIPLE: 'N',
            TYPE: 'L',
            SORT: '10',
            CODE: 'PROJECT',
            LIST: {
              '10': { VALUE: 'Planning', SORT: 10, DEF: 'Y' },
              '20': { VALUE: 'In progress', SORT: 20, DEF: 'N' },
            },
            LIST_TEXT_VALUES: 'Testing\nCompleted\nPostponed',
            SETTINGS: {
              SHOW_ADD_FORM: 'Y',
              SHOW_EDIT_FORM: 'Y',
              ADD_READ_ONLY_FIELD: 'N',
              EDIT_READ_ONLY_FIELD: 'N',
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
        console.info('Created field ID:', result)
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
      async function addListField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
              FIELDS: {
                NAME: 'Project',
                IS_REQUIRED: 'Y',
                MULTIPLE: 'N',
                TYPE: 'L',
                SORT: '10',
                CODE: 'PROJECT',
                LIST: {
                  '10': { VALUE: 'Planning', SORT: 10, DEF: 'Y' },
                  '20': { VALUE: 'In progress', SORT: 20, DEF: 'N' },
                },
                LIST_TEXT_VALUES: 'Testing\nCompleted\nPostponed',
                SETTINGS: {
                  SHOW_ADD_FORM: 'Y',
                  SHOW_EDIT_FORM: 'Y',
                  ADD_READ_ONLY_FIELD: 'N',
                  EDIT_READ_ONLY_FIELD: 'N',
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
          console.info('Created field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addListField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Проект",
        "IS_REQUIRED": "Y",
        "MULTIPLE": "N",
        "TYPE": "L",
        "SORT": "10",
        "CODE": "PROJECT",
        "LIST": {
            "10": {
                "VALUE": "Планирование",
                "SORT": 10,
                "DEF": "Y",
            },
            "20": {
                "VALUE": "В разработке",
                "SORT": 20,
                "DEF": "N",
            },
        },
        "LIST_TEXT_VALUES": "Тестирование\nЗавершен\nОтложен",
        "SETTINGS": {
            "SHOW_ADD_FORM": "Y",
            "SHOW_EDIT_FORM": "Y",
            "ADD_READ_ONLY_FIELD": "N",
            "EDIT_READ_ONLY_FIELD": "N",
            "SHOW_FIELD_PREVIEW": "N",
        },
    }

    try:
        bitrix_response = client.lists.field.add(
            iblock_type_id="lists",
            iblock_id=123,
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
                'lists.field.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123',
                    'FIELDS' => [
                        'NAME' => 'Проект',
                        'IS_REQUIRED' => 'Y',
                        'MULTIPLE' => 'N',
                        'TYPE' => 'L',
                        'SORT' => '10',
                        'CODE' => 'PROJECT',
                        'LIST' => [
                            '10' => ['VALUE' => 'Планирование', 'SORT' => 10, 'DEF' => 'Y'],
                            '20' => ['VALUE' => 'В разработке', 'SORT' => 20, 'DEF' => 'N']
                        ],
                        'LIST_TEXT_VALUES' => 'Тестирование\nЗавершен\nОтложен',
                        'SETTINGS' => [
                            'SHOW_ADD_FORM' => 'Y',
                            'SHOW_EDIT_FORM' => 'Y',
                            'ADD_READ_ONLY_FIELD' => 'N',
                            'EDIT_READ_ONLY_FIELD' => 'N',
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
        echo 'Error adding field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.add',
        {
            'IBLOCK_TYPE_ID': 'lists',
            'IBLOCK_ID': '123',
            'FIELDS': {
                'NAME': 'Проект',
                'IS_REQUIRED': 'Y',
                'MULTIPLE': 'N',
                'TYPE': 'L',
                'SORT': '10',
                'CODE': 'PROJECT',
                // Задаем основные значения с настройками
                'LIST': {
                    '10': { 'VALUE': 'Планирование', 'SORT': 10, 'DEF': 'Y' },
                    '20': { 'VALUE': 'В разработке', 'SORT': 20, 'DEF': 'N' }
                },
                // Добавляем еще значения простой строкой
                'LIST_TEXT_VALUES': 'Тестирование\nЗавершен\nОтложен',
                'SETTINGS': {
                    'SHOW_ADD_FORM': 'Y',
                    'SHOW_EDIT_FORM': 'Y',
                    'ADD_READ_ONLY_FIELD': 'N',
                    'EDIT_READ_ONLY_FIELD': 'N',
                    'SHOW_FIELD_PREVIEW': 'N'
                }
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
                // Итоговый список будет содержать 5 вариантов:
                // 1. Планирование (по умолчанию), 2. В разработке,
                // 3. Тестирование, 4. Завершен, 5. Отложен
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.field.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123',
            'FIELDS' => [
                'NAME' => 'Проект',
                'IS_REQUIRED' => 'Y',
                'MULTIPLE' => 'N',
                'TYPE' => 'L',
                'SORT' => '10',
                'CODE' => 'PROJECT',
                'LIST' => [
                    '10' => ['VALUE' => 'Планирование', 'SORT' => 10, 'DEF' => 'Y'],
                    '20' => ['VALUE' => 'В разработке', 'SORT' => 20, 'DEF' => 'N']
                ],
                'LIST_TEXT_VALUES' => 'Тестирование\nЗавершен\nОтложен',
                'SETTINGS' => [
                    'SHOW_ADD_FORM' => 'Y',
                    'SHOW_EDIT_FORM' => 'Y',
                    'ADD_READ_ONLY_FIELD' => 'N',
                    'EDIT_READ_ONLY_FIELD' => 'N',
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
    res, err := client.Core().Call(ctx, "lists.field.add", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    	"FIELDS": b24.Params{
    		"NAME":        "Проект",
    		"IS_REQUIRED": "Y",
    		"MULTIPLE":    "N",
    		"TYPE":        "L",
    		"SORT":        "10",
    		"CODE":        "PROJECT",
    		"LIST": b24.Params{
    			"10": b24.Params{
    				"VALUE": "Планирование",
    				"SORT":  10,
    				"DEF":   "Y",
    			},
    			"20": b24.Params{
    				"VALUE": "В разработке",
    				"SORT":  20,
    				"DEF":   "N",
    			},
    		},
    		"LIST_TEXT_VALUES": "Тестирование\nЗавершен\nОтложен",
    		"SETTINGS": b24.Params{
    			"SHOW_ADD_FORM":        "Y",
    			"SHOW_EDIT_FORM":       "Y",
    			"ADD_READ_ONLY_FIELD":  "N",
    			"EDIT_READ_ONLY_FIELD": "N",
    			"SHOW_FIELD_PREVIEW":   "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.field.add: %w", err)
    }

    var value string
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": "123",
        "FIELDS": {
            "NAME": "Проект",
            "IS_REQUIRED": "Y",
            "MULTIPLE": "N",
            "TYPE": "L",
            "SORT": "10",
            "CODE": "PROJECT",
            "LIST": {
                "10": {"VALUE": "Планирование", "SORT": 10, "DEF": "Y"},
                "20": {"VALUE": "В разработке", "SORT": 20, "DEF": "N"}
            },
            "LIST_TEXT_VALUES": "Тестирование\nЗавершен\nОтложен",
            "SETTINGS": {
                "SHOW_ADD_FORM": "Y",
                "SHOW_EDIT_FORM": "Y",
                "ADD_READ_ONLY_FIELD": "N",
                "EDIT_READ_ONLY_FIELD": "N",
                "SHOW_FIELD_PREVIEW": "N"
            }
        }
    });
    let result: Value = client.call_json("lists.field.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": "PROPERTY_1151",
    "time": {
        "start": 1765317940,
        "finish": 1765317940.172892,
        "duration": 0.17289209365844727,
        "processing": 0,
        "date_start": "2025-12-09T14:05:40+03:00",
        "date_finish": "2025-12-09T14:05:40+03:00",
        "operating_reset_at": 1765318540,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`string`](../../data-types.md) | Идентификатор созданного поля с приставкой `PROPERTY_`.

Если создается системное поле, возвращается его символьный код ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_SAVE_FIELD",
    "error_description":"Please fill the code fields"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан параметр `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | В `FIELDS` не передано поле `NAME` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "TYPE" is missing | В `FIELDS` не передано поле `TYPE` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с указанным `IBLOCK_ID` или `IBLOCK_CODE` не найден ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права изменять список ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе, к которой относится список, выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `ERROR_SAVE_FIELD` | Please fill the code fields | Для пользовательского поля не передан `CODE`. Поле при этом создается без кода ||
|| `400` | `ERROR_SAVE_FIELD` | Property already exists | В списке уже есть поле с таким `CODE` ||
|| `400` | `ERROR_ARGUMENT` | Код свойства не может начинаться с цифры.: ...<br>Код свойства может состоять только из латинских символов, цифр и знака подчеркивания.: ...<br> | `CODE` начинается с цифры или содержит недопустимые символы. Текст ошибки содержит все нарушенные правила, в конце каждого — HTML-тег `<br>` ||
|| `400` | `ERROR_SAVE_FIELD` | The default value of the field "Срок" is required | Включена настройка `ADD_READ_ONLY_FIELD`, но не передано `DEFAULT_VALUE`, в `DEFAULT_VALUE` поля типа Дата или Дата/Время передана некорректная дата, `LINK_IBLOCK_ID` не передан или указывает на список другого типа либо для типа Привязка к разделам указан текущий список. В тексте ошибки — название поля ||
|| `400` | `ERROR_SAVE_FIELD` | Error saving the field | Системное поле из `TYPE` уже есть в списке, передан неизвестный `TYPE` или поле не удалось сохранить ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./lists-field-update.md)
- [{#T}](./lists-field-get.md)
- [{#T}](./lists-field-delete.md)
- [{#T}](./lists-field-type-get.md)
