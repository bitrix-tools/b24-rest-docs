# Обновить элемент хранилища entity.item.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `W` (запись) или `X` (управление) на хранилище данных

Метод `entity.item.update` изменяет элемент хранилища данных приложения: поля, значения свойств и раздел.

{% note info "" %}

Метод работает только в контексте [приложения](../../../settings/app-installation/index.md).

{% endnote %}


## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY**^*^
[`string`](../../data-types.md) | Идентификатор хранилища данных приложения. Допустимые символы и предел длины — в разделе [Идентификатор хранилища](../index.md#entity-id).

Получить идентификатор можно методом [entity.get](../entities/entity-get.md) ||
|| **ID**^*^
[`integer`](../../data-types.md) | Идентификатор элемента хранилища

Получить идентификатор элемента хранилища можно методом [entity.item.get](./entity-item-get.md)||
|| **NAME**
[`string`](../../data-types.md) | Новое название элемента хранилища. Пустую строку передать нельзя: метод ответит ошибкой ||
|| **PREVIEW_TEXT**
[`string`](../../data-types.md) | Текст анонса ||
|| **DETAIL_TEXT**
[`string`](../../data-types.md) | Детальный текст ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код элемента ||
|| **SORT**
[`integer`](../../data-types.md) | Индекс сортировки ||
|| **ACTIVE**
[`string`](../../data-types.md) | Флаг активности:
- `Y` — элемент активен
- `N` — элемент неактивен ||
|| **PROPERTY_VALUES**
[`object`](../../data-types.md) | Значения свойств элемента в формате `{"КОД_СВОЙСТВА": значение}`. Свойства, которых нет в объекте, сохраняют прежние значения. Чтобы очистить значение, передайте пустую строку. Файл в свойстве типа `F` так не удалить: пустая строка и `false` его не меняют.

Список кодов свойств можно получить методом [entity.item.property.get](./properties/entity-item-property-get.md).

Файл для свойства типа `F` передайте в формате из статьи [Как загрузить файлы](../../files/how-to-upload-files.md) ||
|| **SECTION**
[`integer`](../../data-types.md) | Идентификатор раздела хранилища. Получить идентификатор можно методом [entity.section.get](../sections/entity-section-get.md).

Метод не проверяет, что раздел существует. Если передать неверный идентификатор, элемент пропадет из ответа метода [entity.item.get](./entity-item-get.md). Чтобы он вернулся, задайте элементу существующий раздел ||
|| **DATE_ACTIVE_FROM**
[`datetime`](../../data-types.md) | Дата начала активности элемента в формате ISO 8601, например `2026-12-01T10:00:00+03:00` ||
|| **DATE_ACTIVE_TO**
[`datetime`](../../data-types.md) | Дата окончания активности элемента в формате ISO 8601 ||
|| **PREVIEW_PICTURE**
[`file`](../../data-types.md) | Картинка анонса элемента. Формат файла — в статье [Как загрузить файлы](../../files/how-to-upload-files.md).

Чтобы удалить картинку, передайте `false` ||
|| **DETAIL_PICTURE**
[`file`](../../data-types.md) | Детальная картинка элемента. Формат файла — в статье [Как загрузить файлы](../../files/how-to-upload-files.md).

Чтобы удалить картинку, передайте `false` ||
|#

Непереданные поля не меняются.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример обновления элемента, где:
- `ENTITY` — идентификатор хранилища `dish`
- `ID` — идентификатор элемента `2333`
- `NAME` — новое название
- `PROPERTY_VALUES` — обновляемые значения свойств
- `SECTION` — идентификатор раздела

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","ID":2333,"NAME":"Hello, updated world!","PROPERTY_VALUES":{"test":33,"test1":44},"SECTION":219,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.item.update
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
        method: 'entity.item.update',
        params: {
          ENTITY: 'dish',
          ID: 2333,
          NAME: 'Hello, updated world!',
          PROPERTY_VALUES: {
            test: 33,
            test1: 44,
          },
          SECTION: 219,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Item updated:', result)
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
      async function updateEntityItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.item.update',
            params: {
              ENTITY: 'dish',
              ID: 2333,
              NAME: 'Hello, updated world!',
              PROPERTY_VALUES: {
                test: 33,
                test1: 44,
              },
              SECTION: 219,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Item updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEntityItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.item.update(
            entity="dish",
            bitrix_id=2333,
            name="Hello, updated world!",
            property_values={
                "test": 33,
                "test1": 44,
            },
            section=219,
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
                'entity.item.update',
                [
                    'ENTITY' => 'dish',
                    'ID' => 2333,
                    'NAME' => 'Hello, updated world!',
                    'PROPERTY_VALUES' => [
                        'test' => 33,
                        'test1' => 44,
                    ],
                    'SECTION' => 219,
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
        echo 'Error updating entity item: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.item.update',
        {
            ENTITY: 'dish',
            ID: 2333,
            NAME: 'Hello, updated world!',
            PROPERTY_VALUES: {
                test: 33,
                test1: 44,
            },
            SECTION: 219,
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
        'entity.item.update',
        [
            'ENTITY' => 'dish',
            'ID' => 2333,
            'NAME' => 'Hello, updated world!',
            'PROPERTY_VALUES' => [
                'test' => 33,
                'test1' => 44,
            ],
            'SECTION' => 219,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "entity.item.update", b24.Params{
    	"ENTITY": "dish",
    	"ID":     2333,
    	"NAME":   "Hello, updated world!",
    	"PROPERTY_VALUES": b24.Params{
    		"test":  33,
    		"test1": 44,
    	},
    	"SECTION": 219,
    })
    if err != nil {
    	return fmt.Errorf("entity.item.update: %w", err)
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
        "ID": 2333,
        "NAME": "Hello, updated world!",
        "PROPERTY_VALUES": {"test": 33, "test1": 44},
        "SECTION": 219
    });
    let result: Value = client.call_json("entity.item.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774437094,
        "finish": 1774437094.470878,
        "duration": 0.47087788581848145,
        "processing": 0,
        "date_start": "2026-03-25T14:11:34+03:00",
        "date_finish": "2026-03-25T14:11:34+03:00",
        "operating_reset_at": 1774437694,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | `true`, если элемент обновлен ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_ITEM_NOT_FOUND",
    "error_description": "Item not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | Не передан параметр `ENTITY` ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` длиннее допустимого. Предел зависит от приложения, точное число — в тексте ошибки ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ID' is null or empty | Не передан параметр `ID` или он не больше `0` ||
|| `400` | `ERROR_ARGUMENT` | Wrong format of field `NAME`. | В поле из текста ошибки, например `NAME`, передан массив вместо строки или числа ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено ||
|| `400` | `ERROR_ITEM_NOT_FOUND` | Item not found | Элемент с указанным `ID` не найден в хранилище ||
|| `400` | `ERROR_CORE` | `Не введено название.<br>` | В `NAME` передана пустая строка ||
|| `400` | `ERROR_CORE` | Internal error updating entity item. Try updating again. | Внутренняя ошибка, повторите запрос ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет уровня `W` или `X` на хранилище ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-item-add.md)
- [{#T}](./entity-item-get.md)
- [{#T}](./entity-item-delete.md)
- [{#T}](./properties/index.md)
