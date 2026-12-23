# Изменить ресурс v 3.0 booking.resource.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `booking.resource.update` изменяет поля ресурса онлайн-записи. Поля, которые не переданы, сохраняют прежние значения. График работы метод не меняет — для этого есть метод [booking.resource.slots.set](./slots/booking-resource-slots-set-rest-v3.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор ресурса.

Идентификаторы ресурсов можно получить методом [booking.resource.list](./booking-resource-list-rest-v3.md) ||
|| **fields***
[`object`](../../data-types.md) | Новые значения полей. Поля те же, что у метода [booking.resource.add](./booking-resource-add-rest-v3.md#fields), обязательных среди них нет ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть в ответе. [Поля ресурса](./booking-resource-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|#

`null` принимают только два поля: `description` — описание очищается, `dealCategoryId` — выбор воронки снимается. На `null` в других полях, например в `name`, метод отвечает ошибкой «Invalid JSON field type.». Параметр `filter` метод не поддерживает.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resource.update`

{% endnote %}

Примеры меняют описание ресурса `99`, запрещают пересечение бронирований и выбирают общую воронку сделок.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":99,"fields":{"description":"Второй этаж","isOverbookingAllowed":false,"dealCategoryId":0},"select":["id","name","description","isOverbookingAllowed","dealCategoryId"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":99,"fields":{"description":"Второй этаж","isOverbookingAllowed":false,"dealCategoryId":0},"select":["id","name","description","isOverbookingAllowed","dealCategoryId"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        name: string
        description: string
        isOverbookingAllowed: boolean
        dealCategoryId: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.update',
        params: {
          id: 99,
          fields: {
            description: 'Второй этаж',
            isOverbookingAllowed: false,
            dealCategoryId: 0,
          },
          select: ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function callResourceUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.update',
            params: {
              id: 99,
              fields: {
                description: 'Второй этаж',
                isOverbookingAllowed: false,
                dealCategoryId: 0,
              },
              select: ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourceUpdate)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 99,
                "fields": {
                    "description": "Второй этаж",
                    "isOverbookingAllowed": False,
                    "dealCategoryId": 0,
                },
                "select": ["id", "name", "description", "isOverbookingAllowed", "dealCategoryId"],
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.resource.update',
                [
                    'id' => 99,
                    'fields' => [
                        'description' => 'Второй этаж',
                        'isOverbookingAllowed' => false,
                        'dealCategoryId' => 0,
                    ],
                    'select' => ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
                ],
                ApiVersion::v3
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'booking.resource.update',
        {
            id: 99,
            fields: {
                description: 'Второй этаж',
                isOverbookingAllowed: false,
                dealCategoryId: 0,
            },
            select: ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.resource.update',
        [
            'id' => 99,
            'fields' => [
                'description' => 'Второй этаж',
                'isOverbookingAllowed' => false,
                'dealCategoryId' => 0,
            ],
            'select' => ['id', 'name', 'description', 'isOverbookingAllowed', 'dealCategoryId'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.resource.update", b24.Params{
    	"id":     99,
    	"fields": b24.Params{
    		"description":          "Второй этаж",
    		"isOverbookingAllowed": false,
    		"dealCategoryId":       0,
    	},
    	"select": []string{"id", "name", "description", "isOverbookingAllowed", "dealCategoryId"},
    })
    if err != nil {
    	return fmt.Errorf("booking.resource.update: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID                   int    `json:"id"`
    	Name                 string `json:"name"`
    	Description          string `json:"description"`
    	IsOverbookingAllowed bool   `json:"isOverbookingAllowed"`
    	DealCategoryID       int    `json:"dealCategoryId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 99,
        "fields": {
            "description": "Второй этаж",
            "isOverbookingAllowed": false,
            "dealCategoryId": 0
        },
        "select": [
            "id",
            "name",
            "description",
            "isOverbookingAllowed",
            "dealCategoryId"
        ]
    });
    let result: Value = client.call_json("booking.resource.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 99,
            "name": "W-test v3 Кабинет 1",
            "description": "Второй этаж",
            "isOverbookingAllowed": false,
            "dealCategoryId": 0
        }
    },
    "time": {
        "start": 1797328437.629005,
        "finish": 1797328437.687711,
        "duration": 0.058706045150756836,
        "processing": 0.04527401924133301,
        "date_start": "2026-12-15T12:53:57+03:00",
        "date_finish": "2026-12-15T12:53:57+03:00",
        "operating_reset_at": 1797328980,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../data-types.md) | Ресурс после изменения с полями из `select`. [Поля ресурса](./booking-resource-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Invalid JSON field type.",
                "field": "name"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` ||
|| `-` | Не заполнено значение хотя бы одного обязательного поля: id, filter | Передайте `id` ||
|| `id` | A positive integer identifier is required. | Передайте `id` положительным целым числом ||
|| `filter` | Filtering is not supported for this action. | Уберите `filter` из запроса: метод работает с одним объектом по `id` ||
|| `slotSize` | Slot size must be between 1 and 2147483647 minutes. | Передайте `slotSize` целым числом от `1` ||
|| `skuIds` | Service does not exist. | Проверьте идентификаторы услуг методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) ||
|| `name` | Invalid JSON field type. | Передайте значение того типа, который указан в таблице полей. `null` принимают только `description` и `dealCategoryId` ||
|| `templateTypeReminder` | Unknown notification template. | Передайте шаблон из списка возможных значений поля ||
|| `senderCode` | Unknown notification sender. | Передайте код сервиса отправки, который доступен в Битрикс24 ||
|| `1013` | Ошибка при валидации объекта запроса | Типа ресурса с таким `typeId` нет. Проверьте идентификатор методом [booking.resourcetype.list](./resource-type/booking-resourcetype-list-rest-v3.md) ||
|#

#### Ресурс не найден {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Ресурса с таким `id` нет. Проверьте идентификатор методом [booking.resource.list](./booking-resource-list-rest-v3.md) ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `ResourceDto` | Уберите из `fields` поле, которого нет в [описании параметра](./booking-resource-add-rest-v3.md#fields) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resource.Update` не найден | Напишите имя метода в нижнем регистре: `booking.resource.update` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resource-get-rest-v3.md)
- [{#T}](./booking-resource-add-rest-v3.md)
- [{#T}](./slots/booking-resource-slots-set-rest-v3.md)
- [{#T}](./index.md)
