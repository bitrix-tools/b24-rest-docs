# Задать штрихкоды товара catalog.product.barcode.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Редактирование товара» и с правом на изменение товара в инфоблоке

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `catalog.product.barcode.set` заменяет все штрихкоды простого товара или вариации переданным списком и возвращает сохраненные штрихкоды.

{% note warning "" %}

Штрихкоды, которых нет в списке `barcodes`, метод удаляет. Чтобы добавить штрихкод и сохранить прежние, получите текущий список методом [catalog.product.barcode.list](./catalog-product-barcode-list.md) и передайте его вместе с новым штрихкодом.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **productId***
[`integer`](../../data-types.md) | Идентификатор простого товара или вариации, положительное число.

Идентификатор простого товара можно получить методом [catalog.product.list](../product/catalog-product-list-rest-v3.md), вариации — методом [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md).

У товара с вариациями и у услуги штрихкодов нет, для них метод вернет ошибку. Штрихкоды задаются каждой вариации отдельно ||
|| **barcodes***
[`array`](../../data-types.md) | Массив строк — полный список штрихкодов товара после изменения, например `["4601234567893", "2000000012345"]`.

Ограничения:

- не больше 100 штрихкодов в списке
- длина штрихкода — до 100 символов. Допустимы любые символы, не только цифры
- пробелы и переносы строк в начале и в конце штрихкода удаляются
- штрихкоды, которые отличаются только регистром букв, считаются одинаковыми. Повторять штрихкод в списке нельзя
- штрихкод не должен быть занят другим товаром или вариацией каталога

Пустой массив `[]` удаляет все штрихкоды товара ||
|#

Метод проверяет весь список до сохранения. Если хотя бы один штрихкод не прошел проверку, метод ничего не меняет и возвращает ошибки по всем неверным элементам списка. Штрихкоды, которые уже есть у товара и остались в списке, сохраняют свои `id`.

Метод работает со штрихкодами товара из карточки. Штрихкоды отдельных экземпляров, которые задаются в складских документах для товаров с признаком `barcodeMulti`, метод не показывает и не меняет. Эти штрихкоды тоже считаются занятыми.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/catalog.product.barcode.set`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"productId":6595,"barcodes":["4601234567893","2000000012345"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.barcode.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"productId":6595,"barcodes":["4601234567893","2000000012345"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.barcode.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductBarcodeSetResult = {
      items: {
        id: number
        productId: number
        barcode: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductBarcodeSetResult>({
        method: 'catalog.product.barcode.set',
        params: {
          productId: 6595,
          barcodes: ['4601234567893', '2000000012345'],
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
      async function setProductBarcodes() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.barcode.set',
            params: {
              productId: 6595,
              barcodes: ['4601234567893', '2000000012345'],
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

      document.addEventListener('DOMContentLoaded', setProductBarcodes)
    </script>
    ```

- Python

    У методов `catalog.product.barcode.*` REST 3.0 нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `call_method` токена клиента с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.barcode.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "productId": 6595,
                "barcodes": ["4601234567893", "2000000012345"],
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
                'catalog.product.barcode.set',
                [
                    'productId' => 6595,
                    'barcodes' => ['4601234567893', '2000000012345'],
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
        'catalog.product.barcode.set',
        {
            productId: 6595,
            barcodes: ['4601234567893', '2000000012345'],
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
        'catalog.product.barcode.set',
        [
            'productId' => 6595,
            'barcodes' => ['4601234567893', '2000000012345'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "catalog.product.barcode.set", b24.Params{
    	"productId": 6595,
    	"barcodes":  []string{"4601234567893", "2000000012345"},
    })
    if err != nil {
    	return fmt.Errorf("catalog.product.barcode.set: %w", err)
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
        "productId": 6595,
        "barcodes": ["4601234567893", "2000000012345"]
    });
    let result: Value = client.call_json("catalog.product.barcode.set", &params).await?;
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
                "id": 7,
                "productId": 6595,
                "barcode": "2000000012345"
            }
        ]
    },
    "time": {
        "start": 1796826015,
        "finish": 1796826015.216734,
        "duration": 0.21673393249511719,
        "processing": 0,
        "date_start": "2026-12-09T17:20:15+03:00",
        "date_finish": "2026-12-09T17:20:15+03:00",
        "operating_reset_at": 1796826615,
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
[`array`](../../data-types.md) | Массив всех штрихкодов товара после сохранения, по возрастанию `id`. Порядок может отличаться от порядка в запросе: штрихкоды, которые были у товара раньше, идут первыми. [Описание полей](#items). После передачи пустого списка — пустой массив ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент items {#items}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор записи штрихкода ||
|| **productId**
[`integer`](../../data-types.md) | Идентификатор товара или вариации ||
|| **barcode**
[`string`](../../data-types.md) | Штрихкод без пробелов в начале и в конце ||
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
                "message": "Штрихкод «4601234567893» из barcodes[1] уже используется в каталоге.",
                "field": "barcodes"
            },
            {
                "message": "Штрихкод barcodes[2] пустой.",
                "field": "barcodes"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

Ошибки в элементах списка `barcodes` метод возвращает все сразу. В тексте ошибки указан номер элемента списка, начиная с `0`.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `productId` | Обязательное поле `productId` не указано | Передайте параметр `productId` ||
|| `productId` | Значение поля должно быть не меньше, чем 1 | Передайте в `productId` положительное число ||
|| `productId` | В поле `productId` требуется тип данных `int` для такого запроса | Передайте идентификатор товара числом ||
|| `productId` | Штрихкоды можно задать только у простого товара или вариации. | Передайте идентификатор простого товара или вариации. У товара с вариациями задайте штрихкоды каждой вариации ||
|| `barcodes` | Обязательное поле `barcodes` не указано | Передайте параметр `barcodes`. Чтобы удалить все штрихкоды, передайте пустой массив ||
|| `barcodes` | В поле `barcodes` требуется тип данных `array` для такого запроса | Передайте `barcodes` массивом, даже если штрихкод один ||
|| `barcodes` | Передайте штрихкоды списком строк без ключей. | Передайте массив строк, а не объект ||
|| `barcodes` | Слишком длинный список штрихкодов: передано 101, допустимо не больше 100. | Сократите список до 100 штрихкодов ||
|| `barcodes` | Штрихкод barcodes[4] должен быть строкой. | Передайте штрихкод строкой, например `"4601234567893"` вместо числа ||
|| `barcodes` | Штрихкод barcodes[2] пустой. | Уберите из списка пустую строку и строку из одних пробелов ||
|| `barcodes` | Штрихкод barcodes[0] слишком длинный: предельная длина в символах — 100. | Сократите штрихкод до 100 символов ||
|| `barcodes` | Штрихкод «4607001234578» повторяется в списке: barcodes[5]. | Уберите повтор. Штрихкоды, которые отличаются только регистром букв, тоже считаются повтором ||
|| `barcodes` | Штрихкод «4601234567893» из barcodes[1] уже используется в каталоге. | Штрихкод занят другим товаром, вариацией или экземпляром товара на складе. Уберите его из списка или сначала удалите у другого товара ||
|| `barcodes` | Не удалось сохранить штрихкоды. Повторите запрос. | Штрихкоды этого товара одновременно меняет другой запрос. Повторите вызов позже ||
|#

#### Ошибка отсутствия товара

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Товара с таким идентификатором нет в торговом каталоге. Проверьте идентификатор методом [catalog.product.list](../product/catalog-product-list-rest-v3.md) или [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права «Редактирование товара» или права на изменение товара в инфоблоке ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-product-barcode-list.md)
- [{#T}](./catalog-product-barcode-field-list.md)
- [{#T}](../product/catalog-product-list-rest-v3.md)
- [{#T}](../product/offer/catalog-product-offer-list-rest-v3.md)
