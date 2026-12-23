# Обновить универсальный список lists.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24, пользователь с правом управлять списками этого типа или с правом «Полный доступ» к списку

Метод `lists.update` изменяет настройки и подписи универсального списка и добавляет права доступа к нему.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Идентификатор типа инфоблока, к которому относится список.

Стандартные типы:
- `lists` — универсальные списки
- `bitrix_processes` — процессы
- `lists_socnet` — списки рабочих групп и проектов

Тип должен совпадать с типом списка. В коробочной версии можно указать произвольный существующий тип инфоблоков, тогда доступ определяется правами пользователя на инфоблок.

Тип списка можно получить методом [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Идентификатор списка. Обязателен, если не передан `IBLOCK_CODE`.

Идентификатор можно получить из результата метода [lists.add](./lists-add.md) или методом [lists.get](./lists-get.md) ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Символьный код списка. Обязателен, если не передан `IBLOCK_ID`. Изменить код методом нельзя.

Код можно получить методом [lists.get](./lists-get.md).

Если переданы оба параметра, они должны относиться к одному списку ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор рабочей группы или проекта, к которой относится список типа `lists_socnet`. Перенести список в другую группу нельзя: если передать другую группу, метод вернет ошибку доступа.

Для типов `lists` и `bitrix_processes` не передавайте параметр.

Идентификатор можно получить с помощью методов [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md) и [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|| **FIELDS**
[`object`](../../data-types.md) | Объект с полями списка, которые нужно изменить. Непереданные поля сохраняют текущие значения [(подробное описание)](#parametr-fields) ||
|| **MESSAGES**
[`object`](../../data-types.md) | Объект с подписями к элементам и разделам списка в формате `{"ключ": "подпись"}`. Непереданные подписи не меняются. Поддерживаемые ключи:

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

Метод добавляет переданные права к текущим. Изменить или удалить уже назначенные права нельзя. Нестроковые значения, например `{"U1": ["X"]}`, метод пропускает без ошибки.

Если параметр не передан, метод добавляет право `X` пользователю, который вызвал метод ||
|#

### Параметр FIELDS {#parametr-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME**
[`string`](../../data-types.md) | Название списка. Пустая строка не допускается ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание списка ||
|| **SORT**
[`integer`](../../data-types.md) | Индекс сортировки списка ||
|| **ACTIVE**
[`string`](../../data-types.md) | Активность списка. Возможные значения:
- `Y` — активен
- `N` — неактивен, метод [lists.get](./lists-get.md) перестает возвращать список ||
|| **PICTURE**
[`array`](../../data-types.md) | Картинка списка в формате `["имя файла с расширением", "содержимое в Base64"]`, например `["logo.png", "iVBORw0KGgo..."]`. Подробнее о формате — в статье [Как загрузить файлы](../../files/how-to-upload-files.md#array).

Объект вида `{"fileData": [...]}` метод не принимает: картинка не меняется, ошибки нет ||
|| **BIZPROC**
[`string`](../../data-types.md) | Включение бизнес-процессов для элементов списка. Возможные значения:
- `Y` — да
- `N` — нет ||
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
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253,"FIELDS":{"NAME":"Договоры с контрагентами","DESCRIPTION":"Реестр договоров с поставщиками и покупателями","SORT":600,"BIZPROC":"N"},"MESSAGES":{"ELEMENTS_NAME":"Договоры","ELEMENT_NAME":"Договор","ELEMENT_ADD":"Создать договор","ELEMENT_EDIT":"Редактировать договор","ELEMENT_DELETE":"Удалить договор","SECTIONS_NAME":"Категории","SECTION_ADD":"Добавить категорию","SECTION_EDIT":"Редактировать категорию","SECTION_DELETE":"Удалить категорию"},"RIGHTS":{"D15":"W"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253,"FIELDS":{"NAME":"Договоры с контрагентами","DESCRIPTION":"Реестр договоров с поставщиками и покупателями","SORT":600,"BIZPROC":"N"},"MESSAGES":{"ELEMENTS_NAME":"Договоры","ELEMENT_NAME":"Договор","ELEMENT_ADD":"Создать договор","ELEMENT_EDIT":"Редактировать договор","ELEMENT_DELETE":"Удалить договор","SECTIONS_NAME":"Категории","SECTION_ADD":"Добавить категорию","SECTION_EDIT":"Редактировать категорию","SECTION_DELETE":"Удалить категорию"},"RIGHTS":{"D15":"W"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.update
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
        method: 'lists.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 253,
          FIELDS: {
            NAME: 'Договоры с контрагентами',
            DESCRIPTION: 'Реестр договоров с поставщиками и покупателями',
            SORT: 600,
            BIZPROC: 'N',
          },
          MESSAGES: {
            ELEMENTS_NAME: 'Договоры',
            ELEMENT_NAME: 'Договор',
            ELEMENT_ADD: 'Создать договор',
            ELEMENT_EDIT: 'Редактировать договор',
            ELEMENT_DELETE: 'Удалить договор',
            SECTIONS_NAME: 'Категории',
            SECTION_ADD: 'Добавить категорию',
            SECTION_EDIT: 'Редактировать категорию',
            SECTION_DELETE: 'Удалить категорию',
          },
          RIGHTS: {
            'D15': 'W',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('List updated successfully:', result)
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
      async function updateList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 253,
              FIELDS: {
                NAME: 'Договоры с контрагентами',
                DESCRIPTION: 'Реестр договоров с поставщиками и покупателями',
                SORT: 600,
                BIZPROC: 'N',
              },
              MESSAGES: {
                ELEMENTS_NAME: 'Договоры',
                ELEMENT_NAME: 'Договор',
                ELEMENT_ADD: 'Создать договор',
                ELEMENT_EDIT: 'Редактировать договор',
                ELEMENT_DELETE: 'Удалить договор',
                SECTIONS_NAME: 'Категории',
                SECTION_ADD: 'Добавить категорию',
                SECTION_EDIT: 'Редактировать категорию',
                SECTION_DELETE: 'Удалить категорию',
              },
              RIGHTS: {
                'D15': 'W',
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
          console.info('List updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Договоры с контрагентами",
        "DESCRIPTION": "Реестр договоров с поставщиками и покупателями",
        "SORT": 600,
        "BIZPROC": "N",
    }
    messages = {
        "ELEMENTS_NAME": "Договоры",
        "ELEMENT_NAME": "Договор",
        "ELEMENT_ADD": "Создать договор",
        "ELEMENT_EDIT": "Редактировать договор",
        "ELEMENT_DELETE": "Удалить договор",
        "SECTIONS_NAME": "Категории",
        "SECTION_ADD": "Добавить категорию",
        "SECTION_EDIT": "Редактировать категорию",
        "SECTION_DELETE": "Удалить категорию",
    }
    rights = {
        "D15": "W",
    }

    try:
        bitrix_response = client.lists.update(
            iblock_type_id="lists",
            iblock_id=253,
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
                'lists.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 253,
                    'FIELDS' => [
                        'NAME' => 'Договоры с контрагентами',
                        'DESCRIPTION' => 'Реестр договоров с поставщиками и покупателями',
                        'SORT' => 600,
                        'BIZPROC' => 'N'
                    ],
                    'MESSAGES' => [
                        'ELEMENTS_NAME' => 'Договоры',
                        'ELEMENT_NAME' => 'Договор',
                        'ELEMENT_ADD' => 'Создать договор',
                        'ELEMENT_EDIT' => 'Редактировать договор',
                        'ELEMENT_DELETE' => 'Удалить договор',
                        'SECTIONS_NAME' => 'Категории',
                        'SECTION_ADD' => 'Добавить категорию',
                        'SECTION_EDIT' => 'Редактировать категорию',
                        'SECTION_DELETE' => 'Удалить категорию'
                    ],
                    'RIGHTS' => [
                        'D15' => 'W'
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
    'lists.update',
    {
       IBLOCK_TYPE_ID: 'lists',
       IBLOCK_ID: 253,
       FIELDS: {
         NAME: 'Договоры с контрагентами',
         DESCRIPTION: 'Реестр договоров с поставщиками и покупателями',
         SORT: 600,
         BIZPROC: 'N' 
       },
       MESSAGES: {
         ELEMENTS_NAME: 'Договоры',
         ELEMENT_NAME: 'Договор',
         ELEMENT_ADD: 'Создать договор',
         ELEMENT_EDIT: 'Редактировать договор',
         ELEMENT_DELETE: 'Удалить договор',
         SECTIONS_NAME: 'Категории',
         SECTION_ADD: 'Добавить категорию',
         SECTION_EDIT: 'Редактировать категорию',
         SECTION_DELETE: 'Удалить категорию'
       },
       RIGHTS: {
         'D15': 'W',    // сотрудники отдела с ID=15 — изменение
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
        'lists.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 253,
            'FIELDS' => [
                'NAME' => 'Договоры с контрагентами',
                'DESCRIPTION' => 'Реестр договоров с поставщиками и покупателями',
                'SORT' => 600,
                'BIZPROC' => 'N'
            ],
            'MESSAGES' => [
                'ELEMENTS_NAME' => 'Договоры',
                'ELEMENT_NAME' => 'Договор',
                'ELEMENT_ADD' => 'Создать договор',
                'ELEMENT_EDIT' => 'Редактировать договор',
                'ELEMENT_DELETE' => 'Удалить договор',
                'SECTIONS_NAME' => 'Категории',
                'SECTION_ADD' => 'Добавить категорию',
                'SECTION_EDIT' => 'Редактировать категорию',
                'SECTION_DELETE' => 'Удалить категорию'
            ],
            'RIGHTS' => [
                'D15' => 'W'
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
    res, err := client.Core().Call(ctx, "lists.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      253,
    	"FIELDS": b24.Params{
    		"NAME":        "Договоры с контрагентами",
    		"DESCRIPTION": "Реестр договоров с поставщиками и покупателями",
    		"SORT":        600,
    		"BIZPROC":     "N",
    	},
    	"MESSAGES": b24.Params{
    		"ELEMENTS_NAME":  "Договоры",
    		"ELEMENT_NAME":   "Договор",
    		"ELEMENT_ADD":    "Создать договор",
    		"ELEMENT_EDIT":   "Редактировать договор",
    		"ELEMENT_DELETE": "Удалить договор",
    		"SECTIONS_NAME":  "Категории",
    		"SECTION_ADD":    "Добавить категорию",
    		"SECTION_EDIT":   "Редактировать категорию",
    		"SECTION_DELETE": "Удалить категорию",
    	},
    	"RIGHTS": b24.Params{
    		"D15": "W",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.update: %w", err)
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
        "IBLOCK_ID": 253,
        "FIELDS": {
            "NAME": "Договоры с контрагентами",
            "DESCRIPTION": "Реестр договоров с поставщиками и покупателями",
            "SORT": 600,
            "BIZPROC": "N"
        },
        "MESSAGES": {
            "ELEMENTS_NAME": "Договоры",
            "ELEMENT_NAME": "Договор",
            "ELEMENT_ADD": "Создать договор",
            "ELEMENT_EDIT": "Редактировать договор",
            "ELEMENT_DELETE": "Удалить договор",
            "SECTIONS_NAME": "Категории",
            "SECTION_ADD": "Добавить категорию",
            "SECTION_EDIT": "Редактировать категорию",
            "SECTION_DELETE": "Удалить категорию"
        },
        "RIGHTS": {"D15": "W"}
    });
    let result: Value = client.call_json("lists.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1796745459,
        "finish": 1796745459.559218,
        "duration": 0.5592179298400879,
        "processing": 0,
        "date_start": "2026-12-08T18:57:39+03:00",
        "date_finish": "2026-12-08T18:57:39+03:00",
        "operating_reset_at": 1796746059,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если список обновлен. Проверить новые значения можно методом [lists.get](./lists-get.md) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_IBLOCK_NOT_FOUND",
    "error_description": "Iblock not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Не передан ни `IBLOCK_ID`, ни `IBLOCK_CODE` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | Не передан `IBLOCK_TYPE_ID` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | Список с таким `IBLOCK_ID` или `IBLOCK_CODE` не найден или `IBLOCK_ID` и `IBLOCK_CODE` относятся к разным спискам ||
|| `400` | `0` | Неверный тип информационного блока. | Тип из `IBLOCK_TYPE_ID` не существует или не совпадает с типом списка либо `SOCNET_GROUP_ID` передан для списка не типа `lists_socnet` ||
|| `400` | `ERROR_UPDATE_IBLOCK` | Не введено название информационного блока.<br> | В `NAME` передана пустая строка. С этим кодом метод возвращает и другие ошибки проверки полей инфоблока ||
|| `400` | `ACCESS_DENIED` | Нет прав для просмотра и редактирования списка. | У пользователя нет права изменять список или в `SOCNET_GROUP_ID` передана не та группа, к которой относится список ||
|| `400` | `ACCESS_DENIED` | Функционал списков для этой группы отключен. | В группе из `SOCNET_GROUP_ID` выключен инструмент «Списки» ||
|| `400` | `ACCESS_DENIED` | Access denied | У пользователя нет права на просмотр списков группы, к которой относится список ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Универсальные списки или процессы недоступны на тарифе Битрикс24 ||
|| `400` | `0` | Internal error updating the list. Try updating again. | Ошибка базы данных при обновлении списка. Повторите запрос ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./lists-add.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
- [{#T}](../fields/lists-field-update.md)
