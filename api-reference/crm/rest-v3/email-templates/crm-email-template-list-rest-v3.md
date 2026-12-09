# Получить список почтовых шаблонов v 3.0 crm.emailtemplate.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение элементов CRM того типа, который передан в фильтре. Метод возвращает только шаблоны, доступные пользователю

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.emailtemplate.list` возвращает почтовые шаблоны CRM, которые пользователь может использовать в письмах из элементов указанного типа.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../../data-types.md) | Тип объекта CRM, для которого нужны шаблоны, в формате `[["entityTypeId", "=", значение]]`, например `[["entityTypeId", "=", 2]]`. [Описание параметра](#filter) ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть для каждого шаблона, например `["id","title"]`.

Доступные поля:

- `id` — идентификатор почтового шаблона
- `title` — название шаблона

Описание полей — на странице метода [crm.emailtemplate.get](./crm-email-template-get-rest-v3.md#item). Одно поле можно передать строкой: `"select": "title"`.

Если параметр не передан, метод возвращает все поля ||
|| **pagination**
[`object`](../../../data-types.md) | Параметры постраничной навигации. [Описание параметра](#pagination)

Если параметр не передан, метод возвращает первые 50 шаблонов ||
|#

Метод возвращает активные шаблоны, привязанные к переданному типу объекта, и шаблоны без привязки к типу — их можно использовать в письме из любого элемента. Из них в ответ попадают личные шаблоны пользователя, общие шаблоны и шаблоны, к которым пользователю открыли доступ.

Шаблоны идут в порядке сортировки, заданном в настройках шаблонов, при равной сортировке — сначала новые. Параметр `order` метод не принимает и отвечает на него ошибкой [неизвестного поля](#unknown-field).

### Параметр filter {#filter}

Фильтр содержит ровно одно условие — по типу объекта CRM:

```json
{
    "filter": [
        ["entityTypeId", "=", 2]
    ]
}
```

Условие можно передать и без внешнего массива: `["entityTypeId", "=", 2]`.

Значение `entityTypeId` — числовой идентификатор типа объекта CRM, например:

- `1` — лид
- `2` — сделка
- `3` — контакт
- `4` — компания
- `7` — коммерческое предложение
- `31` — счет

Полный список — в таблице [Тип объекта CRM](../../data-types.md#object_type). Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Ограничения фильтра:

- допустим только оператор `=`: условия с `in`, `!=`, `>` и другими операторами вызывают [ошибку фильтра](#filter-error)
- второе условие, например по `id` или `title`, вызывает ошибку фильтра
- значение `entityTypeId` передавайте положительным числом: строка `"2"`, ноль и отрицательное число вызывают ошибку фильтра
- идентификатор несуществующего типа, например смарт-процесса, которого нет в Битрикс24, вызывает ошибку фильтра
- группы условий `logic`, `conditions` не поддерживаются

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество шаблонов на странице. При значении больше `1000` метод вернет не больше 1000 шаблонов. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1`. Смещение вычисляется как `(page - 1) × limit`.

Если передан `page`, параметр `offset` не учитывается ||
|| **offset**
[`integer`](../../../data-types.md) | Количество шаблонов, которые нужно пропустить от начала списка. Отрицательное значение вызывает ошибку.

По умолчанию: `0` ||
|#

Ответ не содержит общего количества шаблонов. Если на странице вернулось меньше шаблонов, чем указано в `limit`, это последняя страница.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.emailtemplate.list`

{% endnote %}

Примеры получают до 20 почтовых шаблонов, доступных для писем из сделок.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["entityTypeId","=",2]],"select":["id","title"],"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.emailtemplate.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["entityTypeId","=",2]],"select":["id","title"],"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.emailtemplate.list
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type EmailTemplateListResult = {
      items: {
        id: number
        title: string
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<EmailTemplateListResult>(
        'crm.emailtemplate.list',
        {
          filter: [
            ['entityTypeId', '=', 2],
          ],
          select: ['id', 'title'],
          pagination: {
            limit: 20,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.title))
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
      async function listEmailTemplates() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.emailtemplate.list',
            {
              filter: [
                ['entityTypeId', '=', 2],
              ],
              select: ['id', 'title'],
              pagination: {
                limit: 20,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.title))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listEmailTemplates)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.emailtemplate.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["entityTypeId", "=", 2],
                ],
                "select": ["id", "title"],
                "pagination": {
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"])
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
                'crm.emailtemplate.list',
                [
                    'filter' => [
                        ['entityTypeId', '=', 2],
                    ],
                    'select' => ['id', 'title'],
                    'pagination' => [
                        'limit' => 20,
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
        'crm.emailtemplate.list',
        {
            filter: [
                ['entityTypeId', '=', 2],
            ],
            select: ['id', 'title'],
            pagination: {
                limit: 20,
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
        'crm.emailtemplate.list',
        [
            'filter' => [
                ['entityTypeId', '=', 2],
            ],
            'select' => ['id', 'title'],
            'pagination' => [
                'limit' => 20,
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
    res, err := client.Core().Call(ctx, "crm.emailtemplate.list", b24.Params{
    	"filter": []any{
    		[]any{"entityTypeId", "=", 2},
    	},
    	"select": []string{"id", "title"},
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.emailtemplate.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID    int    `json:"id"`
    	Title string `json:"title"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title)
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
                "id": 3,
                "title": "Благодарность за обращение"
            },
            {
                "id": 1,
                "title": "Предложение по сделке"
            }
        ]
    },
    "time": {
        "start": 1796815436,
        "finish": 1796815436.182311,
        "duration": 0.18231105804443359,
        "processing": 0,
        "date_start": "2026-12-09T14:23:56+03:00",
        "date_finish": "2026-12-09T14:23:56+03:00",
        "operating_reset_at": 1796816036,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.items**
[`array`](../../../data-types.md) | Массив почтовых шаблонов текущей страницы. Если доступных шаблонов нет или страница за пределами списка, массив пустой ||
|| **result.items[]**
[`object`](../../../data-types.md) | Почтовый шаблон. Состав полей задает параметр `select`. [Описание полей](./crm-email-template-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации фильтров объекта запроса",
        "validation": [
            {
                "message": "Требуется указать фильтр по обязательному полю `entityTypeId`",
                "field": "filter.entityTypeId"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Обязательное поле `filter` не указано | Передайте `filter` с типом объекта, например `[["entityTypeId", "=", 2]]` ||
|#

#### Ошибка валидации фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.entityTypeId` | Требуется указать фильтр по обязательному полю `entityTypeId` | Передан пустой `filter: []`. Добавьте условие `["entityTypeId", "=", 2]` ||
|#

#### Ошибки фильтра {#filter-error}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `[["entityTypeId","in",[1,2]]]` | Используйте только оператор `=`. Чтобы получить шаблоны для нескольких типов, вызовите метод для каждого типа ||
|| `-` | Не удается распознать выражение фильтра `[["entityTypeId","=",2],["id","=",1]]` | Оставьте в фильтре одно условие по `entityTypeId`. Шаблон по идентификатору возвращает метод [crm.emailtemplate.get](./crm-email-template-get-rest-v3.md) ||
|| `-` | Не удается распознать выражение фильтра `[["entityTypeId","=","2"]]` | Передайте `entityTypeId` положительным числом, а не строкой ||
|| `-` | Не удается распознать выражение фильтра `["entityTypeId","=",9999]` | Типа объекта с таким `entityTypeId` нет. Проверьте идентификатор по таблице [Тип объекта CRM](../../data-types.md#object_type) или методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) ||
|| `-` | Не удается распознать выражение фильтра `{"logic":"and","conditions":[["entityTypeId","=",2]]}` | Передайте `filter` массивом с одним условием, а не объектом группы ||
|#

#### Ошибка неизвестного поля {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `order` для сущности `EmailTemplateDto` | Уберите `order`: метод не поддерживает сортировку ||
|| `-` | Неизвестное поле `entityTypeId` для сущности `EmailTemplateDto` | Передайте в `select` только `id` и `title` ||
|#

#### Ошибка формата select

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение select `1` | Передайте в `select` имена полей строками, например `["id","title"]` ||
|#

#### Ошибка постраничной навигации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` положительное число, в `offset` — неотрицательное ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на чтение элементов CRM этого типа или нет доступа к CRM. Выполните метод от пользователя с правом на чтение ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.emailTemplate.list` не найден | Напишите имя метода в нижнем регистре: `crm.emailtemplate.list` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-email-template-get-rest-v3.md)
- [{#T}](./crm-email-template-field-list-rest-v3.md)
- [{#T}](../activities/crm-entity-activity-email-send-rest-v3.md)
- [{#T}](../smart-process-types/crm-smart-process-list-rest-v3.md)
