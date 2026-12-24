# Получить список шаблонов представления landing.template.getlist

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом доступа к разделу «Сайты и магазины»

Метод `landing.template.getlist` получает список шаблонов представления текущего портала по параметрам выборки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **params**
[`object`](../../data-types.md) | Объект параметров выборки шаблонов представления формата:

```json
{
    "select": ["поле_1", "поле_2"],
    "filter": {
        "поле": "значение"
    },
    "order": {
        "поле": "ASC"
    },
    "group": ["поле"],
    "limit": 50,
    "offset": 0
}
```

Список доступных полей описан [ниже](#params).

Если не передать `params` или передать пустой объект `{}`, метод вернет все поля всех шаблонов портала, включая неактивные ||
|#

### Параметр params {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`string[]`](../../data-types.md) | Список полей из [полей объекта Шаблон представления](./fields.md).

Если параметр не передан, метод возвращает все доступные поля шаблона.

Поля вида `CREATED_BY.NAME` не поддерживаются. Неизвестное поле в `select` приводит к ошибке `SYSTEM_ERROR` ||
|| **filter**
[`object`](../../data-types.md) | Фильтр по полям из [полей объекта Шаблон представления](./fields.md).

Если параметр не передан, метод возвращает все шаблоны текущего портала, включая неактивные.

Перед именем поля можно указать оператор: `=` — равно, `!` — не равно, `>`, `>=`, `<`, `<=` — сравнение. Чтобы выбрать несколько значений, передайте массив, например `{"=XML_ID": ["empty", "header_only"]}`. Ищите шаблоны по `XML_ID`, а не по `TITLE`: в базе название хранится не в том виде, в каком приходит в ответе, поэтому фильтр по `TITLE` ничего не находит.

Поля вида `CREATED_BY.NAME` не поддерживаются. Неизвестное поле в `filter` приводит к ошибке `SYSTEM_ERROR` ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"FIELD": "ASC"}` или `{"FIELD": "DESC"}`.

Можно передать несколько полей. Если параметр не передан, шаблоны приходят по возрастанию `ID` ||
|| **group**
[`string[]`](../../data-types.md) | Массив имен полей для группировки, например `["ACTIVE"]` или `["ACTIVE", "SORT"]`.

Метод возвращает уникальные сочетания значений полей из `select`. Указывайте в `select` только поля группировки: если в `select` есть `ID` или `select` не передан, каждый шаблон придет отдельной строкой и группировка ничего не даст.

Вычисляемые поля через `runtime` не поддерживаются ||
|| **limit**
[`integer`](../../data-types.md) | Максимальное количество элементов в ответе.

Если `limit` не указан, метод возвращает все найденные шаблоны без ограничения. Используйте вместе с `offset` для постраничной выборки ||
|| **offset**
[`integer`](../../data-types.md) | Смещение от начала выборки. Используйте вместе с `limit` для постраничной выборки ||
|#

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
            "XML_ID",
            "SORT",
            "ACTIVE",
            "DATE_MODIFY"
          ],
          "filter": {
            "=ACTIVE": "Y"
          },
          "order": {
            "SORT": "ASC",
            "ID": "ASC"
          },
          "limit": 2,
          "offset": 0
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.template.getlist.json"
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
            "XML_ID",
            "SORT",
            "ACTIVE",
            "DATE_MODIFY"
          ],
          "filter": {
            "=ACTIVE": "Y"
          },
          "order": {
            "SORT": "ASC",
            "ID": "ASC"
          },
          "limit": 2,
          "offset": 0
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.template.getlist.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each template item returned in result[]
    type TemplateItem = {
      ID: string
      TITLE: string
      XML_ID: string
      SORT: string
      ACTIVE: string
      DATE_MODIFY: string
    }

    try {
      // landing.template.getlist returns all matching templates unless `limit` is set;
      // page through the result with `limit` and `offset`, not `start`
      const response = await $b24.actions.v2.call.make<TemplateItem[]>({
        method: 'landing.template.getlist',
        params: {
          params: {
            select: [
              'ID',
              'TITLE',
              'XML_ID',
              'SORT',
              'ACTIVE',
              'DATE_MODIFY',
            ],
            filter: {
              '=ACTIVE': 'Y',
            },
            order: {
              SORT: 'ASC',
              ID: 'ASC',
            },
            limit: 2,
            offset: 0,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Templates count:', result.length, result)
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
      async function getTemplateList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.template.getlist returns all matching templates unless `limit` is set;
          // page through the result with `limit` and `offset`, not `start`
          const response = await $b24.actions.v2.call.make({
            method: 'landing.template.getlist',
            params: {
              params: {
                select: [
                  'ID',
                  'TITLE',
                  'XML_ID',
                  'SORT',
                  'ACTIVE',
                  'DATE_MODIFY',
                ],
                filter: {
                  '=ACTIVE': 'Y',
                },
                order: {
                  SORT: 'ASC',
                  ID: 'ASC',
                },
                limit: 2,
                offset: 0,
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
          console.info('Templates count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTemplateList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.template.getlist(
            params={
                "select": [
                    "ID",
                    "TITLE",
                    "XML_ID",
                    "SORT",
                    "ACTIVE",
                    "DATE_MODIFY",
                ],
                "filter": {
                    "=ACTIVE": "Y",
                },
                "order": {
                    "SORT": "ASC",
                    "ID": "ASC",
                },
                "limit": 2,
                "offset": 0,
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
                'landing.template.getlist',
                [
                    'params' => [
                        'select' => [
                            'ID',
                            'TITLE',
                            'XML_ID',
                            'SORT',
                            'ACTIVE',
                            'DATE_MODIFY',
                        ],
                        'filter' => [
                            '=ACTIVE' => 'Y',
                        ],
                        'order' => [
                            'SORT' => 'ASC',
                            'ID' => 'ASC',
                        ],
                        'limit' => 2,
                        'offset' => 0,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting template list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.template.getlist',
        {
            params: {
                select: [
                    'ID',
                    'TITLE',
                    'XML_ID',
                    'SORT',
                    'ACTIVE',
                    'DATE_MODIFY'
                ],
                filter: {
                    '=ACTIVE': 'Y'
                },
                order: {
                    SORT: 'ASC',
                    ID: 'ASC'
                },
                limit: 2,
                offset: 0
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
        'landing.template.getlist',
        [
            'params' => [
                'select' => [
                    'ID',
                    'TITLE',
                    'XML_ID',
                    'SORT',
                    'ACTIVE',
                    'DATE_MODIFY',
                ],
                'filter' => [
                    '=ACTIVE' => 'Y',
                ],
                'order' => [
                    'SORT' => 'ASC',
                    'ID' => 'ASC',
                ],
                'limit' => 2,
                'offset' => 0,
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
    res, err := client.Core().Call(ctx, "landing.template.getlist", b24.Params{
    	"params": b24.Params{
    		"select": []string{"ID", "TITLE", "XML_ID", "SORT", "ACTIVE", "DATE_MODIFY"},
    		"filter": b24.Params{
    			"=ACTIVE": "Y",
    		},
    		"order": b24.Params{
    			"SORT": "ASC",
    			"ID":   "ASC",
    		},
    		"limit":  2,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.template.getlist: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	Title      string `json:"TITLE"`
    	XMLID      string `json:"XML_ID"`
    	Sort       string `json:"SORT"`
    	Active     string `json:"ACTIVE"`
    	DateModify string `json:"DATE_MODIFY"`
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
            "select": [
                "ID",
                "TITLE",
                "XML_ID",
                "SORT",
                "ACTIVE",
                "DATE_MODIFY"
            ],
            "filter": {"=ACTIVE": "Y"},
            "order": {"SORT": "ASC", "ID": "ASC"},
            "limit": 2,
            "offset": 0
        }
    });
    let result: Value = client.call_json("landing.template.getlist", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "1",
            "TITLE": "Пустой",
            "XML_ID": "empty",
            "SORT": "100",
            "ACTIVE": "Y",
            "DATE_MODIFY": "04/20/2020 01:48:10 pm"
        },
        {
            "ID": "3",
            "TITLE": "С сайдбаром слева",
            "XML_ID": "sidebar_left",
            "SORT": "200",
            "ACTIVE": "Y",
            "DATE_MODIFY": "04/20/2020 01:48:10 pm"
        }
    ],
    "time": {
        "start": 1774765200,
        "finish": 1774765200.411258,
        "duration": 0.4112579822540283,
        "processing": 0,
        "date_start": "2026-03-29T10:00:00+03:00",
        "date_finish": "2026-03-29T10:00:00+03:00",
        "operating_reset_at": 1774765800,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object[]`](../../data-types.md) | Список шаблонов представления [(подробное описание)](#template).

Если по фильтру ничего не найдено, метод возвращает `result: []` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект template {#template}

#|
|| **Название**
`тип` | **Описание** ||
|| **FIELD**
[`string`](../../data-types.md) | Поле шаблона представления из [полей объекта Шаблон представления](./fields.md), если оно попало в выборку. Все значения приходят строками, в том числе числовые поля `ID`, `SORT` и `AREA_COUNT`. Чтобы узнать номера областей шаблона, добавьте в `select` поля `AREA_COUNT` и `CONTENT`: в `CONTENT` области обозначены макросами `#AREA_1#`, `#AREA_2#` и далее.

Для полей `DATE_CREATE` и `DATE_MODIFY` метод всегда возвращает строку, например `04/20/2020 01:48:10 pm` ||
|#

Особенности ответа:

- Поле `TITLE` обычно возвращается как название на текущем языке портала
- Если для системного шаблона не найден перевод, в `TITLE` может вернуться языковой ключ вида `#...#`, например `#HEADER_ONLY#`

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Недостаточно прав."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ACCESS_DENIED` | Недостаточно прав. | У пользователя нет доступа к разделу «Сайты и магазины» ||
|| `400` | `TYPE_ERROR` | Неверный тип аргумента вызова: params | `params` передан не объектом, например строкой ||
|| `400` | `SYSTEM_ERROR` | Внутренняя ошибка. Подробности записаны в журнал событий. | В `select` или `filter` передано несуществующее поле ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./landing-template-get-landing-ref.md)
- [{#T}](./landing-template-get-site-ref.md)
- [{#T}](./landing-template-set-landing-ref.md)
- [{#T}](./landing-template-set-site-ref.md)
- [Поля объекта Шаблон представления](./fields.md)
