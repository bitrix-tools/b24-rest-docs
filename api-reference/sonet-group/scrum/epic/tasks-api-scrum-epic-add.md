# Добавить эпик в Скрам tasks.api.scrum.epic.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом просмотра, редактирования и создания задач проекта. Заинтересованные лица Скрама создавать эпики не могут, даже если им разрешено создавать задачи

Метод добавляет эпик в Скрам.

Пользователь с ролью «Участник» (`K`) получает отказ в доступе.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Значения полей нового эпика [(подробное описание)](#fields) в виде структуры:

```js
fields: {
    name: 'значение',
    groupId: 'значение',
    description: 'значение',
    color: 'значение',
    files: [
        'файл1',
        'файл2',
        ...
    ]

}
```

||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../../data-types.md) | Название эпика, до 255 символов ||
|| **description**
[`string`](../../../data-types.md) | Описание эпика ||
|| **groupId***
[`integer`](../../../data-types.md) | Идентификатор Скрама, в котором создается эпик.

Получить идентификатор можно методом [socialnetwork.api.workgroup.list](../../socialnetwork-api-workgroup-list.md) ||
|| **color**
[`string`](../../../data-types.md) | Цвет эпика, например `#69dafc`, до 18 символов. Формат цвета метод не проверяет и сохраняет строку как есть. Если `color` не передан, метод выбирает случайный цвет из стандартного набора ||
|| **files**
[`array`](../../../data-types.md) | Массив идентификаторов файлов Диска. Перед каждым идентификатором укажите префикс `n`, например `["n428", "n345"]` ||
|| **createdBy**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который будет указан создателем эпика. По умолчанию — текущий пользователь ||
|#

{% note warning "Внимание" %}

Идентификатор файла без префикса `n` и несуществующий файл метод пропускает без ошибки: эпик создается без этих файлов

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -d '{
    "fields": {
        "name": "Epic 1",
        "groupId": 1,
        "description": "Description text",
        "color": "#69dafc",
        "files": ["n428", "n345"]
    }
    }' \
    https://your-domain.bitrix24.com/rest/_USER_ID_/_CODE_/tasks.api.scrum.epic.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -d '{
    "fields": {
        "name": "Epic 1",
        "groupId": 1,
        "description": "Description text",
        "color": "#69dafc",
        "files": ["n428", "n345"]
    },
    "auth": "YOUR_ACCESS_TOKEN"
    }' \
    https://your-domain.bitrix24.com/rest/tasks.api.scrum.epic.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EpicAddResult = {
      id: number
      groupId: number
      name: string
      description: string
      createdBy: number
      modifiedBy: number
      color: string
    }

    try {
      const response = await $b24.actions.v2.call.make<EpicAddResult>({
        method: 'tasks.api.scrum.epic.add',
        params: {
          fields: {
            name: 'Epic 1',
            groupId: 1,
            description: 'Description text',
            color: '#69dafc',
            files: ['n428', 'n345'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added epic:', result.id, result.name)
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
      async function addEpic() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.api.scrum.epic.add',
            params: {
              fields: {
                name: 'Epic 1',
                groupId: 1,
                description: 'Description text',
                color: '#69dafc',
                files: ['n428', 'n345'],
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
          console.info('Added epic:', result.id, result.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addEpic)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.api.scrum.epic.add(
            fields={
                "name": "Epic 1",
                "groupId": 1,
                "description": "Description text",
                "color": "#69dafc",
                "files": [
                    "n428",
                    "n345",
                ],
            },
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
                'tasks.api.scrum.epic.add',
                [
                    'fields' => [
                        'name'        => $name,
                        'groupId'     => $groupId,
                        'description' => $description,
                        'color'       => $color,
                        'files'       => $files,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding epic: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    const groupId = 1;
    const name = 'Epic 1';
    const description = 'Description text';
    const color = '#69dafc';
    const files = ['n428', 'n345'];

    BX24.callMethod(
        'tasks.api.scrum.epic.add',
        {
            fields: {
                name: name,
                groupId: groupId,
                description: description,
                color: color,
                files: files
            }
        },
        function(res)
        {
            console.log(res);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php'); // подключение CRest PHP SDK

    $groupId = 1;
    $name = 'Epic 1';
    $description = 'Description text';
    $color = '#69dafc';
    $files = ['n428', 'n345'];

    // выполнение запроса к REST API
    $result = CRest::call(
        'tasks.api.scrum.epic.add',
        [
            'fields' => [
                'name' => $name,
                'groupId' => $groupId,
                'description' => $description,
                'color' => $color,
                'files' => $files
            ]
        ]
    );

    // Обработка ответа от Битрикс24
    if (isset($result['error'])) {
        echo 'Error: '.$result['error_description'];
    }
    else {
        print_r($result['result']);
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "tasks.api.scrum.epic.add", b24.Params{
    	"fields": b24.Params{
    		"name":        "Epic 1",
    		"groupId":     1,
    		"description": "Description text",
    		"color":       "#69dafc",
    		"files":       []string{"n428", "n345"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.api.scrum.epic.add: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Epic 1",
            "groupId": 1,
            "description": "Description text",
            "color": "#69dafc",
            "files": ["n428", "n345"]
        }
    });
    let result: Value = client.call_json("tasks.api.scrum.epic.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 4,
        "groupId": 1,
        "name": "Epic 1",
        "description": "Description text",
        "createdBy": 1,
        "modifiedBy": 0,
        "color": "#69dafc"
    },
    "time": {
        "start": 1790262925,
        "finish": 1790262925.771081,
        "duration": 0.7710809707641602,
        "processing": 0,
        "date_start": "2026-09-24T18:15:25+03:00",
        "date_finish": "2026-09-24T18:15:25+03:00",
        "operating_reset_at": 1790263525,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Данные созданного эпика [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор эпика ||
|| **groupId**
[`integer`](../../../data-types.md) | Идентификатор Скрама, к которому относится эпик ||
|| **name**
[`string`](../../../data-types.md) | Название эпика ||
|| **description**
[`string`](../../../data-types.md) | Описание эпика. Если описание не передано — пустая строка ||
|| **createdBy**
[`integer`](../../../data-types.md) | Идентификатор пользователя, создавшего эпик ||
|| **modifiedBy**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который последним изменил эпик. У нового эпика — `0` ||
|| **color**
[`string`](../../../data-types.md) | Цвет эпика. Если `color` не передан, эпику назначается случайный цвет из стандартного набора ||
|#

Прикрепленные файлы метод не возвращает. Получить их можно методом [tasks.api.scrum.epic.get](./tasks-api-scrum-epic-get.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Group id not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Group id not found | Не передан `groupId` ||
|| `400` | `0` | Name not found | Не передано название `name` или передана пустая строка ||
|| `400` | `0` | Access denied | У пользователя нет доступа к задачам группы, группы с таким `groupId` не существует или пользователь — заинтересованное лицо Скрама ||
|| `400` | `0` | createdBy user not found | Пользователя из `createdBy` не существует ||
|| `400` | `0` | Epic not created | Не удалось сохранить эпик, например название длиннее 255 символов или цвет длиннее 18 символов ||
|| `400` | `0` | Epic files not attached | Эпик создан, но файлы прикрепить не удалось ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./tasks-api-scrum-epic-update.md)
- [{#T}](./tasks-api-scrum-epic-get.md)
- [{#T}](./tasks-api-scrum-epic-list.md)
- [{#T}](./tasks-api-scrum-epic-delete.md)
- [{#T}](./tasks-api-scrum-epic-get-fields.md)
