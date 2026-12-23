# Получить регион по идентификатору или коду documentgenerator.region.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

Метод `documentgenerator.region.get` возвращает данные региона по идентификатору или коду.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`string`](../../data-types.md) | Идентификатор пользовательского региона, например `1`, или код предустановленного региона, например `ru`. Поэтому тип параметра — `string`: идентификатор пользовательского региона можно передать строкой или числом.

Получить идентификатор можно после [создания региона](./document-generator-region-add.md) или методом [получения списка регионов](./document-generator-region-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":"1"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.region.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":"1","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.region.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    // A custom region has id and format fields, a predefined region has code instead of id
    type RegionGetResult = {
      region: {
        id?: string
        code?: string
        title: string
        languageId: string | null
        formatDate?: string | null
        formatDatetime?: string | null
        formatName?: string | null
        phrases: Record<string, string> | []
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<RegionGetResult>({
        method: 'documentgenerator.region.get',
        params: {
          id: '1',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.region.id ?? result.region.code, result.region.title, result.region.languageId)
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
      async function getRegion() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.region.get',
            params: {
              id: '1',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.region.id ?? result.region.code, result.region.title, result.region.languageId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRegion)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.documentgenerator.region.get(
            bitrix_id='1',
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
        $response = $b24Service->core->call(
            'documentgenerator.region.get',
            [
                'id' => '1',
            ]
        );

        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'documentgenerator.region.get',
        {
            id: '1'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'documentgenerator.region.get',
        [
            'id' => '1',
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "documentgenerator.region.get", b24.Params{
    	"id": "1",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("documentgenerator.region.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "region".
    raw, ok := b24.Unwrap(res.Result, "region")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа region")
    }

    var item struct {
    	ID             b24.ID `json:"id"`
    	Title          string `json:"title"`
    	LanguageID     string `json:"languageId"`
    	FormatDate     string `json:"formatDate"`
    	FormatDatetime string `json:"formatDatetime"`
    	FormatName     string `json:"formatName"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Title)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": "1"});
    let result: Value = client.call_json("documentgenerator.region.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "region": {
            "id": "1",
            "title": "Россия (Пользовательский)",
            "languageId": "ru",
            "formatDate": "YYYY-MM-DD",
            "formatDatetime": "DD.MM.YYYY HH:MI:SS",
            "formatName": "#LAST_NAME# #NAME# #SECOND_NAME#",
            "phrases": {
                "TAX_INCLUDED": "Налог включен в цену",
                "TAX_NOT_INCLUDED": "НДС не включен в цену"
            }
        }
    },
    "time": {
        "start": 1774505900,
        "finish": 1774505900.746113,
        "duration": 0.7461130619049072,
        "processing": 0,
        "date_start": "2026-03-26T09:18:20+03:00",
        "date_finish": "2026-03-26T09:18:20+03:00",
        "operating_reset_at": 1774506500,
        "operating": 0
    }
}
```

Пример ответа для предустановленного региона, если передать `"id": "ru"`:

```json
{
    "result": {
        "region": {
            "code": "ru",
            "title": "Россия",
            "languageId": "ru",
            "phrases": {
                "TAX_INCLUDED": "В том числе #NAME#",
                "TAX_NOT_INCLUDED": "#NAME#",
                "TAX_INCLUDED_NOT_VAT": "В том числе #NAME#",
                "TAX_NOT_INCLUDED_NOT_VAT": "#NAME#",
                "UF_TYPE_BOOLEAN_YES": "Да",
                "UF_TYPE_BOOLEAN_NO": "Нет"
            }
        }
    },
    "time": {
        "start": 1796725218,
        "finish": 1796725218.91531,
        "duration": 0.9153099060058594,
        "processing": 0,
        "date_start": "2026-12-08T13:20:18+03:00",
        "date_finish": "2026-12-08T13:20:18+03:00",
        "operating_reset_at": 1796725800,
        "operating": 0.739905834197998
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **region**
[`object`](../../data-types.md) | Данные региона [(подробное описание)](#region) ||
|#

#### Объект region {#region}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Идентификатор пользовательского региона. Для предустановленного региона поле не возвращается ||
|| **code**
[`string`](../../data-types.md) | Код предустановленного региона, например `ru`. Для пользовательского региона поле не возвращается ||
|| **title**
[`string`](../../data-types.md) | Название региона ||
|| **languageId**
[`string`](../../data-types.md) | Идентификатор языка региона. Если язык не задан, возвращается `null` ||
|| **formatDate**
[`string`](../../data-types.md) | Формат даты. Возвращается только для пользовательского региона, если формат не задан — `null` ||
|| **formatDatetime**
[`string`](../../data-types.md) | Формат даты и времени. Возвращается только для пользовательского региона, если формат не задан — `null` ||
|| **formatName**
[`string`](../../data-types.md) | Шаблон полного имени. Возвращается только для пользовательского региона, если шаблон не задан — `null` ||
|| **phrases**
[`object`](../../data-types.md) | Набор фраз в формате `код: текст`, где ключи и значения строковые. Если фраз нет, возвращается пустой массив `[]`.

Примеры ключей: `TAX_INCLUDED`, `TAX_NOT_INCLUDED`

Список полей шаблона можно получить методом [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md)
||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Регион не найден"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {id} | Обязательный параметр `id` не передан ||
|| `400` | `0` | Регион не найден | В параметре `id` указан несуществующий регион ||
|| `400` | `0` | You do not have permissions to modify templates | Недостаточно прав на изменение шаблонов генератора документов ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./document-generator-region-add.md)
- [{#T}](./document-generator-region-update.md)
- [{#T}](./document-generator-region-list.md)
- [{#T}](./document-generator-region-delete.md)
