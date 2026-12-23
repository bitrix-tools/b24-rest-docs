# Удалить блоки и очистить файловые привязки изображений страницы landing.landing.removeEntities

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «редактирование» сайта

Метод `landing.landing.removeEntities` удаляет со страницы указанные блоки вместе с их изображениями. Также метод очищает файловые привязки — служебные записи, которые остаются после того, как изображение убрали из блока. Содержимое такого блока метод не меняет.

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
|| **data***
[`object`](../../../data-types.md) | Блоки и изображения для удаления [(подробное описание)](#data).

Если в `data` нет ни блоков, ни изображений, метод ничего не изменит. Для существующей страницы он все равно вернет `true` ||
|#

### Параметр data {#data}

#|
|| **Название**
`тип` | **Описание** ||
|| **blocks**
[`integer[]`](../../../data-types.md) | Идентификаторы блоков, которые нужно удалить. Вместе с блоком метод удаляет все связанные с ним изображения.

Блоки, которых нет на странице или которые пользователь не может удалить, метод пропустит. Если страница существует и доступна, метод вернет `true`, даже если часть блоков или все блоки из списка остались на странице ||
|| **images**
[`object[]`](../../../data-types.md) | Пары «блок — изображение», у которых нужно очистить файловую привязку [(подробное описание)](#images). Содержимое блока метод не меняет.

Метод не вернет ошибку, если блок не найден, уже указан в `blocks` или изображение с ним не связано ||
|#

### Параметр images {#images}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **block***
[`integer`](../../../data-types.md) | Идентификатор блока, с которым связана файловая привязка изображения ||
|| **image***
[`integer`](../../../data-types.md) | Идентификатор файла изображения `FILE_ID`, связанного с блоком `block`. Это тот же `id`, который возвращает метод [landing.block.uploadfile](../../block/methods/landing-block-upload-file.md).

Для существующих изображений `FILE_ID` можно получить методом [landing.block.getcontent](../../block/methods/landing-block-get-content.md). В ответе нужно найти HTML блока в поле `content` и посмотреть значение атрибута `data-fileid` у нужного изображения
||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Пример удаляет блоки из `blocks` целиком и очищает привязки изображений в других блоках из `images`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 648,
        "data": {
          "blocks": [12167, 123],
          "images": [
            {
              "block": 12269,
              "image": 6866
            },
            {
              "block": 12268,
              "image": 6861
            }
          ]
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.landing.removeEntities.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "lid": 648,
        "data": {
          "blocks": [12167, 123],
          "images": [
            {
              "block": 12269,
              "image": 6866
            },
            {
              "block": 12268,
              "image": 6861
            }
          ]
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.landing.removeEntities.json"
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
        method: 'landing.landing.removeEntities',
        params: {
          lid: 648,
          data: {
            blocks: [12167, 123],
            images: [
              {
                block: 12269,
                image: 6866,
              },
              {
                block: 12268,
                image: 6861,
              },
            ],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('removeEntities result:', result)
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
      async function removeEntities() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.landing.removeEntities',
            params: {
              lid: 648,
              data: {
                blocks: [12167, 123],
                images: [
                  {
                    block: 12269,
                    image: 6866,
                  },
                  {
                    block: 12268,
                    image: 6861,
                  },
                ],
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
          console.info('removeEntities result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', removeEntities)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.landing.remove_entities(
            lid=648,
            data={
                "blocks": [
                    12167,
                    123,
                ],
                "images": [
                    {
                        "block": 12269,
                        "image": 6866,
                    },
                    {
                        "block": 12268,
                        "image": 6861,
                    },
                ],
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
                'landing.landing.removeEntities',
                [
                    'lid' => 648,
                    'data' => [
                        'blocks' => [12167, 123],
                        'images' => [
                            [
                                'block' => 12269,
                                'image' => 6866,
                            ],
                            [
                                'block' => 12268,
                                'image' => 6861,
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
        echo 'Error removing blocks and images: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.removeEntities',
        {
            lid: 648,
            data: {
                blocks: [12167, 123],
                images: [
                    {
                        block: 12269,
                        image: 6866
                    },
                    {
                        block: 12268,
                        image: 6861
                    }
                ]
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
        'landing.landing.removeEntities',
        [
            'lid' => 648,
            'data' => [
                'blocks' => [12167, 123],
                'images' => [
                    [
                        'block' => 12269,
                        'image' => 6866,
                    ],
                    [
                        'block' => 12268,
                        'image' => 6861,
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
    res, err := client.Core().Call(ctx, "landing.landing.removeEntities", b24.Params{
    	"lid": 648,
    	"data": b24.Params{
    		"blocks": []int{12167, 123},
    		"images": []b24.Params{
    			{
    				"block": 12269,
    				"image": 6866,
    			},
    			{
    				"block": 12268,
    				"image": 6861,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("landing.landing.removeEntities: %w", err)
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
        "lid": 648,
        "data": {
            "blocks": [12167, 123],
            "images": [
                {"block": 12269, "image": 6866},
                {"block": 12268, "image": 6861}
            ]
        }
    });
    let result: Value = client.call_json("landing.landing.removeEntities", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773796328,
        "finish": 1773796328.413521,
        "duration": 0.41352105140686035,
        "processing": 0,
        "date_start": "2026-03-18T04:12:08+03:00",
        "date_finish": "2026-03-18T04:12:08+03:00",
        "operating_reset_at": 1773796928,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | `true`, если страница найдена и доступна. Какие блоки метод пропустил, ответ не показывает. Файлы Битрикс24 удаляет позже, и только те, которые больше нигде не используются ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
|| `MISSING_PARAMS` | Не передан обязательный параметр `lid` или `data` ||
|| `LANDING_NOT_EXIST` | Страница не найдена: страницы с таким `lid` нет, она в корзине, недоступна текущему пользователю или для страницы Базы знаний не передан `scope` ||
|| `ACCESS_DENIED` | Выполнение операции запрещено: в `data.images` переданы изображения, а у пользователя нет права «редактирование» сайта. Блоки из `data.blocks` без этого права метод не удаляет, но ошибки не возвращает ||
|| `TYPE_ERROR` | Ошибка типа данных в параметрах вызова метода ||
|| `SYSTEM_ERROR` | Внутренняя ошибка при выполнении метода ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-landing-delete.md)
- [{#T}](./landing-landing-mark-delete.md)
- [{#T}](./landing-landing-mark-undelete.md)
- [{#T}](./landing-landing-move.md)
- [{#T}](./landing-landing-publication.md)
- [{#T}](./landing-landing-update.md)
