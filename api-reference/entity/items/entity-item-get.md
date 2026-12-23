# Получить список элементов хранилища entity.item.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `R` (чтение) или выше на хранилище данных

Метод `entity.item.get` получает список элементов хранилища данных приложения: поля, значения свойств и раздел каждого элемента.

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
|| **SORT**
[`object`](../../data-types.md) | Объект формата:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n
}
```

где:
- `field_n` — поле сортировки
- `value_n` — направление сортировки: `ASC` или `DESC`

Сортировать можно, например, по полям `ID`, `NAME`, `CODE`, `SORT`, `ACTIVE`, `TIMESTAMP_X`, `DATE_ACTIVE_FROM`, по разделу — `IBLOCK_SECTION_ID`, по свойству — `PROPERTY_<КОД_СВОЙСТВА>`. Ключ `SECTION` в сортировке не работает: для сортировки по разделу передайте `IBLOCK_SECTION_ID`.

По умолчанию используется `{"ID":"ASC"}` ||
|| **FILTER**
[`object`](../../data-types.md) | Объект формата:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n
}
```

где:
- `field_n` — поле фильтрации
- `value_n` — значение фильтра

Фильтровать можно, например, по полям `ID`, `NAME`, `CODE`, `ACTIVE`, `SORT`, `DATE_CREATE`, `CREATED_BY`, `PREVIEW_TEXT`, `DETAIL_TEXT`. Описание полей — в разделе [Тип item](#item).

К ключам `field_n` можно добавлять префиксы:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `=` — равно
- `!=` или `!` — не равно
- `><` — диапазон
- `!><` — не в диапазоне
- `%` — содержит подстроку
- `!%` — не содержит подстроку
- `?` — содержит хотя бы одну из подстрок, разделенных вертикальной чертой

Текстовые поля без префикса, например `NAME` и `CODE`, метод сравнивает по шаблону без учета регистра. Символ `%` в шаблоне заменяет любые символы: `{"NAME": "Пицца%"}` отберет элементы, названия которых начинаются с «Пицца». Для точного совпадения добавьте к ключу префикс `=`.

Чтобы отобрать элементы по значению свойства, передайте ключ `PROPERTY_<КОД_СВОЙСТВА>`, например `{">=PROPERTY_price": 50}`. Значения свойства типа `N` сравниваются как числа, хотя в ответе приходят строками. По разделу отбирают ключом `SECTION` ||
|| **start**
[`integer`](../../data-types.md) | Параметр постраничной навигации.

Размер страницы фиксирован: `50` записей.

Формула для получения N-й страницы:
`start = (N - 1) * 50`

Подробнее в статье [Особенности списочных методов](../../../settings/how-to-call-rest-api/list-methods-pecularities.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример получения элементов хранилища, где:
- `ENTITY` — идентификатор хранилища `dish_v2`
- `SORT` — сортировка по дате активности и идентификатору
- `FILTER` — диапазон дат активности

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish_v2","SORT":{"DATE_ACTIVE_FROM":"ASC","ID":"ASC"},"FILTER":{">=DATE_ACTIVE_FROM":"2026-03-01T00:00:00+03:00","<DATE_ACTIVE_FROM":"2026-04-01T00:00:00+03:00"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.item.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result[]
    type EntityItem = {
      ID: string
      TIMESTAMP_X: ISODate
      MODIFIED_BY: string
      DATE_CREATE: ISODate
      CREATED_BY: string
      ACTIVE: string
      DATE_ACTIVE_FROM: ISODate | string
      DATE_ACTIVE_TO: ISODate | string
      SORT: string
      NAME: string
      PREVIEW_PICTURE: string | null
      PREVIEW_TEXT: string | null
      DETAIL_PICTURE: string | null
      DETAIL_TEXT: string | null
      CODE: string | null
      ENTITY: string
      SECTION: string | null
      PROPERTY_VALUES?: Record<string, unknown>
    }

    try {
      // entity.item.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<EntityItem[]>({
        method: 'entity.item.get',
        params: {
          ENTITY: 'dish_v2',
          SORT: {
            DATE_ACTIVE_FROM: 'ASC',
            ID: 'ASC',
          },
          FILTER: {
            '>=DATE_ACTIVE_FROM': '2026-03-01T00:00:00+03:00',
            '<DATE_ACTIVE_FROM': '2026-04-01T00:00:00+03:00',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Items count:', result.length, 'First item:', result[0])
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
      async function getEntityItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // entity.item.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'entity.item.get',
            params: {
              ENTITY: 'dish_v2',
              SORT: {
                DATE_ACTIVE_FROM: 'ASC',
                ID: 'ASC',
              },
              FILTER: {
                '>=DATE_ACTIVE_FROM': '2026-03-01T00:00:00+03:00',
                '<DATE_ACTIVE_FROM': '2026-04-01T00:00:00+03:00',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Items count:', result.length, 'First item:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getEntityItems)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.item.get(
            entity="dish_v2",
            sort={
                "DATE_ACTIVE_FROM": "ASC",
                "ID": "ASC",
            },
            filter={
                ">=DATE_ACTIVE_FROM": "2026-03-01T00:00:00+03:00",
                "<DATE_ACTIVE_FROM": "2026-04-01T00:00:00+03:00",
            },
            start=0,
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
                'entity.item.get',
                [
                    'ENTITY' => 'dish_v2',
                    'SORT' => [
                        'DATE_ACTIVE_FROM' => 'ASC',
                        'ID' => 'ASC',
                    ],
                    'FILTER' => [
                        '>=DATE_ACTIVE_FROM' => '2026-03-01T00:00:00+03:00',
                        '<DATE_ACTIVE_FROM' => '2026-04-01T00:00:00+03:00',
                    ],
                    'start' => 0,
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
        echo 'Error getting entity items: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.item.get',
        {
            ENTITY: 'dish_v2',
            SORT: {
                DATE_ACTIVE_FROM: 'ASC',
                ID: 'ASC',
            },
            FILTER: {
                '>=DATE_ACTIVE_FROM': '2026-03-01T00:00:00+03:00',
                '<DATE_ACTIVE_FROM': '2026-04-01T00:00:00+03:00',
            },
        },
        (result) => {
            if (result.error()) {
                console.error(result.error());
                return;
            }

            console.info(result.data());

            if (result.more()) {
                result.next();
            }
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'entity.item.get',
        [
            'ENTITY' => 'dish_v2',
            'SORT' => [
                'DATE_ACTIVE_FROM' => 'ASC',
                'ID' => 'ASC',
            ],
            'FILTER' => [
                '>=DATE_ACTIVE_FROM' => '2026-03-01T00:00:00+03:00',
                '<DATE_ACTIVE_FROM' => '2026-04-01T00:00:00+03:00',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "entity.item.get", b24.Params{
    	"ENTITY": "dish_v2",
    	"SORT": b24.Params{
    		"DATE_ACTIVE_FROM": "ASC",
    		"ID":               "ASC",
    	},
    	"FILTER": b24.Params{
    		">=DATE_ACTIVE_FROM": "2026-03-01T00:00:00+03:00",
    		"<DATE_ACTIVE_FROM":  "2026-04-01T00:00:00+03:00",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("entity.item.get: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	TimestampX string `json:"TIMESTAMP_X"`
    	ModifiedBy string `json:"MODIFIED_BY"`
    	DateCreate string `json:"DATE_CREATE"`
    	CreatedBy  string `json:"CREATED_BY"`
    	Active     string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.TimestampX)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ENTITY": "dish_v2",
        "SORT": {"DATE_ACTIVE_FROM": "ASC", "ID": "ASC"},
        "FILTER": {
            ">=DATE_ACTIVE_FROM": "2026-03-01T00:00:00+03:00",
            "<DATE_ACTIVE_FROM": "2026-04-01T00:00:00+03:00"
        },
        "start": 0
    });
    let result: Value = client.call_json("entity.item.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "2331",
            "TIMESTAMP_X": "2026-03-25T12:29:06+03:00",
            "MODIFIED_BY": "577",
            "DATE_CREATE": "2026-03-25T12:29:06+03:00",
            "CREATED_BY": "577",
            "ACTIVE": "Y",
            "DATE_ACTIVE_FROM": "2026-03-10T10:00:00+03:00",
            "DATE_ACTIVE_TO": "",
            "SORT": "500",
            "NAME": "Тестовый элемент",
            "PREVIEW_PICTURE": null,
            "PREVIEW_TEXT": null,
            "DETAIL_PICTURE": null,
            "DETAIL_TEXT": null,
            "CODE": null,
            "ENTITY": "dish_v2",
            "SECTION": "594",
            "PROPERTY_VALUES": {
                "color": "red",
                "price": "100",
                "photo": ""
            }
        }
    ],
    "total": 1,
    "time": {
        "start": 1774430946,
        "finish": 1774430946.627232,
        "duration": 0.6272320747375488,
        "processing": 0,
        "date_start": "2026-03-25T12:29:06+03:00",
        "date_finish": "2026-03-25T12:29:06+03:00",
        "operating_reset_at": 1774431546,
        "operating": 0
    }
}
```

Если после текущей страницы в выборке остались элементы, ответ содержит поле `next`. Передайте его значение в параметре `start`, чтобы получить следующую страницу. Сокращенный пример ответа:

```json
{
    "result": [
        {
            "ID": "2331",
            "NAME": "Тестовый элемент"
        }
    ],
    "next": 50,
    "total": 52
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`item[]`](#item) | Список элементов хранилища ||
|| **total**
[`integer`](../../data-types.md) | Общее количество элементов в выборке ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. На последней странице поля нет ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип item {#item}

Числа метод возвращает строками, например `"ID": "2331"`. Пустые значения приходят как `null` или пустая строка.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../data-types.md) | Идентификатор элемента ||
|| **TIMESTAMP_X**
[`datetime`](../../data-types.md) | Дата и время последнего изменения ||
|| **MODIFIED_BY**
[`integer`](../../data-types.md) | Идентификатор пользователя, изменившего элемент ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Дата и время создания ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Идентификатор пользователя, создавшего элемент ||
|| **ACTIVE**
[`string`](../../data-types.md) | Флаг активности (`Y` или `N`) ||
|| **DATE_ACTIVE_FROM**
[`datetime`](../../data-types.md) \| [`string`](../../data-types.md) | Дата начала активности или пустая строка ||
|| **DATE_ACTIVE_TO**
[`datetime`](../../data-types.md) \| [`string`](../../data-types.md) | Дата окончания активности или пустая строка ||
|| **SORT**
[`integer`](../../data-types.md) | Индекс сортировки ||
|| **NAME**
[`string`](../../data-types.md) | Название элемента ||
|| **PREVIEW_PICTURE**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | URL картинки анонса ||
|| **PREVIEW_TEXT**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Текст анонса ||
|| **DETAIL_PICTURE**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | URL детальной картинки ||
|| **DETAIL_TEXT**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Детальный текст ||
|| **CODE**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Символьный код элемента ||
|| **ENTITY**
[`string`](../../data-types.md) | Идентификатор хранилища ||
|| **SECTION**
[`integer`](../../data-types.md) \| [`null`](../../data-types.md) | Идентификатор раздела ||
|| **PROPERTY_VALUES**
[`object`](../../data-types.md) | Значения всех свойств хранилища в формате `{"КОД_СВОЙСТВА": значение}`. Незаполненное свойство — пустая строка, свойство типа `F` (файл) — ссылка на файл. Поля нет, если у хранилища нет свойств.

Список доступных кодов свойств можно получить методом [entity.item.property.get](./properties/entity-item-property-get.md) ||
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
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | Не передан параметр `ENTITY` ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` длиннее допустимого. Предел зависит от приложения, точное число — в тексте ошибки ||
|| `400` | `ERROR_ARGUMENT` | Wrong format value of filter field `NAME`. | В `FILTER` передано значение неверного формата, например вложенный массив ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-item-add.md)
- [{#T}](./entity-item-update.md)
- [{#T}](./entity-item-delete.md)
- [{#T}](./properties/index.md)
