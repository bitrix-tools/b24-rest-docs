# Получить список цифровых рабочих мест v 3.0 crm.automatedsolution.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь. Метод возвращает только рабочие места, к которым у пользователя есть доступ

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `crm.automatedsolution.list` возвращает цифровые рабочие места с фильтром, сортировкой и постраничной навигацией.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть для каждого рабочего места, например `["id","title"]`.

Доступные поля:

- `id` — идентификатор цифрового рабочего места
- `title` — название
- `description` — описание
- `primarySmartProcessTypeIds` — смарт-процессы, для которых это рабочее место основное
- `additionalSmartProcessTypeIds` — смарт-процессы, которые дополнительно размещены в этом рабочем месте

Описание полей — на странице метода [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md#item). Одно поле можно передать строкой: `"select": "title"`.

Если параметр не передан, метод возвращает все поля ||
|| **filter**
[`array`](../../data-types.md) | Условия отбора рабочих мест в формате REST 3.0. [Описание параметра](#filter)

Если параметр не передан, метод возвращает все доступные рабочие места ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. [Описание параметра](#order)

По умолчанию — по возрастанию `id` ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination)

Если параметр не передан, метод возвращает первые 50 рабочих мест ||
|#

Рабочее место попадает в ответ, если пользователь — администратор Битрикс24, у него есть право «Редактирование» в разделе «Цифровые рабочие места» прав доступа CRM или он администратор этого рабочего места. Остальные рабочие места метод пропускает без ошибки.

Смарт-процессы метод возвращает идентификаторами типов `entityTypeId`, а не `id` типа, как метод прошлой версии [crm.automatedsolution.list](./crm-automated-solution-list.md) в поле `typeIds`.

Имя метода пишется в нижнем регистре: `crm.automatedsolution.list`. На имя `crm.automatedSolution.list` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

### Параметр filter {#filter}

Фильтр — массив условий. Метод соединяет условия массива логикой И. Условие записывается в формате `["поле", "оператор", значение]`, например `["title", "like", "%закуп%"]`.

Фильтровать можно по полям `id` и `title`. Операторы:

- для `id`: `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `between`
- для `title`: `=`, `!=`, `in`, `like`

Значение `id` передавайте числом: строка `"1"` вызывает ошибку валидации. Значение `title` — строка до 255 символов. Для `in` передайте список значений, например `["id", "in", [1, 3]]`, для `between` — пару ненулевых чисел, например `["id", "between", [1, 10]]`. Условие `in` с пустым списком не находит ни одного рабочего места.

Оператор `like` сравнивает `title` с шаблоном SQL LIKE без учета регистра:

- `%` — любое количество любых символов, например `"%закуп%"` находит названия, в которых есть «закуп»
- `_` — один любой символ

Шаблон без `%` и `_` работает как точное сравнение: `["title", "like", "Закуп"]` не найдет «Закупки». Шаблон не может быть пустой строкой и не может заканчиваться непарной обратной косой чертой `\`.

Что делает каждый оператор, описано в [обзоре REST 3.0](../../rest-v3.md#operators).

Чтобы соединить условия логикой ИЛИ, передайте группу — объект с ключами:

- `logic` — `and` или `or`, по умолчанию `and`
- `negative` — `true` отбирает рабочие места, для которых условие группы не выполнено
- `conditions` — массив условий и вложенных групп

Пример: рабочее место `1` или рабочие места, в названии которых есть «склад».

```json
{
    "filter": {
        "logic": "or",
        "conditions": [
            ["id", "=", 1],
            ["title", "like", "%склад%"]
        ]
    }
}
```

### Параметр order {#order}

Объект, где ключ — имя поля, а значение — направление сортировки:

- `ASC` — по возрастанию
- `DESC` — по убыванию

Направление можно передать и в нижнем регистре: `asc`, `desc`. Сортировать можно по полям `id` и `title`. Если в `order` нет `id`, метод добавляет сортировку по возрастанию `id` последней.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../data-types.md) | Количество рабочих мест на странице. При значении больше `1000` метод вернет не больше 1000 рабочих мест. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit`.

Если передан `page`, параметр `offset` не учитывается ||
|| **offset**
[`integer`](../../data-types.md) | Количество рабочих мест, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Ответ не содержит общего количества рабочих мест. Если на странице вернулось меньше рабочих мест, чем указано в `limit`, это последняя страница.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.automatedsolution.list`

{% endnote %}

Примеры получают до 10 рабочих мест, в названии которых есть «закуп», с идентификатором, названием и основными смарт-процессами, по алфавиту.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","primarySmartProcessTypeIds"],"filter":[["title","like","%закуп%"]],"order":{"title":"ASC"},"pagination":{"limit":10}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","primarySmartProcessTypeIds"],"filter":[["title","like","%закуп%"]],"order":{"title":"ASC"},"pagination":{"limit":10},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.list
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionListResult = {
      items: {
        id: number
        title: string
        primarySmartProcessTypeIds: number[]
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionListResult>(
        'crm.automatedsolution.list',
        {
          select: ['id', 'title', 'primarySmartProcessTypeIds'],
          filter: [
            ['title', 'like', '%закуп%'],
          ],
          order: {
            title: 'ASC',
          },
          pagination: {
            limit: 10,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.title, item.primarySmartProcessTypeIds))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listAutomatedSolutions() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.list',
            {
              select: ['id', 'title', 'primarySmartProcessTypeIds'],
              filter: [
                ['title', 'like', '%закуп%'],
              ],
              order: {
                title: 'ASC',
              },
              pagination: {
                limit: 10,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.title, item.primarySmartProcessTypeIds))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listAutomatedSolutions)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "title", "primarySmartProcessTypeIds"],
                "filter": [
                    ["title", "like", "%закуп%"],
                ],
                "order": {
                    "title": "ASC",
                },
                "pagination": {
                    "limit": 10,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"], item["primarySmartProcessTypeIds"])
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.automatedsolution.list',
                [
                    'select' => ['id', 'title', 'primarySmartProcessTypeIds'],
                    'filter' => [
                        ['title', 'like', '%закуп%'],
                    ],
                    'order' => [
                        'title' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 10,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'crm.automatedsolution.list',
        {
            select: ['id', 'title', 'primarySmartProcessTypeIds'],
            filter: [
                ['title', 'like', '%закуп%'],
            ],
            order: {
                title: 'ASC',
            },
            pagination: {
                limit: 10,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.automatedsolution.list',
        [
            'select' => ['id', 'title', 'primarySmartProcessTypeIds'],
            'filter' => [
                ['title', 'like', '%закуп%'],
            ],
            'order' => [
                'title' => 'ASC',
            ],
            'pagination' => [
                'limit' => 10,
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.list", b24.Params{
    	"select": []string{"id", "title", "primarySmartProcessTypeIds"},
    	"filter": []any{
    		[]any{"title", "like", "%закуп%"},
    	},
    	"order": b24.Params{
    		"title": "ASC",
    	},
    	"pagination": b24.Params{
    		"limit": 10,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID                         int    `json:"id"`
    	Title                      string `json:"title"`
    	PrimarySmartProcessTypeIDs []int  `json:"primarySmartProcessTypeIds"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title, it.PrimarySmartProcessTypeIDs)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 1,
                "title": "Закупки",
                "primarySmartProcessTypeIds": [
                    174,
                    156,
                    164
                ]
            }
        ]
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.174929,
        "duration": 0.17492890357971191,
        "processing": 0,
        "date_start": "2026-12-02T14:23:56+03:00",
        "date_finish": "2026-12-02T14:23:56+03:00",
        "operating_reset_at": 1796211180,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.items**
[`array`](../../data-types.md) | Массив цифровых рабочих мест текущей страницы. Если под фильтр ничего не подходит, у пользователя нет доступа ни к одному рабочему месту или страница за пределами списка, массив пустой ||
|| **result.items[]**
[`object`](../../data-types.md) | Цифровое рабочее место. Состав полей задает параметр `select`. [Описание полей](./crm-automated-solution-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Не удается распознать выражение фильтра `Operator \"like\" requires a non-empty string pattern for dto field \"title\".`"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте значение `id` в фильтре числом, а не строкой ||
|| `description` | В DTO `AutomatedSolutionDto` в поле `description` требуется наличие атрибута `Filterable` для такого запроса | Поле не участвует в фильтре. Фильтруйте по `id` и `title` ||
|| `description` | В DTO `AutomatedSolutionDto` в поле `description` требуется наличие атрибута `Sortable` для такого запроса | Поле не участвует в сортировке. Сортируйте по `id` и `title` ||
|#

#### Ошибки фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `Unknown filter condition` | Передайте `filter` массивом условий или объектом группы, а не строкой ||
|| `-` | Не удается распознать выражение фильтра `Operator ">" cannot be used for dto field "title" with type string.` | Для `title` используйте `=`, `!=`, `in` или `like` ||
|| `-` | Не удается распознать выражение фильтра `Operator "like" requires a non-empty string pattern for dto field "title".` | Передайте в `like` непустой шаблон, например `"%закуп%"` ||
|| `-` | Не удается распознать выражение фильтра `Operator "like" pattern for dto field "title" must not end with an unpaired escape character.` | Уберите обратную косую черту `\` в конце шаблона или удвойте ее ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `AutomatedSolutionDto` | Проверьте имя поля в `select`, `filter` или `order` по [описанию полей](./crm-automated-solution-get-rest-v3.md#item) ||
|#

#### Ошибка сортировки

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение сортировки `UP` | Передайте `order` объектом с направлением `ASC` или `DESC`, например `{"title":"DESC"}` ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` положительное число, в `offset` — неотрицательное ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.automatedSolution.list` не найден | Напишите имя метода в нижнем регистре: `crm.automatedsolution.list` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
- [{#T}](./crm-automated-solution-field-list-rest-v3.md)
