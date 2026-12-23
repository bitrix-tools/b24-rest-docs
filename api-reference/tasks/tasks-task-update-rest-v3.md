# Изменить задачу v 3.0 tasks.task.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`tasks`](../scopes/permissions.md)
>
> Кто может выполнять метод: постановщик задачи или пользователь с доступом к редактированию задачи

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../rest-v3.md).

{% endnote %}

Метод `tasks.task.update` обновляет задачу.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../data-types.md) | Идентификатор задачи.

Идентификатор задачи можно получить при [создании новой задачи](./tasks-task-add-rest-v3.md) или методом [tasks.task.list](./tasks-task-list-rest-v3.md) ||
|| **fields***
[`object`](../data-types.md) | Значения полей задачи для обновления. Передавайте только те поля, которые нужно изменить. Основные поля описаны [ниже](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../data-types.md) | Название задачи ||
|| **description**
[`string`](../data-types.md) | Описание задачи ||
|| **responsibleId**
[`integer`](../data-types.md) | Идентификатор исполнителя. Идентификатор сотрудника можно получить методом [user.get](../user/user-get.md) ||
|| **deadline**
[```datetime | null```](../data-types.md) | Крайний срок в формате ISO 8601, например `2025-12-31T23:59:59+02:00` ||
|| **startPlan**
[```datetime | null```](../data-types.md) | Плановая дата начала в формате ISO 8601 ||
|| **endPlan**
[```datetime | null```](../data-types.md) | Плановая дата окончания в формате ISO 8601. Должна быть позже `startPlan` ||
|| **priority**
[`string`](../data-types.md) | Приоритет задачи. Возможные значения:
- `high` — высокий
- `average` — средний
- `low` — низкий ||
|| **status**
[`string`](../data-types.md) | Статус задачи. Возможные значения:
- `pending` — ждет выполнения
- `in_progress` — выполняется
- `supposedly_completed` — ожидает контроля
- `completed` — завершена
- `deferred` — отложена
- `declined` — отклонена ||
|| **needsControl**
[`boolean`](../data-types.md) | Контроль задачи постановщиком:
- `true` — после завершения исполнителем задача ждет проверки постановщика
- `false` — задача завершается без проверки ||
|| **groupId**
[`integer`](../data-types.md) | Идентификатор группы или проекта. `0` — задача без группы. Получить идентификатор можно методом [sonet_group.get](../sonet-group/sonet-group-get.md) ||
|| **stageId**
[`integer`](../data-types.md) | Идентификатор стадии канбана группы задачи. Стадия должна относиться к группе задачи, иначе метод вернет [ошибку стадии](#stage-errors) ||
|| **parentId**
[```integer | null```](../data-types.md) | Идентификатор родительской задачи. Не может совпадать с `id` ||
|| **crmItemIds**
[`array<string>`](../data-types.md) | Идентификаторы связанных объектов CRM, например `["L_1000959"]`. Формат элемента:
- `L_XX` — лид
- `D_XX` — сделка
- `C_XX` — контакт
- `CO_XX` — компания
- `SI_XX` — счет
- `TXX_XX` — смарт-процесс ||
|| **mark**
[```string | null```](../data-types.md) | Оценка задачи. Возможные значения:
- `P` или `positive` — положительная
- `N` или `negative` — отрицательная
- `none` или `null` — без оценки

Без права на оценку задачи метод вернет [ошибку доступа](#access-error) ||
|#

Поля `creatorId`, `accomplices` и `auditors` этим методом изменить нельзя — метод вернет ошибку. Полный список полей задачи — в [описании полей задачи](./fields-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/tasks.task.update`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":11,"fields":{"title":"Название задачи","deadline":"2025-12-31T23:59:59+02:00","responsibleId":1,"crmItemIds":["L_1000959"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":11,"fields":{"title":"Название задачи","deadline":"2025-12-31T23:59:59+02:00","responsibleId":1,"crmItemIds":["L_1000959"]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskUpdateResult>({
        method: 'tasks.task.update',
        params: {
          id: 11,
          fields: {
            title: 'Название задачи',
            deadline: '2025-12-31T23:59:59+02:00',
            responsibleId: 1,
            crmItemIds: ['L_1000959'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Task updated:', result.result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function updateTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.update',
            params: {
              id: 11,
              fields: {
                title: 'Название задачи',
                deadline: '2025-12-31T23:59:59+02:00',
                responsibleId: 1,
                crmItemIds: ['L_1000959'],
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
          console.info('Task updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # без prefer_version=3 вызов уйдет в метод прошлой версии

    fields = {
        "title": "Название задачи",
        "deadline": "2025-12-31T23:59:59+02:00",
        "responsibleId": 1,
        "crmItemIds": [
            "L_1000959",
        ],
    }

    try:
        bitrix_response = client.tasks.task.update(
            bitrix_id=11,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.task.update',
                [
                    'id' => 11,
                    'fields' => [
                        'title' => 'Название задачи',
                        'deadline' => '2025-12-31T23:59:59+02:00',
                        'responsibleId' => 1,
                        'crmItemIds' => ['L_1000959'],
                    ]
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'tasks.task.update',
        {
            id: 11,
            fields: {
                title: 'Название задачи',
                deadline: '2025-12-31T23:59:59+02:00',
                responsibleId: 1,
                crmItemIds: ['L_1000959'],
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.update',
        [
            'id' => 11,
            'fields' => [
                'title' => 'Название задачи',
                'deadline' => '2025-12-31T23:59:59+02:00',
                'responsibleId' => 1,
                'crmItemIds' => ['L_1000959']
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.update", b24.Params{
    	"id": 11,
    	"fields": b24.Params{
    		"title":         "Название задачи",
    		"deadline":      "2025-12-31T23:59:59+02:00",
    		"responsibleId": 1,
    		"crmItemIds":    []string{"L_1000959"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.update: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 11,
        "fields": {
            "title": "Название задачи",
            "deadline": "2025-12-31T23:59:59+02:00",
            "responsibleId": 1,
            "crmItemIds": ["L_1000959"]
        }
    });
    let result: Value = client.call_json("tasks.task.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1765452441,
        "finish": 1765452442.17818,
        "duration": 1.1781799793243408,
        "processing": 1,
        "date_start": "2025-12-11T14:27:21+03:00",
        "date_finish": "2025-12-11T14:27:22+03:00",
        "operating_reset_at": 1765453041,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с результатом операции. Структура описана [ниже](#result) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | `true`, если задача обновлена. При ошибке метод возвращает объект `error` вместо `result` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта",
        "validation": [
            {
                "message": "Поле \"creatorId\" не доступно к заполнению",
                "field": "creatorId"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте идентификатор задачи в параметре `id` ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` с изменяемыми полями ||
|| `mark` | В поле `mark` требуется тип данных `string` для такого запроса | Передайте строку или `null` ||
|| `deadline`
`startPlan`
`endPlan` | В поле `deadline` требуется тип данных `DateTime` для такого запроса | Передайте дату в формате ISO 8601, например `2025-12-31T23:59:59+02:00` ||
|| `title` | В поле `title` требуется тип данных `string` для такого запроса | Передайте название задачи строкой ||
|| `responsibleId` | В поле `responsibleId` требуется тип данных `int` для такого запроса | Передайте идентификатор пользователя числом ||
|| `needsControl` и другие флаги | В поле `needsControl` требуется тип данных `bool` для такого запроса | Передайте `true` или `false` ||
|| `crmItemIds` | В поле `crmItemIds` требуется тип данных `array` для такого запроса | Передайте массив, например `["L_1000959"]` ||
|#

Если не передать `id`, портал возвращает два сообщения без ключа `field`: `Не заполнено значение хотя бы одного обязательного поля: id, filter` и `Должно быть передано только одно из значений: id, filter`. Параметр `filter` метод не поддерживает — передавайте `id`.

#### Ошибки значений полей

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `creatorId` | Поле "creatorId" не доступно к заполнению | Уберите `creatorId` из `fields`: постановщика этим методом изменить нельзя ||
|| `accomplices`
`auditors` | Поле "accomplices" не доступно к заполнению | Уберите `accomplices` и `auditors` из `fields`: соисполнителей и наблюдателей этим методом изменить нельзя ||
|| `responsibleId` | `Пользователь указанный в поле &quot;Исполнитель&quot; не найден` | Укажите идентификатор существующего пользователя в поле `responsibleId` ||
|| `parentId` | `Задача указанная в поле &quot;Надзадача&quot; не найдена` | Укажите идентификатор существующей задачи в поле `parentId` ||
|| `parentId` | Невозможно привязать узел к самому себе | Укажите в `parentId` идентификатор другой задачи, отличный от `id` ||
|| `startPlan`
`endPlan` | В планировании сроков указана дата окончания меньшая даты старта | Укажите дату `endPlan` больше `startPlan` ||
|| `startPlan`
`endPlan` | В планировании сроков указана слишком большая длительность задачи | Уменьшите дату в поле `endPlan` ||
|| `mark` | `The mark must be one of: N, P, positive, negative, none or null.` | Передайте `N`, `P`, `positive`, `negative`, `none` или `null` ||
|#

В ошибках об исполнителе, надзадаче и плановых сроках ключа `field` в ответе нет. Сообщения об исполнителе и надзадаче приходят с HTML-кодом `&quot;` вместо кавычек. В [tasks.task.add](./tasks-task-add-rest-v3.md) эти же ошибки приходят с кодом `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`.

#### Неизвестное поле

HTTP-статус: **400**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Описание ошибки** | **Как исправить** ||
|| ``Неизвестное поле `unknownField` для сущности `TaskDto` `` | Проверьте имя поля по [описанию полей задачи](./fields-rest-v3.md). Имена полей пишутся в camelCase ||
|#

#### Ошибка доступа {#access-error}

HTTP-статус: **403**

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Доступ запрещен | Нет доступа к задаче или задача не существует ||
|| `mark` | Доступ запрещен | У пользователя нет права на оценку задачи ||
|#

#### Ошибки стадии {#stage-errors}

HTTP-статус: **400**

#|
|| **Код** | **Описание ошибки** | **Как исправить** ||
|| `TASKS_STAGE_NOT_FOUND` | Стадия не найдена | Стадии из `stageId` нет. Укажите идентификатор существующей стадии ||
|| `TASKS_STAGE_DIFFERENT_STAGES` | Стадия и задача находятся в разных группах | Стадия из `stageId` относится к канбану другой группы. Укажите стадию группы задачи ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./tasks-task-add-rest-v3.md)
- [{#T}](./tasks-task-get-rest-v3.md)
- [{#T}](./tasks-task-list-rest-v3.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-access-get.md)
- [{#T}](./tasks-task-file-attach.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./fields-rest-v3.md)
