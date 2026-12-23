# Получить параметры хранилища или список хранилищ entity.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `R` (чтение) или выше на хранилище данных

Метод `entity.get` возвращает параметры указанного хранилища или список всех хранилищ приложения.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY**
[`string`](../../data-types.md) | Идентификатор хранилища данных приложения.

Если параметр передан, метод возвращает объект этого хранилища. Если не передан — массив всех хранилищ приложения, которые пользователь может читать.

Разрешены символы `a-z`, `A-Z`, `0-9`, `_` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример получения параметров конкретного хранилища, где `ENTITY` — идентификатор `dish_v2`.

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish_v2","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EntityGetResult = {
      ID: string
      IBLOCK_TYPE_ID: string
      ENTITY: string
      NAME: string
    }

    try {
      const response = await $b24.actions.v2.call.make<EntityGetResult>({
        method: 'entity.get',
        params: {
          ENTITY: 'dish_v2',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.ENTITY, result.NAME)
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
      async function getEntity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.get',
            params: {
              ENTITY: 'dish_v2',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.ENTITY, result.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getEntity)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.get(entity="dish_v2").response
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
                'entity.get',
                [
                    'ENTITY' => 'dish_v2',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting entity: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.get',
        {
            ENTITY: 'dish_v2',
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'entity.get',
        [
            'ENTITY' => 'dish_v2',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "entity.get", b24.Params{
    	"ENTITY": "dish_v2",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("entity.get: %w", err)
    }

    var item struct {
    	ID           b24.ID `json:"ID"`
    	IblockTypeID string `json:"IBLOCK_TYPE_ID"`
    	Entity       string `json:"ENTITY"`
    	Name         string `json:"NAME"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.IblockTypeID)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"ENTITY": "dish_v2"});
    let result: Value = client.call_json("entity.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "ID": "183",
        "IBLOCK_TYPE_ID": "rest_entity",
        "ENTITY": "dish_v2",
        "NAME": "Dishes v2"
    },
    "time": {
        "start": 1774270219,
        "finish": 1774270219.086362,
        "duration": 0.08636188507080078,
        "processing": 0,
        "date_start": "2026-03-23T15:50:19+03:00",
        "date_finish": "2026-03-23T15:50:19+03:00",
        "operating_reset_at": 1774270819,
        "operating": 0
    }
}
```

Если вызвать метод без `ENTITY`, в `result` придет массив хранилищ приложения. Если хранилищ нет, придет пустой массив `[]`.

```json
{
    "result": [
        {
            "ID": "183",
            "IBLOCK_TYPE_ID": "rest_entity",
            "ENTITY": "dish_v2",
            "NAME": "Dishes v2"
        },
        {
            "ID": "185",
            "IBLOCK_TYPE_ID": "rest_entity",
            "ENTITY": "drinks",
            "NAME": "Drinks"
        }
    ],
    "time": {
        "start": 1774270220,
        "finish": 1774270220.071244,
        "duration": 0.07124400138854980,
        "processing": 0,
        "date_start": "2026-03-23T15:50:20+03:00",
        "date_finish": "2026-03-23T15:50:20+03:00",
        "operating_reset_at": 1774270820,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`result`](#result) | Корневой элемент ответа. Содержит объект хранилища или список хранилищ ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| `object`
[`entity`](#entity) | Возвращается, если передан параметр `ENTITY` ||
|| [`entity[]`](#entity) | Возвращается, если параметр `ENTITY` не передан ||
|#

#### Тип entity {#entity}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Числовой идентификатор хранилища в Битрикс24. В методы раздела передают не его, а `ENTITY` ||
|| **IBLOCK_TYPE_ID**
[`string`](../../data-types.md) | Тип информационного блока, в котором Битрикс24 хранит данные приложений, обычно `rest_entity`. Это служебное поле: в методы раздела его не передают ||
|| **ENTITY**
[`string`](../../data-types.md) | Идентификатор хранилища, переданный приложением ||
|| **NAME**
[`string`](../../data-types.md) | Название хранилища ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_ENTITY_NOT_FOUND",
    "error_description": "Entity not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | В `ENTITY` передана пустая строка ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` длиннее допустимого ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено или недоступно пользователю ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-add.md)
- [{#T}](./entity-update.md)
- [{#T}](./entity-delete.md)
- [{#T}](./entity-rights.md)
- [{#T}](./index.md)
