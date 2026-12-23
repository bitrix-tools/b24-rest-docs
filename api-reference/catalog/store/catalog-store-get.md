# Получить значения полей склада catalog.store.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь, которому склад доступен по праву «Просмотр и выбор склада», или автор склада с правом «Редактирование складов»

Метод `catalog.store.get` возвращает значения всех полей склада по его идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`catalog_store.id`](../data-types.md#catalog_store) | Идентификатор склада.

Получить идентификаторы складов можно методом [catalog.store.list](./catalog-store-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":37}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.store.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":37,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.store.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StoreGetResult = {
      store: {
        active: string
        address: string
        code: string | null
        dateCreate: ISODate
        dateModify: ISODate
        description: string | null
        email: string | null
        gpsN: number | null
        gpsS: number | null
        id: number
        imageId: { id: number; url: string } | null
        issuingCenter: string
        modifiedBy: number | null
        phone: string | null
        schedule: string | null
        sort: number | null
        title: string | null
        userId: number | null
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<StoreGetResult>({
        method: 'catalog.store.get',
        params: {
          id: 37,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Store:', result.store.id, result.store.title, result.store.address)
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
      async function getStore() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.store.get',
            params: {
              id: 37,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Store:', result.store.id, result.store.title, result.store.address)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStore)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.store.get(
            bitrix_id=37,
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
                'catalog.store.get',
                [
                    'id' => 37,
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
        'catalog.store.get',
        {
            id: 37,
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
        'catalog.store.get',
        [
            'id' => 37,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "catalog.store.get", b24.Params{
    	"id": 37,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.store.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "store".
    raw, ok := b24.Unwrap(res.Result, "store")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа store")
    }

    // Необязательные поля могут прийти как null, поэтому для них указатели.
    var item struct {
    	ID            b24.ID   `json:"id"`
    	Title         *string  `json:"title"`
    	Address       string   `json:"address"`
    	Active        string   `json:"active"`
    	IssuingCenter string   `json:"issuingCenter"`
    	GpsN          *float64 `json:"gpsN"`
    	GpsS          *float64 `json:"gpsS"`
    	Phone         *string  `json:"phone"`
    	Schedule      *string  `json:"schedule"`
    	Sort          *int     `json:"sort"`
    	Code          *string  `json:"code"`
    	XMLID         *string  `json:"xmlId"`
    	ImageID       *struct {
    		ID  int    `json:"id"`
    		URL string `json:"url"`
    	} `json:"imageId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Address)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 37});
    let result: Value = client.call_json("catalog.store.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "store": {
            "active": "Y",
            "address": "Калининград, Московский проспект, 52",
            "code": "store_kgd",
            "dateCreate": "2026-11-05T13:19:57+03:00",
            "dateModify": "2026-11-05T13:20:13+03:00",
            "description": "Основной склад розничных товаров",
            "email": "store-kgd@example.com",
            "gpsN": 54.71411,
            "gpsS": 20.56675,
            "id": 37,
            "imageId": null,
            "issuingCenter": "N",
            "modifiedBy": 1269,
            "phone": "+7 (4012) 21-28-51",
            "schedule": "Пн-Вс 10:00-22:00",
            "sort": 200,
            "title": "Склад на Московском",
            "userId": 1269,
            "xmlId": "store-kgd-01"
        }
    },
    "time": {
        "start": 1793874019,
        "finish": 1793874019.396691,
        "duration": 0.39669108390808105,
        "processing": 0,
        "date_start": "2026-11-05T13:20:19+03:00",
        "date_finish": "2026-11-05T13:20:19+03:00",
        "operating_reset_at": 1793874600,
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
|| **result.store**
[`catalog_store`](../data-types.md#catalog_store) | Объект со всеми полями склада. Пустые поля приходят со значением `null`.

Если у склада есть изображение, `imageId` содержит объект с идентификатором файла `id` и ссылкой на изображение `url`, например `{"id": 57, "url": "https://cdn-ru.bitrix24.ru/.../store.png"}` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "201100000000",
    "error_description": "store does not exist."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300010` | Access Denied | У пользователя нет права «Просмотр каталога товаров» или «Просмотр и выбор склада», либо этот склад ему недоступен ||
|| `400` | `201100000000` | store does not exist. | Склад с указанным `id` не найден. Ту же ошибку метод возвращает, если в `id` передана строка, которая не является числом ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан параметр `id` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-store-add.md)
- [{#T}](./catalog-store-update.md)
- [{#T}](./catalog-store-list.md)
- [{#T}](./catalog-store-delete.md)
- [{#T}](./catalog-store-get-fields.md)
