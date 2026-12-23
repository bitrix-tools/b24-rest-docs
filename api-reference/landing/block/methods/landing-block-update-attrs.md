# Изменить атрибуты элементов блока landing.block.updateattrs

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «редактирование» сайта

Метод `landing.block.updateattrs` обновляет атрибуты HTML-элементов внутри блока в черновике страницы.

Метод не меняет текст, HTML-код блока целиком и стили. Он обновляет только значения атрибутов у уже существующих элементов, например `href`, `target`, `alt`, `title`, `data-*` и `aria-*`.

Если страница уже опубликована, изменения станут видны посетителям после повторной публикации через интерфейс или методом [landing.landing.publication](../../page/methods/landing-landing-publication.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Значение `scope` должно соответствовать типу сайта [(подробное описание)](../../types.md) ||
|| **lid***
[`integer`](../../../data-types.md) | Идентификатор страницы.

Идентификатор страницы можно получить методом [landing.landing.getList](../../page/methods/landing-landing-get-list.md) ||
|| **block***
[`integer`](../../../data-types.md) | Идентификатор блока в версии страницы для редактирования.

Идентификатор блока можно получить методом [landing.block.getlist](./landing-block-get-list.md) с параметром `params.edit_mode = 1`. Если передать идентификатор блока из опубликованной версии страницы, метод может вернуть ошибку ||
|| **data***
[`object`](../../../data-types.md) | Набор атрибутов для обновления [(подробное описание)](#data) ||
|#

### Параметр data {#data}

#|
|| **Ключ**
`тип` | **Описание** ||
|| **<селектор>**
[`object`](../../../data-types.md) | Ключ должен совпадать с CSS-селектором из манифеста блока. Значение должно быть объектом вида `{ '<атрибут>': <значение> }`.

Метод находит элементы по селектору и записывает им новые значения атрибутов. Если селектор встречается несколько раз, можно указать позицию через `@`, например `.landing-block-node-text@1`. Позиции нумеруются с `0`.

Если позиция не указана, метод обновляет все найденные элементы с этим селектором ||
|#

Разрешенные селекторы и атрибуты метод берет из разделов `style.nodes`, `attrs`, `cards` и `style.block` манифеста блока. Их можно проверить методом [landing.block.getmanifest](./landing-block-get-manifest.md). Если вы проверяете блок из версии страницы для редактирования, передавайте в `landing.block.getmanifest` параметр `params.edit_mode = 1`.

Если нужный атрибут описан только в разделе `nodes` манифеста, используйте [landing.block.updatenodes](./landing-block-update-nodes.md). Если селектора или атрибута нет в поддерживаемых разделах манифеста, метод проигнорирует его без ошибки.

Используйте метод, когда нужно изменить настройки элемента через атрибуты, а не его содержимое. Например, можно поменять ссылку у кнопки, `target` для открытия в новой вкладке, `alt` у изображения или `data-*` у формы.

Например, у блока CRM-формы метод позволяет изменить атрибут `data-b24form` у элемента `.bitrix24forms` и подключить другую форму. Допустимые значения для такого атрибута нужно брать из манифеста конкретного блока.

Строки, числа и булевы значения метод сохраняет как HTML-атрибуты. Если передать массив или объект, метод преобразует их в JSON-строку. Формат данных должен соответствовать типу атрибута, который указан в манифесте блока. Метод не проверяет, подходит ли переданное значение для логики конкретного блока, поэтому лучше сверяться с манифестом. Примеры форматов для разных типов атрибутов есть в статье [Типы атрибутов](../attributes.md#attribute-types).

Например, если у повторяющегося элемента в манифесте разрешен атрибут `data-test-checkbox`, запрос для второй карточки может выглядеть так:

```json
{
    ".container-fluid@1": {
        "data-test-checkbox": [1, 2, 3]
    }
}
```

Например, в блоке есть кнопка:

```html
<a class="landing-block-node-button" href="/old/" target="_self">Купить</a>
```

Если передать такие данные:

```json
{
    ".landing-block-node-button": {
        "href": "/catalog/",
        "target": "_blank"
    }
}
```

Текст кнопки не изменится, но метод обновит ее атрибуты. После вызова кнопка будет вести на `/catalog/` и откроется в новой вкладке.

Чтобы изменить атрибуты оболочки блока, передайте реальный идентификатор в формате `#block<blockId>`, например `#block6058`. Передавать `#wrapper` как ключ в `data` нельзя: такой запрос не сработает.

Для параметров динамических блоков и компонентов используйте [landing.block.updatenodes](./landing-block-update-nodes.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 313,
        "block": 6134,
        "data": {
          ".bitrix24forms": {
            "data-b24form": "#crmFormInline45",
            "data-b24form-use-style": "N"
          }
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.block.updateattrs.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 313,
        "block": 6134,
        "data": {
          ".bitrix24forms": {
            "data-b24form": "#crmFormInline45",
            "data-b24form-use-style": "N"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.block.updateattrs.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'landing.block.updateattrs',
        params: {
          lid: 313,
          block: 6134,
          data: {
            '.bitrix24forms': {
              'data-b24form': '#crmFormInline45',
              'data-b24form-use-style': 'N',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Update attributes result:', result)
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
      async function updateBlockAttrs() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.block.updateattrs',
            params: {
              lid: 313,
              block: 6134,
              data: {
                '.bitrix24forms': {
                  'data-b24form': '#crmFormInline45',
                  'data-b24form-use-style': 'N',
                },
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
          console.info('Update attributes result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBlockAttrs)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.block.updateattrs(
            lid=313,
            block=6134,
            data={
                ".bitrix24forms": {
                    "data-b24form": "#crmFormInline45",
                    "data-b24form-use-style": "N",
                },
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
                'landing.block.updateattrs',
                [
                    'lid' => 313,
                    'block' => 6134,
                    'data' => [
                        '.bitrix24forms' => [
                            'data-b24form' => '#crmFormInline45',
                            'data-b24form-use-style' => 'N',
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating block attributes: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.block.updateattrs',
        {
            lid: 313,
            block: 6134,
            data: {
                '.bitrix24forms': {
                    'data-b24form': '#crmFormInline45',
                    'data-b24form-use-style': 'N'
                }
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
        'landing.block.updateattrs',
        [
            'lid' => 313,
            'block' => 6134,
            'data' => [
                '.bitrix24forms' => [
                    'data-b24form' => '#crmFormInline45',
                    'data-b24form-use-style' => 'N',
                ],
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
    res, err := client.Core().Call(ctx, "landing.block.updateattrs", b24.Params{
    	"lid":   313,
    	"block": 6134,
    	"data": b24.Params{
    		".bitrix24forms": b24.Params{
    			"data-b24form":           "#crmFormInline45",
    			"data-b24form-use-style": "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.block.updateattrs: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "lid": 313,
        "block": 6134,
        "data": {
            ".bitrix24forms": {
                "data-b24form": "#crmFormInline45",
                "data-b24form-use-style": "N"
            }
        }
    });
    let result: Value = client.call_json("landing.block.updateattrs", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774442460,
        "finish": 1774442460.28751,
        "duration": 0.2875099182128906,
        "processing": 0,
        "date_start": "2026-03-25T11:01:00+03:00",
        "date_finish": "2026-03-25T11:01:00+03:00",
        "operating_reset_at": 1774443060,
        "operating": 0.09410285949707031
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Результат обновления атрибутов. При успешном выполнении метод возвращает `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "BLOCK_NOT_FOUND",
    "error_description": "Блок не найден"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** ||
|| `MISSING_PARAMS` | Не передан обязательный параметр `lid`, `block` или `data` ||
|| `ACCESS_DENIED` | Недостаточно прав для редактирования сайта ||
|| `LANDING_NOT_EXIST` | Страница с идентификатором `lid` не найдена или недоступна текущему пользователю ||
|| `BLOCK_NOT_FOUND` | Блок с идентификатором `block` не найден на странице `lid` или недоступен в версии страницы для редактирования ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-block-update-nodes.md)
- [{#T}](./landing-block-update-styles.md)
- [{#T}](./landing-block-get-list.md)
- [{#T}](./landing-block-get-manifest.md)
- [{#T}](../../page/methods/landing-landing-publication.md)
