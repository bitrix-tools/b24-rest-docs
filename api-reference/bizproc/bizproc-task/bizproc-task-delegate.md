# Делегировать задание бизнес-процесса bizproc.task.delegate

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Кто может выполнять метод:
> - сотрудник — для своих заданий и заданий подчиненных
> - администратор — для заданий любого сотрудника

Метод делегирует задания бизнес-процесса. Текущий пользователь и новый исполнитель должны быть сотрудниками компании (интранет-пользователями).

{% note tip "Пользовательская документация" %}

- [Действия: Задания](https://helpdesk.bitrix24.ru/open/7451037/)

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **TASK_IDS***
[`array`](../../data-types.md) | Список идентификаторов заданий.

Получить идентификаторы можно методом [bizproc.task.list](./bizproc-task-list.md) ||
|| **FROM_USER_ID***
[`integer`](../../data-types.md) | Идентификатор пользователя, от которого задания будут делегированы.

Получить идентификатор пользователя можно методом [user.get](../../user/user-get.md) ||
|| **TO_USER_ID***
[`integer`](../../data-types.md) | Идентификатор пользователя, которому задания будут делегированы.

Получить идентификатор пользователя можно методом [user.get](../../user/user-get.md).

Кому можно делегировать, зависит от настроек задания: только подчиненным, всем сотрудникам или никому. ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TASK_IDS":[1128,1129,1130],"FROM_USER_ID":15,"TO_USER_ID":37}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/bizproc.task.delegate
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"TASK_IDS":[1128,1129,1130],"FROM_USER_ID":15,"TO_USER_ID":37,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.task.delegate
    ```

- JS

    ```javascript
    try
    {
        const response = await $b24.callMethod(
            'bizproc.task.delegate',
            {
                TASK_IDS: [1128, 1129, 1130],
                FROM_USER_ID: 15,
                TO_USER_ID: 37,
            }
        );
        
        const result = response.getData().result;
        console.log('Delegated tasks:', result);
        
    }
    catch( error )
    {
        console.error('Error:', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.task.delegate(
            task_ids=[
                1128,
                1129,
                1130,
            ],
            from_user_id=15,
            to_user_id=37,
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
                'bizproc.task.delegate',
                [
                    'TASK_IDS' => [1128, 1129, 1130],
                    'FROM_USER_ID' => 15,
                    'TO_USER_ID' => 37,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error delegating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'bizproc.task.delegate',
        {
            'TASK_IDS': [1128, 1129, 1130],
            'FROM_USER_ID': 15,
            'TO_USER_ID': 37,
        },
        function(result)
        {
            if(result.error())
                alert("Error: " + result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'bizproc.task.delegate',
        [
            'TASK_IDS' => [1128, 1129, 1130],
            'FROM_USER_ID' => 15,
            'TO_USER_ID' => 37
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "bizproc.task.delegate", b24.Params{
    	"TASK_IDS":     []int{1128, 1129, 1130},
    	"FROM_USER_ID": 15,
    	"TO_USER_ID":   37,
    })
    if err != nil {
    	return fmt.Errorf("bizproc.task.delegate: %w", err)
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
        "TASK_IDS": [1128, 1129, 1130],
        "FROM_USER_ID": 15,
        "TO_USER_ID": 37
    });
    let result: Value = client.call_json("bizproc.task.delegate", &params).await?;
    ```

{% endlist %}

## Обработка ответа
 
HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1748526089.625516,
        "finish": 1748526089.656787,
        "duration": 0.03127098083496094,
        "processing": 0.008746147155761719,
        "date_start": "2025-05-29T16:41:29+03:00",
        "date_finish": "2025-05-29T16:41:29+03:00",
        "operating_reset_at": 1748526689,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Возвращает `true`, если задание делегировано успешно ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_INVALID_USER_ID",
    "error_description": "Invalid FROM_USER_ID"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок
 
#|
|| **Код** | **Сообщение об ошибке** | **Описание** ||
|| `ERROR_TASK_VALIDATION` | Invalid TASK_IDS | Некорректные идентификаторы заданий или не передан параметр `TASK_IDS` ||
|| `ERROR_INVALID_USER_ID` | Invalid FROM_USER_ID | Некорректный или отсутствующий идентификатор пользователя, от которого идет делегирование ||
|| `ERROR_INVALID_USER_ID` | Invalid TO_USER_ID | Некорректный или отсутствующий идентификатор пользователя, которому идет делегирование ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | Пользователь не является ответственным за задание | Задание не найдено или пользователь, указанный в параметре `FROM_USER_ID`, не является ответственным за задание ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | Вы не можете делегировать задания выбранного сотрудника, так как он не является вашим подчинённым | Пользователь, указанный в параметре `FROM_USER_ID`, — не текущий пользователь и не его подчиненный ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | Делегирование заданий доступно только для интранет-пользователей | Текущий пользователь или пользователь, указанный в параметре `TO_USER_ID`, не является сотрудником компании ||
|| `ERROR_DELEGATION_NOT_ALLOWED` | Перечисление ошибок через символ `;` | В методе можно передать несколько заданий. Если возникнут ошибки в нескольких заданиях, они вернутся перечислением через символ `;` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./index.md)
- [{#T}](./bizproc-task-list.md)
- [{#T}](./bizproc-task-complete.md)
