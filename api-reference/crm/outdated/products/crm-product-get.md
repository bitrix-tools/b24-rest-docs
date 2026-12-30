# Получить товар по идентификатору crm.product.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте [catalog.product.get](../../../catalog/product/catalog-product-get.md).

{% endnote %}

Метод `crm.product.get` возвращает товар по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор товара ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    [[ "${PRODUCT_ID:-}" =~ ^[1-9][0-9]*$ ]] && curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":'"${PRODUCT_ID:?Укажите числовой PRODUCT_ID}"'}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.product.get
    ```

- cURL (OAuth)

    ```bash
    [[ "${PRODUCT_ID:-}" =~ ^[1-9][0-9]*$ ]] && curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":'"${PRODUCT_ID:?Укажите числовой PRODUCT_ID}"',"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.product.get
    ```

- JS


    ```js
    try
    {
    	const id = prompt("Введите ID");
    	const response = await $b24.callMethod(
    		"crm.product.get",
    		{ id: id }
    	);
    
    	const result = response.getData().result;
    	console.dir(result);
    }
    catch(error)
    {
    	console.error(error);
    }
    ```

- PHP

    ```php        
    try {
        $productId = 1; // Example product ID
        $productService = $serviceBuilder->getCRMScope()->product();
        $productResult = $productService->get($productId);
        $itemResult = $productResult->product();
        
        print("ID: " . $itemResult->ID . "\n");
        print("Catalog ID: " . $itemResult->CATALOG_ID . "\n");
        print("Price: " . $itemResult->PRICE . "\n");
        print("Currency ID: " . $itemResult->CURRENCY_ID . "\n");
        print("Name: " . $itemResult->NAME . "\n");
        print("Code: " . $itemResult->CODE . "\n");
        print("Description: " . $itemResult->DESCRIPTION . "\n");
        print("Description Type: " . $itemResult->DESCRIPTION_TYPE . "\n");
        print("Active: " . $itemResult->ACTIVE . "\n");
        print("Section ID: " . $itemResult->SECTION_ID . "\n");
        print("Sort: " . $itemResult->SORT . "\n");
        print("VAT ID: " . $itemResult->VAT_ID . "\n");
        print("VAT Included: " . $itemResult->VAT_INCLUDED . "\n");
        print("Measure: " . $itemResult->MEASURE . "\n");
        print("XML ID: " . $itemResult->XML_ID . "\n");
        print("Preview Picture: " . $itemResult->PREVIEW_PICTURE . "\n");
        print("Detail Picture: " . $itemResult->DETAIL_PICTURE . "\n");
        print("Date Create: " . $itemResult->DATE_CREATE . "\n");
        print("Timestamp X: " . $itemResult->TIMESTAMP_X . "\n");
        print("Modified By: " . $itemResult->MODIFIED_BY . "\n");
        print("Created By: " . $itemResult->CREATED_BY . "\n");
    } catch (\Throwable $e) {
        print("Error: " . $e->getMessage() . "\n");
    }
    ```

- BX24.js

    ```js
    var id = prompt("Введите ID");
    BX24.callMethod(
        "crm.product.get",
        { id: id },
        function(result)
        {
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

    $id = 'your_product_id'; // Replace 'your_product_id' with the actual product ID

    $result = CRest::call(
        'crm.product.get',
        [
            'id' => $id
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.product.get", b24.Params{
    	"id": "your_product_id",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.product.get: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": "your_product_id"});
    let result: Value = client.call_json("crm.product.get", &params).await?;
    ```

{% endlist %}





