# Получить список рабочих отчетов timeman.fullreport.list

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

Метод `timeman.fullreport.list` возвращает список отправленных рабочих отчетов сотрудника за день, неделю или месяц.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../data-types.md) | Условия фильтрации отчетов в формате:
- `["field", "operator", value]`
- `["field", value]`, оператор по умолчанию `=`

Условие по `userId` обязательно, например `["userId", 1]`. Для `userId` подходит только оператор `=` и один идентификатор сотрудника. Идентификатор можно получить методом [user.get](../../user/user-get.md).

Доступные поля:
- `userId` — идентификатор сотрудника, автора отчета
- `dateFrom` — начало периода отчета
- `dateTo` — конец периода отчета

Для `dateFrom` и `dateTo` поддерживаются операторы `=`, `>`, `>=`, `<`, `<=`, `between`. Значение передавайте в формате ISO 8601, например `2026-11-01T00:00:00+03:00`.

В отчете `dateFrom` — 00:00 первого дня периода, `dateTo` — 00:00 последнего дня периода, а не конец этого дня. Условия сравнивают эти значения как есть. Чтобы получить отчеты, которые пересекаются с интервалом, задайте два условия: `dateTo` не раньше начала интервала и `dateFrom` раньше его конца.

Условия объединяются только через `И`. Группы условий с `logic`, отрицания и выражения метод не принимает.

[Подробнее о работе фильтрации в REST 3.0](../../rest-v3.md#filter) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть в ответе. Если параметр не передан, метод возвращает все поля, кроме `comments`.

Доступные поля:
- `id` — идентификатор отчета
- `userId` — идентификатор сотрудника, автора отчета
- `periodType` — тип периода отчета
- `dateFrom` — начало периода отчета
- `dateTo` — конец периода отчета
- `text` — текст отчета с BB-кодами
- `textPlain` — текст отчета без форматирования
- `generatedText` — текст, который подготовил искусственный интеллект или робот
- `generatedBy` — кто подготовил текст из `generatedText`
- `plans` — планы на следующий период
- `assessment` — состояние проверки отчета
- `assessedBy` — идентификатор сотрудника, который проверил отчет
- `assessedAt` — дата и время проверки отчета
- `comments` — комментарии к отчету. Можно указать конкретные поля комментария через точку, например `comments.textPlain`, `comments.authorId`. Набор полей описан в методе [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md#item) ||
|| **order**
[`object`](../../data-types.md) | Сортировка результатов в формате `{ "field": "value" }`. Без параметра метод возвращает отчеты от новых к старым: по `dateFrom` по убыванию, затем по `id` по убыванию.

Доступные значения:
- `ASC` — по возрастанию
- `DESC` — по убыванию

Доступные поля для сортировки:
- `id` — идентификатор отчета
- `dateFrom` — начало периода отчета
- `dateTo` — конец периода отчета ||
|| **pagination**
[`object`](../../data-types.md) | Параметры постраничной навигации:
- `page` — номер страницы
- `limit` — количество отчетов на страницу, по умолчанию `50`, максимум `1000`
- `offset` — смещение записей. Если переданы `page` и `limit`, смещение вычисляется автоматически ||
|#

Метод возвращает только отправленные отчеты. Черновики не возвращаются никому, в том числе автору.

{% note info "" %}

Комментарии через поле `comments` вернутся, только если у приложения или вебхука есть доступ к методу [timeman.fullreport.comment.list](./timeman-fullreport-comment-list.md). Без него весь запрос завершится ошибкой доступа.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/timeman.fullreport.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["dateFrom","between",["2026-11-01T00:00:00+03:00","2026-11-30T23:59:59+03:00"]]],"select":["id","periodType","dateFrom","dateTo","textPlain","plans","assessment","assessedBy","assessedAt"],"order":{"dateFrom":"DESC"},"pagination":{"page":1,"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.fullreport.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["dateFrom","between",["2026-11-01T00:00:00+03:00","2026-11-30T23:59:59+03:00"]]],"select":["id","periodType","dateFrom","dateTo","textPlain","plans","assessment","assessedBy","assessedAt"],"order":{"dateFrom":"DESC"},"pagination":{"page":1,"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.fullreport.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FullReportItem = {
      id: number
      periodType: 'day' | 'week' | 'month' | null
      dateFrom: ISODate | null
      dateTo: ISODate | null
      textPlain: string
      plans: string
      assessment: 'pending' | 'approved' | 'disapproved' | 'notRequired' | 'confirmed'
      assessedBy: number | null
      assessedAt: ISODate | null
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullReportListResult = {
      items: FullReportItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<FullReportListResult>({
        method: 'timeman.fullreport.list',
        params: {
          filter: [
            ['userId', 1],
            ['dateFrom', 'between', ['2026-11-01T00:00:00+03:00', '2026-11-30T23:59:59+03:00']],
          ],
          select: [
            'id',
            'periodType',
            'dateFrom',
            'dateTo',
            'textPlain',
            'plans',
            'assessment',
            'assessedBy',
            'assessedAt',
          ],
          order: {
            dateFrom: 'DESC',
          },
          pagination: {
            page: 1,
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Reports fetched:', result.items.length, result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function fetchFullReportList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'timeman.fullreport.list',
            params: {
              filter: [
                ['userId', 1],
                ['dateFrom', 'between', ['2026-11-01T00:00:00+03:00', '2026-11-30T23:59:59+03:00']],
              ],
              select: [
                'id',
                'periodType',
                'dateFrom',
                'dateTo',
                'textPlain',
                'plans',
                'assessment',
                'assessedBy',
                'assessedAt',
              ],
              order: {
                dateFrom: 'DESC',
              },
              pagination: {
                page: 1,
                limit: 20,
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
          console.info('Reports fetched:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFullReportList)
    </script>
    ```

- Python

    Метода пока нет в списке методов REST 3.0, который знает `b24pysdk`, и готовой обертки для него нет. Добавьте метод в список `Config().api_v3_methods` и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "timeman.fullreport.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["userId", 1],
                    ["dateFrom", "between", ["2026-11-01T00:00:00+03:00", "2026-11-30T23:59:59+03:00"]],
                ],
                "select": [
                    "id",
                    "periodType",
                    "dateFrom",
                    "dateTo",
                    "textPlain",
                    "plans",
                    "assessment",
                    "assessedBy",
                    "assessedAt",
                ],
                "order": {
                    "dateFrom": "DESC",
                },
                "pagination": {
                    "page": 1,
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["dateFrom"], item["assessment"])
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

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.fullreport.list',
                [
                    'filter' => [
                        ['userId', 1],
                        ['dateFrom', 'between', ['2026-11-01T00:00:00+03:00', '2026-11-30T23:59:59+03:00']],
                    ],
                    'select' => [
                        'id',
                        'periodType',
                        'dateFrom',
                        'dateTo',
                        'textPlain',
                        'plans',
                        'assessment',
                        'assessedBy',
                        'assessedAt',
                    ],
                    'order' => [
                        'dateFrom' => 'DESC',
                    ],
                    'pagination' => [
                        'page' => 1,
                        'limit' => 20,
                    ],
                ],
                ApiVersion::v3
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
        'timeman.fullreport.list',
        {
            filter: [
                ['userId', 1],
                ['dateFrom', 'between', ['2026-11-01T00:00:00+03:00', '2026-11-30T23:59:59+03:00']],
            ],
            select: [
                'id',
                'periodType',
                'dateFrom',
                'dateTo',
                'textPlain',
                'plans',
                'assessment',
                'assessedBy',
                'assessedAt',
            ],
            order: {
                dateFrom: 'DESC',
            },
            pagination: {
                page: 1,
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
        'timeman.fullreport.list',
        [
            'filter' => [
                ['userId', 1],
                ['dateFrom', 'between', ['2026-11-01T00:00:00+03:00', '2026-11-30T23:59:59+03:00']],
            ],
            'select' => [
                'id',
                'periodType',
                'dateFrom',
                'dateTo',
                'textPlain',
                'plans',
                'assessment',
                'assessedBy',
                'assessedAt',
            ],
            'order' => [
                'dateFrom' => 'DESC',
            ],
            'pagination' => [
                'page' => 1,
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
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "timeman.fullreport.list", b24.Params{
    	"filter": []any{
    		[]any{"userId", 1},
    		[]any{
    			"dateFrom",
    			"between",
    			[]string{"2026-11-01T00:00:00+03:00", "2026-11-30T23:59:59+03:00"},
    		},
    	},
    	"select": []string{
    		"id", "periodType", "dateFrom", "dateTo", "textPlain",
    		"plans", "assessment", "assessedBy", "assessedAt",
    	},
    	"order": b24.Params{
    		"dateFrom": "DESC",
    	},
    	"pagination": b24.Params{
    		"page":  1,
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.fullreport.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "items".
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа items")
    }

    var items []struct {
    	ID         b24.ID  `json:"id"`
    	PeriodType *string `json:"periodType"`
    	DateFrom   string  `json:"dateFrom"`
    	DateTo     string  `json:"dateTo"`
    	TextPlain  string  `json:"textPlain"`
    	Plans      string  `json:"plans"`
    	Assessment string  `json:"assessment"`
    	AssessedBy *int    `json:"assessedBy"`
    	AssessedAt *string `json:"assessedAt"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.DateFrom, it.Assessment)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [
            ["userId", 1],
            [
                "dateFrom",
                "between",
                [
                    "2026-11-01T00:00:00+03:00",
                    "2026-11-30T23:59:59+03:00"
                ]
            ]
        ],
        "select": [
            "id",
            "periodType",
            "dateFrom",
            "dateTo",
            "textPlain",
            "plans",
            "assessment",
            "assessedBy",
            "assessedAt"
        ],
        "order": {"dateFrom": "DESC"},
        "pagination": {"page": 1, "limit": 20}
    });
    let result: Value = client.call_json("timeman.fullreport.list", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 145,
                "periodType": "day",
                "dateFrom": "2026-11-27T00:00:00+03:00",
                "dateTo": "2026-11-27T00:00:00+03:00",
                "textPlain": "Подготовил коммерческое предложение для ООО «Вектор»\nПровел две встречи с клиентами по продлению договоров",
                "plans": "Согласовать с юристом договор с ООО «Вектор»",
                "assessment": "approved",
                "assessedBy": 5,
                "assessedAt": "2026-11-27T19:12:40+03:00"
            },
            {
                "id": 143,
                "periodType": "day",
                "dateFrom": "2026-11-26T00:00:00+03:00",
                "dateTo": "2026-11-26T00:00:00+03:00",
                "textPlain": "Обработал входящие заявки с сайта\nОбновил прайс-лист для партнеров",
                "plans": "",
                "assessment": "pending",
                "assessedBy": null,
                "assessedAt": null
            }
        ]
    },
    "time": {
        "start": 1796216736,
        "finish": 1796216736.861749,
        "duration": 0.8617489337921143,
        "processing": 0,
        "date_start": "2026-12-02T16:05:36+03:00",
        "date_finish": "2026-12-02T16:05:36+03:00",
        "operating_reset_at": 1796217300,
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
[`array`](../../data-types.md) | Массив [рабочих отчетов](#item). Набор полей зависит от `select` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект отчета {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор отчета ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор сотрудника, автора отчета ||
|| **periodType**
[`string`](../../data-types.md) | Тип периода, за который написан отчет. Определяется по датам периода самого отчета, а не по текущим настройкам сотрудника.

Возможные значения:
- `day` — день
- `week` — неделя
- `month` — месяц

`null`, если даты периода не заданы или конец периода раньше начала ||
|| **dateFrom**
[`string`](../../data-types.md) | Начало периода отчета — 00:00 первого дня, в формате ISO 8601 ||
|| **dateTo**
[`string`](../../data-types.md) | Конец периода отчета — 00:00 последнего дня периода, в формате ISO 8601 ||
|| **text**
[`string`](../../data-types.md) | Текст, который написал сотрудник, с BB-кодами форматирования. Может включать подставленные итоги рабочего дня ||
|| **textPlain**
[`string`](../../data-types.md) | Текст из поля `text` без BB-кодов и HTML-тегов ||
|| **generatedText**
[`string`](../../data-types.md) | Текст отчета, который подготовил искусственный интеллект или робот. Пустая строка, если такого текста нет ||
|| **generatedBy**
[`string`](../../data-types.md) | Кто подготовил текст из поля `generatedText`.

Возможные значения:
- `ai` — искусственный интеллект
- `robot` — робот

`null`, если отчет написал сам сотрудник ||
|| **plans**
[`string`](../../data-types.md) | Планы сотрудника на следующий период с BB-кодами форматирования ||
|| **assessment**
[`string`](../../data-types.md) | Состояние проверки отчета руководителем.

Возможные значения:
- `pending` — ждет проверки
- `approved` — принят
- `disapproved` — есть замечания
- `notRequired` — проверка не нужна, потому что отчет адресован самому автору
- `confirmed` — подтвержден без оценки ||
|| **assessedBy**
[`integer`](../../data-types.md) | Идентификатор сотрудника, который проверил отчет. Заполняется в состояниях `approved`, `disapproved` и `confirmed`, в остальных — `null` ||
|| **assessedAt**
[`string`](../../data-types.md) | Дата и время проверки отчета в формате ISO 8601. Заполняется в состояниях `approved`, `disapproved` и `confirmed`, в остальных — `null` ||
|| **comments**
[`array`](../../data-types.md) | Комментарии к отчету из ленты новостей по возрастанию `id`. Приходит, только если поле указано в `select`. Формат элемента — [объект комментария](./timeman-fullreport-comment-list.md#item).

Если в `select` указано `comments`, у комментария возвращаются все поля, если `comments.textPlain` и подобные — только указанные. В отчете при этом всегда есть поле `id`, даже если его нет в `select`.

Переписка в чате «Обсудить отчет» в список не входит. Если у отчета нет записи в ленте новостей, например у отчета, который подготовил искусственный интеллект, список пуст ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации фильтров объекта запроса",
        "validation": [
            {
                "message": "Требуется указать фильтр по обязательному полю `userId`",
                "field": "filter.userId"
            }
        ]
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
|| — | Доступ запрещен | У пользователя нет права читать учет рабочего времени этого сотрудника. Проверьте права на учет рабочего времени ||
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
|| `filter` | Значение поля не может быть пустым | Передайте параметр `filter` с условием по `userId` ||
|| `filter.userId` | Обязательное поле `filter.userId` не указано | В `userId` передан `0`. Передайте идентификатор сотрудника ||
|| `userId` | В поле `userId` требуется тип данных `int` для такого запроса | Передайте идентификатор сотрудника числом, а не строкой ||
|| `dateFrom`
`dateTo` | В поле `dateFrom` требуется тип данных `DateTime` для такого запроса | Передайте дату и время в формате ISO 8601, например `2026-11-01T00:00:00+03:00` ||
|| `periodType` | В DTO `FullReportDto` в поле `periodType` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям `userId`, `dateFrom`, `dateTo` ||
|| `text` | В DTO `FullReportDto` в поле `text` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по полям `id`, `dateFrom`, `dateTo` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.userId` | Требуется указать фильтр по обязательному полю `userId` | Добавьте в `filter` условие `["userId", ID]` с оператором `=`. Ошибка возникает и при операторе `in` ||
|#

#### Ошибки фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Не удается распознать выражение фильтра `Multiple different values for filter.userId are not allowed.` | Передавайте в фильтре один идентификатор сотрудника ||
|| — | Не удается распознать выражение фильтра `Operator "!=" is not supported for filter.dateFrom.` | Для `dateFrom` и `dateTo` используйте операторы `=`, `>`, `>=`, `<`, `<=`, `between` ||
|| — | Не удается распознать выражение фильтра `Operator "between" requires an array only with 2 items.` | Передайте для `between` массив из двух дат ||
|| — | Не удается распознать выражение фильтра `{"logic":"or","conditions":[["userId",1]]}` | Не используйте группы условий с `logic`, отрицания и вложенные группы. Передавайте простой список условий ||
|#

#### Неизвестное поле

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Неизвестное поле `foo` для сущности `FullReportDto` | Укажите в `select` только поля из списка параметра ||
|#

#### Ошибки пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `limit`
`offset`
`page` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте числовые значения. `limit` должен быть больше `0` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./timeman-fullreport-comment-list.md)
- [{#T}](./timeman-fullreport-field-list.md)
- [{#T}](./timeman-fullreport-field-get.md)
- [{#T}](./index.md)
- [{#T}](../record/timeman-record-list.md)
