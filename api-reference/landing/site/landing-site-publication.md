# Опубликовать сайт landing.site.publication

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «публикация» сайта

Метод `landing.site.publication` публикует сайт, его страницы и папки и возвращает идентификатор сайта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md) ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор сайта.

Идентификатор сайта можно получить методом [landing.site.getList](./landing-site-get-list.md) или из результата метода [landing.site.add](./landing-site-add.md) ||
|| **mark**
[`boolean`](../../data-types.md) | Направление действия. По умолчанию `true` — опубликовать сайт.

Если передать `false`, метод снимет сайт с публикации, как [landing.site.unpublic](./landing-site-unpublic.md) ||
|#

После вызова сайт получает `ACTIVE = "Y"`. Метод публикует все страницы сайта, в том числе страницы с `ACTIVE = "N"`, кроме страниц в корзине и страниц в папках, перенесенных в корзину. Папки сайта, которые не находятся в корзине, становятся активными.

Для базы знаний публикация открывает сайт и его страницы пользователям Битрикс24. Публичный адрес опубликованного сайта возвращает метод [landing.site.getPublicUrl](./landing-site-get-public-url.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 1688
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.publication"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 1688,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.publication"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'landing.site.publication',
        params: {
          id: 1688,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Published site ID:', result)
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
      async function publishSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.publication',
            params: {
              id: 1688,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Published site ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', publishSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.publication(
            bitrix_id=1688,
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
                'landing.site.publication',
                [
                    'id' => 1688,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error publishing site: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.publication',
        {
            id: 1688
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
        'landing.site.publication',
        [
            'id' => 1688,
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
    res, err := client.Core().Call(ctx, "landing.site.publication", b24.Params{
    	"id": 1688,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.publication: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 1688});
    let result: Value = client.call_json("landing.site.publication", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 1688,
    "time": {
        "start": 1773285117,
        "finish": 1773285117.990578,
        "duration": 0.9905779361724854,
        "processing": 0,
        "date_start": "2026-03-12T06:11:57+03:00",
        "date_finish": "2026-03-12T06:11:57+03:00",
        "operating_reset_at": 1773285717,
        "operating": 0.13959693908691406
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор опубликованного сайта ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Доступ на публикацию сайта запрещен."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: id | Не передан обязательный параметр `id` ||
|| `400` | `TYPE_ERROR` | Неверный тип одного из аргументов вызова. | В `id` передано не число ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `ACCESS_DENIED` | Доступ на публикацию сайта запрещен. | Сайт с таким `id` не найден или у пользователя нет права «публикация» сайта ||
|| `400` | `PHONE_NOT_CONFIRMED` | Для публикации необходимо подтверждение номера телефона | Для публикации в Битрикс24 нужно подтвердить номер телефона. Проверка действует для всех регионов, кроме России, Беларуси, Казахстана и Узбекистана ||
|| `400` | `EMAIL_NOT_CONFIRMED` | Для публикации необходимо подтверждение e-mail | Для публикации в Битрикс24 нужно подтвердить e-mail ||
|| `400` | `URLCHECKER_FAIL` | На странице обнаружено вредоносное содержимое | Проверка ссылок нашла на странице вредоносное содержимое ||
|| `400` | `PUBLIC_SITE_REACHED` | На вашем тарифном плане есть ограничение по количеству созданных или опубликованных сайтов. Чтобы работать с большим числом сайтов, перейдите на другой тарифный план. | Тариф не позволяет опубликовать еще один сайт. Для баз знаний и баз знаний групп ошибка не возвращается ||
|| `400` | `PUBLIC_SITE_REACHED_FREE` | Публикация сайтов временно доступна только на платных тарифах. | Публикация сайтов недоступна на бесплатном тарифе. Для баз знаний и баз знаний групп ошибка не возвращается ||
|| `400` | `PUBLIC_PAGE_REACHED` | На вашем тарифном плане есть ограничение по количеству опубликованных страниц. Чтобы публиковать новые страницы, перейдите на другой тарифный план. | Тариф не позволяет опубликовать еще одну страницу ||
|| `400` | `PUBLIC_HTML_DISALLOWED[<тип><ID>]` | На вашем тарифном плане есть ограничение по добавлению пользовательского HTML кода. Чтобы использовать собственный код на сайте, перейдите на другой тарифный план. | На сайте или странице включен пользовательский HTML-код `HEADBLOCK_USE`, а тариф его не поддерживает. В коде ошибки указываются тип и идентификатор объекта, например `PUBLIC_HTML_DISALLOWED[L25]` ||
|| `400` | `LANDING_PAYMENT_FAILED` | Страница добавлена из приложения, установленного на вашем Битрикс24. Чтобы опубликовать данную страницу, необходимо активировать подписку на Битрикс24.Маркетплейс. | Страница создана приложением, а подписка на Маркетплейс не активна ||
|| `400` | `LANDING_PAYMENT_FAILED_BLOCK` | Блок добавлен из приложения, установленного на вашем Битрикс24. Чтобы опубликовать данную страницу, необходимо активировать подписку на Битрикс24.Маркетплейс. | На странице есть блок из приложения, а подписка на Маркетплейс не активна ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | Внутренняя ошибка при выполнении метода ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-unpublic.md)
- [{#T}](./landing-site-get-public-url.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)
