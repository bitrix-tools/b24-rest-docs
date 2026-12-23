# Получить список штрихкодов товара catalog.product.barcode.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр каталога товаров», «Просмотр товаров каталога» или «Изменение цены продажи товара» и с правом на чтение товара в инфоблоке

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `catalog.product.barcode.list` возвращает штрихкоды одного простого товара или одной вариации.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../data-types.md) | Фильтр в формате REST 3.0: одно условие `["productId", "=", значение]`, например `[["productId", "=", 6595]]`. Синтаксис фильтра описан в [обзоре REST 3.0](../../rest-v3.md#filter).

`productId` — идентификатор простого товара или вариации, положительное число. Идентификатор простого товара можно получить методом [catalog.product.list](../product/catalog-product-list-rest-v3.md), вариации — методом [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md).

Метод принимает только это условие. Оператор `=` можно не указывать: `[["productId", 6595]]`. Другие операторы, второе условие, группы с логикой `or` и отрицание вызывают ошибку. Чтобы получить штрихкоды нескольких товаров, выполните запрос для каждого товара ||
|| **select**
[`array`](../../data-types.md) | Массив полей штрихкода, которые нужно вернуть в ответе.

Доступные поля:

- `id` — идентификатор записи штрихкода
- `productId` — идентификатор товара или вариации
- `barcode` — штрихкод

Метод возвращает только перечисленные поля, `id` без явного указания не добавляется. Значение `["*"]` не поддерживается.

По умолчанию: все поля ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации. [Описание структуры объекта](#pagination) ||
|#

Сортировка не поддерживается: метод всегда возвращает штрихкоды по возрастанию `id`, то есть в порядке добавления. Параметр `order` с любым полем вызывает ошибку.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Количество записей на странице. Значения больше `1000` уменьшаются до `1000`. Ноль, отрицательное и нечисловое значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Метод пропустит `(page - 1) * limit` записей и не учтет `offset` ||
|| **offset**
[`integer`](../../data-types.md) | Количество записей, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

{% note tip "" %}

У товара может быть до 100 штрихкодов, а по умолчанию метод возвращает 50. Чтобы получить все штрихкоды одним запросом, передайте `"pagination": {"limit": 100}`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/catalog.product.barcode.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["productId","=",6595]],"select":["id","productId","barcode"],"pagination":{"limit":100}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.barcode.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["productId","=",6595]],"select":["id","productId","barcode"],"pagination":{"limit":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.barcode.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductBarcodeListResult = {
      items: {
        id: number
        productId: number
        barcode: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductBarcodeListResult>({
        method: 'catalog.product.barcode.list',
        params: {
          filter: [
            ['productId', '=', 6595],
          ],
          select: ['id', 'productId', 'barcode'],
          pagination: {
            limit: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(item => console.info(item.id, item.barcode))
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
      async function listProductBarcodes() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.barcode.list',
            params: {
              filter: [
                ['productId', '=', 6595],
              ],
              select: ['id', 'productId', 'barcode'],
              pagination: {
                limit: 100,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(item => console.info(item.id, item.barcode))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listProductBarcodes)
    </script>
    ```

- Python

    У методов `catalog.product.barcode.*` REST 3.0 нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `call_method` токена клиента с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.barcode.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["productId", "=", 6595],
                ],
                "select": ["id", "productId", "barcode"],
                "pagination": {
                    "limit": 100,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'catalog.product.barcode.list',
                [
                    'filter' => [
                        ['productId', '=', 6595],
                    ],
                    'select' => ['id', 'productId', 'barcode'],
                    'pagination' => [
                        'limit' => 100,
                    ],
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
        'catalog.product.barcode.list',
        {
            filter: [
                ['productId', '=', 6595],
            ],
            select: ['id', 'productId', 'barcode'],
            pagination: {
                limit: 100,
            },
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
        'catalog.product.barcode.list',
        [
            'filter' => [
                ['productId', '=', 6595],
            ],
            'select' => ['id', 'productId', 'barcode'],
            'pagination' => [
                'limit' => 100,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "catalog.product.barcode.list", b24.Params{
    	"filter": []any{
    		[]any{"productId", "=", 6595},
    	},
    	"select": []string{"id", "productId", "barcode"},
    	"pagination": b24.Params{
    		"limit": 100,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.product.barcode.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID        int    `json:"id"`
    		ProductID int    `json:"productId"`
    		Barcode   string `json:"barcode"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, item := range result.Items {
    	fmt.Println(item.ID, item.Barcode)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["productId", "=", 6595]],
        "select": ["id", "productId", "barcode"],
        "pagination": {"limit": 100}
    });
    let result: Value = client.call_json("catalog.product.barcode.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 3,
                "productId": 6595,
                "barcode": "4601234567893"
            },
            {
                "id": 5,
                "productId": 6595,
                "barcode": "2000000012345"
            }
        ]
    },
    "time": {
        "start": 1796826035,
        "finish": 1796826035.081342,
        "duration": 0.0813419818878174,
        "processing": 0,
        "date_start": "2026-12-09T17:20:35+03:00",
        "date_finish": "2026-12-09T17:20:35+03:00",
        "operating_reset_at": 1796826635,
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
|| **result.items**
[`array`](../../data-types.md) | Массив штрихкодов товара на странице. Состав полей зависит от `select`. [Описание полей](#items). Если у товара нет штрихкодов, возвращается пустой массив ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Общее количество записей метод не возвращает. Если в ответе меньше записей, чем `limit`, страница последняя.

#### Элемент items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор записи штрихкода ||
|| **productId**
[`integer`](../../data-types.md) | Идентификатор товара или вариации ||
|| **barcode**
[`string`](../../data-types.md) | Штрихкод ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации фильтров объекта запроса",
        "validation": [
            {
                "message": "Требуется указать фильтр по обязательному полю `productId`",
                "field": "filter.productId"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Значение поля не может быть пустым | Передайте параметр `filter` с условием по `productId` ||
|| `filter` | productId must be a positive integer. | Передайте в условии положительный идентификатор товара ||
|| `productId` | В поле `productId` требуется тип данных `int` для такого запроса | Передайте идентификатор товара числом, а не строкой ||
|| `productId` | Штрихкоды можно задать только у простого товара или вариации. | Передайте идентификатор простого товара или вариации. У товара с вариациями и у услуги штрихкодов нет ||
|| `id` | В DTO `ProductBarcodeDto` в поле `id` требуется наличие атрибута `Filterable` для такого запроса | Фильтровать можно только по `productId` ||
|| `barcode` | В DTO `ProductBarcodeDto` в поле `barcode` требуется наличие атрибута `Filterable` для такого запроса | Фильтровать можно только по `productId`. Чтобы найти товар по штрихкоду, получите штрихкоды товара и сравните значения в своем коде ||
|| `productId` | В DTO `ProductBarcodeDto` в поле `productId` требуется наличие атрибута `Sortable` для такого запроса | Уберите параметр `order`. Сортировка не поддерживается ||
|#

#### Ошибки фильтра по товару

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.productId` | Требуется указать фильтр по обязательному полю `productId` | Передайте в `filter` одно условие `["productId", "=", значение]`. Ошибка возникает при пустом массиве `filter`, операторе кроме `=`, втором условии, группе с логикой `or` и отрицании ||
|#

#### Ошибка отсутствия товара

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Товара с таким идентификатором нет в торговом каталоге. Проверьте идентификатор методом [catalog.product.list](../product/catalog-product-list-rest-v3.md) или [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `foo` для сущности `ProductBarcodeDto` | Укажите только поля из [описания элемента items](#items). Значение `*` тоже вызывает эту ошибку ||
|#

#### Ошибка формата select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `["barcode"]` | Передайте `select` как массив строк, например `["id","barcode"]` ||
|#

#### Ошибки формата фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Не удается распознать выражение фильтра `Unknown filter condition` | Передайте `filter` массивом условий, например `[["productId","=",6595]]` ||
|| `filter` | Не удается распознать выражение фильтра `Operator "like" is not enabled for dto field "productId".` | Используйте оператор `=` ||
|#

#### Ошибка пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `pagination` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте `limit` положительным числом, `offset` — неотрицательным числом, `page` — числом ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права «Просмотр каталога товаров», «Просмотр товаров каталога» или «Изменение цены продажи товара» либо права на чтение товара в инфоблоке ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-product-barcode-set.md)
- [{#T}](./catalog-product-barcode-field-list.md)
- [{#T}](../product/catalog-product-list-rest-v3.md)
- [{#T}](../product/offer/catalog-product-offer-list-rest-v3.md)
