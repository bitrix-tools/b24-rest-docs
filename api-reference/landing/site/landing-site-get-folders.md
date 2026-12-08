# Получить папки сайта landing.site.getFolders

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «просмотр» сайта

Метод `landing.site.getFolders` возвращает список папок сайта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Для сайтов типов `PAGE`, `STORE` и `SMN` параметр не передают, для `VIBE` — не передают или передают `VIBE` либо `MAINPAGE`. Для баз знаний `KNOWLEDGE` и `GROUP` передайте `scope`, который совпадает с типом сайта [(подробное описание)](../types.md) ||
|| **siteId***
[`integer`](../../data-types.md) | Идентификатор сайта, для которого запрашиваются папки.

Идентификатор сайта можно получить с помощью метода [landing.site.getList](./landing-site-get-list.md) или из результата метода [landing.site.add](./landing-site-add.md) ||
|| **filter**
[`object`](../../data-types.md) | Фильтр по полям папки в формате `{"поле": "значение"}` [(подробное описание)](#filter).

Перед кодом поля можно указать оператор: `=` — равно, `!` или `!=` — не равно, `>`, `>=`, `<`, `<=` — больше или меньше, `%` — содержит подстроку, `@` — одно из значений массива, `!@` — ни одно из значений массива. Массив без оператора тоже отбирает несколько значений: `{"ID": [3, 33]}`.

Фильтр всегда ограничен сайтом `siteId`: условие с `LOGIC: "OR"` не выводит выборку за пределы сайта.

Если параметр не передан, метод возвращает все папки сайта, кроме удаленных ||
|#

### Параметр filter {#filter}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`integer`](../../data-types.md) | Идентификатор папки ||
|| **PARENT_ID**
[`integer`](../../data-types.md) \| `null` | Идентификатор родительской папки. Если передать `0`, `null`, `false` или пустую строку, метод вернет папки верхнего уровня ||
|| **INDEX_ID**
[`integer`](../../data-types.md) | Идентификатор главной страницы папки ||
|| **ACTIVE**
[`string`](../../data-types.md) | Признак публикации папки:
- `Y` — опубликована
- `N` — не опубликована ||
|| **DELETED**
[`string`](../../data-types.md) | Признак удаления папки:
- `Y` — в корзине
- `N` — не удалена

Поле можно передать с оператором точного сравнения: `"=DELETED": "Y"`.

Если в фильтре нет `DELETED` и `=DELETED`, метод возвращает только папки с `DELETED: "N"`. Чтобы получить все папки, передайте `"DELETED": ["Y", "N"]` ||
|| **TITLE**
[`string`](../../data-types.md) | Название папки ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код папки ||
|| **CREATED_BY_ID**
[`integer`](../../data-types.md) | Идентификатор пользователя, создавшего папку ||
|| **MODIFIED_BY_ID**
[`integer`](../../data-types.md) | Идентификатор пользователя, изменившего папку ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Дата и время создания папки в формате поля `DATE_CREATE` из ответа, например `12/28/2021 03:04:04 pm` ||
|| **DATE_MODIFY**
[`datetime`](../../data-types.md) | Дата и время изменения папки в формате поля `DATE_MODIFY` из ответа ||
|#

{% note warning "" %}

Даты в формате ISO 8601 и имена полей, которых нет в таблице, метод не принимает и возвращает ошибку `SYSTEM_ERROR`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "filter": {
          "PARENT_ID": 0,
          "=DELETED": "N",
          "ACTIVE": "Y"
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.getFolders"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "siteId": 1817,
        "filter": {
          "PARENT_ID": 0,
          "=DELETED": "N",
          "ACTIVE": "Y"
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.getFolders"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each Folder returned in result[]
    type Folder = {
      ID: string
      PARENT_ID: string | null
      SITE_ID: string
      INDEX_ID: string | null
      ACTIVE: string
      DELETED: string
      TITLE: string
      CODE: string
      CREATED_BY_ID: string
      MODIFIED_BY_ID: string
      DATE_CREATE: string
      DATE_MODIFY: string
      DATE_CREATE_ISO: string
      DATE_MODIFY_ISO: string
    }

    try {
      // landing.site.getFolders returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<Folder[]>({
        method: 'landing.site.getFolders',
        params: {
          siteId: 1817,
          filter: {
            PARENT_ID: 0,
            '=DELETED': 'N',
            ACTIVE: 'Y',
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
        console.info('Folders count:', result.length, 'First folder:', result[0])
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
      async function getSiteFolders() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.site.getFolders returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getFolders',
            params: {
              siteId: 1817,
              filter: {
                PARENT_ID: 0,
                '=DELETED': 'N',
                ACTIVE: 'Y',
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
          console.info('Folders count:', result.length, 'First folder:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSiteFolders)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_folders(
            site_id=1817,
            filter={
                "PARENT_ID": 0,
                "=DELETED": "N",
                "ACTIVE": "Y",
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
                'landing.site.getFolders',
                [
                    'siteId' => 1817,
                    'filter' => [
                        'PARENT_ID' => 0,
                        '=DELETED' => 'N',
                        'ACTIVE' => 'Y',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting folders: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getFolders',
        {
            siteId: 1817,
            filter: {
                PARENT_ID: 0,
                '=DELETED': 'N',
                ACTIVE: 'Y'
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
        'landing.site.getFolders',
        [
            'siteId' => 1817,
            'filter' => [
                'PARENT_ID' => 0,
                '=DELETED' => 'N',
                'ACTIVE' => 'Y',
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
    res, err := client.Core().Call(ctx, "landing.site.getFolders", b24.Params{
    	"siteId": 1817,
    	"filter": b24.Params{
    		"PARENT_ID": 0,
    		"=DELETED":  "N",
    		"ACTIVE":    "Y",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.getFolders: %w", err)
    }

    var items []struct {
    	ID      b24.ID  `json:"ID"`
    	SiteID  b24.ID  `json:"SITE_ID"`
    	IndexID *b24.ID `json:"INDEX_ID"` // nil, если главная страница папки не задана
    	Active  string  `json:"ACTIVE"`
    	Deleted string  `json:"DELETED"`
    	Title   string  `json:"TITLE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.SiteID)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "1",
            "PARENT_ID": null,
            "SITE_ID": "1817",
            "INDEX_ID": "9",
            "ACTIVE": "Y",
            "DELETED": "N",
            "TITLE": "Услуги",
            "CODE": "services",
            "CREATED_BY_ID": "1",
            "MODIFIED_BY_ID": "29",
            "DATE_CREATE": "11/12/2021 08:39:53 pm",
            "DATE_MODIFY": "12/28/2021 03:04:04 pm",
            "DATE_CREATE_ISO": "2021-11-12T20:39:53+03:00",
            "DATE_MODIFY_ISO": "2021-12-28T15:04:04+03:00"
        },
        {
            "ID": "33",
            "PARENT_ID": null,
            "SITE_ID": "1817",
            "INDEX_ID": null,
            "ACTIVE": "Y",
            "DELETED": "N",
            "TITLE": "Акции",
            "CODE": "promo",
            "CREATED_BY_ID": "29",
            "MODIFIED_BY_ID": "29",
            "DATE_CREATE": "12/08/2021 10:23:37 am",
            "DATE_MODIFY": "12/08/2021 10:24:48 am",
            "DATE_CREATE_ISO": "2021-12-08T10:23:37+03:00",
            "DATE_MODIFY_ISO": "2021-12-08T10:24:48+03:00"
        },
        {
            "ID": "3",
            "PARENT_ID": null,
            "SITE_ID": "1817",
            "INDEX_ID": "45",
            "ACTIVE": "Y",
            "DELETED": "N",
            "TITLE": "О компании",
            "CODE": "okompanii",
            "CREATED_BY_ID": "1",
            "MODIFIED_BY_ID": "29",
            "DATE_CREATE": "11/12/2021 08:39:53 pm",
            "DATE_MODIFY": "12/03/2021 08:10:21 am",
            "DATE_CREATE_ISO": "2021-11-12T20:39:53+03:00",
            "DATE_MODIFY_ISO": "2021-12-03T08:10:21+03:00"
        }
    ],
    "time": {
        "start": 1773257990,
        "finish": 1773257990.091689,
        "duration": 0.0916891098022461,
        "processing": 0,
        "date_start": "2026-03-11T22:39:50+03:00",
        "date_finish": "2026-03-11T22:39:50+03:00",
        "operating_reset_at": 1773258590,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../../data-types.md) | Список папок сайта [(подробное описание)](#folder). Папки отсортированы по `DATE_MODIFY` от новых к старым. Постраничной навигации нет: метод возвращает все подходящие папки.

Метод возвращает `result: []` без ошибки, если подходящих папок нет, сайта с `siteId` нет или у пользователя нет права «просмотр» этого сайта ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект folder {#folder}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор папки ||
|| **PARENT_ID**
[`string`](../../data-types.md) \| `null` | Идентификатор родительской папки ||
|| **SITE_ID**
[`string`](../../data-types.md) | Идентификатор сайта ||
|| **INDEX_ID**
[`string`](../../data-types.md) \| `null` | Идентификатор главной страницы папки. `null`, если главная страница не задана ||
|| **ACTIVE**
[`string`](../../data-types.md) | Признак публикации папки: `Y` — опубликована, `N` — не опубликована ||
|| **DELETED**
[`string`](../../data-types.md) | Признак удаления папки: `Y` — в корзине, `N` — не удалена ||
|| **TITLE**
[`string`](../../data-types.md) | Название папки ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код папки ||
|| **CREATED_BY_ID**
[`string`](../../data-types.md) | Идентификатор пользователя, создавшего папку ||
|| **MODIFIED_BY_ID**
[`string`](../../data-types.md) | Идентификатор пользователя, изменившего папку ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Дата и время создания в строковом формате ||
|| **DATE_MODIFY**
[`string`](../../data-types.md) | Дата и время изменения в строковом формате ||
|| **DATE_CREATE_ISO**
[`string`](../../data-types.md) | Дата и время создания в формате ISO 8601 с часовым поясом, например `2021-11-12T20:39:53+03:00` ||
|| **DATE_MODIFY_ISO**
[`string`](../../data-types.md) | Дата и время изменения в формате ISO 8601 с часовым поясом, например `2021-12-28T15:04:04+03:00` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "MISSING_PARAMS",
    "error_description": "Недостаточно параметров вызова, пропущены: siteId"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `MISSING_PARAMS` | Недостаточно параметров вызова, пропущены: siteId | Не передан параметр `siteId` ||
|| `400` | `TYPE_ERROR` | Неверный тип одного из аргументов вызова. | В `siteId` передано не число ||
|| `400` | `TYPE_ERROR` | Неверный тип аргумента вызова: filter | В `filter` передан не объект ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | В `filter` передано поле, которого нет в таблице, или дата в неподходящем формате ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add-folder.md)
- [{#T}](./landing-site-update-folder.md)
- [{#T}](./landing-site-mark-folder-delete.md)
- [{#T}](./landing-site-mark-folder-undelete.md)
- [{#T}](./landing-site-publication-folder.md)
- [{#T}](./landing-site-unpublic-folder.md)
