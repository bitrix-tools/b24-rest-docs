# Экспортировать сайт landing.site.fullExport

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «просмотр» сайта

Метод `landing.site.fullExport` экспортирует сайт и его страницы в массив для последующего импорта, например через [landing.demos.register](../demos/landing-demos-register.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md).

Вместо верхнеуровневого `scope` можно передать `params.scope` [(подробное описание)](#params) ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор сайта.

Идентификатор сайта можно получить с помощью метода [landing.site.getList](./landing-site-get-list.md) или из результата метода [landing.site.add](./landing-site-add.md) ||
|| **params**
[`object`](../../data-types.md) | Дополнительные параметры экспорта [(подробное описание)](#params) ||
|#

Страницы внутри экспорта выбираются в порядке `ID ASC` и возвращаются одним ответом.

### Параметр params {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **edit_mode**
[`string`](../../data-types.md) | Режим экспорта. Допустимые значения:

- `Y` — выгрузить содержимое из редактора
- `N` — выгрузить только опубликованное содержимое

По умолчанию — `N`. При значении `Y` метод выгружает текущее содержимое страниц из редактора, включая неопубликованные блоки, и дополнительные поля в режиме редактирования. При значении `N` метод выгружает только опубликованные блоки: у неопубликованной страницы `items` будет пустым массивом `[]` ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов, альтернатива верхнеуровневому параметру `scope`. Значения такие же. Если переданы оба параметра, действует `params.scope` ||
|| **hooks_disable**
[`string[]`](../../data-types.md) | Коды дополнительных полей, которые нужно исключить из `ADDITIONAL_FIELDS` на уровне сайта и страниц, например `["YACOUNTER_USE", "YACOUNTER_COUNTER"]`. Коды полей сайта описаны в статье [Дополнительные поля сайта](./additional-fields.md), коды полей страниц — в статье [Дополнительные поля страницы](../page/additional-fields.md).

Если параметр не передан, используется пустой массив. Независимо от входных данных метод всегда дополнительно исключает `B24BUTTON_CODE` и `FAVICON_PICTURE` ||
|| **code**
[`string`](../../data-types.md) | Код экспортируемого сайта. Если не передан, используется текущий код сайта без крайних `/`.

Допустимы только латинские буквы и цифры (`[a-z0-9]`, без разделителей) ||
|| **name**
[`string`](../../data-types.md) | Название сайта в экспорте. Если не передано, используется текущее название сайта ||
|| **description**
[`string`](../../data-types.md) | Описание сайта в экспорте. Если не передано, используется текущее описание сайта ||
|| **preview**
[`string`](../../data-types.md) | URL основной превью-картинки. По умолчанию пустая строка ||
|| **preview2x**
[`string`](../../data-types.md) | URL увеличенной превью-картинки. По умолчанию пустая строка ||
|| **preview3x**
[`string`](../../data-types.md) | URL retina-превью. По умолчанию пустая строка ||
|| **preview_url**
[`string`](../../data-types.md) | URL предпросмотра шаблона. По умолчанию пустая строка ||
|#

Параметры `name`, `description`, `preview`, `preview2x`, `preview3x` и `preview_url` применяются к данным страницы только если сайт содержит одну страницу. Если страниц несколько, эти параметры задают верхний уровень экспорта сайта, а данные страниц берутся из текущих значений каждой страницы.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 326,
        "params": {
          "edit_mode": "Y",
          "code": "myfirstsite2026",
          "name": "Сайт автомастерской",
          "description": "Сайт для автосервиса",
          "preview_url": "https://example.com/previews/myfirstsite2026"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.fullExport"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 326,
        "params": {
          "edit_mode": "Y",
          "code": "myfirstsite2026",
          "name": "Сайт автомастерской",
          "description": "Сайт для автосервиса",
          "preview_url": "https://example.com/previews/myfirstsite2026"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.fullExport"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullExportResult = {
      charset: string
      code: string
      site_code: string
      name: string
      description: string
      preview: string
      preview2x: string
      preview3x: string
      preview_url: string
      show_in_list: string
      type: string
      version: number
      fields: {
        ADDITIONAL_FIELDS: Record<string, unknown> | unknown[]
        TITLE: string
        LANDING_ID_INDEX: string | number
        LANDING_ID_404: string | number
      }
      layout: Record<string, unknown> | unknown[]
      folders: Record<string, unknown> | unknown[]
      syspages: Record<string, unknown> | unknown[]
      items: Record<string, unknown>
    }

    try {
      const response = await $b24.actions.v2.call.make<FullExportResult>({
        method: 'landing.site.fullExport',
        params: {
          id: 326,
          params: {
            edit_mode: 'Y',
            code: 'myfirstsite2026',
            name: 'Сайт автомастерской',
            description: 'Сайт для автосервиса',
            preview_url: 'https://example.com/previews/myfirstsite2026',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.code, result.name, Object.keys(result.items))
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
      async function exportSite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.fullExport',
            params: {
              id: 326,
              params: {
                edit_mode: 'Y',
                code: 'myfirstsite2026',
                name: 'Сайт автомастерской',
                description: 'Сайт для автосервиса',
                preview_url: 'https://example.com/previews/myfirstsite2026',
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
          console.info(result.code, result.name, Object.keys(result.items))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', exportSite)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.full_export(
            bitrix_id=326,
            params={
                "edit_mode": "Y",
                "code": "myfirstsite2026",
                "name": "Сайт автомастерской",
                "description": "Сайт для автосервиса",
                "preview_url": "https://example.com/previews/myfirstsite2026",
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
                'landing.site.fullExport',
                [
                    'id' => 326,
                    'params' => [
                        'edit_mode' => 'Y',
                        'code' => 'myfirstsite2026',
                        'name' => 'Сайт автомастерской',
                        'description' => 'Сайт для автосервиса',
                        'preview_url' => 'https://example.com/previews/myfirstsite2026',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error exporting site: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.fullExport',
        {
            id: 326,
            params: {
                edit_mode: 'Y',
                code: 'myfirstsite2026',
                name: 'Сайт автомастерской',
                description: 'Сайт для автосервиса',
                preview_url: 'https://example.com/previews/myfirstsite2026'
            }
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
        'landing.site.fullExport',
        [
            'id' => 326,
            'params' => [
                'edit_mode' => 'Y',
                'code' => 'myfirstsite2026',
                'name' => 'Сайт автомастерской',
                'description' => 'Сайт для автосервиса',
                'preview_url' => 'https://example.com/previews/myfirstsite2026',
            ],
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
    res, err := client.Core().Call(ctx, "landing.site.fullExport", b24.Params{
    	"id": 326,
    	"params": b24.Params{
    		"edit_mode":   "Y",
    		"code":        "myfirstsite2026",
    		"name":        "Сайт автомастерской",
    		"description": "Сайт для автосервиса",
    		"preview_url": "https://example.com/previews/myfirstsite2026",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.fullExport: %w", err)
    }

    // Если сайт не найден или у него нет страниц для экспорта, метод возвращает пустой массив []
    if string(res.Result) == "[]" {
    	fmt.Println("нет данных для экспорта")
    	return nil
    }

    var item struct {
    	Charset     string `json:"charset"`
    	Code        string `json:"code"`
    	SiteCode    string `json:"site_code"`
    	Name        string `json:"name"`
    	Description string `json:"description"`
    	Preview     string `json:"preview"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Charset, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 326,
        "params": {
            "edit_mode": "Y",
            "code": "myfirstsite2026",
            "name": "Сайт автомастерской",
            "description": "Сайт для автосервиса",
            "preview_url": "https://example.com/previews/myfirstsite2026"
        }
    });
    let result: Value = client.call_json("landing.site.fullExport", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "charset": "UTF-8",
        "code": "myfirstsite2026",
        "site_code": "/dgiy8z1opr/",
        "name": "Сайт автомастерской",
        "description": "Сайт для автосервиса",
        "preview": "",
        "preview2x": "",
        "preview3x": "",
        "preview_url": "https://example.com/previews/myfirstsite2026",
        "show_in_list": "Y",
        "type": "page",
        "version": 3,
        "fields": {
            "ADDITIONAL_FIELDS": {
                "COOKIES_USE": "N",
                "B24BUTTON_COLOR": "site",
                "BACKGROUND_PICTURE": "https://cdn-ru.bitrix24.ru/b1234567/landing/3a7/3a7f0c2e9b1d4e6f8a5c2b7d9e0f1a2b/15_1x.jpg",
                "THEME_USE": "Y"
            },
            "TITLE": "Сайт автомастерской",
            "LANDING_ID_INDEX": "myfirstsite2026",
            "LANDING_ID_404": "0"
        },
        "layout": [],
        "folders": [],
        "syspages": [],
        "items": {
            "myfirstsite2026": {
                "old_id": "2213",
                "code": "myfirstsite2026",
                "name": "Сайт автомастерской",
                "description": "Сайт для автосервиса",
                "preview": "",
                "preview2x": "",
                "preview3x": "",
                "preview_url": "https://example.com/previews/myfirstsite2026",
                "show_in_list": "Y",
                "type": "page",
                "version": 3,
                "fields": {
                    "TITLE": "Сайт автомастерской",
                    "RULE": null,
                    "ADDITIONAL_FIELDS": {
                        "B24BUTTON_USE": "N",
                        "METAOG_TITLE": "Ремонт автомобилей в Москве",
                        "THEME_USE": "N"
                    }
                },
                "layout": [],
                "items": {
                    "#block28175": {
                        "old_id": 28175,
                        "code": "0.menu_02",
                        "access": "X",
                        "anchor": "b2884",
                        "nodes": {
                            ".landing-block-node-menu-list-item-link": [
                                {
                                    "href": "#services",
                                    "target": "_self",
                                    "text": "Услуги"
                                }
                            ]
                        },
                        "style": {
                            ".navbar": [
                                "navbar navbar-expand-lg p-0 g-px-15 u-navbar-align-right"
                            ]
                        },
                        "attrs": {
                            ".navbar-collapse": [
                                {
                                    "id": "navBar2884"
                                }
                            ]
                        }
                    }
                }
            }
        }
    },
    "time": {
        "start": 1773161828.471138,
        "finish": 1773161828.871144,
        "duration": 0.4000060558319092,
        "processing": 0.10344195365905762,
        "date_start": "2026-03-10T19:57:08+03:00",
        "date_finish": "2026-03-10T19:57:08+03:00",
        "operating_reset_at": 1773162428,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Поля экспортированного сайта. Пустой массив `[]` без ошибки возвращается, если:

- сайта с таким `id` нет или он в корзине
- у пользователя нет доступа к сайту
- сайт относится к базе знаний `KNOWLEDGE` или `GROUP`, а `scope` не передан
- в сайте нет страниц

[(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **charset**
[`string`](../../data-types.md) | Кодировка экспортируемого набора, обычно `UTF-8` ||
|| **code**
[`string`](../../data-types.md) | Код сайта в экспорте ||
|| **site_code**
[`string`](../../data-types.md) | Исходный код сайта ||
|| **name**
[`string`](../../data-types.md) | Название сайта ||
|| **description**
[`string`](../../data-types.md) | Описание сайта ||
|| **preview**
[`string`](../../data-types.md) | URL основной превью-картинки ||
|| **preview2x**
[`string`](../../data-types.md) | URL увеличенной превью-картинки ||
|| **preview3x**
[`string`](../../data-types.md) | URL retina-превью ||
|| **preview_url**
[`string`](../../data-types.md) | URL предпросмотра ||
|| **show_in_list**
[`string`](../../data-types.md) | Показывать ли сайт в списке шаблонов: `Y` — показывать, `N` — не показывать. Для сайта метод всегда возвращает `Y` ||
|| **type**
[`string`](../../data-types.md) | Тип сайта в нижнем регистре ||
|| **version**
[`integer`](../../data-types.md) | Версия формата экспорта. Метод возвращает `3` ||
|| **fields**
[`object`](../../data-types.md) | Поля сайта [(подробное описание)](#result-fields) ||
|| **layout**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Данные шаблона сайта. Если шаблон не привязан, возвращается пустой массив `[]` [(подробное описание)](#result-layout) ||
|| **folders**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Группы страниц по папкам в формате `{"<код_страницы_папки>": ["<код_страницы_1>", "..."]}`.

Если папок нет, возвращается `[]` ||
|| **syspages**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Системные страницы в формате `{"<тип_системной_страницы>": "<код_страницы>"}`.

Если системные страницы не определены, возвращается `[]` ||
|| **items**
[`object`](../../data-types.md) | Экспорт страниц сайта, где ключ объекта — код страницы [(подробное описание)](#result-items) ||
|#

#### Объект fields {#result-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Дополнительные поля сайта после фильтрации по `hooks_disable` ||
|| **TITLE**
[`string`](../../data-types.md) | Заголовок сайта ||
|| **LANDING_ID_INDEX**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Код или идентификатор главной страницы ||
|| **LANDING_ID_404**
[`string`](../../data-types.md) \| [`integer`](../../data-types.md) | Код или идентификатор страницы `404` ||
|#

#### Объект layout {#result-layout}

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../../data-types.md) | XML_ID шаблона сайта ||
|| **ref**
[`string[]`](../../data-types.md) | Коды страниц, связанных с шаблоном сайта ||
|#

#### Объект items {#result-items}

#|
|| **Название**
`тип` | **Описание** ||
|| **`<код_страницы>`**
[`object`](../../data-types.md) | Экспорт отдельной страницы [(подробное описание)](#page-item) ||
|#

#### Объект страницы {#page-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **old_id**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Исходный идентификатор страницы ||
|| **code**
[`string`](../../data-types.md) | Код страницы в экспорте ||
|| **name**
[`string`](../../data-types.md) | Название страницы ||
|| **description**
[`string`](../../data-types.md) | Описание страницы ||
|| **preview**
[`string`](../../data-types.md) | URL основной превью-картинки страницы ||
|| **preview2x**
[`string`](../../data-types.md) | URL увеличенной превью-картинки страницы ||
|| **preview3x**
[`string`](../../data-types.md) | URL retina-превью страницы ||
|| **preview_url**
[`string`](../../data-types.md) | URL предпросмотра страницы ||
|| **show_in_list**
[`string`](../../data-types.md) | Показывать ли страницу в списке шаблонов как отдельный шаблон: `Y` — показывать, `N` — не показывать. Метод возвращает `Y`, если в сайте одна страница, иначе `N` ||
|| **type**
[`string`](../../data-types.md) | Тип сайта страницы в нижнем регистре ||
|| **version**
[`integer`](../../data-types.md) | Версия формата экспорта страницы ||
|| **fields**
[`object`](../../data-types.md) | Поля страницы [(подробное описание)](#page-fields) ||
|| **layout**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Данные шаблона страницы.

Если шаблон не привязан, возвращается `[]` [(подробное описание)](#page-layout) ||
|| **items**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Блоки страницы [(подробное описание)](#page-blocks) ||
|#

#### Объект fields страницы {#page-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../../data-types.md) | Заголовок страницы ||
|| **RULE**
[`string`](../../data-types.md) \| `null` | Правило маршрутизации страницы ||
|| **ADDITIONAL_FIELDS**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Дополнительные поля страницы после фильтрации по `hooks_disable` ||
|#

#### Объект layout страницы {#page-layout}

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../../data-types.md) | XML_ID шаблона страницы ||
|| **ref**
[`string[]`](../../data-types.md) | Коды страниц, связанных с шаблоном страницы ||
|#

#### Объект блоков страницы {#page-blocks}

#|
|| **Название**
`тип` | **Описание** ||
|| **`#block<id>`**
[`object`](../../data-types.md) | Экспорт блока страницы [(подробное описание)](#block-item) ||
|#

#### Объект блока {#block-item}

Поля блока, которые не содержат данных, удаляются из результата и могут отсутствовать в объекте.

#|
|| **Название**
`тип` | **Описание** ||
|| **old_id**
[`integer`](../../data-types.md) \| [`string`](../../data-types.md) | Исходный идентификатор блока ||
|| **code**
[`string`](../../data-types.md) | Код блока ||
|| **access**
[`string`](../../data-types.md) | Уровень доступа блока ||
|| **anchor**
[`string`](../../data-types.md) | Локальный якорь блока ||
|| **repo_block**
[`object`](../../data-types.md) | Данные блока из репозитория [(подробное описание)](#repo-block) ||
|| **cards**
[`object`](../../data-types.md) | Карточки блока в формате `{"<селектор_карточки>": {"source": [...]}}`.

Массив `source` содержит элемент для каждой карточки в порядке следования в блоке. Элемент — объект с полями:

- `value` — код пресета карточки или `0`, если карточка создана без пресета
- `type` — `preset` для карточки из пресета, `card` для обычной карточки ||
|| **nodes**
[`object`](../../data-types.md) | Содержимое редактируемых узлов блока в формате `{"<селектор_узла>": [...]}`. Массив содержит значения всех вхождений узла в порядке следования в блоке.

Формат значения зависит от типа узла:

- текст — строка с HTML-содержимым
- ссылка — объект с полями `href`, `target`, `text`, `attrs`
- изображение — объект с полями `src`, `src2x`, `id`, `id2x`, `alt` ||
|| **menu**
[`object`](../../data-types.md) | Меню блока в формате `{"<селектор_меню>": [...]}`. Элемент массива — пункт меню с полями `text`, `href`, `target`. Вложенные пункты передаются в поле `children` в том же формате ||
|| **style**
[`object`](../../data-types.md) | CSS-классы узлов блока в формате `{"<селектор>": ["<классы_1>", "..."]}`. Массив содержит строку классов для каждого вхождения узла в порядке следования. Классы обертки блока передаются с ключом `#wrapper` ||
|| **attrs**
[`object`](../../data-types.md) | Значения атрибутов узлов блока в формате `{"<селектор>": [{"<атрибут>": "<значение>"}]}`. Массив содержит объект атрибутов для каждого вхождения узла в порядке следования. Атрибуты обертки блока передаются с ключом `#wrapper` ||
|| **dynamic**
[`object`](../../data-types.md) | Параметры динамического блока в формате `{"<селектор>": {...}}`. Ключ `wrapper` относится к блоку целиком, остальные ключи — к карточкам блока. Значение содержит настройки источника данных: `source`, `settings`, `references`, `stubs`, `filterId` ||
|#

#### Объект repo_block {#repo-block}

#|
|| **Название**
`тип` | **Описание** ||
|| **app_code**
[`string`](../../data-types.md) | Код приложения-источника блока ||
|| **xml_id**
[`string`](../../data-types.md) | XML_ID блока в репозитории ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "SYSTEM_ERROR",
    "error_description": "Внутренняя ошибка. Подробности записаны в журнал событий."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: id | Не передан обязательный параметр `id` ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `AI_SITE_EXPORT_NOT_ALLOWED` | AI sites export is not supported. | Сайт создан с помощью CoPilot, экспорт таких сайтов не поддерживается ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | В `params.code` есть символы, кроме латинских букв и цифр, или произошла другая внутренняя ошибка ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-get-list.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](../demos/landing-demos-register.md)
