# Обновить единицу измерения catalog.measure.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр каталога товаров» или «Просмотр и выбор склада» и правом «Создание и изменение единиц измерения»

Метод `catalog.measure.update` обновляет единицу измерения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`catalog_measure.id`](../data-types.md#catalog_measure) | Идентификатор единицы измерения ||
|| **fields***
[`object`](../../data-types.md) | Значения полей для обновления единицы измерения [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`integer`](../../data-types.md) | Уникальный код единицы измерения ||
|| **isDefault**
[`string`](../../data-types.md) | Используется ли текущая единица измерения в качестве единицы измерения по умолчанию для новых товаров. Возможные значения:
- `Y` — да
- `N` — нет

Только одна единица измерения из всего справочника может принимать значение `Y`. Чтобы сменить единицу по умолчанию, сначала передайте `N` текущей единице, затем `Y` новой.

Повторно передать `Y` единице, которая уже выбрана по умолчанию, нельзя: метод вернет ошибку `200600000010` ||
|| **measureTitle**
[`string`](../../data-types.md) | Название единицы измерения
||
|| **symbol**
[`string`](../../data-types.md) | Условное обозначение
||
|| **symbolIntl**
[`string`](../../data-types.md) | Международное условное обозначение
||
|| **symbolLetterIntl**
[`string`](../../data-types.md) | Международное кодовое буквенное обозначение
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8,"fields":{"symbol":"пар","symbolLetterIntl":"nrp","symbolIntl":"pr. 2"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.measure.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8,"fields":{"symbol":"пар","symbolLetterIntl":"nrp","symbolIntl":"pr. 2"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.measure.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MeasureUpdateResult = {
      measure: {
        code: number
        id: number
        isDefault: string
        measureTitle: string | null
        symbol: string
        symbolIntl: string
        symbolLetterIntl: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<MeasureUpdateResult>({
        method: 'catalog.measure.update',
        params: {
          id: 8,
          fields: {
            symbol: 'пар',
            symbolLetterIntl: 'nrp',
            symbolIntl: 'pr. 2',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.measure.id, result.measure.symbol)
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
      async function updateMeasure() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.measure.update',
            params: {
              id: 8,
              fields: {
                symbol: 'пар',
                symbolLetterIntl: 'nrp',
                symbolIntl: 'pr. 2',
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
          console.info(result.measure.id, result.measure.symbol)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateMeasure)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.measure.update(
            bitrix_id=8,
            fields={
                "symbol": "пар",
                "symbolLetterIntl": "nrp",
                "symbolIntl": "pr. 2",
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
                'catalog.measure.update',
                [
                    'id' => 8,
                    'fields' => [
                        'symbol'           => 'пар',
                        'symbolLetterIntl' => 'nrp',
                        'symbolIntl'       => 'pr. 2',
                    ],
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
        'catalog.measure.update',
        {
            id: 8,
            fields: {
                symbol: 'пар',
                symbolLetterIntl: 'nrp',
                symbolIntl: 'pr. 2'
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
        'catalog.measure.update',
        [
            'id' => 8,
            'fields' => [
                'symbol' => 'пар',
                'symbolLetterIntl' => 'nrp',
                'symbolIntl' => 'pr. 2'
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
    res, err := client.Core().Call(ctx, "catalog.measure.update", b24.Params{
        "id": 8,
    	"fields": b24.Params{
    		"symbol":           "пар",
    		"symbolLetterIntl": "nrp",
    		"symbolIntl":       "pr. 2",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.measure.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "measure".
    raw, ok := b24.Unwrap(res.Result, "measure")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа measure")
    }

    var item struct {
    	Code         int    `json:"code"`
    	ID           b24.ID `json:"id"`
    	IsDefault    string `json:"isDefault"`
    	MeasureTitle string `json:"measureTitle"`
    	Symbol       string `json:"symbol"`
    	SymbolIntl   string `json:"symbolIntl"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Code, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 8,
        "fields": {
            "symbol": "пар",
            "symbolLetterIntl": "nrp",
            "symbolIntl": "pr. 2"
        }
    });
    let result: Value = client.call_json("catalog.measure.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "measure": {
            "code": 715,
            "id": 8,
            "isDefault": "N",
            "measureTitle": "Пара",
            "symbol": "пар",
            "symbolIntl": "pr. 2",
            "symbolLetterIntl": "nrp"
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
[`object`](../../data-types.md) | Результат запроса [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **measure**
[`catalog_measure`](../data-types.md#catalog_measure) | Обновленная единица измерения ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "200600000000",
    "error_description": "Duplicate entry for key [code]"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `200040300020` | `Access Denied` | Нет доступа к редактированию ||
|| `400` | `200600000000` | `Duplicate entry for key [code]` | Единица измерения с таким `code` уже существует ||
|| `400` | `200600000010` | `default value can be set once [isDefault]` | Единица измерения по умолчанию уже существует. Ошибка приходит и при повторной передаче `Y` единице, которая уже выбрана по умолчанию ||
|| `400` | `200600000020` | `measure does not exist.` | Единицы измерения с таким `id` не существует ||
|| `400` | `100` | `Could not find value for parameter {id}` | Не передан обязательный параметр `id` ||
|| `400` | `100` | `Could not find value for parameter {fields}` | Не передан обязательный параметр `fields` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./catalog-measure-add.md)
- [{#T}](./catalog-measure-get.md)
- [{#T}](./catalog-measure-list.md)
- [{#T}](./catalog-measure-delete.md)
- [{#T}](./catalog-measure-get-fields.md)
