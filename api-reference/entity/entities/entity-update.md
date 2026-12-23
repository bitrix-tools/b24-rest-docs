# Изменить параметры хранилища entity.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `X` (управление) на хранилище данных

Метод `entity.update` меняет название, идентификатор и права доступа хранилища данных приложения. Непереданные параметры не меняются.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY**^*^
[`string`](../../data-types.md) | Идентификатор хранилища данных приложения.

Получить идентификатор можно методом [entity.get](./entity-get.md) ||
|| **NAME**
[`string`](../../data-types.md) | Новое название хранилища. Пустая строка вызывает ошибку ||
|| **ENTITY_NEW**
[`string`](../../data-types.md) | Новый идентификатор хранилища. После переименования передавайте его во все методы раздела.

Разрешены символы `a-z`, `A-Z`, `0-9`, `_`. Остальные символы метод удалит.

Максимальная длина зависит от идентификатора приложения `clientId`: `50 - strlen("APP_<clientId>_")`. Например, для локального приложения это 16 символов. Подробнее — в разделе [Идентификатор хранилища](../index.md#entity-id) ||
|| **ACCESS**
[`object`](../../data-types.md) | Новый набор прав в формате `{"код_доступа":"уровень_права"}`, например `{"U1":"W","AU":"R"}`.

Переданный набор заменяет прежний целиком: права, которых нет в `ACCESS`, метод удаляет. Пустой объект `{}` права не меняет. Чтобы добавить одно право, получите текущий набор методом [entity.rights](./entity-rights.md) и передайте его вместе с новой записью.

Метод принимает стандартные коды доступа Битрикс24, например:
- `U<id>` — пользователь, например `U1`
- `G<id>` — группа пользователей, например `G2`
- `AU` — все авторизованные пользователи

Проверить название кода можно методом [access.name](../../common/system/access-name.md).

Уровни прав:
- `R` — чтение
- `W` — запись
- `X` — управление

Запись с другим уровнем метод пропустит без ошибки. Что разрешает каждый уровень — в разделе [Уровни прав доступа](../index.md#access-levels).

Пользователь, который передает непустой `ACCESS`, автоматически получает уровень `X` на хранилище ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример обновления хранилища, где:
- `ENTITY` — идентификатор текущего хранилища `dish`
- `NAME` — новое название `Dishes v2`
- `ENTITY_NEW` — новый идентификатор хранилища `dish_v2`
- `ACCESS` — права доступа: `U1` с уровнем `W` и `AU` с уровнем `R`

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","NAME":"Dishes v2","ENTITY_NEW":"dish_v2","ACCESS":{"U1":"W","AU":"R"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.update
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
        method: 'entity.update',
        params: {
          ENTITY: 'dish',
          NAME: 'Dishes v2',
          ENTITY_NEW: 'dish_v2',
          ACCESS: {
            U1: 'W',
            AU: 'R',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('entity.update result:', result)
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
      async function updateEntity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.update',
            params: {
              ENTITY: 'dish',
              NAME: 'Dishes v2',
              ENTITY_NEW: 'dish_v2',
              ACCESS: {
                U1: 'W',
                AU: 'R',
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
          console.info('entity.update result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEntity)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.update(
            entity="dish",
            name="Dishes v2",
            entity_new="dish_v2",
            access={
                "U1": "W",
                "AU": "R",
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
                'entity.update',
                [
                    'ENTITY' => 'dish',
                    'NAME' => 'Dishes v2',
                    'ENTITY_NEW' => 'dish_v2',
                    'ACCESS' => [
                        'U1' => 'W',
                        'AU' => 'R',
                    ],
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
        echo 'Error updating entity: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.update',
        {
            ENTITY: 'dish',
            NAME: 'Dishes v2',
            ENTITY_NEW: 'dish_v2',
            ACCESS: {
                U1: 'W',
                AU: 'R',
            },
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
        'entity.update',
        [
            'ENTITY' => 'dish',
            'NAME' => 'Dishes v2',
            'ENTITY_NEW' => 'dish_v2',
            'ACCESS' => [
                'U1' => 'W',
                'AU' => 'R',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "entity.update", b24.Params{
    	"ENTITY":     "dish",
    	"NAME":       "Dishes v2",
    	"ENTITY_NEW": "dish_v2",
    	"ACCESS": b24.Params{
    		"U1": "W",
    		"AU": "R",
    	},
    })
    if err != nil {
    	return fmt.Errorf("entity.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ENTITY": "dish",
        "NAME": "Dishes v2",
        "ENTITY_NEW": "dish_v2",
        "ACCESS": {"U1": "W", "AU": "R"}
    });
    let result: Value = client.call_json("entity.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774257803,
        "finish": 1774257803.550779,
        "duration": 0.5507791042327881,
        "processing": 0,
        "date_start": "2026-03-23T12:23:23+03:00",
        "date_finish": "2026-03-23T12:23:23+03:00",
        "operating_reset_at": 1774258403,
        "operating": 0.11757302284240723
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если хранилище обновлено. Если передать только `ENTITY`, метод тоже вернет `true` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_ENTITY_ALREADY_EXISTS",
    "error_description": "Entity already exists"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | Не передан параметр `ENTITY` ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` или `ENTITY_NEW` длиннее допустимого ||
|| `400` | `ERROR_ARGUMENT` | Argument 'NAME' must be a scalar value | В `NAME` передан массив или объект ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено ||
|| `400` | `ERROR_ENTITY_ALREADY_EXISTS` | Entity already exists | Хранилище с идентификатором из `ENTITY_NEW` уже есть ||
|| `400` | `ERROR_CORE` | `Не введено название информационного блока.<br>` | В `NAME` передана пустая строка ||
|| `400` | `ERROR_CORE` | Internal error updating entity. Try updating again. | Внутренняя ошибка, повторите запрос ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет уровня `X` на хранилище ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-add.md)
- [{#T}](./entity-get.md)
- [{#T}](./entity-delete.md)
- [{#T}](./entity-rights.md)
- [{#T}](./index.md)
