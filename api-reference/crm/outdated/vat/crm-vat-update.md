# Обновить существующую ставку НДС crm.vat.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами администратора CRM

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте [catalog.vat.update](../../../catalog/vat/catalog-vat-update.md).

{% endnote %}

Метод `crm.vat.update` обновляет параметры существующей ставки НДС.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id*** 
[`integer`](../../../data-types.md) | Идентификатор ставки НДС, которую нужно обновить. Получить список ставок можно методом [crm.vat.list](./crm-vat-list.md) ||
|| **fields*** 
[`object`](../../../data-types.md) | Массив полей для обновления. Список доступных полей описан [ниже](#fields)  ||
|#

### Параметр fields {#fields}

#|
|| **Название**
 `тип` | **Описание** ||
|| **ACTIVE** 
[`string`](../../../data-types.md) | Активность ставки:
- `Y` — активна,
- `N` — неактивна.
||
|| **C_SORT** 
[`integer`](../../../data-types.md) | Сортировка||
|| **NAME***
[`string`](../../../data-types.md) | Название ставки ||
|| **RATE*** 
[`double`](../../../data-types.md) | Значение ставки НДС, % ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"id":7,"fields":{"ACTIVE":"N","NAME":"НДС 20% (неактивна)"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.vat.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7,"fields":{"ACTIVE":"N","NAME":"НДС 20% (неактивна)"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.vat.update
    ```

- JS


    ```js
    try
    {
    	const response = await $b24.callMethod(
    		"crm.vat.update",
    		{
    			id: 7,
    		fields: {
    				ACTIVE: "N",
    				NAME: "НДС 20% (неактивна)"
    			}
    		}
    	);
    	
    	const result = response.getData().result;
    	if (result.error()) {
    		console.error(result.error());
    	} else {
    		console.dir(result);
    	}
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
                'crm.vat.update',
                [
                    'id' => 7,
                    'fields' => [
                        'ACTIVE' => 'N',
                        'NAME' => 'НДС 20% (неактивна)'
                    ],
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
        echo 'Error updating VAT: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.vat.update",
        {
            id: 7,
            fields: {
                ACTIVE: "N",
                NAME: "НДС 20% (неактивна)"
            }
        },
        function(result) {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.vat.update',
        [
            'id' => 7,
            'fields' => [
                'ACTIVE' => 'N',
                'NAME' => 'НДС 20% (неактивна)'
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
    res, err := client.Core().Call(ctx, "crm.vat.update", b24.Params{
    	"id": 7,
    	"fields": b24.Params{
    		"ACTIVE": "N",
    		"NAME":   "НДС 20% (неактивна)",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.vat.update: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 7,
        "fields": {"ACTIVE": "N", "NAME": "НДС 20% (неактивна)"}
    });
    let result: Value = client.call_json("crm.vat.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 13,
    "time": {
        "start": 1752045209.496356,
        "finish": 1752045209.539975,
        "duration": 0.04361891746520996,
        "processing": 0.009280920028686523,
        "date_start": "2025-07-09T10:13:29+03:00",
        "date_finish": "2025-07-09T10:13:29+03:00",
        "operating_reset_at": 1752045809,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа, содержит идентификатор обновленной ставки ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "Invalid identifier.",
    "error_description": "Передан некорректный идентификатор."
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `400`     | `The Commercial Catalog module is not installed.` | Модуль catalog не установлен ||
|| `400`     | `Invalid parameters.` | Переданы некорректные параметры ||
|| `400`     | `Access denied.` | Нет прав на выполнение операции ||
|| `400`     | `Invalid identifier.` | Передан некорректный идентификатор ||
|| `400`     | `Error on updating VAT rate.` | Ошибка при обновлении ставки НДС ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-vat-fields.md)
- [{#T}](./crm-vat-list.md)
- [{#T}](./crm-vat-get.md)
- [{#T}](./crm-vat-add.md)
- [{#T}](./crm-vat-delete.md) 




