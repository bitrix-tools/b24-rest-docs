# Добавить пункт чек-листа в шаблон задачи tasks.template.checklist.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами на изменение шаблона задачи

Метод `tasks.template.checklist.add` добавляет пункт чек-листа в шаблон задачи.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **templateId***
[`integer`](../../../data-types.md) | Идентификатор шаблона задачи.

Идентификатор шаблона задачи можно получить при [создании нового шаблона](../tasks-template-add.md) или методом [получения списка шаблонов](../tasks-template-list.md) ||
|| **fields***
[`object`](../../../data-types.md) | Поля создаваемого пункта чек-листа [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE***
[`string`](../../../data-types.md) | Текст пункта чек-листа

Если передать `PARENT_ID` со значением `0`, то `TITLE` — название чек-листа ||
|| **PARENT_ID***
[`integer`](../../../data-types.md) | Идентификатор родительского пункта.

Чтобы создать новый чек-лист, передайте `PARENT_ID` со значением `0`. Чтобы добавить пункт в существующий чек-лист, передайте идентификатор корневого или вложенного пункта. Получить его можно методом [tasks.template.checklist.list](./tasks-template-checklist-list.md).

Пункт с указанным `PARENT_ID` должен быть в этом же шаблоне. Если его нет, метод вернет ошибку `Добавление элемента: действие недоступно` ||
|| **SORT_INDEX**
[`integer`](../../../data-types.md) | Индекс сортировки среди пунктов одного уровня. Чем меньше значение, тем выше пункт.

По умолчанию пункт добавляется в конец: `SORT_INDEX` на единицу больше максимального у пунктов того же уровня. Первый пункт уровня получает `0` ||
|| **IS_COMPLETE**
[`boolean`](../../../data-types.md) | Статус выполнения пункта. Возможные значения:
- `Y` или `true` — выполнен
- `N` или `false` — не выполнен

По умолчанию — `N` ||
|| **IS_IMPORTANT**
[`boolean`](../../../data-types.md) | Отметка, что пункт важный. Возможные значения:
- `Y` или `true` — важный
- `N` или `false` — обычный

По умолчанию — `N` ||
|| **MEMBERS**
[`object`](../../../data-types.md) | Объект с описанием участников пункта чек-листа. Ключ — идентификатор пользователя, значение — объект с параметром типа участника `TYPE`. Возможные значения типа участника:
- `'TYPE': 'A'` — соисполнитель
- `'TYPE': 'U'` — наблюдатель

Получить идентификатор пользователя можно методом [user.get](../../../user/user-get.md).

Система добавит участников пункта чек-листа в задачу в тех же ролях.

По умолчанию — без участников ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "fields": {
        "TITLE": "4. Подготовить дашборд",
        "PARENT_ID": 23,
        "SORT_INDEX": 200,
        "IS_COMPLETE": "N",
        "IS_IMPORTANT": "Y",
        "MEMBERS": {
          "547": {
            "TYPE": "A"
          }
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.checklist.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "fields": {
        "TITLE": "4. Подготовить дашборд",
        "PARENT_ID": 23,
        "SORT_INDEX": 200,
        "IS_COMPLETE": "N",
        "IS_IMPORTANT": "Y",
        "MEMBERS": {
          "547": {
            "TYPE": "A"
          }
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.checklist.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ChecklistItemResult = {
      checkListItem: {
        id: number
        copiedId: number | null
        userId: number
        createdBy: number
        parentId: number
        title: string
        sortIndex: number
        displaySortIndex: string
        isComplete: boolean
        isImportant: boolean
        completedCount: number
        // add returns members in the short form: only type and a numeric id
        members: Array<{ type: string; id: number }>
        // Key is the attachment id, value is the Disk file id with the "n" prefix; [] when there are no files
        attachments: Record<string, string> | []
        nodeId: number | null
        templateId: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ChecklistItemResult>({
        method: 'tasks.template.checklist.add',
        params: {
          templateId: 139,
          fields: {
            TITLE: '4. Подготовить дашборд',
            PARENT_ID: 23,
            SORT_INDEX: 200,
            IS_COMPLETE: 'N',
            IS_IMPORTANT: 'Y',
            MEMBERS: {
              547: {
                TYPE: 'A',
              },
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
        console.info(result.checkListItem.id, result.checkListItem.title, result.checkListItem.isComplete)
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
      async function addChecklistItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.checklist.add',
            params: {
              templateId: 139,
              fields: {
                TITLE: '4. Подготовить дашборд',
                PARENT_ID: 23,
                SORT_INDEX: 200,
                IS_COMPLETE: 'N',
                IS_IMPORTANT: 'Y',
                MEMBERS: {
                  547: {
                    TYPE: 'A',
                  },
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
          console.info(result.checkListItem.id, result.checkListItem.title, result.checkListItem.isComplete)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addChecklistItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "TITLE": "4. Подготовить дашборд",
        "PARENT_ID": 23,
        "SORT_INDEX": 200,
        "IS_COMPLETE": "N",
        "IS_IMPORTANT": "Y",
        "MEMBERS": {
            547: {
                "TYPE": "A",
            },
        },
    }

    try:
        bitrix_response = client.tasks.template.checklist.add(
            template_id=139,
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
                'tasks.template.checklist.add',
                [
                    'templateId' => 139,
                    'fields' => [
                        'TITLE' => '4. Подготовить дашборд',
                        'PARENT_ID' => 23,
                        'SORT_INDEX' => 200,
                        'IS_COMPLETE' => 'N',
                        'IS_IMPORTANT' => 'Y',
                        'MEMBERS' => [
                            547 => [
                                'TYPE' => 'A'
                            ]
                        ]
                    ]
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
        'tasks.template.checklist.add',
        {
            templateId: 139,
            fields: {
                TITLE: '4. Подготовить дашборд',
                PARENT_ID: 23,
                SORT_INDEX: 200,
                IS_COMPLETE: 'N',
                IS_IMPORTANT: 'Y',
                MEMBERS: {
                    547: {
                        TYPE: 'A'
                    }
                }
            }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.template.checklist.add',
        [
            'templateId' => 139,
            'fields' => [
                'TITLE' => '4. Подготовить дашборд',
                'PARENT_ID' => 23,
                'SORT_INDEX' => 200,
                'IS_COMPLETE' => 'N',
                'IS_IMPORTANT' => 'Y',
                'MEMBERS' => [
                    547 => [
                        'TYPE' => 'A'
                    ]
                ],
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.template.checklist.add", b24.Params{
    	"templateId": 139,
    	"fields": b24.Params{
    		"TITLE":        "4. Подготовить дашборд",
    		"PARENT_ID":    23,
    		"SORT_INDEX":   200,
    		"IS_COMPLETE":  "N",
    		"IS_IMPORTANT": "Y",
    		"MEMBERS": b24.Params{
    			"547": b24.Params{
    				"TYPE": "A",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.checklist.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "checkListItem".
    raw, ok := b24.Unwrap(res.Result, "checkListItem")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа checkListItem")
    }

    var item struct {
    	ID        b24.ID `json:"id"`
    	UserID    b24.ID `json:"userId"`
    	CreatedBy int    `json:"createdBy"`
    	ParentID  b24.ID `json:"parentId"`
    	Title     string `json:"title"`
    	SortIndex int    `json:"sortIndex"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.UserID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 139,
        "fields": {
            "TITLE": "4. Подготовить дашборд",
            "PARENT_ID": 23,
            "SORT_INDEX": 200,
            "IS_COMPLETE": "N",
            "IS_IMPORTANT": "Y",
            "MEMBERS": {"547": {"TYPE": "A"}}
        }
    });
    let result: Value = client.call_json("tasks.template.checklist.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "checkListItem": {
            "id": 37,
            "copiedId": null,
            "userId": 503,
            "createdBy": 503,
            "parentId": 23,
            "title": "4. Подготовить дашборд",
            "sortIndex": 200,
            "displaySortIndex": "",
            "isComplete": false,
            "isImportant": true,
            "completedCount": 0,
            "members": [
                {
                    "type": "A",
                    "id": 547
                }
            ],
            "attachments": [],
            "nodeId": null,
            "templateId": 139
        }
    },
    "time": {
        "start": 1773235651,
        "finish": 1773235651.960878,
        "duration": 0.9608778953552246,
        "processing": 0,
        "date_start": "2026-03-11T16:27:31+03:00",
        "date_finish": "2026-03-11T16:27:31+03:00",
        "operating_reset_at": 1773236251,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **checkListItem**
[`object`](../../../data-types.md) | Созданный пункт чек-листа [(подробное описание)](#checklistitem) ||
|#

{% include [Расшифровка объекта checkListItem](./_includes/checklist-item-response.md) %}

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Указано некорректное значение [] для поля [PARENT_ID] в элементе [, Новый пункт]"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Не передан обязательный параметр `templateId` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {templateId}. Should be value of type int. | В `templateId` передано значение другого типа, а не число ||
|| `400` | `0` | Доступ к шаблону задачи запрещен | В `templateId` передано значение меньше или равное `0` ||
|| `400` | `0` | Не указано название элемента | Не передан обязательный параметр `fields.TITLE` или передано некорректное значение ||
|| `400` | `0` | Указано некорректное значение [] для поля [PARENT_ID] в элементе [, Название пункта] | Не передан обязательный параметр `fields.PARENT_ID` или передано некорректное значение ||
|| `400` | `0` | Добавление элемента: действие недоступно | Нет права на изменение шаблона задачи или в `fields.PARENT_ID` передан пункт, которого нет в шаблоне ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжить изучение

- [{#T}](./tasks-template-checklist-item-add-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./tasks-template-checklist-update.md)
- [{#T}](./tasks-template-checklist-get.md)
- [{#T}](./tasks-template-checklist-list.md)
- [{#T}](./tasks-template-checklist-delete.md)
- [{#T}](./tasks-template-checklist-move-after.md)
- [{#T}](./tasks-template-checklist-move-before.md)
- [{#T}](./tasks-template-checklist-complete.md)
- [{#T}](./tasks-template-checklist-renew.md)
- [{#T}](./tasks-template-checklist-add-attachment-by-content.md)
- [{#T}](./tasks-template-checklist-add-attachments-from-disk.md)
- [{#T}](./tasks-template-checklist-remove-attachments.md)
