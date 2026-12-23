# Изменить шаблон бизнес-процесса bizproc.workflow.template.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`bizproc`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод обновляет шаблон бизнес-процесса.

С его помощью можно обновить шаблоны, которые были созданы методом [bizproc.workflow.template.add](./bizproc-workflow-template-add.md). Эти шаблоны привязаны к приложению и могут быть обновлены только в контексте того же [приложения](../../../settings/app-installation/index.md), которым они были созданы.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание**||
|| **ID***
[`integer`](../../data-types.md) | Идентификатор шаблона, который нужно обновить ||
|| **FIELDS***
[`object`](../../data-types.md) | Объект с [полями](#parametr-fields) шаблона бизнес-процесса. 

Обновить можно поля: `NAME`, `DESCRIPTION`, `TEMPLATE_DATA`, `AUTO_EXECUTE`. При попытке обновить [другие поля](./bizproc-workflow-template-list.md#fields) шаблона, ошибок не возникнет, но эти поля обновлены не будут ||
|#

### Параметр FIELDS {#parametr-fields}

#|
|| **Название**
`тип` | **Описание**||
|| **NAME**
[`string`](../../data-types.md) | Название шаблона ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание шаблона ||
|| **TEMPLATE_DATA**
[`file`](../../data-types.md) | Контент файла с шаблоном бизнес-процесса в формате `.bpt`.

Подробнее о способах передачи файлов — в статье [{#T}](../../files/how-to-update-files.md) ||
|| **AUTO_EXECUTE**
[`string`](../../data-types.md) | Настройки автозапуска шаблона. Передавайте значение строкой, например `"0"`. Число в JSON-теле запроса метод отклонит с ошибкой `Incorrect field AUTO_EXECUTE!`. Может иметь значение:

- `0` — без автозапуска
- `1` — запуск на создание
- `2` — запуск на изменение
- `3` — запуск на создание и изменение

Если не передать, текущее значение сохраняется ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":525,"FIELDS":{"NAME":"Вывести время","DESCRIPTION":"Шаблон показывает сообщение с локальным и серверным временем","AUTO_EXECUTE":"0"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/bizproc.workflow.template.update
    ```

- JS


    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'bizproc.workflow.template.update',
    		{
    			ID: 525,
    			FIELDS: {
    				NAME: 'Вывести время',
    				DESCRIPTION: 'Шаблон показывает сообщение с локальным и серверным временем',
    				AUTO_EXECUTE: '0',
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	console.log(result);
    }
    catch( error )
    {
    	alert("Error: " + error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.bizproc.workflow.template.update(
            bitrix_id=525,
            fields={
                "NAME": "Вывести время",
                "DESCRIPTION": "Шаблон показывает сообщение с локальным и серверным временем",
                "AUTO_EXECUTE": "0",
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
                'bizproc.workflow.template.update',
                [
                    'ID'     => 525,
                    'FIELDS' => [
                        'NAME'        => 'Вывести время',
                        'DESCRIPTION' => 'Шаблон показывает сообщение с локальным и серверным временем',
                        'AUTO_EXECUTE' => '0',
                    ],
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
        'bizproc.workflow.template.update',
        {
            ID: 525,
            FIELDS: {
                NAME: 'Вывести время',
                DESCRIPTION: 'Шаблон показывает сообщение с локальным и серверным временем',
                AUTO_EXECUTE: '0',
            }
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
        'bizproc.workflow.template.update',
        [
            'ID' => 525,
            'FIELDS' => [
                'NAME' => 'Вывести время',
                'DESCRIPTION' => 'Шаблон показывает сообщение с локальным и серверным временем',
                'AUTO_EXECUTE' => '0'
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
    res, err := client.Core().Call(ctx, "bizproc.workflow.template.update", b24.Params{
    	"ID": 525,
    	"FIELDS": b24.Params{
    		"NAME":         "Вывести время",
    		"DESCRIPTION":  "Шаблон показывает сообщение с локальным и серверным временем",
    		"AUTO_EXECUTE": "0",
    	},
    })
    if err != nil {
    	return fmt.Errorf("bizproc.workflow.template.update: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ID": 525,
        "FIELDS": {
            "NAME": "Вывести время",
            "DESCRIPTION": "Шаблон показывает сообщение с локальным и серверным временем",
            "AUTO_EXECUTE": "0"
        }
    });
    let result: Value = client.call_json("bizproc.workflow.template.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 525,
    "time": {
        "start": 1737534421.172673,
        "finish": 1737534421.209758,
        "duration": 0.037085056304931641,
        "processing": 0.010869026184082031,
        "date_start": "2025-01-22T11:27:01+03:00",
        "date_finish": "2025-01-22T11:27:01+03:00",
        "operating_reset_at": 1737535021,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор обновленного шаблона бизнес-процесса ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ERROR_TEMPLATE_NOT_OWNER",
    "error_description": "You can update ONLY templates created by current application"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Сообщение об ошибке** | **Описание** ||
|| `ACCESS_DENIED` | Access denied! Application context required | Токен доступа не из приложения ||
|| `ACCESS_DENIED` | Access denied! | Метод запустил не администратор ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | No fields to update. | Не указаны поля для обновления ||
|| `ERROR_TEMPLATE_NOT_FOUND` | Workflow template not found. | Не найден шаблон с заданным `ID` ||
|| `ERROR_TEMPLATE_NOT_OWNER` | You can update ONLY templates created by current application | Данный шаблон нельзя редактировать через это приложение ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | Empty template name! | Указано пустое название шаблона ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | Incorrect field AUTO_EXECUTE! | Указан неверный код автозапуска ||
|| `ERROR_TEMPLATE_VALIDATION_FAILURE` | Incorrect field TEMPLATE_DATA! | Указаны неверные данные шаблона ||
|| `ERROR_ARGUMENT` | Некорректный шаблон бизнес-процесса | Файл в `TEMPLATE_DATA` не является экспортированным шаблоном бизнес-процесса или поврежден. Экспортируйте шаблон заново ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение 

- [{#T}](./index.md)
- [{#T}](./bizproc-workflow-template-add.md)
- [{#T}](./bizproc-workflow-template-list.md)
- [{#T}](./bizproc-workflow-template-delete.md)
