# Получить дополнительные поля страницы landing.landing.getadditionalfields

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «просмотр» сайта

Метод `landing.landing.getadditionalfields` возвращает непустые [дополнительные поля](../additional-fields.md) страницы, например мета-теги и цветовую тему.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../../data-types.md) | Внутренний параметр лендингов: тип сайтов, с которыми работает метод. Он не связан с REST-скоупом `landing`.

Для страниц Базы знаний передайте `KNOWLEDGE`, для страниц Базы знаний группы — `GROUP`, регистр не важен. Без `scope` метод не найдет страницу Базы знаний и вернет ошибку `LANDING_NOT_EXIST`. Для сайтов типов `PAGE`, `STORE`, `SMN` и `VIBE` параметр не нужен [(подробное описание)](../../types.md) ||
|| **lid***
[`integer`](../../../data-types.md) | Идентификатор страницы.

Идентификатор страницы можно получить методом [landing.landing.getList](./landing-landing-get-list.md), а также из результата методов [landing.landing.add](./landing-landing-add.md), [landing.landing.addByTemplate](./landing-landing-add-by-template.md) и [landing.landing.copy](./landing-landing-copy.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 349
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.landing.getadditionalfields.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 349,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.landing.getadditionalfields.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    // result is an empty array [] when the page has no filled fields, e.g. a Knowledge Base page without meta tags
    type AdditionalFieldsResult = Record<string, unknown> | []

    try {
      const response = await $b24.actions.v2.call.make<AdditionalFieldsResult>({
        method: 'landing.landing.getadditionalfields',
        params: {
          lid: 349,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Additional fields:', Object.keys(result).length, result)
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
      async function getAdditionalFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.landing.getadditionalfields',
            params: {
              lid: 349,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Additional fields:', Object.keys(result).length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAdditionalFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.landing.getadditionalfields(
            lid=349,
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
                'landing.landing.getadditionalfields',
                [
                    'lid' => 349,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting additional fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.getadditionalfields',
        {
            lid: 349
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
        'landing.landing.getadditionalfields',
        [
            'lid' => 349,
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
    res, err := client.Core().Call(ctx, "landing.landing.getadditionalfields", b24.Params{
    	"lid": 349,
    })
    if err != nil {
    	return fmt.Errorf("landing.landing.getadditionalfields: %w", err)
    }

    // У страницы без заполненных полей, например у страницы Базы знаний без мета-тегов, result — пустой массив []
    if string(res.Result) == "[]" {
    	fmt.Println("дополнительных полей нет")
    	return nil
    }

    var item struct {
    	FontsCode     string `json:"FONTS_CODE"`
    	GacounterUse  string `json:"GACOUNTER_USE"`
    	MetamainUse   string `json:"METAMAIN_USE"`
    	MetamainTitle string `json:"METAMAIN_TITLE"`
    	MetaogTitle   string `json:"METAOG_TITLE"`
    	MetaogImage   string `json:"METAOG_IMAGE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.FontsCode, item.GacounterUse)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"lid": 349});
    let result: Value = client.call_json("landing.landing.getadditionalfields", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Ниже приведен сокращенный пример ответа. Фактический набор полей зависит от настроек страницы и подключенных для нее дополнительных полей.

```json
{
    "result": {
        "FONTS_CODE": "<noscript><link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/...\" data-font=\"g-font-russo-one\"></noscript>",
        "GACOUNTER_USE": "N",
        "METAMAIN_USE": "Y",
        "METAMAIN_TITLE": "Фестиваль в Москве. 20-26 апреля 2022 г. Купить билеты онлайн",
        "METAOG_TITLE": "Фестиваль в Москве. 20-26 апреля 2022 г. Купить билеты онлайн",
        "METAOG_IMAGE": "https://cdn-ru.bitrix24.ru/.../cover_1x.webp",
        "SETTINGS_PRICE_CODE": [
            "BASE"
        ],
        "SETTINGS_SHOW_PRICE_COUNT": 1,
        "THEMEFONTS_LINE_HEIGHT": "1.6",
        "VIEW_TYPE": "no",
        "YACOUNTER_USE": "N"
    },
    "time": {
        "start": 1773722096,
        "finish": 1773722096.682451,
        "duration": 0.6824510097503662,
        "processing": 0,
        "date_start": "2026-03-17T07:34:56+03:00",
        "date_finish": "2026-03-17T07:34:56+03:00",
        "operating_reset_at": 1773722696,
        "operating": 0.11843705177307129
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) \| [`array`](../../../data-types.md) | Дополнительные поля страницы в формате `{"<КОД_ПОЛЯ>": "<ЗНАЧЕНИЕ>"}`. Пустые поля в ответ не попадают: если непустых полей нет, метод вернет пустой массив `[]` [(подробное описание)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

Ключ объекта — код поля. В таблице — часто используемые поля, все коды и значения описаны в статье [Дополнительные поля страницы](../additional-fields.md).

#|
|| **Название**
`тип` | **Описание** ||
|| **METAMAIN_USE**
[`string`](../../../data-types.md) | Включены ли собственные мета-теги страницы: `Y` или `N` ||
|| **METAMAIN_TITLE**
[`string`](../../../data-types.md) | Значение тега `title` ||
|| **METAMAIN_DESCRIPTION**
[`string`](../../../data-types.md) | Значение тега `description` ||
|| **METAOG_TITLE**
[`string`](../../../data-types.md) | Заголовок превью страницы в соцсетях и мессенджерах, тег Open Graph `og:title` ||
|| **METAOG_DESCRIPTION**
[`string`](../../../data-types.md) | Описание превью страницы в соцсетях и мессенджерах, тег Open Graph `og:description` ||
|| **METAOG_IMAGE**
[`string`](../../../data-types.md) | Изображение для Open Graph, тег `og:image`. Если в поле записан идентификатор файла, приложение получит ссылку на файл, а вебхук — сам идентификатор ||
|| **METAROBOTS_INDEX**
[`string`](../../../data-types.md) | Разрешена ли индексация страницы: `Y` или `N` ||
|| **THEME_CODE**
[`string`](../../../data-types.md) | Код цветовой темы страницы из раздела [Цветовые темы страницы](../color-themes.md) ||
|| **VIEW_TYPE**
[`string`](../../../data-types.md) | Тип представления страницы: `no`, `ltr`, `all`, `mobile` или `adaptive` ||
|| **SETTINGS_\***
[`string`](../../../data-types.md) \| [`integer`](../../../data-types.md) \| [`array`](../../../data-types.md) | Настройки каталога и торгового раздела. Если в Битрикс24 установлен модуль каталога, у страниц сайтов и магазинов эти поля приходят со значениями по умолчанию, даже если их не задавали. Поля с пустым значением по умолчанию не приходят. У страниц Базы знаний полей `SETTINGS_*` нет. Тип зависит от поля, например `SETTINGS_PRICE_CODE` — массив кодов типов цен, `SETTINGS_SHOW_PRICE_COUNT` — число ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "LANDING_NOT_EXIST",
    "error_description": "Лендинг не найден"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `MISSING_PARAMS` | Не передан обязательный параметр `lid` ||
|| `LANDING_NOT_EXIST` | Страница не найдена: в `lid` передан идентификатор несуществующей или недоступной страницы ||
|| `ACCESS_DENIED` | Недостаточно прав для вызова метода ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-landing-add.md)
- [{#T}](./landing-landing-add-by-template.md)
- [{#T}](./landing-landing-copy.md)
- [{#T}](./landing-landing-update.md)
- [{#T}](./landing-landing-get-list.md)
- [{#T}](./landing-landing-get-preview.md)
- [{#T}](./landing-landing-get-public-url.md)
