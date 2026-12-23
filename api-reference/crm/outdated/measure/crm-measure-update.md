# Изменить единицу измерения crm.measure.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте [catalog.measure.update](../../../catalog/measure/catalog-measure-update.md).

{% endnote %}

Метод обновляет существующую единицу измерения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id*** | Идентификатор единицы измерения ||
|| **fields**
[`array`](../../../data-types.md) | [Набор полей](./crm-measure-add.md) — массив вида `array("обновляемое поле"=>"значение"[, ...])`, где обновляемое поле может принимать значения из возвращаемых методом [crm.measure.fields](./crm-measure-fields.md). 

Чтобы узнать требуемый формат полей, выполните метод [crm.measure.fields](./crm-measure-fields.md) и посмотрите формат пришедших значений этих полей 
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"**put_id_here**","fields":{"MEASURE_TITLE":"**put_new_title_here**"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.measure.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":"**put_id_here**","fields":{"MEASURE_TITLE":"**put_new_title_here**"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.measure.update
    ```

- JS


    ```js
    try
    {
    	const id = prompt("Введите ID");
    	const title = prompt("Введите новое наименование для единицы измерения");
    	
    	const response = await $b24.callMethod(
    		"crm.measure.update",
    		{
    			id: id,
    			fields: {
    				"MEASURE_TITLE": title
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	if (result.error())
    		console.error(result.error());
    	else
    		console.info(result);
    }
    catch( error )
    {
    	console.error('Error:', error);
    }
    ```

- PHP


    ```php
    $id = readline("Введите ID");
    $title = readline("Введите новое наименование для единицы измерения");
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.measure.update',
                [
                    'id' => $id,
                    'fields' => [
                        'MEASURE_TITLE' => $title
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
        } else {
            echo 'Success: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating measure: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    var id = prompt("Введите ID");
    var title = prompt("Введите новое наименование для единицы измерения");
    BX24.callMethod(
        "crm.measure.update",
        {
            id: id,
            fields: {
                "MEASURE_TITLE": title
            }
        },
        function (result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.info(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $id = ''; // Set the ID here
    $title = ''; // Set the new title here

    $result = CRest::call(
        'crm.measure.update',
        [
            'id' => $id,
            'fields' => [
                'MEASURE_TITLE' => $title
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
    res, err := client.Core().Call(ctx, "crm.measure.update", b24.Params{
    	"id": "**put_id_here**",
    	"fields": b24.Params{
    		"MEASURE_TITLE": "**put_new_title_here**",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.measure.update: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": std::env::var("B24_ID")?,
        "fields": {"MEASURE_TITLE": std::env::var("B24_NEW_TITLE")?}
    });
    let result: Value = client.call_json("crm.measure.update", &params).await?;
    ```

{% endlist %}

## Продолжите изучение

- [{#T}](./crm-measure-add.md)
- [{#T}](./crm-measure-get.md)
- [{#T}](./crm-measure-list.md)
- [{#T}](./crm-measure-delete.md)
- [{#T}](./crm-measure-fields.md)




