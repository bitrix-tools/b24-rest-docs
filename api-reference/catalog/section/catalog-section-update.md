# Изменить раздел торгового каталога catalog.section.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр каталога товаров» или «Просмотр товаров каталога», правом «Редактирование товара» и правом на изменение раздела в инфоблоке

Метод `catalog.section.update` изменяет раздел торгового каталога.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`catalog_section.id`](../data-types.md#catalog_section) | Идентификатор раздела каталога ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для обновления раздела каталога ||
|#

### Параметр fields

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **iblockId***
[`catalog_catalog.id`](../data-types.md#catalog_catalog) | Идентификатор инфоблока.

Для получения существующих идентификаторов необходимо использовать [catalog.catalog.list](../catalog/catalog-catalog-list.md) ||
|| **iblockSectionId**
[`catalog_section.id`](../data-types.md#catalog_section) | Идентификатор родительского раздела.

Для получения существующих идентификаторов необходимо использовать [catalog.section.list](./catalog-section-list.md)
||
|| **name***
[`string`](../../data-types.md) | Название раздела каталога ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор.

Можно использовать для синхронизации текущего раздела каталога с аналогичной позицией во внешней системе ||
|| **code**
[`string`](../../data-types.md) | Код раздела каталога. Должен быть уникальным ||
|| **sort**
[`integer`](../../data-types.md) | Сортировка ||
|| **active**
[`string`](../../data-types.md) | Индикатор активности раздела каталога:
- `Y` — активен
- `N` — неактивен ||
|| **description**
[`string`](../../data-types.md) | Описание раздела каталога||
|| **descriptionType**
[`string`](../../data-types.md) | Тип описания. Доступные типы: `text`, `html` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "id": 32,
        "fields": {
            "iblockId": 14,
            "name": "Детские игрушки",
            "description": "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
            "descriptionType": "html"
        }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.section.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
        "id": 32,
        "fields": {
            "iblockId": 14,
            "name": "Детские игрушки",
            "description": "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
            "descriptionType": "html"
        },
        "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/catalog.section.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CatalogSectionUpdateResult = {
      section: {
        active: string
        code: string | null
        description: string
        descriptionType: string
        iblockId: number
        iblockSectionId: number | null
        id: number
        name: string
        sort: number
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CatalogSectionUpdateResult>({
        method: 'catalog.section.update',
        params: {
          id: 32,
          fields: {
            iblockId: 14,
            name: 'Toy products for children',
            description: '<H1>Toy products for children</H1> <p>Products for kids</p>',
            descriptionType: 'html',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated section:', result.section.id, result.section.name)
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
      async function updateCatalogSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.section.update',
            params: {
              id: 32,
              fields: {
                iblockId: 14,
                name: 'Toy products for children',
                description: '<H1>Toy products for children</H1> <p>Products for kids</p>',
                descriptionType: 'html',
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
          console.info('Updated section:', result.section.id, result.section.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateCatalogSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.section.update(
            bitrix_id=32,
            fields={
                "iblockId": 14,
                "name": "Детские игрушки",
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
                'catalog.section.update',
                [
                    'id' => 32,
                    'fields' => [
                        'iblockId'        => 14,
                        'name'            => 'Детские игрушки',
                        'description'     => "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
                        'descriptionType' => "html",
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating catalog section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.section.update',
        {
            id: 32,
            fields: {
                iblockId: 14,
                name: 'Детские игрушки',
                description: "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
                descriptionType: "html"
            }
        },
        function(result)
        {
            if(result.error())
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
        'catalog.section.update',
        [
            'id' => 32,
            'fields' => [
                'iblockId' => 14,
                'name' => 'Детские игрушки',
                'description' => '<H1>Детские игрушки</H1> <p>Товары для детей</p>',
                'descriptionType' => 'html'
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
    res, err := client.Core().Call(ctx, "catalog.section.update", b24.Params{
    	"id": 32,
    	"fields": b24.Params{
    		"iblockId":        14,
    		"name":            "Детские игрушки",
    		"description":     "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
    		"descriptionType": "html",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.section.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "section".
    raw, ok := b24.Unwrap(res.Result, "section")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа section")
    }

    var item struct {
    	Active          string `json:"active"`
    	Code            string `json:"code"`
    	Description     string `json:"description"`
    	DescriptionType string `json:"descriptionType"`
    	IblockID        b24.ID `json:"iblockId"`
    	IblockSectionID b24.ID `json:"iblockSectionId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Active, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 32,
        "fields": {
            "iblockId": 14,
            "name": "Детские игрушки",
            "description": "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
            "descriptionType": "html"
        }
    });
    let result: Value = client.call_json("catalog.section.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "section": {
            "active": "Y",
            "code": "toys1",
            "description": "<H1>Детские игрушки</H1> <p>Товары для детей</p>",
            "descriptionType": "html",
            "iblockId": 14,
            "iblockSectionId": 13,
            "id": 32,
            "name": "Детские игрушки",
            "sort": 100,
            "xmlId": "myXmlId"
        }
    },
    "time": {
        "start": 1712327086.69665,
        "finish": 1712327086.95303,
        "duration": 0.256376028060913,
        "processing": 0.0112268924713135,
        "date_start": "2024-04-05T16:24:46+02:00",
        "date_finish": "2024-04-05T16:24:46+02:00",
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
|| **result.section**
[`catalog_section`](../data-types.md#catalog_section) | Объект с информацией об обновленном разделе каталога ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200700300030",
    "error_description": "section does not exist."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300010` | Access Denied | Нет права «Просмотр каталога товаров» или «Просмотр товаров каталога» ||
|| `400` | `200040300020` | Access Denied | Нет права «Редактирование товара» в каталоге ||
|| `400` | `200040300040` | Access Denied | Нет права на изменение раздела в инфоблоке ||
|| `400` | `200040300050` | Access Denied | Нет права на привязку к родительскому разделу из `iblockSectionId` ||
|| `400` | `200700300030` | section does not exist. | Раздела с указанным `id` не существует ||
|| `400` | `200700300050` | Iblock is not exists | Родительский раздел из `iblockSectionId` не найден ||
|| `400` | `200700300010` | Текст ошибки | Раздел не сохранен, например, родительский раздел находится в другом инфоблоке ||
|| `400` | `200700300040` | Duplicate entry for key [code] | Раздел с таким `code` уже есть в инфоблоке. Ошибка возникает, если в настройках инфоблока включена уникальность символьного кода раздела ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан обязательный параметр `id` ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан обязательный параметр `fields` ||
|| `400` | `0` | Required fields: iblockId, name | В `fields` не переданы обязательные поля `iblockId` или `name` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-section-add.md)
- [{#T}](./catalog-section-get.md)
- [{#T}](./catalog-section-list.md)
- [{#T}](./catalog-section-delete.md)
- [{#T}](./catalog-section-get-fields.md)
