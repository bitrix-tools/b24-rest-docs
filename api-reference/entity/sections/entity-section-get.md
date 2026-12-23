# Получить список разделов хранилища entity.section.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с уровнем права `R` (чтение) или выше на хранилище данных

Метод `entity.section.get` возвращает список разделов хранилища данных приложения.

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

Поля для сортировки: `ID`, `NAME`, `CODE`, `ACTIVE`, `SORT`, `SECTION` (родительский раздел), `CREATED` (дата создания), `CREATED_BY`, `MODIFIED_BY`, `DEPTH_LEVEL`, `LEFT_MARGIN`. С другим полем, например `DATE_CREATE`, метод отсортирует разделы по дате изменения `TIMESTAMP_X`.

По умолчанию — `{"ID":"ASC"}`.

Пример: `{"NAME":"ASC","ID":"DESC"}` ||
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

Поля для фильтрации: `ID`, `NAME`, `CODE`, `ACTIVE`, `TIMESTAMP_X`, `DATE_CREATE`, `CREATED_BY`, `MODIFIED_BY`, `DEPTH_LEVEL`.

Чтобы отобрать подразделы раздела, передайте его идентификатор в ключе `SECTION_ID`, например `{"SECTION_ID": 671}`.

К ключам `field_n` можно добавлять префиксы:
- `>=` — больше либо равно
- `>` — больше
- `<=` — меньше либо равно
- `<` — меньше
- `=` — равно, точное совпадение
- `!=` или `!` — не равно
- `><` — в диапазоне, значение — массив из двух границ, например `{"><ID": [100, 200]}`
- `!><` — не в диапазоне
- `%` — содержит подстроку
- `!%` — не содержит подстроку
- `?` — содержит хотя бы одну из подстрок, разделенных вертикальной чертой

Без префикса строковое значение сравнивается по шаблону: символ `%` в значении заменяет любую последовательность символов. Например, `{"NAME": "Alpha%"}` отберет разделы, названия которых начинаются с «Alpha». Для точного совпадения передайте префикс `=`.

Чтобы отобрать разделы с пустым полем, передайте значение `false`: `{"CODE": false}`. С непустым — `{"!CODE": false}`.

Фильтр не применяет поля `SECTION`, `SORT`, `DESCRIPTION`, `ENTITY`, неизвестные поля и префиксы: метод пропускает такие условия без ошибки и отбирает разделы по остальным ||
|| **start**
[`integer`](../../data-types.md) | Параметр постраничной навигации.

Размер страницы фиксирован: `50` записей.

Формула для получения N-й страницы:
`start = (N - 1) * 50`

Подробнее в статье [Особенности списочных методов](../../../settings/how-to-call-rest-api/list-methods-pecularities.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример получения разделов хранилища, где:
- `ENTITY` — идентификатор хранилища `dish`
- `SORT` — сортировка по названию
- `FILTER` — только активные разделы

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","SORT":{"NAME":"ASC"},"FILTER":{"ACTIVE":"Y"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.section.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each SectionItem returned in result[]
    type SectionItem = {
      ID: string
      CODE: string | null
      TIMESTAMP_X: ISODate
      DATE_CREATE: ISODate
      CREATED_BY: string
      MODIFIED_BY: string
      ACTIVE: 'Y' | 'N'
      SORT: string
      NAME: string
      PICTURE: string | null
      DETAIL_PICTURE: string | null
      DESCRIPTION: string | null
      LEFT_MARGIN: string
      RIGHT_MARGIN: string
      DEPTH_LEVEL: string
      ENTITY: string
      SECTION: string | null
    }

    try {
      // entity.section.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<SectionItem[]>({
        method: 'entity.section.get',
        params: {
          ENTITY: 'dish',
          SORT: { NAME: 'ASC' },
          FILTER: { ACTIVE: 'Y' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('sections:', result.length, result)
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
      async function fetchSections() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // entity.section.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'entity.section.get',
            params: {
              ENTITY: 'dish',
              SORT: { NAME: 'ASC' },
              FILTER: { ACTIVE: 'Y' },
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
          console.info('sections:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchSections)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.section.get(
            entity="dish",
            sort={
                "NAME": "ASC",
            },
            filter={
                "ACTIVE": "Y",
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
                'entity.section.get',
                [
                    'ENTITY' => 'dish',
                    'SORT' => ['NAME' => 'ASC'],
                    'FILTER' => ['ACTIVE' => 'Y'],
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
        echo 'Error getting entity sections: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.section.get',
        {
            ENTITY: 'dish',
            SORT: { NAME: 'ASC' },
            FILTER: { ACTIVE: 'Y' },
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
        'entity.section.get',
        [
            'ENTITY' => 'dish',
            'SORT' => ['NAME' => 'ASC'],
            'FILTER' => ['ACTIVE' => 'Y'],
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
    res, err := client.Core().Call(ctx, "entity.section.get", b24.Params{
    	"ENTITY": "dish",
    	"SORT": b24.Params{
    		"NAME": "ASC",
    	},
    	"FILTER": b24.Params{
    		"ACTIVE": "Y",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("entity.section.get: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	TimestampX string `json:"TIMESTAMP_X"`
    	DateCreate string `json:"DATE_CREATE"`
    	CreatedBy  string `json:"CREATED_BY"`
    	ModifiedBy string `json:"MODIFIED_BY"`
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
        "ENTITY": "dish",
        "SORT": {"NAME": "ASC"},
        "FILTER": {"ACTIVE": "Y"},
        "start": 0
    });
    let result: Value = client.call_json("entity.section.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "671",
            "CODE": null,
            "TIMESTAMP_X": "2026-03-23T17:15:51+03:00",
            "DATE_CREATE": "2026-03-23T17:15:51+03:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Родительский раздел",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": null,
            "LEFT_MARGIN": "1",
            "RIGHT_MARGIN": "6",
            "DEPTH_LEVEL": "1",
            "ENTITY": "dish",
            "SECTION": null
        },
        {
            "ID": "669",
            "CODE": null,
            "TIMESTAMP_X": "2026-03-23T17:14:22+03:00",
            "DATE_CREATE": "2026-03-23T17:14:22+03:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Тестовый раздел",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": null,
            "LEFT_MARGIN": "7",
            "RIGHT_MARGIN": "8",
            "DEPTH_LEVEL": "1",
            "ENTITY": "dish",
            "SECTION": null
        },
        {
            "ID": "673",
            "CODE": null,
            "TIMESTAMP_X": "2026-03-23T17:16:37+03:00",
            "DATE_CREATE": "2026-03-23T17:16:37+03:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Тестовый раздел",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": null,
            "LEFT_MARGIN": "4",
            "RIGHT_MARGIN": "5",
            "DEPTH_LEVEL": "2",
            "ENTITY": "dish",
            "SECTION": "671"
        },
        {
            "ID": "675",
            "CODE": "testovyy-razdel",
            "TIMESTAMP_X": "2026-03-23T17:42:32+03:00",
            "DATE_CREATE": "2026-03-23T17:42:32+03:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Тестовый раздел",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": "Описание тестового раздела",
            "LEFT_MARGIN": "2",
            "RIGHT_MARGIN": "3",
            "DEPTH_LEVEL": "2",
            "ENTITY": "dish",
            "SECTION": "671"
        }
    ],
    "total": 4,
    "time": {
        "start": 1774338416,
        "finish": 1774338416.415466,
        "duration": 0.4154660701751709,
        "processing": 0,
        "date_start": "2026-03-24T10:46:56+03:00",
        "date_finish": "2026-03-24T10:46:56+03:00",
        "operating_reset_at": 1774339016,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`section[]`](#section) | Список разделов хранилища ||
|| **total**
[`integer`](../../data-types.md) | Общее количество разделов в выборке ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. На последней странице поля нет ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип section {#section}

Числовые значения метод возвращает строками, например `"ID": "671"`, пустые — `null`. Пользовательские поля `UF_*` в ответ не входят.

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../data-types.md) | Идентификатор раздела ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код раздела или `null` ||
|| **TIMESTAMP_X**
[`datetime`](../../data-types.md) | Дата и время последнего изменения ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Дата и время создания ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Идентификатор пользователя, создавшего раздел ||
|| **MODIFIED_BY**
[`integer`](../../data-types.md) | Идентификатор пользователя, изменившего раздел ||
|| **ACTIVE**
[`string`](../../data-types.md) | Флаг активности: `Y` или `N` ||
|| **SORT**
[`integer`](../../data-types.md) | Индекс сортировки ||
|| **NAME**
[`string`](../../data-types.md) | Название раздела ||
|| **PICTURE**
[`string`](../../data-types.md) | URL картинки раздела или `null` ||
|| **DETAIL_PICTURE**
[`string`](../../data-types.md) | URL детальной картинки раздела или `null` ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание раздела или `null` ||
|| **LEFT_MARGIN**
[`integer`](../../data-types.md) | Левая граница раздела в дереве ||
|| **RIGHT_MARGIN**
[`integer`](../../data-types.md) | Правая граница раздела в дереве ||
|| **DEPTH_LEVEL**
[`integer`](../../data-types.md) | Уровень вложенности раздела ||
|| **ENTITY**
[`string`](../../data-types.md) | Идентификатор хранилища ||
|| **SECTION**
[`integer`](../../data-types.md) | Идентификатор родительского раздела. У раздела верхнего уровня — `null` ||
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
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | Значение `ENTITY` длиннее допустимого ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | Хранилище с указанным `ENTITY` не найдено или недоступно пользователю ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | Метод вызван не из приложения, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./entity-section-add.md)
- [{#T}](./entity-section-update.md)
- [{#T}](./entity-section-delete.md)
- [{#T}](./index.md)
