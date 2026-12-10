# Изменить запись таймлайна rpa.comment.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте [смарт-процессы](../../../crm/universal/user-defined-object-types/index.md) как аналог функционала.

{% endnote %}

Метод обновляет комментарий с идентификатором `id`: текст `description` и набор файлов `files`.

Метод позволяет изменить только те комментарии, которые были добавлены этим же пользователем. Администратор портала может изменить любой комментарий. Для чужого комментария метод возвращает ошибку «У вас нет прав на изменение этого комментария». Право изменять элемент для работы с файлами не нужно.

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **id** 
[`integer`](../../../data-types.md) | Идентификатор комментария ||
|| **fields** 
[`object`](../../../data-types.md) | Объект, описывающий [поля](#fields) комментария ||
|#

## Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **description** 
[`string`](../../../data-types.md) | Описание записи. Можно использовать HTML и BB-code форматирование ||
|| **files** 
[`array`](../../../data-types.md) | Полный набор файлов комментария. Каждый элемент — один из вариантов:

- число — идентификатор файла, который уже прикреплен к этому комментарию, например `671`. Идентификаторы возвращаются в ответе в `comment.data.files`
- массив с именем файла и содержимым, закодированным в base64, например `["document.pdf", "...base64..."]`. Файл загружается на Диск пользователя
- объект `{"id": 12107}`, где `id` — идентификатор файла Диска, который пользователь может читать

Файлы, которых нет в массиве, открепляются от комментария. Если `files` не передать или передать пустой массив, у комментария не останется файлов ||
|#

{% note warning "" %}

Чтобы сохранить уже прикрепленный файл, передайте его идентификатор числом. Объект `{"id": 671}` метод считает идентификатором файла Диска: прикрепит другой файл, если пользователь может его читать, а прежний файл открепит.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- JS


    ```js
    try
    {
    	const response = await $b24.callMethod(
    		'rpa.comment.update',
    		{
    			"id": 25,
    			"fields": {
    				"description": "Упоминание пользователя с ид 1 ",
    				"files": [
    					15, // идентификатор уже прикрепленного файла
    					[
    						"another_document.pdf", "...base64_decoded_content..."
    					]
    				]
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	console.log('response', result.answer);
    	if(result.error())
    		alert("Error: " + result.error());
    	else
    		console.log(result);
    }
    catch( error )
    {
    	console.error('Error:', error);
    }
    ```

- PHP


    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'rpa.comment.update',
                [
                    'id' => 25,
                    'fields' => [
                        'description' => 'Упоминание пользователя с ид 1',
                        'files'      => [
                            15, // идентификатор уже прикрепленного файла
                            [
                                'another_document.pdf', '...base64_decoded_content...'
                            ]
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        echo 'response: ' . $result['answer'];
        if ($result['error']) {
            echo 'Error: ' . $result['error'];
        } else {
            echo 'Data: ' . print_r($result['data'], true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating comment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'rpa.comment.update',
        {
            "id": 25,
            "fields": {
                "description": "Упоминание пользователя с ид 1 ",
                "files": [
                    15, // идентификатор уже прикрепленного файла
                    [
                        "another_document.pdf", "...base64_decoded_content..."
                    ]
                ]
            }
        },
        function(result) {
            console.log('response', result.answer);
            if(result.error())
                alert("Error: " + result.error());
            else
            console.log(result.data());
        }
    )
    ```

{% endlist %}

## Продолжите изучение 

- [{#T}](./index.md)
- [{#T}](./rpa-comment-add.md)
- [{#T}](./rpa-comment-delete.md)




