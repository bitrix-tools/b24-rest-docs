# Получить список сайтов landing.site.getList

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «просмотр» сайтов

Метод `landing.site.getList` получает список сайтов по параметрам выборки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **scope**
[`string`](../../data-types.md) | Внутренний скоуп лендингов. Он не связан с REST-скоупом `landing` в названии метода.

Возможные значения: `KNOWLEDGE`, `GROUP`, `VIBE` или прежнее `MAINPAGE`. Без параметра метод возвращает сайты типов `PAGE`, `STORE`, `SMN` и `VIBE`. С `scope` метод возвращает сайты только этого типа: чтобы получить базы знаний, передайте `KNOWLEDGE` или `GROUP` [(подробное описание)](#type-scope) ||
|| **params**
[`object`](../../data-types.md) | Параметры выборки сайтов [(подробное описание)](#params) ||
|#

Все параметры необязательные. Без параметров метод возвращает все сайты типов `PAGE`, `STORE`, `SMN` и `VIBE`, которые не находятся в корзине и доступны пользователю.

{% note warning %}

По умолчанию в выборку попадают только сайты с `DELETED = "N"`. Чтобы получить удаленные сайты, передайте в фильтре `DELETED` или `=DELETED`

{% endnote %}

### Параметр params {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`string[]`](../../data-types.md) | Список полей для выборки из статьи [Поля сайта](./base-fields.md), например `["ID", "TITLE", "PUBLIC_URL"]`. Если параметр не передан или передан не массив, используется `["*"]` — все основные и служебные поля. Метод всегда добавляет в выборку `ID` и `TYPE`.

Вычисляемые поля `DOMAIN_NAME`, `PUBLIC_URL`, `PREVIEW_PICTURE` и `PHONE` возвращаются, только если указать их в `select`.

Поля `DATE_CREATE_ISO` и `DATE_MODIFY_ISO` нельзя передать в `select`, метод вернет ошибку `SYSTEM_ERROR`. Чтобы получить их, запросите `DATE_CREATE` и `DATE_MODIFY` ||
|| **filter**
[`object`](../../data-types.md) | Фильтр по полям из статьи [Поля сайта](./base-fields.md), например `{"=XML_ID": "my-site-1"}`. Перед кодом поля можно указать оператор: `=` — равно, `!` или `!=` — не равно, `>`, `>=`, `<`, `<=` — больше или меньше, `%` — содержит подстроку, `@` — одно из значений массива, `!@` — ни одно из значений массива. Массив без оператора тоже отбирает несколько значений: `{"ID": [3, 7]}`. Если параметр не передан или передан не объектом, например строкой, используется пустой фильтр `{}`.

Фильтр по типу через `TYPE` или `=TYPE` работает не для всех значений, подробнее — в разделе [Фильтр по типу сайта](#type-scope) ||
|| **order**
[`object`](../../data-types.md) | Сортировка. Ключ — код поля из статьи [Поля сайта](./base-fields.md), значение — направление `ASC` по возрастанию или `DESC` по убыванию, регистр не важен. Например, `{"ID": "DESC"}`.

Можно передать несколько полей, например `{"TITLE": "ASC", "ID": "DESC"}`: сначала сортировка по первому полю, затем по следующему. Другое значение направления или неизвестное поле приводит к ошибке `SYSTEM_ERROR`.

Если параметр не передан, порядок сайтов не гарантирован ||
|| **group**
[`string[]`](../../data-types.md) | Список полей для группировки строк выборки, например `["ID"]`. Обычно параметр не нужен. Если передан не массив, параметр приводится к пустому массиву. При фильтрации по правам доступа в группировку добавляется `ID` ||
|| **limit**
[`integer`](../../data-types.md) | Максимальное количество сайтов в ответе. По умолчанию не ограничено: метод возвращает все подходящие сайты одним ответом, постраничной навигации через `start` нет ||
|| **offset**
[`integer`](../../data-types.md) | Сколько сайтов пропустить с начала выборки. Используйте вместе с `limit` и `order`, чтобы получать сайты частями. По умолчанию `0` ||
|#

### Фильтр по типу сайта {#type-scope}

Ключи `TYPE` и `=TYPE` в `params.filter` фильтруют точно только по одному значению, которое доступно в текущем `scope`. В остальных случаях фильтр по типу не применяется, и метод возвращает сайты всех типов текущего `scope`:

- в фильтре передан массив, например `["PAGE", "STORE"]`
- передан тип, недоступный в текущем `scope`, например `KNOWLEDGE` без `scope`
- передано значение `STORE`: метод заменяет его на массив `["STORE", "SMN"]`, поэтому без `scope` вернутся сайты типов `PAGE`, `STORE`, `SMN` и `VIBE`

Чтобы получить только магазины, передайте в фильтре ключ с оператором `@`: `{"@TYPE": ["STORE", "SMN"]}`. Типы сайтов и значения `scope` описаны в статье [Работа с типами сайтов и скоупами](../types.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "params": {
          "select": [
            "ID",
            "TITLE",
            "TYPE"
          ],
          "filter": {
            "@TYPE": ["STORE", "SMN"],
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          }
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.getList"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "params": {
          "select": [
            "ID",
            "TITLE",
            "TYPE"
          ],
          "filter": {
            "@TYPE": ["STORE", "SMN"],
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.getList"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each site item returned in result[]
    type SiteItem = {
      ID: string
      TITLE: string
      TYPE: string
    }

    try {
      // landing.site.getList returns all matching sites in one response, without pagination.
      // To fetch sites in portions, pass params.limit and params.offset.
      const response = await $b24.actions.v2.call.make<SiteItem[]>({
        method: 'landing.site.getList',
        params: {
          params: {
            select: [
              'ID',
              'TITLE',
              'TYPE',
            ],
            filter: {
              // Only online stores: the @ operator filters by several types
              '@TYPE': ['STORE', 'SMN'],
              '=DELETED': 'N',
            },
            order: {
              ID: 'DESC',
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
        console.info('Sites fetched:', result.length, result)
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
      async function getSiteList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.site.getList returns all matching sites in one response, without pagination.
          // To fetch sites in portions, pass params.limit and params.offset.
          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getList',
            params: {
              params: {
                select: [
                  'ID',
                  'TITLE',
                  'TYPE',
                ],
                filter: {
                  // Only online stores: the @ operator filters by several types
                  '@TYPE': ['STORE', 'SMN'],
                  '=DELETED': 'N',
                },
                order: {
                  ID: 'DESC',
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
          console.info('Sites fetched:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSiteList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_list(
            params={
                "select": [
                    "ID",
                    "TITLE",
                    "TYPE",
                ],
                "filter": {
                    "@TYPE": ["STORE", "SMN"],
                    "=DELETED": "N",
                },
                "order": {
                    "ID": "DESC",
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
                'landing.site.getList',
                [
                    'params' => [
                        'select' => [
                            'ID',
                            'TITLE',
                            'TYPE',
                        ],
                        'filter' => [
                            '@TYPE' => ['STORE', 'SMN'],
                            '=DELETED' => 'N',
                        ],
                        'order' => [
                            'ID' => 'DESC',
                        ],
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting site list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getList',
        {
            params: {
                select: [
                    'ID',
                    'TITLE',
                    'TYPE'
                ],
                filter: {
                    '@TYPE': ['STORE', 'SMN'],
                    '=DELETED': 'N'
                },
                order: {
                    ID: 'DESC'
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
        'landing.site.getList',
        [
            'params' => [
                'select' => [
                    'ID',
                    'TITLE',
                    'TYPE',
                ],
                'filter' => [
                    '@TYPE' => ['STORE', 'SMN'],
                    '=DELETED' => 'N',
                ],
                'order' => [
                    'ID' => 'DESC',
                ],
            ]
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "landing.site.getList", b24.Params{
    	"params": b24.Params{
    		"select": []string{"ID", "TITLE", "TYPE"},
    		"filter": b24.Params{
    			"@TYPE":    []string{"STORE", "SMN"},
    			"=DELETED": "N",
    		},
    		"order": b24.Params{
    			"ID": "DESC",
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.getList: %w", err)
    }

    var items []struct {
    	ID    b24.ID `json:"ID"`
    	Title string `json:"TITLE"`
    	Type  string `json:"TYPE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "params": {
            "select": ["ID", "TITLE", "TYPE"],
            "filter": {"@TYPE": ["STORE", "SMN"], "=DELETED": "N"},
            "order": {"ID": "DESC"}
        }
    });
    let result: Value = client.call_json("landing.site.getList", &params).await?;
    ```

{% endlist %}

Чтобы получить базы знаний, передайте в том же запросе верхнеуровневый параметр `scope`. Фильтр по типу в этом случае не нужен: с `scope` метод возвращает сайты только этого типа. Тело запроса:

```json
{
    "scope": "KNOWLEDGE",
    "params": {
        "select": ["ID", "TITLE", "TYPE"],
        "filter": {
            "=DELETED": "N"
        }
    }
}
```

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "161",
            "TITLE": "Магазин подарков",
            "TYPE": "STORE"
        },
        {
            "ID": "147",
            "TITLE": "Интернет-магазин",
            "TYPE": "STORE"
        }
    ],
    "time": {
        "start": 1773269838,
        "finish": 1773269838.647153,
        "duration": 0.6471529006958008,
        "processing": 0,
        "date_start": "2026-03-12T01:57:18+03:00",
        "date_finish": "2026-03-12T01:57:18+03:00",
        "operating_reset_at": 1773270438,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../../data-types.md) | Список сайтов [(подробное описание)](#site). Метод может вернуть `result: []` без ошибки, если по фильтру нет подходящих сайтов или у пользователя нет права «просмотр» для этих сайтов ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект site {#site}

Объект содержит поля, перечисленные в `select`, и всегда `ID` и `TYPE`. Если `select` не передан, объект содержит все поля ниже, кроме `DOMAIN_NAME`, `PUBLIC_URL`, `PREVIEW_PICTURE` и `PHONE`. Числовые поля возвращаются строками, незаполненные строковые поля — значением `null`. Подробное описание и допустимые значения полей — в статье [Поля сайта](./base-fields.md).

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор сайта. Поле всегда присутствует в ответе ||
|| **TYPE**
[`string`](../../data-types.md) | Тип сайта: `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP` или `VIBE`. Поле всегда присутствует в ответе ||
|| **TITLE**
[`string`](../../data-types.md) | Название сайта ||
|| **CODE**
[`string`](../../data-types.md) | Символьный код сайта в формате `/code/` ||
|| **ACTIVE**
[`string`](../../data-types.md) | Статус публикации: `Y` — опубликован, `N` — не опубликован ||
|| **DELETED**
[`string`](../../data-types.md) | Признак корзины: `Y` — сайт в корзине, `N` — не в корзине ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Описание сайта ||
|| **XML_ID**
[`string`](../../data-types.md) \| `null` | Внешний идентификатор сайта ||
|| **DOMAIN_ID**
[`string`](../../data-types.md) | Идентификатор домена сайта. Для сайтов без домена, например типа `VIBE`, — `"0"` ||
|| **LANG**
[`string`](../../data-types.md) \| `null` | Двухсимвольный код языка сайта, например `ru` ||
|| **TPL_ID**
[`string`](../../data-types.md) | Идентификатор шаблона представления сайта, `"0"` — шаблон не задан ||
|| **TPL_CODE**
[`string`](../../data-types.md) \| `null` | Код типового решения, из которого создан сайт ||
|| **LANDING_ID_INDEX**
[`string`](../../data-types.md) \| `null` | Идентификатор главной страницы сайта. Также возвращается, если в `select` запрошено `PREVIEW_PICTURE` ||
|| **LANDING_ID_404**
[`string`](../../data-types.md) | Идентификатор страницы ошибки `404`, `"0"` — страница не задана ||
|| **LANDING_ID_503**
[`string`](../../data-types.md) | Идентификатор страницы ошибки `503`, `"0"` — страница не задана ||
|| **SPECIAL**
[`string`](../../data-types.md) | Признак технического сайта: `Y` или `N` ||
|| **SMN_SITE_ID**
[`string`](../../data-types.md) \| `null` | Идентификатор сайта главного модуля, к которому привязан сайт ||
|| **VERSION**
[`string`](../../data-types.md) | Внутренняя версия сайта ||
|| **CREATED_BY_ID**
[`string`](../../data-types.md) | Идентификатор пользователя, который создал сайт ||
|| **MODIFIED_BY_ID**
[`string`](../../data-types.md) | Идентификатор пользователя, который последним изменил сайт ||
|| **DOMAIN_NAME**
[`string`](../../data-types.md) | Домен сайта, возвращается при выборе поля `DOMAIN_NAME` ||
|| **PUBLIC_URL**
[`string`](../../data-types.md) | Публичный URL сайта, возвращается при выборе поля `PUBLIC_URL`. Может быть пустой строкой, если URL не удалось определить ||
|| **PREVIEW_PICTURE**
[`string`](../../data-types.md) | URL превью главной страницы сайта, возвращается при выборе поля `PREVIEW_PICTURE`. Может быть пустой строкой, если превью недоступно ||
|| **PHONE**
[`string`](../../data-types.md) \| `null` | Телефон из контактов моей компании в CRM, возвращается при выборе поля `PHONE`. Если контакты не заданы — `null` ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Дата создания в формате региональных настроек портала, например `07/16/2026 10:05:17 am` ||
|| **DATE_MODIFY**
[`string`](../../data-types.md) | Дата изменения в формате региональных настроек портала, например `07/16/2026 10:05:17 am` ||
|| **DATE_CREATE_ISO**
[`string`](../../data-types.md) | Дата создания в формате ISO 8601 с часовым поясом, например `2026-07-16T10:05:17+03:00`. Возвращается вместе с `DATE_CREATE` ||
|| **DATE_MODIFY_ISO**
[`string`](../../data-types.md) | Дата изменения в формате ISO 8601 с часовым поясом, например `2026-07-16T10:05:17+03:00`. Возвращается вместе с `DATE_MODIFY` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "SYSTEM_ERROR",
    "error_description": "Внутренняя ошибка. Подробности записаны в журнал событий."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `TYPE_ERROR` | Неверный тип аргумента вызова: params | В `params` передан не объект ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | В `select`, `filter` или `order` передано неизвестное поле, например `DATE_CREATE_ISO` или `DATE_MODIFY_ISO` в `select`, или в `order` указано направление, отличное от `ASC` и `DESC` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-get-public-url.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./base-fields.md)
- [{#T}](../types.md)
