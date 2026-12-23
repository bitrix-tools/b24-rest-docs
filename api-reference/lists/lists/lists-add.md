# Создать универсальный список lists.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24 или пользователь с правом управлять списками этого типа, для списков группы — владелец группы

Метод `lists.add` создает универсальный список и возвращает его идентификатор.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока. Возможные значения:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки рабочих групп и проектов, нужен параметр `SOCNET_GROUP_ID` ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Символьный код нового списка. Код должен быть уникальным среди всех инфоблоков Битрикс24 любого типа, регистр букв при проверке не учитывается.

По коду список можно передавать в параметре `IBLOCK_CODE` других методов `lists.*` ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта. Обязателен для типа `lists_socnet`, в группе должен быть включен инструмент «Списки». Для типов `lists` и `bitrix_processes` не передавайте параметр, иначе метод вернет ошибку доступа.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|| **FIELDS***
[`object`](../../data-types.md) | Объект с полями списка. Обязательно поле `NAME` [(подробное описание)](#parametr-fields) ||
|| **MESSAGES**
[`object`](../../data-types.md) | Объект с подписями к элементам и разделам списка в формате `{"ключ": "подпись"}`. Подписи отображаются в интерфейсе списка. Поддерживаемые ключи:

- `ELEMENTS_NAME` — название элементов во множественном числе, например «Договоры»
- `ELEMENT_NAME` — название одного элемента, например «Договор»
- `ELEMENT_ADD` — подпись кнопки добавления элемента
- `ELEMENT_EDIT` — подпись действия изменения элемента
- `ELEMENT_DELETE` — подпись действия удаления элемента
- `SECTIONS_NAME` — название разделов во множественном числе
- `SECTION_NAME` — название одного раздела. Сейчас метод не сохраняет этот ключ
- `SECTION_ADD` — подпись кнопки добавления раздела
- `SECTION_EDIT` — подпись действия изменения раздела
- `SECTION_DELETE` — подпись действия удаления раздела

Другие ключи метод пропускает без ошибки ||
|| **RIGHTS**
[`object`](../../data-types.md) | Права доступа к списку в формате `{"код доступа": "буква права"}`.

```js
RIGHTS: {
    'U1': 'X', // Пользователю с ID=1 — полный доступ
    'D5': 'D'  // Сотрудникам отдела с ID=5 — запрет доступа
}
```

Коды доступа:
- `U{ID}` — пользователь
- `G2` — все пользователи
- `D{ID}` — сотрудники отдела
- `DR{ID}` — сотрудники отдела и подотделов

Получить идентификатор пользователя можно с помощью метода [user.get](../../user/user-get.md), идентификатор отдела — методом [department.get](../../departments/department-get.md).

Буквы прав:
- `D` — нет доступа
- `R` — чтение
- `E` — добавление
- `S` — просмотр в панели
- `T` — добавление в панели
- `U` — изменение с ограничениями
- `W` — изменение
- `X` — полный доступ

Значения прав должны быть строками. Нестроковые значения, например `{"U1": ["X"]}`, метод пропускает без ошибки.

По умолчанию, если параметр не передан или в нем не осталось ни одного строкового права, пользователь, который вызвал метод, получает право `X` ||
|#

### Параметр FIELDS {#parametr-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME***
[`string`](../../data-types.md) | Название списка. Пустая строка не допускается ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание списка. По умолчанию — пустая строка ||
|| **SORT**
[`integer`](../../data-types.md) | Индекс сортировки списка. По умолчанию — `500` ||
|| **ACTIVE**
[`string`](../../data-types.md) | Активность списка. Возможные значения:
- `Y` — активен
- `N` — неактивен, метод [lists.get](./lists-get.md) не возвращает такой список

По умолчанию — `Y` ||
|| **PICTURE**
[`array`](../../data-types.md) | Картинка списка в формате `["имя файла с расширением", "содержимое в Base64"]`, например `["logo.png", "iVBORw0KGgo..."]`. Подробнее о формате — в статье [Как загрузить файлы](../../files/how-to-upload-files.md#array).

Объект вида `{"fileData": [...]}` метод не принимает: картинка не сохраняется, ошибки нет ||
|| **BIZPROC**
[`string`](../../data-types.md) | Включение бизнес-процессов для элементов списка. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию — `N` ||
|#

Другие поля в `FIELDS` метод пропускает без ошибки. Названия параметров и ключей метод принимает в любом регистре.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_CODE":"contracts","FIELDS":{"NAME":"Договоры","DESCRIPTION":"Реестр договоров с контрагентами","SORT":300,"BIZPROC":"Y"},"MESSAGES":{"ELEMENTS_NAME":"Договоры","ELEMENT_NAME":"Договор","ELEMENT_ADD":"Добавить договор","ELEMENT_EDIT":"Изменить договор","ELEMENT_DELETE":"Удалить договор","SECTIONS_NAME":"Разделы","SECTION_ADD":"Добавить раздел","SECTION_EDIT":"Изменить раздел","SECTION_DELETE":"Удалить раздел"},"RIGHTS":{"U1271":"X"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_CODE":"contracts","FIELDS":{"NAME":"Договоры","DESCRIPTION":"Реестр договоров с контрагентами","SORT":300,"BIZPROC":"Y"},"MESSAGES":{"ELEMENTS_NAME":"Договоры","ELEMENT_NAME":"Договор","ELEMENT_ADD":"Добавить договор","ELEMENT_EDIT":"Изменить договор","ELEMENT_DELETE":"Удалить договор","SECTIONS_NAME":"Разделы","SECTION_ADD":"Добавить раздел","SECTION_EDIT":"Изменить раздел","SECTION_DELETE":"Удалить раздел"},"RIGHTS":{"U1271":"X"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.add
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
        method: 'lists.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_CODE: 'contracts',
          FIELDS: {
            NAME: 'Договоры',
            DESCRIPTION: 'Реестр договоров с контрагентами',
            SORT: 300,
            BIZPROC: 'Y',
          },
          MESSAGES: {
            ELEMENTS_NAME: 'Договоры',
            ELEMENT_NAME: 'Договор',
            ELEMENT_ADD: 'Добавить договор',
            ELEMENT_EDIT: 'Изменить договор',
            ELEMENT_DELETE: 'Удалить договор',
            SECTIONS_NAME: 'Разделы',
            SECTION_ADD: 'Добавить раздел',
            SECTION_EDIT: 'Изменить раздел',
            SECTION_DELETE: 'Удалить раздел',
          },
          RIGHTS: {
            'U1271': 'X',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created list with ID:', result)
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
      async function addList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_CODE: 'contracts',
              FIELDS: {
                NAME: 'Договоры',
                DESCRIPTION: 'Реестр договоров с контрагентами',
                SORT: 300,
                BIZPROC: 'Y',
              },
              MESSAGES: {
                ELEMENTS_NAME: 'Договоры',
                ELEMENT_NAME: 'Договор',
                ELEMENT_ADD: 'Добавить договор',
                ELEMENT_EDIT: 'Изменить договор',
                ELEMENT_DELETE: 'Удалить договор',
                SECTIONS_NAME: 'Разделы',
                SECTION_ADD: 'Добавить раздел',
                SECTION_EDIT: 'Изменить раздел',
                SECTION_DELETE: 'Удалить раздел',
              },
              RIGHTS: {
                'U1271': 'X',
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
          console.info('Created list with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Договоры",
        "DESCRIPTION": "Реестр договоров с контрагентами",
        "SORT": 300,
        "BIZPROC": "Y",
    }
    messages = {
        "ELEMENTS_NAME": "Договоры",
        "ELEMENT_NAME": "Договор",
        "ELEMENT_ADD": "Добавить договор",
        "ELEMENT_EDIT": "Изменить договор",
        "ELEMENT_DELETE": "Удалить договор",
        "SECTIONS_NAME": "Разделы",
        "SECTION_ADD": "Добавить раздел",
        "SECTION_EDIT": "Изменить раздел",
        "SECTION_DELETE": "Удалить раздел",
    }
    rights = {
        "U1271": "X",
    }

    try:
        bitrix_response = client.lists.add(
            iblock_type_id="lists",
            iblock_code="contracts",
            fields=fields,
            messages=messages,
            rights=rights,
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
                'lists.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_CODE' => 'contracts',
                    'FIELDS' => [
                        'NAME' => 'Договоры',
                        'DESCRIPTION' => 'Реестр договоров с контрагентами',
                        'SORT' => 300,
                        'BIZPROC' => 'Y'
                    ],
                    'MESSAGES' => [
                        'ELEMENTS_NAME' => 'Договоры',
                        'ELEMENT_NAME' => 'Договор',
                        'ELEMENT_ADD' => 'Добавить договор',
                        'ELEMENT_EDIT' => 'Изменить договор',
                        'ELEMENT_DELETE' => 'Удалить договор',
                        'SECTIONS_NAME' => 'Разделы',
                        'SECTION_ADD' => 'Добавить раздел',
                        'SECTION_EDIT' => 'Изменить раздел',
                        'SECTION_DELETE' => 'Удалить раздел'
                    ],
                    'RIGHTS' => [
                        'U1271' => 'X'
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'lists.add',
      {
         IBLOCK_TYPE_ID: 'lists',
         IBLOCK_CODE: 'contracts',
         FIELDS: {
           NAME: 'Договоры',
           DESCRIPTION: 'Реестр договоров с контрагентами',
           SORT: 300,
           BIZPROC: 'Y'
         },
         MESSAGES: {
           ELEMENTS_NAME: 'Договоры',
           ELEMENT_NAME: 'Договор',
           ELEMENT_ADD: 'Добавить договор',
           ELEMENT_EDIT: 'Изменить договор',
           ELEMENT_DELETE: 'Удалить договор',
           SECTIONS_NAME: 'Разделы',
           SECTION_ADD: 'Добавить раздел',
           SECTION_EDIT: 'Изменить раздел',
           SECTION_DELETE: 'Удалить раздел'
         },
         RIGHTS: {
           'U1271': 'X',     // пользователь с ID=1271 — полный доступ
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
        'lists.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_CODE' => 'contracts',
            'FIELDS' => [
                'NAME' => 'Договоры',
                'DESCRIPTION' => 'Реестр договоров с контрагентами',
                'SORT' => 300,
                'BIZPROC' => 'Y'
            ],
            'MESSAGES' => [
                'ELEMENTS_NAME' => 'Договоры',
                'ELEMENT_NAME' => 'Договор',
                'ELEMENT_ADD' => 'Добавить договор',
                'ELEMENT_EDIT' => 'Изменить договор',
                'ELEMENT_DELETE' => 'Удалить договор',
                'SECTIONS_NAME' => 'Разделы',
                'SECTION_ADD' => 'Добавить раздел',
                'SECTION_EDIT' => 'Изменить раздел',
                'SECTION_DELETE' => 'Удалить раздел'
            ],
            'RIGHTS' => [
                'U1271' => 'X'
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
    res, err := client.Core().Call(ctx, "lists.add", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_CODE":    "contracts",
    	"FIELDS": b24.Params{
    		"NAME":        "Договоры",
    		"DESCRIPTION": "Реестр договоров с контрагентами",
    		"SORT":        300,
    		"BIZPROC":     "Y",
    	},
    	"MESSAGES": b24.Params{
    		"ELEMENTS_NAME":  "Договоры",
    		"ELEMENT_NAME":   "Договор",
    		"ELEMENT_ADD":    "Добавить договор",
    		"ELEMENT_EDIT":   "Изменить договор",
    		"ELEMENT_DELETE": "Удалить договор",
    		"SECTIONS_NAME":  "Разделы",
    		"SECTION_ADD":    "Добавить раздел",
    		"SECTION_EDIT":   "Изменить раздел",
    		"SECTION_DELETE": "Удалить раздел",
    	},
    	"RIGHTS": b24.Params{
    		"U1271": "X",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.add: %w", err)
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
        "IBLOCK_CODE": "contracts",
        "FIELDS": {
            "NAME": "Договоры",
            "DESCRIPTION": "Реестр договоров с контрагентами",
            "SORT": 300,
            "BIZPROC": "Y"
        },
        "MESSAGES": {
            "ELEMENTS_NAME": "Договоры",
            "ELEMENT_NAME": "Договор",
            "ELEMENT_ADD": "Добавить договор",
            "ELEMENT_EDIT": "Изменить договор",
            "ELEMENT_DELETE": "Удалить договор",
            "SECTIONS_NAME": "Разделы",
            "SECTION_ADD": "Добавить раздел",
            "SECTION_EDIT": "Изменить раздел",
            "SECTION_DELETE": "Удалить раздел"
        },
        "RIGHTS": {"U1271": "X"}
    });
    let result: Value = client.call_json("lists.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 253,
    "time": {
        "start": 1796745415,
        "finish": 1796745415.094989,
        "duration": 0.09498906135559082,
        "processing": 0,
        "date_start": "2026-12-08T18:56:55+03:00",
        "date_finish": "2026-12-08T18:56:55+03:00",
        "operating_reset_at": 1796746015,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного списка. Передавайте его в параметре `IBLOCK_ID` методов `lists.*` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_IBLOCK_ALREADY_EXISTS",
    "error_description": "Iblock already exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | Не передано поле `NAME` в `FIELDS`. Если не переданы и `IBLOCK_CODE`, и `NAME`, метод сообщает только об отсутствии `NAME` ||
|| `400` | `ERROR_IBLOCK_ALREADY_EXISTS` | Iblock already exists | Инфоблок с таким `IBLOCK_CODE` уже существует. Проверка идет по всем типам инфоблоков без учета регистра ||
|| `400` | `ERROR_ADD_IBLOCK` | Не введено название информационного блока.<br> | В `NAME` передана пустая строка. С этим кодом метод возвращает и другие ошибки проверки полей инфоблока ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | Возможные причины:
- не передан `IBLOCK_TYPE_ID` или передан тип, который не зарегистрирован в модуле «Универсальные списки»
- для типа `lists_socnet` не передан `SOCNET_GROUP_ID`, в группе выключен инструмент «Списки» или пользователь не владелец группы
- `SOCNET_GROUP_ID` передан для типа `lists` или `bitrix_processes`
- у пользователя нет права управлять списками этого типа ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы из `SOCNET_GROUP_ID` ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `0` | Internal error adding list. Try adding again. | Ошибка базы данных при создании списка. Повторите запрос ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-update.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
- [{#T}](../fields/lists-field-add.md)
- [{#T}](../sections/lists-section-add.md)
- [{#T}](../elements/lists-element-add.md)
