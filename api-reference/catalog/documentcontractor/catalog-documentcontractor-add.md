# Добавить поставщика к документу складского учета catalog.documentcontractor.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правами «Просмотр» и «Создание и редактирование» на документы типа «Приход», правами «Просмотр раздела Складской учет» и «Просмотр каталога товаров»

Метод `catalog.documentcontractor.add` создает привязку поставщика, контакта или компании к документу складского учета.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Поля привязки [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **documentId***
[`catalog_document.id`](../data-types.md#catalog_document) | Идентификатор документа складского учета типа «Приход» `A`.
Получить можно методом [catalog.document.list](../document/catalog-document-list.md) ||
|| **entityTypeId***
[`integer`](../../crm/data-types.md#object_type) | Тип объекта CRM:
- `3` — контакт
- `4` — компания ||
|| **entityId***
[`integer`](../../data-types.md) | Идентификатор элемента CRM, контакта или компании, из категории «Поставщик». Существование контакта или компании метод не проверяет: несуществующий идентификатор сохранится без ошибки.

Чтобы получить идентификаторы поставщиков:
1. Получите идентификатор категории с кодом `CATALOG_CONTRACTOR_CONTACT` для контактов или `CATALOG_CONTRACTOR_COMPANY` для компаний методом [crm.category.list](../../crm/universal/category/crm-category-list.md).
2. Используйте полученный `categoryId` в фильтре запроса [crm.item.list](../../crm/universal/crm-item-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"documentId":73,"entityTypeId":3,"entityId":2185}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.documentcontractor.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"documentId":73,"entityTypeId":3,"entityId":2185},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.documentcontractor.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentContractorAddResult = {
      documentContractor: {
        documentId: number
        entityId: number
        entityTypeId: number
        id: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentContractorAddResult>({
        method: 'catalog.documentcontractor.add',
        params: {
          fields: {
            documentId: 73,
            entityTypeId: 3,
            entityId: 2185,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.documentContractor.id, result.documentContractor)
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
      async function addDocumentContractor() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.documentcontractor.add',
            params: {
              fields: {
                documentId: 73,
                entityTypeId: 3,
                entityId: 2185,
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
          console.info(result.documentContractor.id, result.documentContractor)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addDocumentContractor)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.documentcontractor.add(
            fields={
                "documentId": 73,
                "entityTypeId": 3,
                "entityId": 2185,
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
                'catalog.documentcontractor.add',
                [
                    'fields' => [
                        'documentId' => 73,
                        'entityTypeId' => 3,
                        'entityId' => 2185
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        if ($result) {
            echo 'Success: ' . print_r($result, true);
        }
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding contractor binding: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.documentcontractor.add',
        {
            fields: {
                documentId: 73,
                entityTypeId: 3,
                entityId: 2185
            }
        },
        function(result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.documentcontractor.add',
        [
            'fields' => [
                'documentId' => 73,
                'entityTypeId' => 3,
                'entityId' => 2185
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
    res, err := client.Core().Call(ctx, "catalog.documentcontractor.add", b24.Params{
    	"fields": b24.Params{
    		"documentId":   73,
    		"entityTypeId": 3,
    		"entityId":     2185,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.documentcontractor.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "documentContractor".
    raw, ok := b24.Unwrap(res.Result, "documentContractor")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа documentContractor")
    }

    var item struct {
    	DocumentID   b24.ID `json:"documentId"`
    	EntityID     b24.ID `json:"entityId"`
    	EntityTypeID b24.ID `json:"entityTypeId"`
    	ID           b24.ID `json:"id"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.DocumentID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {"documentId": 73, "entityTypeId": 3, "entityId": 2185}
    });
    let result: Value = client.call_json("catalog.documentcontractor.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "documentContractor": {
            "documentId": 73,
            "entityId": 2185,
            "entityTypeId": 3,
            "id": 15
        }
    },
    "time": {
        "start": 1766469835,
        "finish": 1766469835.824666,
        "duration": 0.8246660232543945,
        "processing": 0,
        "date_start": "2025-12-23T09:03:55+03:00",
        "date_finish": "2025-12-23T09:03:55+03:00",
        "operating_reset_at": 1766470435,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа ||
|| **result.documentContractor**
[`catalog_documentContractor`](../data-types.md#catalog_documentcontractor) | Объект с данными созданной привязки поставщика к документу складского учета ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Store document was not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `0` | Required fields: documentId, entityTypeId, entityId | В `fields` нет обязательных полей. В тексте перечислены только непереданные поля ||
|| `400` | `0` | Store document was not found | Документа с указанным `documentId` нет или он недоступен пользователю ||
|| `400` | `0` | Type of store document is wrong | Документ не является документом прихода `A` ||
|| `400` | `0` | Unable to edit conducted document | Документ уже проведен ||
|| `400` | `0` | Wrong entity type id | В `entityTypeId` передано значение, отличное от `3` и `4` ||
|| `400` | `0` | Wrong entity id | В `entityId` передан `0` ||
|| `400` | `0` | This contractor has been already bound to this document | Такая привязка уже существует ||
|| `400` | `0` | This document already has a Company contractor | К документу уже привязана компания ||
|| `400` | `0` | Access denied | Недостаточно прав для изменения документа ||
|| `400` | `0` | Contractors should be provided by CRM | Поставщики в Битрикс24 ведутся не в CRM ||
|#

{% include [Системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-documentcontractor-list.md)
- [{#T}](./catalog-documentcontractor-delete.md)
- [{#T}](./catalog-documentcontractor-get-fields.md)
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-contractor.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/how-to-get-contractors.md)
