# Получить публичный URL сайта landing.site.getPublicUrl

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом к разделу «Сайты и магазины»

Метод `landing.site.getPublicUrl` возвращает полный публичный URL сайта или нескольких сайтов, в том числе неопубликованных.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md) ||
|| **id***
[`integer`](../../data-types.md) \| [`integer[]`](../../data-types.md) | Идентификатор сайта или массив целочисленных идентификаторов сайтов, например `[301, 303]`. Если передан один идентификатор, в `result` вернется строка URL.

Если передан массив идентификаторов, в `result` вернется объект вида `{"<ID>": "<URL>"}` только для найденных сайтов.

Идентификатор сайта можно получить с помощью метода [landing.site.getList](./landing-site-get-list.md) или из результата метода [landing.site.add](./landing-site-add.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": [3, 135]
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.getPublicUrl"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": [3, 135],
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.getPublicUrl"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetPublicUrlResult = Record<string, string>

    try {
      const response = await $b24.actions.v2.call.make<GetPublicUrlResult>({
        method: 'landing.site.getPublicUrl',
        params: {
          id: [3, 135],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Public URLs by site ID:', result)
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
      async function getPublicUrl() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getPublicUrl',
            params: {
              id: [3, 135],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Public URLs by site ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPublicUrl)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_public_url(
            bitrix_id=[
                3,
                135,
            ],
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
                'landing.site.getPublicUrl',
                [
                    'id' => [3, 135],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting public URL: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getPublicUrl',
        {
            id: [3, 135]
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'landing.site.getPublicUrl',
        [
            'id' => [3, 135],
        ]
    );

    if (isset($result['error']))
    {
        echo 'Ошибка: ' . $result['error_description'];
    }
    else
    {
        echo '<pre>';
        print_r($result['result']);
        echo '</pre>';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "landing.site.getPublicUrl", b24.Params{
    	"id": []int{3, 135},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.getPublicUrl: %w", err)
    }

    // Если ни один сайт не найден, метод возвращает пустой массив []
    urls := map[string]string{}
    if string(res.Result) != "[]" {
    	if err := json.Unmarshal(res.Result, &urls); err != nil {
    		return fmt.Errorf("разбор ответа: %w", err)
    	}
    }
    for id, url := range urls {
    	fmt.Println(id, url)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": [3, 135]});
    let result: Value = client.call_json("landing.site.getPublicUrl", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "3": "https://b24-a1b2c3.bitrix24site.ru",
        "135": "https://b24-d4e5f6.bitrix24site.ru"
    },
    "time": {
        "start": 1773277610,
        "finish": 1773277611.040785,
        "duration": 1.0407850742340088,
        "processing": 0,
        "date_start": "2026-03-12T04:06:50+03:00",
        "date_finish": "2026-03-12T04:06:51+03:00",
        "operating_reset_at": 1773278211,
        "operating": 0
    }
}
```

Если передан один `id`, например `"id": 3`, в `result` возвращается строка:

```json
{
    "result": "https://b24-a1b2c3.bitrix24site.ru",
    "time": {
        "start": 1773277610,
        "finish": 1773277611.040785,
        "duration": 1.0407850742340088,
        "processing": 0,
        "date_start": "2026-03-12T04:06:50+03:00",
        "date_finish": "2026-03-12T04:06:51+03:00",
        "operating_reset_at": 1773278211,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`string`](../../data-types.md) \| [`object`](../../data-types.md) \| [`array`](../../data-types.md) | Результат зависит от типа входного параметра `id`.

Если передан один `id`, метод возвращает строку с URL сайта. Если передан массив `id`, метод возвращает объект вида `{"<ID>": "<URL>"}` [(подробное описание)](#result-map).

Метод не проверяет, опубликован ли сайт: для неопубликованного сайта и сайта в корзине возвращается тот же адрес, по которому сайт откроется после публикации. Опубликовать сайт можно методом [landing.site.publication](./landing-site-publication.md).

Домен в URL возвращается в Unicode, а не в Punycode: например, `https://магазин.рф`, а не `https://xn--80aairftm.xn--p1ai`.

Если сайт не найден, при одиночном `id` возвращается пустая строка `""`, при массиве `id` ненайденные сайты пропускаются, а если не найден ни один — возвращается пустой массив `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result для массива id {#result-map}

#|
|| **Название**
`тип` | **Описание** ||
|| **`<ID сайта>`**
[`string`](../../data-types.md) | Полный публичный URL сайта. URL может возвращаться без завершающего `/` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Недостаточно параметров вызова, пропущены: id"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: id | Не передан обязательный параметр `id` ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | Внутренняя ошибка при выполнении метода ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-get-preview.md)
- [{#T}](./landing-site-get-folders.md)
