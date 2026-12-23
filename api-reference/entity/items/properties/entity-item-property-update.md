# Изменить свойство элементов хранилища entity.item.property.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `X` (управление) на хранилище данных

Метод `entity.item.property.update` изменяет код, название, тип и индекс сортировки свойства элементов хранилища данных приложения.

{% note info "" %}

Метод работает только в контексте [приложения](../../../../settings/app-installation/index.md).

{% endnote %}


## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY**^*^
[`string`](../../../data-types.md) | Идентификатор хранилища данных приложения. Допустимые символы и предел длины — в разделе [Идентификатор хранилища](../../index.md#entity-id).

Получить идентификатор можно методом [entity.get](../../entities/entity-get.md) ||
|| **PROPERTY**^*^
[`string`](../../../data-types.md) | Код существующего свойства, которое нужно изменить. Регистр не важен.

Получить код свойства можно методом [entity.item.property.get](./entity-item-property-get.md)||
|| **PROPERTY_NEW**
[`string`](../../../data-types.md) | Новый код свойства.

Разрешены символы `a-z`, `A-Z`, `0-9`, `_`, другие символы метод удаляет. Код не может начинаться с цифры.

Значения свойства у элементов сохраняются. После переименования передавайте в `PROPERTY_VALUES` методов [entity.item.*](../index.md) новый код ||
|| **NAME**
[`string`](../../../data-types.md) | Новое название свойства. Пустую строку передать нельзя: метод ответит ошибкой ||
|| **TYPE**
[`string`](../../../data-types.md) | Новый тип свойства:
- `S` — строка
- `N` — число

Сменить тип на `F` (файл) нельзя: метод вернет ошибку.

Значения свойства у элементов сохраняются. Если сменить тип `F` на `S` или `N`, вместо ссылок на файлы в значениях окажутся их идентификаторы ||
|| **SORT**
[`integer`](../../../data-types.md) | Индекс сортировки свойства ||
|#

Непереданные параметры не меняются.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

Пример обновления свойства, где:
- `ENTITY` — идентификатор хранилища `dish`
- `PROPERTY` — исходный код свойства `new_prop`
- `PROPERTY_NEW` — новый код свойства `updated_prop`
- `NAME`, `SORT` — новые значения

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","PROPERTY":"new_prop","PROPERTY_NEW":"updated_prop","NAME":"Обновленное свойство","SORT":200,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.item.property.update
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
        method: 'entity.item.property.update',
        params: {
          ENTITY: 'dish',
          PROPERTY: 'new_prop',
          PROPERTY_NEW: 'updated_prop',
          NAME: 'Обновленное свойство',
          SORT: 200,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Property updated:', result)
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
      async function updateEntityItemProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.item.property.update',
            params: {
              ENTITY: 'dish',
              PROPERTY: 'new_prop',
              PROPERTY_NEW: 'updated_prop',
              NAME: 'Обновленное свойство',
              SORT: 200,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Property updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEntityItemProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.item.property.update(
            entity="dish",
            property="new_prop",
            property_new="updated_prop",
            name="Обновленное свойство",
            sort=200,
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
                'entity.item.property.update',
                [
                    'ENTITY' => 'dish',
                    'PROPERTY' => 'new_prop',
                    'PROPERTY_NEW' => 'updated_prop',
                    'NAME' => 'Обновленное свойство',
                    'SORT' => 200,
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
        echo 'Error updating entity item property: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.item.property.update',
        {
            ENTITY: 'dish',
            PROPERTY: 'new_prop',
            PROPERTY_NEW: 'updated_prop',
            NAME: 'Обновленное свойство',
            SORT: 200,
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
        'entity.item.property.update',
        [
            'ENTITY' => 'dish',
            'PROPERTY' => 'new_prop',
            'PROPERTY_NEW' => 'updated_prop',
            'NAME' => 'Обновленное свойство',
            'SORT' => 200,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "entity.item.property.update", b24.Params{
    	"ENTITY":       "dish",
    	"PROPERTY":     "new_prop",
    	"PROPERTY_NEW": "updated_prop",
    	"NAME":         "Обновленное свойство",
    	"SORT":         200,
    })
    if err != nil {
    	return fmt.Errorf("entity.item.property.update: %w", err)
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
        "PROPERTY": "new_prop",
        "PROPERTY_NEW": "updated_prop",
        "NAME": "Обновленное свойство",
        "SORT": 200
    });
    let result: Value = client.call_json("entity.item.property.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774442553,
        "finish": 1774442553.149827,
        "duration": 0.1498270034790039,
        "processing": 0,
        "date_start": "2026-03-25T15:42:33+03:00",
        "date_finish": "2026-03-25T15:42:33+03:00",
        "operating_reset_at": 1774443153,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | `true`, если свойство изменено ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_PROPERTY_NOT_FOUND",
    "error_description": "Property not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | Не передан параметр `ENTITY` ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` длиннее допустимого. Предел зависит от приложения, точное число — в тексте ошибки ||
|| `400` | `ERROR_ARGUMENT` | Wrong entity item property type | В `TYPE` передан тип не из списка ||
|| `400` | `ERROR_ARGUMENT` | Cannot change property type to File | Тип существующего свойства нельзя сменить на `F` ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено ||
|| `400` | `ERROR_PROPERTY_NOT_FOUND` | Property not found | Свойство с указанным `PROPERTY` не найдено или `PROPERTY` не передан ||
|| `400` | `ERROR_PROPERTY_ALREADY_EXISTS` | Property color already exists | Свойство с кодом из `PROPERTY_NEW` уже есть ||
|| `400` | `ERROR_CORE` | `Не введено название.<br>` | В `NAME` передана пустая строка ||
|| `400` | `ERROR_CORE` | `Код свойства не может начинаться с цифры.: 2x<br>` | Код в `PROPERTY_NEW` начинается с цифры ||
|| `400` | `ERROR_CORE` | Internal error updating entity property. Try updating again. | Внутренняя ошибка, повторите запрос ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет уровня `X` на хранилище ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-item-property-get.md)
- [{#T}](./entity-item-property-add.md)
- [{#T}](./entity-item-property-delete.md)
- [{#T}](./index.md)
