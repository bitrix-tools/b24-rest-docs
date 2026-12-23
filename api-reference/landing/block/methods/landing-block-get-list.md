# Получить список блоков страницы landing.block.getlist

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «просмотр» сайтов

Метод `landing.block.getlist` возвращает все блоки выбранной страницы за один вызов: постраничная навигация не применяется.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Значение `scope` должно соответствовать типу сайта [(подробное описание)](../../types.md) ||
|| **lid***
[`integer`](../../../data-types.md) \| [`integer[]`](../../../data-types.md) | Идентификатор страницы или массив идентификаторов страниц.

Идентификаторы страниц можно получить методом [landing.landing.getList](../../page/methods/landing-landing-get-list.md)

Если `lid` передан массивом, метод объединяет блоки всех указанных страниц в один список. В каждом элементе ответа есть поле `lid`, по которому можно определить страницу-источник.

Если передан массив и хотя бы одна страница не найдена или недоступна, весь вызов завершается ошибкой ||
|| **params**
[`object`](../../../data-types.md) | Дополнительные параметры чтения списка [(подробное описание)](#params) ||
|#

### Параметр params {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **edit_mode**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | Если значение приводится к `true`, метод читает черновик страницы вместо опубликованной версии.

По умолчанию — `false`. Без этого параметра метод читает только опубликованные блоки ||
|| **deleted**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | Если значение приводится к `true`, метод возвращает только блоки, помеченные как удаленные.

По умолчанию — `false`. Параметр влияет только на выборку блоков. Поиск удаленной страницы он не включает, поэтому для страницы из корзины метод вернет ошибку.

Чтобы получить удаленные блоки, передайте `deleted: true` вместе с `edit_mode: true`. Параметр `deleted` сам по себе не переключает метод на черновик.

Если не указать `edit_mode`, метод будет искать блоки только в опубликованной версии страницы ||
|| **get_content**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | Если передать `true`, метод добавит в каждый элемент результата поля `content`, `css` и `js`. По умолчанию — `false`.

Поле `content` содержит уже подготовленный HTML блока вместе с системным контейнером блока, а не исходное сохраненное содержимое.

Если `edit_mode` выключен, метод вернет HTML опубликованной версии блока.
Если `edit_mode` включен, метод вернет HTML черновика ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 2215,
        "params": {
          "edit_mode": true,
          "get_content": true
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.block.getlist.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 2215,
        "params": {
          "edit_mode": true,
          "get_content": true
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.block.getlist.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each LandingBlock returned in result[]
    type LandingBlock = {
      id: number
      lid: number
      code: string
      name: string
      active: boolean
      meta: Record<string, string>
      content?: string
      css?: string[]
      js?: string[]
    }

    try {
      // landing.block.getlist has no pagination: it returns every block of the page
      // in a single response, so no list helper is needed here.
      const response = await $b24.actions.v2.call.make<LandingBlock[]>({
        method: 'landing.block.getlist',
        params: {
          lid: 2215,
          params: {
            edit_mode: true,
            get_content: true,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Blocks on page:', result.length, result)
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
      async function getBlockList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.block.getlist has no pagination: it returns every block of the page
          // in a single response, so no list helper is needed here.
          const response = await $b24.actions.v2.call.make({
            method: 'landing.block.getlist',
            params: {
              lid: 2215,
              params: {
                edit_mode: true,
                get_content: true,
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
          console.info('Blocks on page:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBlockList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.block.getlist(
            lid=2215,
            params={
                "edit_mode": True,
                "get_content": True,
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
                'landing.block.getlist',
                [
                    'lid' => 2215,
                    'params' => [
                        'edit_mode' => true,
                        'get_content' => true,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting block list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.block.getlist',
        {
            lid: 2215,
            params: {
                edit_mode: true,
                get_content: true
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
        'landing.block.getlist',
        [
            'lid' => 2215,
            'params' => [
                'edit_mode' => true,
                'get_content' => true,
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
    res, err := client.Core().Call(ctx, "landing.block.getlist", b24.Params{
    	"lid": 2215,
    	"params": b24.Params{
    		"edit_mode":   true,
    		"get_content": true,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.block.getlist: %w", err)
    }

    var items []struct {
    	ID      b24.ID `json:"id"`
    	Lid     int    `json:"lid"`
    	Code    string `json:"code"`
    	Name    string `json:"name"`
    	Active  bool   `json:"active"`
    	Content string `json:"content"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Lid)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"lid": 2215, "params": {"edit_mode": true, "get_content": true}});
    let result: Value = client.call_json("landing.block.getlist", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "id": 28181,
            "lid": 2215,
            "code": "0.menu_02",
            "name": "Меню с логотипом слева и пунктами меню справа",
            "active": true,
            "meta": {
                "LID": "2215",
                "FAVORITE_META": "Array",
                "CREATED_BY_ID": "779",
                "DATE_CREATE": "09/13/2024 10:28:08 am",
                "MODIFIED_BY_ID": "1295",
                "DATE_MODIFY": "03/26/2026 12:21:48 pm",
                "SITE_TYPE": "PAGE",
                "LANDING_TITLE": "",
                "LANDING_TPL_CODE": "bitrix.krayt_otdykh_na_prirode",
                "SITE_TPL_CODE": "empty",
                "XML_ID": "",
                "DESIGNER_MODE": ""
            },
            "content": "<div id=\"b28181\" class=\"block-wrapper block-0-menu-02\"><header class=\"landing-block u-header u-header--float u-header--sticky\">...</header></div>",
            "css": [],
            "js": []
        }
    ],
    "time": {
        "start": 1774521039,
        "finish": 1774521039.570632,
        "duration": 0.5706319808959961,
        "processing": 0,
        "date_start": "2026-03-26T13:30:39+03:00",
        "date_finish": "2026-03-26T13:30:39+03:00",
        "operating_reset_at": 1774521639,
        "operating": 0.48987889289855957
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../../../data-types.md) | Список блоков [(подробное описание)](#block).

Метод может вернуть `result: []` без ошибки, например, если:

- на странице нет блоков для выбранного режима чтения
- страница еще не публиковалась и `params.edit_mode` не включен
- фильтр `deleted` не нашел подходящих блоков ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект block {#block}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор блока ||
|| **lid**
[`integer`](../../../data-types.md) | Идентификатор страницы, к которой относится блок ||
|| **code**
[`string`](../../../data-types.md) | Символьный код блока из библиотеки, например `0.menu_02` ||
|| **name**
[`string`](../../../data-types.md) | Название блока из его манифеста ||
|| **active**
[`boolean`](../../../data-types.md) | Признак активности блока.

Активный блок отображается на странице. Неактивный блок скрыт ||
|| **meta**
[`object`](../../../data-types.md) | Служебные данные блока и страницы [(подробное описание)](#meta).

Все значения внутри `meta` метод возвращает строками. Формат строковых дат зависит от языковых настроек Битрикс24 ||
|| **content**
[`string`](../../../data-types.md) | Подготовленный HTML блока. Поле возвращается только если включен `params.get_content`.

Если `params.edit_mode = false`, метод вернет HTML опубликованной версии блока.
Если `params.edit_mode = true`, метод вернет HTML черновика ||
|| **css**
[`string[]`](../../../data-types.md) | Пути к CSS-файлам блока, которые нужны для его отображения.

Поле возвращается только если включен `params.get_content`. Если отдельных CSS-ресурсов нет, вернется пустой массив ||
|| **js**
[`string[]`](../../../data-types.md) | Пути к JS-файлам блока, которые нужны для его работы.

Поле возвращается только если включен `params.get_content`. Если отдельных JS-ресурсов нет, вернется пустой массив ||
|#

#### Объект meta {#meta}

#|
|| **Название**
`тип` | **Описание** ||
|| **LID**
[`string`](../../../data-types.md) | Идентификатор страницы блока в строковом виде.

Дублирует верхнеуровневое поле `lid` ||
|| **FAVORITE_META**
[`string`](../../../data-types.md) | Служебное поле для блоков, сохраненных в «Мои блоки». В ответе приходит строкой `Array` ||
|| **CREATED_BY_ID**
[`string`](../../../data-types.md) | Идентификатор пользователя, который создал блок ||
|| **DATE_CREATE**
[`string`](../../../data-types.md) | Дата создания блока.

Формат зависит от языковых настроек портала ||
|| **MODIFIED_BY_ID**
[`string`](../../../data-types.md) | Идентификатор пользователя, который последним изменил блок ||
|| **DATE_MODIFY**
[`string`](../../../data-types.md) | Дата последнего изменения блока.

Формат зависит от языковых настроек портала ||
|| **SITE_TYPE**
[`string`](../../../data-types.md) | Тип сайта, которому принадлежит страница, например `PAGE` или `STORE` ||
|| **LANDING_TITLE**
[`string`](../../../data-types.md) | Служебное поле. Метод не заполняет его и возвращает пустую строку, даже если у страницы есть название. Название страницы возвращает метод [landing.landing.getList](../../page/methods/landing-landing-get-list.md) в поле `TITLE` ||
|| **LANDING_TPL_CODE**
[`string`](../../../data-types.md) | Код шаблона страницы ||
|| **SITE_TPL_CODE**
[`string`](../../../data-types.md) | Код шаблона сайта ||
|| **XML_ID**
[`string`](../../../data-types.md) | Внешний идентификатор блока.

Если он не задан, вернется пустая строка ||
|| **DESIGNER_MODE**
[`string`](../../../data-types.md) | Служебное поле режима дизайнера. Этот метод всегда возвращает в нем пустую строку ||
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
|| `MISSING_PARAMS` | Не передан обязательный верхнеуровневый параметр `lid` ||
|| `LANDING_NOT_EXIST` | Страница не найдена, удалена или недоступна текущему пользователю ||
|| `ACCESS_DENIED` | У пользователя нет права на просмотр сайтов ||
|| `TYPE_ERROR` | Внутренняя ошибка несоответствия типов при вызове метода ||
|| `SYSTEM_ERROR` | Внутренняя ошибка при выполнении метода ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-block-get-content.md)
- [{#T}](./landing-block-get-by-id.md)
- [{#T}](./landing-block-get-manifest.md)
- [{#T}](./landing-block-get-manifest-file.md)
