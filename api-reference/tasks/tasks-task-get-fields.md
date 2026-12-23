# Получить список полей tasks.task.getFields

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `tasks.task.getFields` возвращает описание стандартных и пользовательских полей задачи. Используйте его, чтобы узнать коды полей для `fields` в [tasks.task.add](./tasks-task-add.md) и [tasks.task.update](./tasks-task-update.md), для `select` и `filter` в [tasks.task.get](./tasks-task-get.md) и [tasks.task.list](./tasks-task-list.md), а также допустимые значения полей-списков.

## Параметры метода

Без параметров.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.getFields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.getFields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // A single field descriptor and the map returned in result.fields
    type TaskFieldDescription = {
      title: string | null
      type: string
      required?: boolean
      primary?: boolean
      default?: unknown
      values?: Record<string, string> | string[]
    }
    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskFieldsResult = {
      fields: Record<string, TaskFieldDescription>
    }

    try {
      // tasks.task.getFields takes no parameters
      const response = await $b24.actions.v2.call.make<TaskFieldsResult>({
        method: 'tasks.task.getFields',
        params: {},
        requestId: Text.getUuidRfc4122() // optional unique tracking id for this request
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const fields = response.getData()!.result.fields
        console.info(`Loaded ${Object.keys(fields).length} task fields`)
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
      async function loadTaskFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // tasks.task.getFields takes no parameters
          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.getFields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122() // optional unique tracking id for this request
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const fields = response.getData().result.fields
          console.info(`Loaded ${Object.keys(fields).length} task fields`)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', loadTaskFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.get_fields().response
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
                'tasks.task.getFields',
                []
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching task fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.getFields',
        {},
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
        'tasks.task.getFields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.task.getFields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.task.getFields: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "fields".
    raw, ok := b24.Unwrap(res.Result, "fields")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа fields")
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("tasks.task.getFields", &()).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "fields": {
            "ID": {
                "title": "ID",
                "type": "integer",
                "primary": true
            },
            "PARENT_ID": {
                "title": "ID базовой задачи",
                "type": "integer",
                "default": 0
            },
            "TITLE": {
                "title": "Название",
                "type": "string",
                "required": true
            },
            "DESCRIPTION": {
                "title": "Описание",
                "type": "string"
            },
            "MARK": {
                "title": "Оценка",
                "type": "enum",
                "values": {
                    "N": "Отрицательная",
                    "P": "Положительная"
                },
                "default": null
            },
            "PRIORITY": {
                "title": "Приоритет",
                "type": "enum",
                "values": {
                    "2": "Высокий",
                    "1": "Средний",
                    "0": "Низкий"
                },
                "default": 1
            },
            "STATUS": {
                "title": "Статус",
                "type": "enum",
                "values": {
                    "2": "Ждёт выполнения",
                    "3": "Выполняется",
                    "4": "Ожидает контроля",
                    "5": "Завершена",
                    "6": "Отложена"
                },
                "default": 2
            },
            "MULTITASK": {
                "title": "Множественная задача",
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "NOT_VIEWED": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "REPLICATE": {
                "title": "Повторяемая задача",
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "GROUP_ID": {
                "title": "Проект",
                "type": "integer",
                "default": 0
            },
            "STAGE_ID": {
                "title": "Стадия",
                "type": "integer",
                "default": 0
            },
            "SPRINT_ID": {
                "title": "Спринт",
                "type": "integer",
                "default": 0
            },
            "BACKLOG_ID": {
                "title": "Бэклог",
                "type": "integer",
                "default": 0
            },
            "CREATED_BY": {
                "title": "Постановщик",
                "type": "integer",
                "required": true
            },
            "CREATED_DATE": {
                "title": null,
                "type": "datetime"
            },
            "RESPONSIBLE_ID": {
                "title": "Исполнитель",
                "type": "integer",
                "required": true
            },
            "ACCOMPLICES": {
                "title": null,
                "type": "array"
            },
            "AUDITORS": {
                "title": null,
                "type": "array"
            },
            "CHANGED_BY": {
                "title": "Изменил",
                "type": "integer"
            },
            "CHANGED_DATE": {
                "title": "Дата изменения",
                "type": "datetime"
            },
            "STATUS_CHANGED_BY": {
                "title": "Изменил статус",
                "type": "integer"
            },
            "STATUS_CHANGED_DATE": {
                "title": "Дата изменения статуса",
                "type": "datetime"
            },
            "CLOSED_BY": {
                "title": "Закрыл задачу",
                "type": "integer",
                "default": null
            },
            "CLOSED_DATE": {
                "title": "Дата закрытия",
                "type": "datetime",
                "default": null
            },
            "ACTIVITY_DATE": {
                "title": null,
                "type": "datetime",
                "default": null
            },
            "DATE_START": {
                "title": "Дата начала",
                "type": "datetime",
                "default": null
            },
            "DEADLINE": {
                "title": "Крайний срок",
                "type": "datetime",
                "default": null
            },
            "START_DATE_PLAN": {
                "title": "Плановое начало",
                "type": "datetime",
                "default": null
            },
            "END_DATE_PLAN": {
                "title": "Плановое завершение",
                "type": "datetime",
                "default": null
            },
            "GUID": {
                "title": "GUID",
                "type": "string",
                "default": null
            },
            "XML_ID": {
                "title": "XML_ID",
                "type": "string",
                "default": null
            },
            "COMMENTS_COUNT": {
                "title": "Кол-во комментариев",
                "type": "integer",
                "default": 0
            },
            "SERVICE_COMMENTS_COUNT": {
                "title": null,
                "type": "integer",
                "default": 0
            },
            "NEW_COMMENTS_COUNT": {
                "title": null,
                "type": "integer",
                "default": 0
            },
            "ALLOW_CHANGE_DEADLINE": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "ALLOW_TIME_TRACKING": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "TASK_CONTROL": {
                "title": "Принять работу",
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "ADD_IN_REPORT": {
                "title": "Добавить в отчет",
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "FORKED_BY_TEMPLATE_ID": {
                "title": "Создано из шаблона",
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "TIME_ESTIMATE": {
                "title": "Затраченое время",
                "type": "integer"
            },
            "TIME_SPENT_IN_LOGS": {
                "title": "Затраченое время из истории изменений",
                "type": "integer"
            },
            "MATCH_WORK_TIME": {
                "title": "Пропустить выходные дни",
                "type": "integer"
            },
            "FORUM_TOPIC_ID": {
                "title": "FORUM_TOPIC_ID",
                "type": "integer"
            },
            "FORUM_ID": {
                "title": "FORUM_ID",
                "type": "integer"
            },
            "SITE_ID": {
                "title": "SITE_ID",
                "type": "string"
            },
            "SUBORDINATE": {
                "title": "Задача подчиненного",
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": null
            },
            "FAVORITE": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": null
            },
            "EXCHANGE_MODIFIED": {
                "title": "EXCHANGE_MODIFIED",
                "type": "datetime",
                "default": null
            },
            "EXCHANGE_ID": {
                "title": "EXCHANGE_ID",
                "type": "integer",
                "default": null
            },
            "OUTLOOK_VERSION": {
                "title": "OUTLOOK_VERSION",
                "type": "integer",
                "default": null
            },
            "VIEWED_DATE": {
                "title": "Дата последнего просмотра",
                "type": "datetime"
            },
            "SORTING": {
                "title": "Индекс сортировки",
                "type": "double"
            },
            "DURATION_PLAN": {
                "title": "Затрачено (план)",
                "type": "integer"
            },
            "DURATION_FACT": {
                "title": "Затрачено (фактически)",
                "type": "integer"
            },
            "CHECKLIST": {
                "title": null,
                "type": "array"
            },
            "DURATION_TYPE": {
                "title": "DURATION_TYPE",
                "type": "enum",
                "values": [
                    "secs",
                    "mins",
                    "hours",
                    "days",
                    "weeks",
                    "monts",
                    "years"
                ],
                "default": "days"
            },
            "IS_MUTED": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "IS_PINNED": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "IS_PINNED_IN_GROUP": {
                "title": null,
                "type": "enum",
                "values": {
                    "Y": "Да",
                    "N": "Нет"
                },
                "default": "N"
            },
            "FLOW_ID": {
                "title": "Поток",
                "type": "integer",
                "default": 0
            },
            "UF_CRM_TASK": {
                "title": "Элементы CRM",
                "type": "crm"
            },
            "UF_TASK_WEBDAV_FILES": {
                "title": "Загрузить файлы",
                "type": "disk_file"
            },
            "UF_MAIL_MESSAGE": {
                "title": null,
                "type": "mail_message"
            },
            "UF_NEW_TASKS_FIELD": {
                "title": "Новое поле задач",
                "type": "string"
            }
        }
    },
    "time": {
        "start": 1758790899,
        "finish": 1758790899.809331,
        "duration": 0.809330940246582,
        "processing": 0,
        "date_start": "2025-09-25T12:01:39+03:00",
        "date_finish": "2025-09-25T12:01:39+03:00",
        "operating_reset_at": 1758791499,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Корневой объект ответа ||
|| **fields**
[`object`](../data-types.md) | Объект, в котором ключ — код поля задачи, например `TITLE` или `UF_CRM_TASK`, а значение — объект с описанием поля [(подробное описание)](#field-description).

Содержит стандартные и пользовательские поля задачи. Назначение стандартных полей описано в статье [Поля задачи](./fields.md) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект описания поля {#field-description}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../data-types.md) | Название поля. Для некоторых полей возвращается `null`, например для `ACCOMPLICES`, `AUDITORS`, `CREATED_DATE` ||
|| **type**
[`string`](../data-types.md) | Тип значения поля. Возможные значения:
- `integer` — целое число
- `double` — дробное число
- `string` — строка
- `boolean` — логическое значение
- `datetime` — дата и время
- `enum` — значение из списка `values`
- `array` — массив
- `crm` — привязка к объектам CRM
- `disk_file` — файлы Диска
- `mail_message` — привязка к письму ||
|| **values**
[`object`](../data-types.md) \| [`array`](../data-types.md) | Допустимые значения поля. Возвращается только для полей типа `enum`.

Обычно это объект, в котором ключ — значение поля, а значение — его подпись, например `{"Y": "Да", "N": "Нет"}`. Для поля `DURATION_TYPE` возвращается массив значений без подписей ||
|| **default**
[`integer`](../data-types.md) \| [`string`](../data-types.md) | Значение по умолчанию. Может быть `null`. Возвращается только для полей, у которых задано значение по умолчанию ||
|| **required**
[`boolean`](../data-types.md) | Признак обязательного поля. Возвращается со значением `true` только для обязательных полей: `TITLE`, `CREATED_BY`, `RESPONSIBLE_ID` ||
|| **primary**
[`boolean`](../data-types.md) | Признак первичного ключа. Возвращается со значением `true` только для поля `ID` ||
|#

## Обработка ошибок

HTTP-статус: **401**

```json
{
    "error": "INVALID_CREDENTIALS",
    "error_description": "Invalid request credentials"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

У метода нет параметров, поэтому специфичных ошибок нет. Метод может вернуть только системные ошибки, например `INVALID_CREDENTIALS` при неверном коде вебхука.

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./index.md)
- [{#T}](./fields.md)
- [{#T}](./tasks-task-add.md)
- [{#T}](./tasks-task-update.md)
- [{#T}](./tasks-task-get.md)
- [{#T}](./tasks-task-list.md)
- [{#T}](./user-field/index.md)



