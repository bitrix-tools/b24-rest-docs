# Получить список комментариев к рабочим отчетам timeman.fullreport.comment.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод: сотрудник компании с правом «Чтение в соответствии с настройками субординации» или «Чтение всех записей», [подробнее о доступе](./index.md#access)

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `timeman.fullreport.comment.list` возвращает комментарии из ленты новостей к отправленным рабочим отчетам.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../data-types.md) | Условие отбора по отчетам в формате `["reportId", "operator", value]`.

Доступное поле — `reportId`, идентификатор отчета. Идентификаторы можно получить методом [timeman.fullreport.list](./timeman-fullreport-list.md).

Поддерживаются операторы:
- `=` — один отчет, например `["reportId", 145]`
- `in` — от 1 до 1000 отчетов, например `["reportId", "in", [143, 145]]`

Передавайте только одно условие по `reportId`. Идентификаторы передавайте числами.

[Подробнее о работе фильтрации в REST 3.0](../../rest-v3.md#filter) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть в ответе. Если параметр не передан, метод возвращает все поля.

Доступные поля:
- `id` — идентификатор комментария
- `reportId` — идентификатор отчета
- `authorId` — идентификатор автора комментария
- `text` — текст комментария с BB-кодами
- `textPlain` — текст комментария без форматирования
- `createdAt` — дата и время публикации комментария ||
|| **order**
[`object`](../../data-types.md) | Сортировка результатов в формате `{ "id": "value" }`. Сортировать можно только по `id`. Без параметра метод возвращает комментарии по возрастанию `id`.

Доступные значения:
- `ASC` — по возрастанию
- `DESC` — по убыванию ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации:
- `page` — номер страницы
- `limit` — количество комментариев на страницу, по умолчанию `50`, максимум `1000`
- `offset` — смещение записей. Если переданы `page` и `limit`, смещение вычисляется автоматически

Без параметра метод возвращает все комментарии к запрошенным отчетам ||
|#

Если хотя бы один отчет из фильтра не существует, не отправлен или недоступен пользователю, метод возвращает ошибку доступа для всего запроса.

Метод возвращает только опубликованные комментарии. Служебные сообщения и переписка в чате «Обсудить отчет» в список не входят. Если у отчета нет записи в ленте новостей, например у отчета, который подготовил искусственный интеллект, комментариев нет.

{% note tip "" %}

Комментарии можно получить и вместе с отчетами: укажите поле `comments` в `select` метода [timeman.fullreport.list](./timeman-fullreport-list.md).

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/timeman.fullreport.comment.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["reportId","in",[143,145]]],"select":["id","reportId","authorId","textPlain","createdAt"],"order":{"id":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.fullreport.comment.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["reportId","in",[143,145]]],"select":["id","reportId","authorId","textPlain","createdAt"],"order":{"id":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.fullreport.comment.list
    ```

- JS (TS)

    Метода пока нет в списке методов REST 3.0, который знает `$b24.actions.v3.call.make` в `@bitrix24/b24jssdk` 1.x: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FullReportCommentItem = {
      id: number
      reportId: number
      authorId: number
      textPlain: string | null
      createdAt: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullReportCommentListResult = {
      items: FullReportCommentItem[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FullReportCommentListResult>(
        'timeman.fullreport.comment.list',
        {
          filter: [
            ['reportId', 'in', [143, 145]],
          ],
          select: [
            'id',
            'reportId',
            'authorId',
            'textPlain',
            'createdAt',
          ],
          order: {
            id: 'ASC',
          },
        },
        Text.getUuidRfc4122()
      )

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Comments fetched:', result.items.length, result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Метода пока нет в списке методов REST 3.0, который знает `$b24.actions.v3.call.make` в `@bitrix24/b24jssdk` 1.x. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchFullReportComments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'timeman.fullreport.comment.list',
            {
              filter: [
                ['reportId', 'in', [143, 145]],
              ],
              select: [
                'id',
                'reportId',
                'authorId',
                'textPlain',
                'createdAt',
              ],
              order: {
                id: 'ASC',
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Comments fetched:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFullReportComments)
    </script>
    ```

- Python

    Метода пока нет в списке методов REST 3.0, который знает `b24pysdk`, и готовой обертки для него нет. Добавьте метод в список `Config().api_v3_methods` и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "timeman.fullreport.comment.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["reportId", "in", [143, 145]],
                ],
                "select": ["id", "reportId", "authorId", "textPlain", "createdAt"],
                "order": {
                    "id": "ASC",
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["reportId"], item["authorId"], item["textPlain"])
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
                'timeman.fullreport.comment.list',
                [
                    'filter' => [
                        ['reportId', 'in', [143, 145]],
                    ],
                    'select' => ['id', 'reportId', 'authorId', 'textPlain', 'createdAt'],
                    'order' => [
                        'id' => 'ASC',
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
        'timeman.fullreport.comment.list',
        {
            filter: [
                ['reportId', 'in', [143, 145]],
            ],
            select: ['id', 'reportId', 'authorId', 'textPlain', 'createdAt'],
            order: {
                id: 'ASC',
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
        'timeman.fullreport.comment.list',
        [
            'filter' => [
                ['reportId', 'in', [143, 145]],
            ],
            'select' => ['id', 'reportId', 'authorId', 'textPlain', 'createdAt'],
            'order' => [
                'id' => 'ASC',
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
    res, err := client.Core().Call(ctx, "timeman.fullreport.comment.list", b24.Params{
    	"filter": []any{
    		[]any{"reportId", "in", []int{143, 145}},
    	},
    	"select": []string{"id", "reportId", "authorId", "textPlain", "createdAt"},
    	"order": b24.Params{
    		"id": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.fullreport.comment.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID        b24.ID  `json:"id"`
    	ReportID  int     `json:"reportId"`
    	AuthorID  int     `json:"authorId"`
    	TextPlain *string `json:"textPlain"`
    	CreatedAt *string `json:"createdAt"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ReportID, it.AuthorID)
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
                "id": 2051,
                "reportId": 143,
                "authorId": 5,
                "textPlain": "Добавь, пожалуйста, сколько заявок пришло с сайта",
                "createdAt": "2026-11-26T18:40:12+03:00"
            },
            {
                "id": 2063,
                "reportId": 145,
                "authorId": 5,
                "textPlain": "Отличная работа, договор с ООО «Вектор» берем в приоритет",
                "createdAt": "2026-11-27T19:12:58+03:00"
            }
        ]
    },
    "time": {
        "start": 1796216767,
        "finish": 1796216767.738697,
        "duration": 0.7386970520019531,
        "processing": 0,
        "date_start": "2026-12-02T16:06:07+03:00",
        "date_finish": "2026-12-02T16:06:07+03:00",
        "operating_reset_at": 1796217360,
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
|| **items**
[`array`](../../data-types.md) | Массив [комментариев](#item). Набор полей зависит от `select`. Пустой массив, если к отчетам нет комментариев ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект комментария {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор комментария ||
|| **reportId**
[`integer`](../../data-types.md) | Идентификатор отчета, к которому относится комментарий ||
|| **authorId**
[`integer`](../../data-types.md) | Идентификатор автора комментария ||
|| **text**
[`string`](../../data-types.md) | Исходный текст комментария с BB-кодами ||
|| **textPlain**
[`string`](../../data-types.md) | Текст из поля `text` без BB-кодов и HTML-тегов. Имена упомянутых пользователей остаются, ссылки на файлы удаляются ||
|| **createdAt**
[`string`](../../data-types.md) | Дата и время публикации комментария в формате ISO 8601 ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Не удается распознать выражение фильтра `filter.reportId accepts a value with the \"=\" operator or a list with the \"in\" operator.`"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Инструмент отключен

Код ошибки: `TIMEMAN_TOOL_DISABLED`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Учет рабочего времени отключен. | Включите инструмент Учет рабочего времени в настройках Битрикс24 ||
|#

#### Ошибки доступа

Код ошибки: `allowed_only_intranet_user`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Access denied. | Метод вызвал пользователь, который не является сотрудником компании, например экстранет-пользователь. Вызывайте метод от имени сотрудника компании ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Доступ запрещен | Хотя бы один отчет из фильтра не существует, еще не отправлен или у пользователя нет права читать учет рабочего времени его автора. Проверьте идентификаторы методом [timeman.fullreport.list](./timeman-fullreport-list.md) и права на учет рабочего времени ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Недостаточно прав доступа: отсутствует необходимый scope. | Добавьте вебхуку или приложению scope `timeman` ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Значение поля не может быть пустым | Передайте параметр `filter` с условием по `reportId` ||
|| `reportId` | В поле `reportId` требуется тип данных `int` для такого запроса | Передайте идентификатор отчета числом, а не строкой ||
|| `authorId` | В DTO `FullReportCommentDto` в поле `authorId` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по `reportId` ||
|| `createdAt` | В DTO `FullReportCommentDto` в поле `createdAt` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по `id` ||
|#

#### Ошибки фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Не удается распознать выражение фильтра `filter.reportId accepts a value with the "=" operator or a list with the "in" operator.` | Используйте оператор `=` для одного отчета или `in` для списка ||
|| — | Не удается распознать выражение фильтра `filter.reportId accepts a single condition.` | Объедините идентификаторы в одно условие с оператором `in` ||
|| — | Не удается распознать выражение фильтра `filter.reportId accepts from 1 to 1000 values.` | Передайте в `in` от 1 до 1000 идентификаторов ||
|#

#### Неизвестное поле

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Неизвестное поле `foo` для сущности `FullReportCommentDto` | Укажите в `select` и `filter` только поля из списка параметров ||
|#

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `limit`
`offset`
`page` | Не удается распознать параметр пагинации `{"limit":"abc"}` | Передайте числовые значения. `limit` должен быть больше `0` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./timeman-fullreport-list.md)
- [{#T}](./timeman-fullreport-comment-field-list.md)
- [{#T}](./timeman-fullreport-comment-field-get.md)
- [{#T}](./index.md)
- [{#T}](../record/timeman-record-comment-list.md)
