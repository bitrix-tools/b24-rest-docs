# Добавить шаблон задачи tasks.template.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом создания шаблона

Метод `tasks.template.add` создает новый шаблон задачи.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Объект с полями нового шаблона задачи. [Описание полей](#parametr-fields) ||
|#

### Параметр fields

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE***
[`string`](../../data-types.md) | Название шаблона ||
|| **RESPONSIBLE_ID***
[`integer`](../../data-types.md) | Идентификатор исполнителя. Получить идентификатор можно методом [user.get](../../user/user-get.md) ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание шаблона ||
|| **PRIORITY**
[`enum`](../../data-types.md) | Приоритет. Возможные значения:
- `2` — высокий
- `1` — средний
- `0` — низкий

По умолчанию `1` ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Идентификатор постановщика.

Если метод вызывает пользователь без прав администратора, постановщиком становится этот пользователь, а `CREATED_BY` игнорируется. Администратор может указать другого постановщика. Для шаблонов новых сотрудников с `TPARAM_TYPE: 1` `CREATED_BY` не игнорируется:
- пустое значение или `0` — ошибка `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID`
- другой сотрудник, если метод вызывает не администратор, — ошибка `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` ||
|| **ACCOMPLICES**
[`integer[]`](../../data-types.md) | Идентификаторы соисполнителей ||
|| **AUDITORS**
[`integer[]`](../../data-types.md) | Идентификаторы наблюдателей ||
|| **MULTITASK**
[`enum`](../../data-types.md) | Признак множественной задачи: по шаблону создается отдельная задача для каждого исполнителя из `RESPONSIBLES`. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию `N` ||
|| **RESPONSIBLES**
[`integer[]`](../../data-types.md) | Идентификаторы исполнителей множественной задачи. Используется вместе с `MULTITASK: "Y"` ||
|| **GROUP_ID**
[`integer`](../../data-types.md) | Идентификатор проекта. Получить идентификатор можно методом [sonet_group.get](../../sonet-group/sonet-group-get.md). По умолчанию `null` ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Идентификатор родительской задачи для задач, созданных по шаблону. Получить идентификатор можно методом [tasks.task.list](../tasks-task-list.md). Если задачи с таким идентификатором нет, сохраняется `0`. По умолчанию `null` ||
|| **DEPENDS_ON**
[`integer[]`](../../data-types.md) | Идентификаторы шаблонов, от которых зависит создаваемый шаблон. Получить идентификаторы можно методом [tasks.template.list](./tasks-template-list.md) ||
|| **BASE_TEMPLATE_ID**
[`integer`](../../data-types.md) | Идентификатор родительского шаблона: создаваемый шаблон становится его подшаблоном. По умолчанию `0` ||
|| **SITE_ID**
[`string`](../../data-types.md) | Идентификатор сайта. По умолчанию `s1` ||
|| **DEADLINE_AFTER**
[`integer`](../../data-types.md) | Крайний срок задачи в секундах от момента ее создания по шаблону, например `86400` — через сутки ||
|| **START_DATE_PLAN_AFTER**
[`integer`](../../data-types.md) | Плановое начало задачи в секундах от момента ее создания по шаблону ||
|| **END_DATE_PLAN_AFTER**
[`integer`](../../data-types.md) | Плановое завершение задачи в секундах от момента ее создания по шаблону ||
|| **TASK_CONTROL**
[`enum`](../../data-types.md) | Принять работу после завершения: `Y` — да, `N` — нет. По умолчанию `N` ||
|| **REPLICATE**
[`enum`](../../data-types.md) | Признак повторяющейся задачи: `Y` — да, `N` — нет. По умолчанию `N`. С `Y` обязательно расписание в `REPLICATE_PARAMS` ||
|| **REPLICATE_PARAMS**
[`object`](../../data-types.md) | Расписание повторения: `PERIOD` — `daily`, `weekly`, `monthly` или `yearly`, `TIME` — время запуска `HH:MI`, `START_DATE` — начало повторения `ДД.ММ.ГГГГ ЧЧ:ММ:СС`, `REPEAT_TILL` — `endless`, `times` или `date`. Для `PERIOD: weekly` передайте `EVERY_WEEK` — интервал в неделях и `WEEK_DAYS` — массив дней недели от `1` до `7`, где `1` — понедельник. Параметры для каждого периода описаны в разделе [Параметр REPLICATE_PARAMS](./fields.md#replicate_params) ||
|| **TPARAM_TYPE**
[`integer`](../../data-types.md) | Тип шаблона. Возможные значения:
- `1` — шаблон для новых сотрудников
- не передано — обычный шаблон, сохраняется `null` ||
|| **UF_CRM_TASK**
[`string[]`](../../data-types.md) | Привязка к элементам CRM. Идентификаторы передаются с префиксом типа, например `L_15` для лида или `D_27` для сделки ||
|| **UF_TASK_WEBDAV_FILES**
[`array`](../../data-types.md) | Файлы Диска ||
|| **UF_\***
[`any`](../../data-types.md) | Пользовательские поля шаблона. Список полей портала возвращает метод [tasks.template.fields](./tasks-template-fields.md) ||
|#

Поля `ID`, `STATUS`, `STAGE_ID`, `ADD_IN_REPORT`, `XML_ID` и `TEMPLATE_CHILDREN_COUNT` метод игнорирует без ошибки. `STATUS` у шаблона всегда `1`. Служебные поля повторения `REPLICATE_TYPE` и `TPARAM_REPLICATION_COUNT` метод сохраняет как есть, передавать их не нужно.

Если в `fields` нет `TITLE` или `RESPONSIBLE_ID` либо `RESPONSIBLE_ID` указывает на несуществующего пользователя, метод не создает шаблон и возвращает `"result": 0` без текста ошибки.

Значение `PRIORITY` вне списка `0`, `1`, `2` метод сохраняет как `1`.

{% note warning "" %}

Если передать `REPLICATE: "Y"`, передайте и расписание в `REPLICATE_PARAMS`. Без расписания метод возвращает ошибку `Internal server error.`

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "fields": {
        "PARENT_ID": 8131,
        "TITLE": "Подготовка еженедельного статуса по проекту",
        "DESCRIPTION": "Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем",
        "PRIORITY": 2,
        "RESPONSIBLE_ID": 102,
        "REPLICATE": "Y",
        "START_DATE_PLAN_AFTER": "32400",
        "END_DATE_PLAN_AFTER": "97200",
        "REPLICATE_PARAMS": {
          "PERIOD": "weekly",
          "EVERY_WEEK": 1,
          "WEEK_DAYS": [2],
          "TIME": "11:00",
          "REPEAT_TILL": "endless",
          "START_DATE": "16.03.2026 00:00:00"
        },
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "fields": {
        "PARENT_ID": 8131,
        "TITLE": "Подготовка еженедельного статуса по проекту",
        "DESCRIPTION": "Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем",
        "PRIORITY": 2,
        "RESPONSIBLE_ID": 102,
        "REPLICATE": "Y",
        "START_DATE_PLAN_AFTER": "32400",
        "END_DATE_PLAN_AFTER": "97200",
        "REPLICATE_PARAMS": {
          "PERIOD": "weekly",
          "EVERY_WEEK": 1,
          "WEEK_DAYS": [2],
          "TIME": "11:00",
          "REPEAT_TILL": "endless",
          "START_DATE": "16.03.2026 00:00:00"
        },
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // The result field contains the ID of the created template
    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<TemplateAddResult>({
        method: 'tasks.template.add',
        params: {
          fields: {
            PARENT_ID: 8131,
            TITLE: 'Weekly project status preparation',
            DESCRIPTION: 'Task template for preparing and approving weekly project status with the team and manager',
            PRIORITY: 2,
            RESPONSIBLE_ID: 102,
            REPLICATE: 'Y',
            START_DATE_PLAN_AFTER: '32400',
            END_DATE_PLAN_AFTER: '97200',
            REPLICATE_PARAMS: {
              PERIOD: 'weekly',
              EVERY_WEEK: 1,
              WEEK_DAYS: [2],
              TIME: '11:00',
              REPEAT_TILL: 'endless',
              START_DATE: '16.03.2026 00:00:00',
            },
            UF_CRM_TASK: ['L_1179', 'D_1833'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created template ID:', result)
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
      async function addTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.add',
            params: {
              fields: {
                PARENT_ID: 8131,
                TITLE: 'Weekly project status preparation',
                DESCRIPTION: 'Task template for preparing and approving weekly project status with the team and manager',
                PRIORITY: 2,
                RESPONSIBLE_ID: 102,
                REPLICATE: 'Y',
                START_DATE_PLAN_AFTER: '32400',
                END_DATE_PLAN_AFTER: '97200',
                REPLICATE_PARAMS: {
                  PERIOD: 'weekly',
                  EVERY_WEEK: 1,
                  WEEK_DAYS: [2],
                  TIME: '11:00',
                  REPEAT_TILL: 'endless',
                  START_DATE: '16.03.2026 00:00:00',
                },
                UF_CRM_TASK: ['L_1179', 'D_1833'],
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
          console.info('Created template ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTemplate)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "PARENT_ID": 8131,
        "TITLE": "Подготовка еженедельного статуса по проекту",
        "DESCRIPTION": "Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем",
        "PRIORITY": 2,
        "RESPONSIBLE_ID": 102,
        "REPLICATE": "Y",
        "START_DATE_PLAN_AFTER": "32400",
        "END_DATE_PLAN_AFTER": "97200",
        "REPLICATE_PARAMS": {
            "PERIOD": "weekly",
            "EVERY_WEEK": 1,
            "WEEK_DAYS": [
                2,
            ],
            "TIME": "11:00",
            "REPEAT_TILL": "endless",
            "START_DATE": "16.03.2026 00:00:00",
        },
        "UF_CRM_TASK": [
            "L_1179",
            "D_1833",
        ],
    }

    try:
        bitrix_response = client.tasks.template.add(fields=fields).response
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
                'tasks.template.add',
                [
                    'fields' => [
                        'PARENT_ID' => 8131,
                        'TITLE' => 'Подготовка еженедельного статуса по проекту',
                        'DESCRIPTION' => 'Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем',
                        'PRIORITY' => 2,
                        'RESPONSIBLE_ID' => 102,
                        'REPLICATE' => 'Y',
                        'START_DATE_PLAN_AFTER' => '32400',
                        'END_DATE_PLAN_AFTER' => '97200',
                        'REPLICATE_PARAMS' => [
                            'PERIOD' => 'weekly',
                            'EVERY_WEEK' => 1,
                            'WEEK_DAYS' => [2],
                            'TIME' => '11:00',
                            'REPEAT_TILL' => 'endless',
                            'START_DATE' => '16.03.2026 00:00:00',
                        ],
                        'UF_CRM_TASK' => ['L_1179', 'D_1833'],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Template ID: ' . $result;

    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.template.add',
        {
            fields: {
                PARENT_ID: 8131,
                TITLE: 'Подготовка еженедельного статуса по проекту',
                DESCRIPTION: 'Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем',
                PRIORITY: 2,
                RESPONSIBLE_ID: 102,
                REPLICATE: 'Y',
                START_DATE_PLAN_AFTER: '32400',
                END_DATE_PLAN_AFTER: '97200',
                REPLICATE_PARAMS: {
                    PERIOD: 'weekly',
                    EVERY_WEEK: 1,
                    WEEK_DAYS: [2], // Вторник
                    TIME: '11:00',
                    REPEAT_TILL: 'endless',
                    START_DATE: '16.03.2026 00:00:00'
                },
                UF_CRM_TASK: ['L_1179', 'D_1833']
            },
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
        'tasks.template.add',
        [
            'fields' => [
                'PARENT_ID' => 8131,
                'TITLE' => 'Подготовка еженедельного статуса по проекту',
                'DESCRIPTION' => 'Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем',
                'PRIORITY' => 2,
                'RESPONSIBLE_ID' => 102,
                'REPLICATE' => 'Y',
                'START_DATE_PLAN_AFTER' => '32400',
                'END_DATE_PLAN_AFTER' => '97200',
                'REPLICATE_PARAMS' => [
                    'PERIOD' => 'weekly',
                    'EVERY_WEEK' => 1,
                    'WEEK_DAYS' => [2],
                    'TIME' => '11:00',
                    'REPEAT_TILL' => 'endless',
                    'START_DATE' => '16.03.2026 00:00:00',
                ],
                'UF_CRM_TASK' => ['L_1179', 'D_1833'],
            ],
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.template.add", b24.Params{
    	"fields": b24.Params{
    		"PARENT_ID":             8131,
    		"TITLE":                 "Подготовка еженедельного статуса по проекту",
    		"DESCRIPTION":           "Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем",
    		"PRIORITY":              2,
    		"RESPONSIBLE_ID":        102,
    		"REPLICATE":             "Y",
    		"START_DATE_PLAN_AFTER": "32400",
    		"END_DATE_PLAN_AFTER":   "97200",
    		"REPLICATE_PARAMS": b24.Params{
    			"PERIOD":      "weekly",
    			"EVERY_WEEK":  1,
    			"WEEK_DAYS":   []int{2},
    			"TIME":        "11:00",
    			"REPEAT_TILL": "endless",
    			"START_DATE":  "16.03.2026 00:00:00",
    		},
    		"UF_CRM_TASK": []string{"L_1179", "D_1833"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.add: %w", err)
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
        "fields": {
            "PARENT_ID": 8131,
            "TITLE": "Подготовка еженедельного статуса по проекту",
            "DESCRIPTION": "Шаблон задачи для подготовки и согласования еженедельного статуса по проекту с командой и руководителем",
            "PRIORITY": 2,
            "RESPONSIBLE_ID": 102,
            "REPLICATE": "Y",
            "START_DATE_PLAN_AFTER": "32400",
            "END_DATE_PLAN_AFTER": "97200",
            "REPLICATE_PARAMS": {
                "PERIOD": "weekly",
                "EVERY_WEEK": 1,
                "WEEK_DAYS": [2],
                "TIME": "11:00",
                "REPEAT_TILL": "endless",
                "START_DATE": "16.03.2026 00:00:00"
            },
            "UF_CRM_TASK": ["L_1179", "D_1833"]
        }
    });
    let result: Value = client.call_json("tasks.template.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 109,
    "time": {
        "start": 1771937035,
        "finish": 1771937035.427759,
        "duration": 0.42775893211364746,
        "processing": 0,
        "date_start": "2026-02-24T15:43:55+03:00",
        "date_finish": "2026-02-24T15:43:55+03:00",
        "operating_reset_at": 1771937635,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[```integer | null```](../../data-types.md) | Идентификатор созданного шаблона задачи.

Метод возвращает `0`, если шаблон не создан: не указаны `TITLE` или `RESPONSIBLE_ID` либо исполнитель не существует.

При ошибке назначения автора метод возвращает ошибку и `null` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Access denied"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

При отказе в сохранении шаблона метод возвращает `TEMPLATE_SAVE_ACCESS_DENIED`, при отказе в назначении участников — `TEMPLATE_ASSIGN_MEMBERS_DENIED`. Другие отказы в создании шаблона возвращаются с текстом `Access denied`.

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан или передан пустым обязательный параметр `fields` ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID` | Выберите сотрудника | В шаблоне новых сотрудников `CREATED_BY` пустой или равен `0` ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` | Назначить другого сотрудника постановщиком этого шаблона может только администратор Битрикс24 | В шаблоне новых сотрудников пользователь без прав администратора указал в `CREATED_BY` другого сотрудника ||
|| `400` | `0` | Access denied | Недостаточно прав для создания шаблона ||
|| `400` | `0` | Internal server error. | Передан `REPLICATE: "Y"` без `REPLICATE_PARAMS` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-template-add-rest-v3.md)
- [{#T}](./tasks-template-fields.md)
- [{#T}](./tasks-template-get.md)
- [{#T}](./tasks-template-list.md)
- [{#T}](./tasks-template-update.md)
- [{#T}](./tasks-template-delete.md)
