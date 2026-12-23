# Получить список регионов documentgenerator.region.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

Метод `documentgenerator.region.list` возвращает список предустановленных и пользовательских регионов.

## Параметры метода

Без параметров.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Accept: application/json" \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.region.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.region.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RegionItem = {
      id?: string
      code: string
      title: string
      languageId: string | null
      formatDate?: string | null
      formatDatetime?: string | null
      formatName?: string | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RegionsResult = {
      regions: Record<string, RegionItem>
    }

    try {
      const response = await $b24.actions.v2.call.make<RegionsResult>({
        method: 'documentgenerator.region.list',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result.regions).length, result.regions)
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
      async function fetchRegionList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.region.list',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result.regions).length, result.regions)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchRegionList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.documentgenerator.region.list().response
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
        $response = $b24Service->core->call('documentgenerator.region.list');
        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'documentgenerator.region.list',
        {},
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

    $result = CRest::call('documentgenerator.region.list');

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "documentgenerator.region.list", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("documentgenerator.region.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "regions".
    raw, ok := b24.Unwrap(res.Result, "regions")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа regions")
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let page = client.call("documentgenerator.region.list", &()).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

В ответе могут быть два типа элементов:

- предустановленный регион с полями `code`, `title`, `languageId`
- пользовательский регион, у которого кроме этих полей есть `id`, `formatDate`, `formatDatetime`, `formatName`

```json
{
    "result": {
        "regions": {
            "ru": {
                "code": "ru",
                "title": "Россия",
                "languageId": "ru"
            },
            "by": {
                "code": "by",
                "title": "Беларусь",
                "languageId": "ru"
            },
            "kz": {
                "code": "kz",
                "title": "Казахстан",
                "languageId": "kz"
            },
            "ua": {
                "code": "ua",
                "title": "Украина",
                "languageId": "ua"
            },
            "de": {
                "code": "de",
                "title": "Германия",
                "languageId": "de"
            },
            "uk": {
                "code": "uk",
                "title": "Великобритания",
                "languageId": "en"
            },
            "br": {
                "code": "br",
                "title": "Бразилия",
                "languageId": "br"
            },
            "sp": {
                "code": "sp",
                "title": "Испания",
                "languageId": "la"
            },
            "mx": {
                "code": "mx",
                "title": "Мексика",
                "languageId": "la"
            },
            "pl": {
                "code": "pl",
                "title": "Польша",
                "languageId": "pl"
            },
            "fr": {
                "code": "fr",
                "title": "Франция",
                "languageId": "fr"
            },
            "1": {
                "id": "1",
                "title": "Россия (Пользовательский)",
                "languageId": "ru",
                "formatDate": "DD.MM.YYYY",
                "formatDatetime": "DD.MM.YYYY HH:MI:SS",
                "formatName": "#LAST_NAME# #NAME# #SECOND_NAME#",
                "code": "1"
            }
        }
    },
    "time": {
        "start": 1774431603,
        "finish": 1774431603.769177,
        "duration": 0.7691769599914551,
        "processing": 0,
        "date_start": "2026-03-25T12:40:03+03:00",
        "date_finish": "2026-03-25T12:40:03+03:00",
        "operating_reset_at": 1774432203,
        "operating": 0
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
|| **regions**
[`object`](../../data-types.md) | Список регионов, где ключ объекта это `code` региона [(подробное описание)](#regions) ||
|#

#### Объект regions {#regions}

Ключи объекта `regions` — коды регионов. Набор полей зависит от типа региона:

- предустановленный регион возвращает только поля `code`, `title`, `languageId`
- пользовательский регион возвращает поля `id`, `code`, `title`, `languageId`, `formatDate`, `formatDatetime`, `formatName`. Значение `code` у пользовательского региона равно `id`

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Идентификатор пользовательского региона. Для предустановленного региона поле не возвращается ||
|| **code**
[`string`](../../data-types.md) | Код региона. У предустановленного региона это символьный код, например `ru`, у пользовательского — значение `id` ||
|| **title**
[`string`](../../data-types.md) | Название региона ||
|| **languageId**
[`string`](../../data-types.md) | Идентификатор языка региона. Если у пользовательского региона язык не задан, возвращается `null` ||
|| **formatDate**
[`string`](../../data-types.md) | Формат даты. Возвращается только для пользовательского региона, если формат не задан — `null` ||
|| **formatDatetime**
[`string`](../../data-types.md) | Формат даты и времени. Возвращается только для пользовательского региона, если формат не задан — `null` ||
|| **formatName**
[`string`](../../data-types.md) | Шаблон полного имени. Возвращается только для пользовательского региона, если шаблон не задан — `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "You do not have permissions to modify templates"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | You do not have permissions to modify templates | Недостаточно прав на изменение шаблонов генератора документов ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./document-generator-region-add.md)
- [{#T}](./document-generator-region-update.md)
- [{#T}](./document-generator-region-get.md)
- [{#T}](./document-generator-region-delete.md)
