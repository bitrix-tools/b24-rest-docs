# Получить список пунктов чек-листа task.checklistitem.getlist

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь с правом доступа на чтение задачи или выше

Метод `task.checklistitem.getlist` получает список пунктов чек-листов в задаче.

Пункты всех чек-листов и уровней вложенности приходят одним плоским списком, без постраничной навигации: параметр `start` не учитывается, полей `next` и `total` в ответе нет. Чтобы восстановить дерево, группируйте пункты по `PARENT_ID`, приведя значение к числу.

## Параметры метода

{% note warning "" %}

Передавайте параметры в запросе в соответствии с порядком в таблице. Если нарушить порядок, запрос вернет ошибку.

{% endnote %}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TASKID***
[`integer`](../../data-types.md) | Идентификатор задачи.

Идентификатор можно получить при [создании задачи](../tasks-task-add.md) или методом [получения списка задач](../tasks-task-list.md) ||
|| **ORDER**
[`object`](../../data-types.md) | Объект для сортировки результата вида `{"поле": "значение сортировки", ... }`.

Сортировать можно по полям:
- `ID` — идентификатор пункта чек-листа
- `PARENT_ID` — идентификатор родительского пункта
- `CREATED_BY` — идентификатор автора пункта
- `TITLE` — текст пункта чек-листа
- `SORT_INDEX` — индекс сортировки
- `IS_COMPLETE` — статус выполнения пункта
- `IS_IMPORTANT` — отметка важности пункта
- `TOGGLED_BY` — идентификатор пользователя, который последний раз сменил статус пункта
- `TOGGLED_DATE` — дата и время изменения статуса пункта

Направление сортировки может принимать значения:
- `asc` или `ASC` — по возрастанию
- `desc` или `DESC` — по убыванию

Значение в смешанном регистре, например `Desc`, метод молча пропустит. Для `TOGGLED_DATE` используйте только нижний регистр: `ASC` и `DESC` вернут ошибку

Сортировка применяется ко всему списку, а не внутри каждого подсписка.

По умолчанию результат сортируется по `SORT_INDEX`, затем по `ID` в порядке возрастания ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TASKID":8017,"ORDER":{"IS_COMPLETE":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/task.checklistitem.getlist
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TASKID":8017,"ORDER":{"IS_COMPLETE":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/task.checklistitem.getlist
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ChecklistItem = {
      ID: string
      TASK_ID: string
      PARENT_ID: string | number
      CREATED_BY: string
      TITLE: string
      SORT_INDEX: string
      IS_COMPLETE: 'Y' | 'N'
      IS_IMPORTANT: 'Y' | 'N'
      TOGGLED_BY: string | null
      TOGGLED_DATE: ISODate | ''
      MEMBERS: Array<{
        ID: string
        TYPE: string
        NAME: string
        PERSONAL_PHOTO: string
        PERSONAL_GENDER: string
        IMAGE: string
        IS_COLLABER: boolean
      }>
      ATTACHMENTS: Record<string, {
        ATTACHMENT_ID: number
        NAME: string
        SIZE: string
        FILE_ID: string
        DOWNLOAD_URL: string
        VIEW_URL: string
      }> | []
    }

    try {
      // task.checklistitem.getlist returns all checklist items of the task in one response,
      // without pagination, so a plain call.make is enough and `start` is not needed.
      const response = await $b24.actions.v2.call.make<ChecklistItem[]>({
        method: 'task.checklistitem.getlist',
        params: {
          TASKID: 8017,
          ORDER: {
            IS_COMPLETE: 'ASC',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Checklist items count:', result.length, 'First item:', result[0]?.ID, result[0]?.TITLE)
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
      async function getChecklistItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // task.checklistitem.getlist returns all checklist items of the task in one response,
          // without pagination, so a plain call.make is enough and `start` is not needed.
          const response = await $b24.actions.v2.call.make({
            method: 'task.checklistitem.getlist',
            params: {
              TASKID: 8017,
              ORDER: {
                IS_COMPLETE: 'ASC',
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
          console.info('Checklist items count:', result.length, 'First item:', result[0]?.ID, result[0]?.TITLE)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getChecklistItems)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    order = {
        "IS_COMPLETE": "ASC",
    }

    try:
        bitrix_response = client.task.checklistitem.getlist(
            task_id=8017,
            order=order,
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
                'task.checklistitem.getlist',
                [
                    'TASKID' => 8017,
                    'ORDER' => [
                        'IS_COMPLETE' => 'ASC'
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
        echo 'Error fetching checklist items: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'task.checklistitem.getlist',
        {
            'TASKID': 8017,
            'ORDER': {
                'IS_COMPLETE': 'ASC'
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'task.checklistitem.getlist',
        [
            'TASKID' => 8017,
            'ORDER' => [
                'IS_COMPLETE' => 'ASC'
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
    res, err := client.Core().Call(ctx, "task.checklistitem.getlist", b24.Params{
    	"TASKID": 8017,
    	"ORDER": b24.Params{
    		"IS_COMPLETE": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("task.checklistitem.getlist: %w", err)
    }

    var items []struct {
    	ID        b24.ID `json:"ID"`
    	TaskID    b24.ID `json:"TASK_ID"`
    	ParentID  b24.ID `json:"PARENT_ID"`
    	CreatedBy string `json:"CREATED_BY"`
    	Title     string `json:"TITLE"`
    	SortIndex string `json:"SORT_INDEX"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.TaskID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"TASKID": 8017, "ORDER": {"IS_COMPLETE": "ASC"}});
    let result: Value = client.call_json("task.checklistitem.getlist", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "477",
            "TASK_ID": "8017",
            "PARENT_ID": "431",
            "CREATED_BY": "503",
            "TITLE": "Подготовить договор Светлана Иванова",
            "SORT_INDEX": "2",
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": "503",
            "TOGGLED_DATE": "2025-11-10T15:02:30+03:00",
            "MEMBERS": [
                {
                    "ID": "103",
                    "TYPE": "A",
                    "NAME": "Светлана Иванова",
                    "PERSONAL_PHOTO": "8644",
                    "PERSONAL_GENDER": "F",
                    "IMAGE": "https://mysite.ru/b17053/resize_cache/8644/c0120a8d7c10d63c83e32398d1ec4d9e/main/45f/45fff10d17d398a5583184c8350cd197/buh.jpg",
                    "IS_COLLABER": false
                }
            ],
            "ATTACHMENTS": {
                "1113": {
                    "ATTACHMENT_ID": 1113,
                    "NAME": "Инструкция.docx",
                    "SIZE": "115161",
                    "FILE_ID": "5065",
                    "DOWNLOAD_URL": "/bitrix/tools/disk/uf.php?attachedId=1113&action=download&ncc=1",
                    "VIEW_URL": "/bitrix/tools/disk/uf.php?attachedId=1113&action=show&ncc=1"
                },
                "1115": {
                    "ATTACHMENT_ID": 1115,
                    "NAME": "Список документов.xlsx",
                    "SIZE": "14675",
                    "FILE_ID": "5067",
                    "DOWNLOAD_URL": "/bitrix/tools/disk/uf.php?attachedId=1115&action=download&ncc=1",
                    "VIEW_URL": "/bitrix/tools/disk/uf.php?attachedId=1115&action=show&ncc=1"
                }
            }
        },
        {
            "ID": "431",
            "TASK_ID": "8017",
            "PARENT_ID": 0,
            "CREATED_BY": "503",
            "TITLE": "Чек-лист 1",
            "SORT_INDEX": "0",
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": null,
            "TOGGLED_DATE": "",
            "MEMBERS": [],
            "ATTACHMENTS": []
        },
        {
            "ID": "447",
            "TASK_ID": "8017",
            "PARENT_ID": "431",
            "CREATED_BY": "503",
            "TITLE": "Согласовать с клиентом детали",
            "SORT_INDEX": "1",
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": null,
            "TOGGLED_DATE": "",
            "MEMBERS": [],
            "ATTACHMENTS": []
        },
        {
            "ID": "469",
            "TASK_ID": "8017",
            "PARENT_ID": "447",
            "CREATED_BY": "503",
            "TITLE": "Согласовать с руководителем Андрей Карпов Андрей Сергеев",
            "SORT_INDEX": "2",
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": null,
            "TOGGLED_DATE": "",
            "MEMBERS": [
                {
                    "ID": "3",
                    "TYPE": "A",
                    "NAME": "Андрей Карпов",
                    "PERSONAL_PHOTO": "249",
                    "PERSONAL_GENDER": "M",
                    "IMAGE": "https://mysite.ru/b17053/resize_cache/249/c0120a8d7c10d63c83e32398d1ec4d9e/main/cd526b0644e7ff4d794ea41cb36bc423/odmin.png",
                    "IS_COLLABER": false
                },
                {
                    "ID": "11",
                    "TYPE": "U",
                    "NAME": "Андрей Сергеев",
                    "PERSONAL_PHOTO": "231",
                    "PERSONAL_GENDER": "",
                    "IMAGE": "https://mysite.ru/b17053/resize_cache/231/c0120a8d7c10d63c83e32398d1ec4d9e/main/026bf59e161a0bd50f401d3796800651/66b.jpg",
                    "IS_COLLABER": false
                }
            ],
            "ATTACHMENTS": []
        },
        {
            "ID": "471",
            "TASK_ID": "8017",
            "PARENT_ID": "447",
            "CREATED_BY": "503",
            "TITLE": "Подготовить решение",
            "SORT_INDEX": "1",
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": null,
            "TOGGLED_DATE": "",
            "MEMBERS": [],
            "ATTACHMENTS": []
        },
        {
            "ID": "491",
            "TASK_ID": "8017",
            "PARENT_ID": "431",
            "CREATED_BY": "503",
            "TITLE": "Подписать договор",
            "SORT_INDEX": "3",
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": null,
            "TOGGLED_DATE": "",
            "MEMBERS": [],
            "ATTACHMENTS": []
        },
        {
            "ID": "433",
            "TASK_ID": "8017",
            "PARENT_ID": "431",
            "CREATED_BY": "503",
            "TITLE": "Найти все документы по клиенту",
            "SORT_INDEX": "0",
            "IS_COMPLETE": "Y",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": "503",
            "TOGGLED_DATE": "2025-11-10T15:02:30+03:00",
            "MEMBERS": [],
            "ATTACHMENTS": []
        },
        {
            "ID": "485",
            "TASK_ID": "8017",
            "PARENT_ID": "447",
            "CREATED_BY": "503",
            "TITLE": "Договориться о встрече Андрей Сергеев",
            "SORT_INDEX": "0",
            "IS_COMPLETE": "Y",
            "IS_IMPORTANT": "N",
            "TOGGLED_BY": "503",
            "TOGGLED_DATE": "2025-11-10T15:02:33+03:00",
            "MEMBERS": [
                {
                    "ID": "11",
                    "TYPE": "U",
                    "NAME": "Андрей Сергеев",
                    "PERSONAL_PHOTO": "231",
                    "PERSONAL_GENDER": "",
                    "IMAGE": "https://mysite.ru/b17053/resize_cache/231/c0120a8d7c10d63c83e32398d1ec4d9e/main/026bf59e161a0bd50f401d3796800651/66b.jpg",
                    "IS_COLLABER": false
                }
            ],
            "ATTACHMENTS": []
        }
    ],
    "time": {
        "start": 1762780903,
        "finish": 1762780903.978847,
        "duration": 0.9788470268249512,
        "processing": 0,
        "date_start": "2025-11-10T16:21:43+03:00",
        "date_finish": "2025-11-10T16:21:43+03:00",
        "operating_reset_at": 1762781503,
        "operating": 0.3446669578552246
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Список объектов с [описанием полей пунктов чек-листа](#result-fields) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля объекта result {#result-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор пункта чек-листа ||
|| **TASK_ID**
[`string`](../../data-types.md) | Идентификатор задачи, к которой относится пункт ||
|| **PARENT_ID**
[`string`](../../data-types.md) | Идентификатор родительского пункта.

У корневого пункта возвращается число `0`, у остальных пунктов — строка ||
|| **CREATED_BY**
[`string`](../../data-types.md) | Идентификатор автора пункта ||
|| **TITLE**
[`string`](../../data-types.md) | Текст пункта чек-листа.

Если `PARENT_ID = 0`, поле содержит название чек-листа ||
|| **SORT_INDEX**
[`string`](../../data-types.md) | Индекс сортировки.

Чем меньше значение, тем выше пункт в списке или подсписке ||
|| **IS_COMPLETE**
[`string`](../../data-types.md) | Статус выполнения пункта. Возможные значения:
- `Y` — выполнен
- `N` — не выполнен ||
|| **IS_IMPORTANT**
[`string`](../../data-types.md) | Отметка важности пункта. Возможные значения:
- `Y` — важный
- `N` — обычный ||
|| **TOGGLED_BY**
[`string`](../../data-types.md) | Идентификатор пользователя, который последний раз сменил статус пункта.

Значение `null`, если статус пункта не меняли, в том числе у пункта, созданного сразу выполненным ||
|| **TOGGLED_DATE**
[`string`](../../data-types.md) | Дата и время изменения статуса пункта в формате `ISO 8601`.

Пустая строка, если статус пункта не меняли, в том числе у пункта, созданного сразу выполненным ||
|| **MEMBERS**
[`array`](../../data-types.md) | Список объектов с [описанием участников](#members) ||
|| **ATTACHMENTS**
[`object`](../../data-types.md) | Объект с [описанием прикрепленных файлов](#attachments).

Ключ — идентификатор прикрепления файла `ATTACHMENT_ID`. Если файлов нет, приходит пустой массив `[]`, а не объект ||
|#

#### Объект members {#members}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор пользователя ||
|| **TYPE**
[`string`](../../data-types.md) | Роль пользователя в пункте чек-листа. Возможные значения:
- `A` — соисполнитель
- `U` — наблюдатель ||
|| **NAME**
[`string`](../../data-types.md) | Имя пользователя ||
|| **PERSONAL_PHOTO**
[`string`](../../data-types.md) | Идентификатор файла аватара пользователя ||
|| **PERSONAL_GENDER**
[`string`](../../data-types.md) | Пол пользователя. Возможные значения:
- `M` — мужчина
- `F` — женщина

Пустая строка, если пол не указан в профиле ||
|| **IMAGE**
[`string`](../../data-types.md) | Ссылка на аватар пользователя ||
|| **IS_COLLABER**
[`boolean`](../../data-types.md) | Признак, что пользователь является внешним участником ||
|#

#### Объект attachments {#attachments}

#|
|| **Название**
`тип` | **Описание** ||
|| **ATTACHMENT_ID**
[`integer`](../../data-types.md) | Идентификатор прикрепления ||
|| **NAME**
[`string`](../../data-types.md) | Имя файла ||
|| **SIZE**
[`string`](../../data-types.md) | Размер файла в байтах ||
|| **FILE_ID**
[`string`](../../data-types.md) | Идентификатор файла на Диске ||
|| **DOWNLOAD_URL**
[`string`](../../data-types.md) | Ссылка для скачивания файла ||
|| **VIEW_URL**
[`string`](../../data-types.md) | Ссылка для просмотра файла в браузере ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"ERROR_CORE",
    "error_description":"TASKS_ERROR_EXCEPTION_#8; Action failed; 8/TE/ACTION_FAILED_TO_BE_PROCESSED<br>"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение**  ||
|| `ERROR_CORE` | TASKS_ERROR_EXCEPTION_#8; Action failed; 8/TE/ACTION_FAILED_TO_BE_PROCESSED<br> | Возможные причины:
- задачи с указанным `TASKID` нет
- у пользователя нет доступа к задаче
- в `ORDER` указано направление сортировки, отличное от `asc` и `desc` ||
|| `ERROR_CORE` | TASKS_ERROR_EXCEPTION_#256; Param #0 (taskId) expected by method ctaskchecklistitem::getlist(), but not given.; 256/TE/WRONG_ARGUMENTS<br> | Не передан обязательный параметр `TASKID` ||
|| `ERROR_CORE` | TASKS_ERROR_ASSERT_EXCEPTION<br> | Значение `TASKID` меньше или равно нулю ||
|| `ERROR_CORE` | TASKS_ERROR_EXCEPTION_#256; Param #0 (taskId) for method ctaskchecklistitem::getlist() expected to be of type "integer", but given something else.; 256/TE/WRONG_ARGUMENTS<br> | Указано значение неверного типа для `TASKID` или параметры переданы не по порядку ||
|| `ERROR_CORE` | TASKS_ERROR_EXCEPTION_#256; Param #1 (arOrder) for method ctaskchecklistitem::getlist() must not contain key "IS_COMPLETED".; 256/TE/WRONG_ARGUMENTS<br> | В `ORDER` указано поле, по которому нельзя сортировать ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./task-checklist-item-add.md)
- [{#T}](./task-checklist-item-update.md)
- [{#T}](./task-checklist-item-get.md)
- [{#T}](./task-checklist-item-delete.md)
- [{#T}](./task-checklist-item-delete-all.md)
- [{#T}](./task-checklist-item-move-after-item.md)
- [{#T}](./task-checklist-item-complete.md)
- [{#T}](./task-checklist-item-renew.md)
- [{#T}](./task-checklist-item-is-action-allowed.md)
