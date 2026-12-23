# Изменить стили блока landing.block.updateStyles

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «редактирования» сайта

Метод `landing.block.updateStyles` обновляет CSS-классы и инлайновые стили элементов блока в черновике страницы.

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
[`object`](../../../data-types.md) | Объект формата:

```json
{
    "<селектор>": {
        "classList": [],
        "affect": [],
        "style": {}
    }
}
```

где:
- `<селектор>` — CSS-селектор из манифеста блока или `#wrapper`,
- `classList` — список CSS-классов элемента после обновления,
- `affect` — список CSS-свойств, которые нужно удалить у вложенных элементов,
- `style` — набор инлайновых стилей самого элемента.

Подробное описание значения селектора приведено [ниже](#selector-value) ||
|| **preventHistory**
[`boolean`](../../../data-types.md) | Если передать `true`, метод не добавит изменение в историю страницы.

По умолчанию `false`.

Если в `data` несколько селекторов и хотя бы у одного передан ключ `styleImage`, изменения всех селекторов попадают в историю одним шагом ||
|| **returnStyleImageFiles**
[`boolean`](../../../data-types.md) | Если передать `true`, метод вместо `true` вернет объект `styleImageFiles` с идентификаторами файлов фона, сохраненных по ключу `styleImage`. [Описание ответа](#style-image-files).

По умолчанию `false` ||
|#

### Параметр data {#data}

#|
|| **Ключ**
`тип` | **Описание** ||
|| **<селектор>**
[`string`](../../../data-types.md) \| [`array`](../../../data-types.md) \| [`object`](../../../data-types.md) | CSS-селектор из раздела `style` манифеста блока или специальный селектор `#wrapper` для оболочки блока.

Если один и тот же селектор встречается несколько раз, можно указать позицию через `@`, например `.landing-block-node-text@1`. Позиции нумеруются с `0`. Если позиция не указана, метод применяет изменения ко всем найденным элементам с этим селектором.

Формат значения зависит от передаваемых данных [(подробное описание)](#selector-value) ||
|#

Метод обрабатывает только те селекторы, которые описаны в манифесте блока. Специальный селектор `#wrapper` позволяет изменить оболочку блока. Список доступных селекторов можно получить методом [landing.block.getmanifest](./landing-block-get-manifest.md).

### Значение селектора {#selector-value}

#|
|| **Название**
`тип` | **Описание** ||
|| **classList**
[`array`](../../../data-types.md) | Список CSS-классов элемента после обновления.

Метод заменяет атрибут `class` целиком, а не добавляет классы к текущему списку.

Если значение селектора передано объектом, поле обязательно. Без `classList` метод считает весь объект списком классов: `style` и `affect` не применяются, а в атрибут `class` записывается `Array` ||
|| **affect**
[`array`](../../../data-types.md) | Список CSS-свойств, которые нужно удалить из инлайновых стилей всех вложенных элементов найденного узла. Например, `["text-align", "color"]` ||
|| **style**
[`object`](../../../data-types.md) | Набор инлайновых стилей для найденного элемента в формате `{ "css-property": "value" }`. Метод объединяет переданные значения с текущим атрибутом `style`.

Чтобы удалить свойство и вернуть значение по умолчанию, передайте для него пустую строку: `{ "color": "" }`. Строка из одних пробелов работает так же.

Если поле не передано и у элемента нет `background-image`, текущий инлайновый стиль остается без изменений. Если `background-image` уже задан, метод сохраняет только это свойство, а остальные инлайновые стили удаляет ||
|| **styleImage**
[`object`](../../../data-types.md) | Фоновая картинка элемента. Работает для оболочки блока `#wrapper` и узлов, у которых в манифесте блока тип `styleimg`. Тип узла возвращает метод [landing.block.getcontent](./landing-block-get-content.md) в `manifest.nodes`. [Описание объекта](#style-image) ||
|#

#### Объект styleImage {#style-image}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор файла фона. Файл должен быть загружен в этот блок методом [landing.block.uploadfile](./landing-block-upload-file.md), иначе фон не изменится.

Чтобы задать фон по внешней ссылке, передайте `0` и адрес картинки в `src` ||
|| **id2x**
[`integer`](../../../data-types.md) | Идентификатор файла фона для экранов высокой плотности. Файл тоже должен быть загружен в блок ||
|| **src**
[`string`](../../../data-types.md) | Адрес картинки фона. Учитывается, только если `id` равен `0` ||
|| **src2x**
[`string`](../../../data-types.md) | Адрес картинки фона для экранов высокой плотности. Учитывается вместе с `src` ||
|#

Пример: задать фон оболочки блока файлом, загруженным в блок, и получить идентификаторы сохраненных файлов.

```json
{
    "lid": 313,
    "block": 6134,
    "data": {
        "#wrapper": {
            "classList": ["landing-block", "g-bg-gray-light-v5"],
            "styleImage": {
                "id": 41691
            }
        }
    },
    "returnStyleImageFiles": true
}
```

Вместо объекта можно передать строку с одним классом или массив классов напрямую. Такой формат эквивалентен полю `classList`.

{% note warning %}

Если не включить в `classList` системные классы блока, например `landing-block-node-text`, элемент может перестать корректно редактироваться через интерфейс. Метод полностью заменяет список классов

{% endnote %}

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
          ".landing-block-node-text": {
            "classList": [
              "landing-block-node-text",
              "g-color-white",
              "text-right"
            ],
            "affect": [
              "text-align",
              "color"
            ],
            "style": {
              "font-weight": "700"
            }
          }
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.block.updateStyles.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 313,
        "block": 6134,
        "data": {
          ".landing-block-node-text": {
            "classList": [
              "landing-block-node-text",
              "g-color-white",
              "text-right"
            ],
            "affect": [
              "text-align",
              "color"
            ],
            "style": {
              "font-weight": "700"
            }
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.block.updateStyles.json"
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
        method: 'landing.block.updateStyles',
        params: {
          lid: 313,
          block: 6134,
          data: {
            '.landing-block-node-text': {
              classList: [
                'landing-block-node-text',
                'g-color-white',
                'text-right',
              ],
              affect: [
                'text-align',
                'color',
              ],
              style: {
                'font-weight': '700',
              },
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
        console.info('Styles updated:', result)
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
      async function updateBlockStyles() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.block.updateStyles',
            params: {
              lid: 313,
              block: 6134,
              data: {
                '.landing-block-node-text': {
                  classList: [
                    'landing-block-node-text',
                    'g-color-white',
                    'text-right',
                  ],
                  affect: [
                    'text-align',
                    'color',
                  ],
                  style: {
                    'font-weight': '700',
                  },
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
          console.info('Styles updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBlockStyles)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # У метода нет отдельной обертки в b24pysdk, поэтому вызываем его по имени
        bitrix_response = bitrix_token.call_method(
            "landing.block.updateStyles",
            {
                "lid": 313,
                "block": 6134,
                "data": {
                    ".landing-block-node-text": {
                        "classList": [
                            "g-font-size-18",
                            "g-color-gray-dark-v2",
                        ],
                        "affect": [
                            "text",
                        ],
                        "style": {
                            "font-weight": "600",
                        },
                    },
                },
            },
        )
        result = bitrix_response["result"]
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
                'landing.block.updateStyles',
                [
                    'lid' => 313,
                    'block' => 6134,
                    'data' => [
                        '.landing-block-node-text' => [
                            'classList' => [
                                'landing-block-node-text',
                                'g-color-white',
                                'text-right',
                            ],
                            'affect' => [
                                'text-align',
                                'color',
                            ],
                            'style' => [
                                'font-weight' => '700',
                            ],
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
        echo 'Error updating block styles: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.block.updateStyles',
        {
            lid: 313,
            block: 6134,
            data: {
                '.landing-block-node-text': {
                    classList: [
                        'landing-block-node-text',
                        'g-color-white',
                        'text-right'
                    ],
                    affect: [
                        'text-align',
                        'color'
                    ],
                    style: {
                        'font-weight': '700'
                    }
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
        'landing.block.updateStyles',
        [
            'lid' => 313,
            'block' => 6134,
            'data' => [
                '.landing-block-node-text' => [
                    'classList' => [
                        'landing-block-node-text',
                        'g-color-white',
                        'text-right',
                    ],
                    'affect' => [
                        'text-align',
                        'color',
                    ],
                    'style' => [
                        'font-weight' => '700',
                    ],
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
    res, err := client.Core().Call(ctx, "landing.block.updateStyles", b24.Params{
    	"lid":   313,
    	"block": 6134,
    	"data": b24.Params{
    		".landing-block-node-text": b24.Params{
    			"classList": []string{"landing-block-node-text", "g-color-white", "text-right"},
    			"affect":    []string{"text-align", "color"},
    			"style": b24.Params{
    				"font-weight": "700",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.block.updateStyles: %w", err)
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
            ".landing-block-node-text": {
                "classList": [
                    "landing-block-node-text",
                    "g-color-white",
                    "text-right"
                ],
                "affect": ["text-align", "color"],
                "style": {"font-weight": "700"}
            }
        }
    });
    let result: Value = client.call_json("landing.block.updateStyles", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774520356,
        "finish": 1774520356.142134,
        "duration": 0.1421339511871338,
        "processing": 0,
        "date_start": "2026-03-26T13:19:16+03:00",
        "date_finish": "2026-03-26T13:19:16+03:00",
        "operating_reset_at": 1774520956,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) \| [`object`](../../../data-types.md) | Результат обновления стилей. При успешном выполнении метод возвращает `true`.

Если передан `returnStyleImageFiles: true`, возвращается объект `styleImageFiles`. [Описание объекта](#style-image-files) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект styleImageFiles {#style-image-files}

Ключи объекта — селекторы из `data`, у которых передан `styleImage`. Значение — массив элементов, найденных по селектору, в порядке их позиций. У каждого элемента два поля:

- `id` — идентификатор файла фона, `0` для фона по внешней ссылке
- `id2x` — идентификатор файла фона для экранов высокой плотности, `0`, если такого файла нет

```json
{
    "result": {
        "styleImageFiles": {
            "#wrapper": [
                {
                    "id": 41691,
                    "id2x": 0
                }
            ]
        }
    }
}
```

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
|| `TYPE_ERROR` | Передан неверный тип одного из параметров метода, например `data` в неподходящем формате ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-block-update-nodes.md)
- [{#T}](./landing-block-update-attrs.md)
- [{#T}](./landing-block-get-list.md)
- [{#T}](./landing-block-get-manifest.md)
- [{#T}](../../page/methods/landing-landing-publication.md)
