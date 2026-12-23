# Удалить шаблон бизнес-процесса bizproc.workflow.template.delete

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод удаляет шаблон бизнес-процесса. 

С его помощью можно удалить шаблоны, которые были созданы методом [bizproc.workflow.template.add](./bizproc-workflow-template-add.md). Эти шаблоны привязаны к приложению и могут быть удалены только в контексте того же [приложения](../../../settings/app-installation/index.md), которым они были созданы.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание**||
|| **ID***
[`integer`](../../data-types.md) | Идентификатор шаблона бизнес-процесса ||
|#	

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":525,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.template.delete
    ```

- JS


    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'bizproc.workflow.template.delete',
    		{
    			ID: 525
    		}
    	);
    	
    	console.log(response.getData().result);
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
        bitrix_response = client.bizproc.workflow.template.delete(
            bitrix_id=525,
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
		$templateId = 525; // Идентификатор шаблона, который нужно удалить
		$result = $serviceBuilder
			->getBizProcScope()
			->template()
			->delete($templateId);
		if ($result->isSuccess()) {
			print("Template with ID {$templateId} deleted successfully.\n");
		} else {
			print("Failed to delete template with ID {$templateId}.\n");
		}
	} catch (\Throwable $e) {
		print("An error occurred: " . $e->getMessage() . "\n");
	}
	```

- BX24.js

	```js
    BX24.callMethod(
        'bizproc.workflow.template.delete',
        {
            ID: 525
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
        'bizproc.workflow.template.delete',
        [
            'ID' => 525
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "bizproc.workflow.template.delete", b24.Params{
    	"ID": 525,
    })
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.template.delete: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"ID": 525});
    let result: Value = client.call_json("bizproc.workflow.template.delete", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": null,
    "time": {
        "start": 1737536737.1245451,
        "finish": 1737536737.3437879,
        "duration": 0.21924281120300293,
        "processing": 0.18391799926757812,
        "date_start": "2025-01-22T12:05:37+03:00",
        "date_finish": "2025-01-22T12:05:37+03:00",
        "operating_reset_at": 1737537337,
        "operating": 0.18389892578125
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
`null` | Вернет `null`, если шаблон успешно удален ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_TEMPLATE_NOT_FOUND",
    "error_description": "Workflow template not found."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Сообщение об ошибке** | **Описание** ||
|| `ACCESS_DENIED` | Access denied! Application context required | Токен доступа не из приложения ||
|| `ACCESS_DENIED` | Access denied! | Метод запустил не администратор ||
|| `ERROR_TEMPLATE_NOT_FOUND` | Workflow template not found. | Не найден шаблон с заданным `ID` ||
|| Пустое значение | You can delete ONLY templates created by current application | Шаблон создан другим приложением ||
|| Пустое значение | Шаблон бизнес-процесса не может быть удален, так как существуют запущенные по этому шаблону бизнес-процессы | По шаблону есть запущенные бизнес-процессы. Сначала остановите или удалите их методами [bizproc.workflow.terminate](../bizproc-workflow-terminate.md) или [bizproc.workflow.kill](../bizproc-workflow-kill.md) ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-template-add.md)
- [{#T}](./bizproc-workflow-template-update.md)
- [{#T}](./bizproc-workflow-template-list.md)
