# Обновить шаблон задачи tasks.template.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом сохранения шаблона

Метод `tasks.template.update` обновляет существующий шаблон задачи. Право сохранения проверяется по итоговому состоянию шаблона с учетом переданных изменений. Если права сохранения нет, метод возвращает `false`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **templateId***
[`integer`](../../data-types.md) | Идентификатор шаблона задачи.

Идентификатор шаблона задачи можно получить при [создании нового шаблона](./tasks-template-add.md) или методом [получения списка шаблонов](./tasks-template-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Поля шаблона, которые нужно изменить.

Поля и типы значений соответствуют описанию на странице [Поля шаблона задачи](./fields.md).

Передавайте только поля, которые нужно изменить. Автор шаблона не меняется: `CREATED_BY` из запроса игнорируется. Исключение — шаблоны новых сотрудников с `TPARAM_TYPE: 1`: в них `CREATED_BY` меняет автора. Пустое значение или `0` в `CREATED_BY` вернет ошибку `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID`. Другого сотрудника может указать только администратор, иначе метод вернет ошибку `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED`. Пустое значение `TITLE` метод тоже игнорирует.

Поля `STATUS`, `STAGE_ID`, `ADD_IN_REPORT`, `XML_ID` и `TEMPLATE_CHILDREN_COUNT` метод игнорирует без ошибки.

Изменить `TASK_ID` можно, только если пользователь может редактировать и новую, и прежнюю задачу ||
|#

{% note warning "" %}

Если передать `REPLICATE: "Y"` без расписания в `REPLICATE_PARAMS`, метод вернет ошибку `Internal server error.`, но флаг повторения при этом сохранится. Передавайте `REPLICATE` вместе с `REPLICATE_PARAMS`.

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
      "templateId": 139,
      "fields": {
        "TITLE": "Подготовка еженедельного статуса по проекту и согласование",
        "DESCRIPTION": "Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой",
        "PRIORITY": 1,
        "TASK_CONTROL": "Y",
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "fields": {
        "TITLE": "Подготовка еженедельного статуса по проекту и согласование",
        "DESCRIPTION": "Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой",
        "PRIORITY": 1,
        "TASK_CONTROL": "Y",
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateUpdateResult = boolean

    try {
      const response = await $b24.actions.v2.call.make<TemplateUpdateResult>({
        method: 'tasks.template.update',
        params: {
          templateId: 139,
          fields: {
            TITLE: 'Prepare weekly project status and approval',
            DESCRIPTION: 'Updated task template for preparing weekly project status and final approval before sending',
            PRIORITY: 1,
            TASK_CONTROL: 'Y',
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
        console.info('Template updated:', result)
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
      async function updateTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.update',
            params: {
              templateId: 139,
              fields: {
                TITLE: 'Prepare weekly project status and approval',
                DESCRIPTION: 'Updated task template for preparing weekly project status and final approval before sending',
                PRIORITY: 1,
                TASK_CONTROL: 'Y',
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
          console.info('Template updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTemplate)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "TITLE": "Подготовка еженедельного статуса по проекту и согласование",
        "DESCRIPTION": "Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой",
        "PRIORITY": 1,
        "TASK_CONTROL": "Y",
        "UF_CRM_TASK": [
            "L_1179",
            "D_1833",
        ],
    }

    try:
        bitrix_response = client.tasks.template.update(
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
                'tasks.template.update',
                [
                    'templateId' => 139,
                    'fields' => [
                        'TITLE' => 'Подготовка еженедельного статуса по проекту и согласование',
                        'DESCRIPTION' => 'Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой',
                        'PRIORITY' => 1,
                        'TASK_CONTROL' => 'Y',
                        'UF_CRM_TASK' => ['L_1179', 'D_1833']
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);

    } catch (Throwable $e) {
        echo 'Ошибка обновления шаблона: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.template.update',
        {
            templateId: 139,
            fields: {
                TITLE: 'Подготовка еженедельного статуса по проекту и согласование',
                DESCRIPTION: 'Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой',
                PRIORITY: 1,
                TASK_CONTROL: 'Y',
                UF_CRM_TASK: ['L_1179', 'D_1833']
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
        'tasks.template.update',
        [
            'templateId' => 139,
            'fields' => [
                'TITLE' => 'Подготовка еженедельного статуса по проекту и согласование',
                'DESCRIPTION' => 'Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой',
                'PRIORITY' => 1,
                'TASK_CONTROL' => 'Y',
                'UF_CRM_TASK' => ['L_1179', 'D_1833']
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.template.update", b24.Params{
    	"templateId": 139,
    	"fields": b24.Params{
    		"TITLE":         "Подготовка еженедельного статуса по проекту и согласование",
    		"DESCRIPTION":   "Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой",
    		"PRIORITY":      1,
    		"TASK_CONTROL":  "Y",
    		"UF_CRM_TASK":   []string{"L_1179", "D_1833"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.update: %w", err)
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
        "templateId": 139,
        "fields": {
            "TITLE": "Подготовка еженедельного статуса по проекту и согласование",
            "DESCRIPTION": "Обновленный шаблон задачи для подготовки еженедельного статуса по проекту и финального согласования перед отправкой",
            "PRIORITY": 1,
            "TASK_CONTROL": "Y",
            "UF_CRM_TASK": ["L_1179", "D_1833"]
        }
    });
    let result: Value = client.call_json("tasks.template.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773221471,
        "finish": 1773221471.833299,
        "duration": 0.833298921585083,
        "processing": 0,
        "date_start": "2026-03-11T12:31:11+03:00",
        "date_finish": "2026-03-11T12:31:11+03:00",
        "operating_reset_at": 1773222071,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если шаблон успешно обновлен. Если `fields` передан пустым объектом, метод ничего не меняет и тоже возвращает `true`.

Возвращает `false` без текста ошибки, если:
- шаблона с указанным `templateId` не существует
- у пользователя нет права сохранения шаблона по его итоговому состоянию
- `RESPONSIBLE_ID` указывает на несуществующего пользователя ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {templateId}"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Не передан обязательный параметр `templateId` ||
|| `400` | `100` | Invalid value {`значение`} to match with parameter {templateId}. Should be value of type int. | В `templateId` передано не число или пустая строка ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID` | Выберите сотрудника | В шаблоне новых сотрудников `CREATED_BY` пустой или равен `0` ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` | Назначить другого сотрудника постановщиком этого шаблона может только администратор Битрикс24 | В шаблоне новых сотрудников пользователь без прав администратора указал в `CREATED_BY` другого сотрудника ||
|| `400` | `0` | Internal server error. | Передан `REPLICATE: "Y"` без `REPLICATE_PARAMS`. Флаг повторения при этом сохраняется ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-template-update-rest-v3.md)
- [{#T}](./tasks-template-add.md)
- [{#T}](./tasks-template-get.md)
- [{#T}](./tasks-template-list.md)
- [{#T}](./tasks-template-delete.md)
- [{#T}](./tasks-template-fields.md)
