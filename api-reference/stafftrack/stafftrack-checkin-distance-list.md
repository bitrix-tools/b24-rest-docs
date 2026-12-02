# Получить расстояние всех сотрудников по дням stafftrack.checkin.distance.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`stafftrack`](../scopes/permissions.md)
>
> Кто может выполнять метод: сотрудник компании. Свои чекины видит каждый сотрудник, чекины подчиненных — руководитель подразделения и его заместитель

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../rest-v3.md).

{% endnote %}

Метод `stafftrack.checkin.distance.list` возвращает расстояние по дням периода для всех сотрудников, чьи чекины может видеть пользователь.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **dateFrom***
[`date`](../data-types.md) | Первый день периода в формате `YYYY-MM-DD`, например `2026-11-10`. День считается в часовом поясе каждого сотрудника ||
|| **dateTo***
[`date`](../data-types.md) | Последний день периода в формате `YYYY-MM-DD`, например `2026-11-11`. День считается в часовом поясе каждого сотрудника.

Период — не длиннее 31 дня, включая первый и последний день ||
|| **pagination**
[`object`](../data-types.md) | Постраничная навигация. [Описание объекта](#pagination) ||
|#

В список входит сам пользователь и сотрудники, чьи чекины он может видеть. Сотрудники идут по возрастанию идентификатора. Расстояние одного сотрудника можно получить методом [stafftrack.checkin.distance.get](./stafftrack-checkin-distance-get.md).

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../data-types.md) | Количество сотрудников на странице, от `1` до `10`.

По умолчанию: `10` ||
|| **offset**
[`integer`](../data-types.md) | Сколько сотрудников пропустить от начала списка, от `0` ||
|| **page**
[`integer`](../data-types.md) | Номер страницы, начиная с `1`. Если передан `page`, `offset` не учитывается ||
|#

Список закончился, если на странице пришло меньше сотрудников, чем `limit`.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/stafftrack.checkin.distance.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-11-10","dateTo":"2026-11-11","pagination":{"limit":10,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.distance.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-11-10","dateTo":"2026-11-11","pagination":{"limit":10,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.distance.list
    ```

- JS (TS)

    Методы `stafftrack.*` REST 3.0 пока не входят в список методов, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DistanceListResult = {
      items: Array<{
        userId: number
        dateFrom: string
        dateTo: string
        totalKm: number
        days: Array<{
          date: string
          distanceKm: number
          pointCount: number
          hasRemovedGeo: boolean
          isClosed: boolean
          longestGapSec: number
        }>
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<DistanceListResult>(
        'stafftrack.checkin.distance.list',
        {
          dateFrom: '2026-11-10',
          dateTo: '2026-11-11',
          pagination: {
            limit: 10,
            offset: 0,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(employee => console.info(employee.userId, employee.totalKm))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Методы `stafftrack.*` REST 3.0 пока не входят в список методов, который знает `$b24.actions.v3.call.make`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listDistance() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.distance.list',
            {
              dateFrom: '2026-11-10',
              dateTo: '2026-11-11',
              pagination: {
                limit: 10,
                offset: 0,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(employee => console.info(employee.userId, employee.totalKm))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listDistance)
    </script>
    ```

- Python

    SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`, а методов `stafftrack.*` в нем пока нет. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.distance.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "dateFrom": "2026-11-10",
                "dateTo": "2026-11-11",
                "pagination": {
                    "limit": 10,
                    "offset": 0,
                },
            },
            prefer_version=3,
        )
        for employee in response["result"]["items"]:
            print(employee["userId"], employee["totalKm"])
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
                'stafftrack.checkin.distance.list',
                [
                    'dateFrom' => '2026-11-10',
                    'dateTo' => '2026-11-11',
                    'pagination' => [
                        'limit' => 10,
                        'offset' => 0,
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
        'stafftrack.checkin.distance.list',
        {
            dateFrom: '2026-11-10',
            dateTo: '2026-11-11',
            pagination: {
                limit: 10,
                offset: 0,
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
        'stafftrack.checkin.distance.list',
        [
            'dateFrom' => '2026-11-10',
            'dateTo' => '2026-11-11',
            'pagination' => [
                'limit' => 10,
                'offset' => 0,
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
    res, err := client.Core().Call(ctx, "stafftrack.checkin.distance.list", b24.Params{
    	"dateFrom": "2026-11-10",
    	"dateTo":   "2026-11-11",
    	"pagination": b24.Params{
    		"limit":  10,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.distance.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		UserID  int     `json:"userId"`
    		TotalKm float64 `json:"totalKm"`
    		Days    []struct {
    			Date       string  `json:"date"`
    			DistanceKm float64 `json:"distanceKm"`
    			IsClosed   bool    `json:"isClosed"`
    		} `json:"days"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, employee := range result.Items {
    	fmt.Println(employee.UserID, employee.TotalKm)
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
                "userId": 15,
                "dateFrom": "2026-11-10",
                "dateTo": "2026-11-11",
                "totalKm": 18.905,
                "days": [
                    {
                        "date": "2026-11-10",
                        "distanceKm": 0,
                        "pointCount": 0,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 0
                    },
                    {
                        "date": "2026-11-11",
                        "distanceKm": 18.905,
                        "pointCount": 24,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 1845
                    }
                ]
            },
            {
                "userId": 27,
                "dateFrom": "2026-11-10",
                "dateTo": "2026-11-11",
                "totalKm": 73.462,
                "days": [
                    {
                        "date": "2026-11-10",
                        "distanceKm": 35.117,
                        "pointCount": 48,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 2120
                    },
                    {
                        "date": "2026-11-11",
                        "distanceKm": 38.345,
                        "pointCount": 51,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 1960
                    }
                ]
            }
        ]
    },
    "time": {
        "start": 1796212995,
        "finish": 1796212995.471232,
        "duration": 0.47123193740844727,
        "processing": 0,
        "date_start": "2026-12-02T15:03:15+03:00",
        "date_finish": "2026-12-02T15:03:15+03:00",
        "operating_reset_at": 1796213580,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с данными ответа ||
|| **items**
[`array`](../data-types.md) | Массив [расстояний сотрудников](#item). Пустой, если `offset` больше числа доступных сотрудников ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект расстояния сотрудника {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор сотрудника ||
|| **dateFrom**
[`date`](../data-types.md) | Первый день периода в часовом поясе сотрудника ||
|| **dateTo**
[`date`](../data-types.md) | Последний день периода в часовом поясе сотрудника ||
|| **totalKm**
[`double`](../data-types.md) | Расстояние за весь период в километрах — сумма расстояний по дням ||
|| **days**
[`array`](../data-types.md) | Массив [дней периода](#day). В массиве есть каждый день периода, у дня без точек расстояние `0` ||
|#

#### Объект дня {#day}

#|
|| **Название**
`тип` | **Описание** ||
|| **date**
[`date`](../data-types.md) | День в часовом поясе сотрудника в формате `YYYY-MM-DD` ||
|| **distanceKm**
[`double`](../data-types.md) | Расстояние за день в километрах с точностью до метра. Считается по точкам телефона в порядке их записи ||
|| **pointCount**
[`integer`](../data-types.md) | Количество точек с координатами, по которым посчитано расстояние. Чекины из браузера не учитываются ||
|| **hasRemovedGeo**
[`boolean`](../data-types.md) | Есть ли за день точки, координаты которых удалены по сроку хранения.

В некоторых регионах Битрикс24 геоданные чекина хранятся три месяца. Точки без координат в расстояние не входят, поэтому за такой день оно может быть меньше фактического.

Возможные значения:

- `true` — часть точек дня без координат
- `false` — координаты всех точек на месте ||
|| **isClosed**
[`boolean`](../data-types.md) | Закрыт ли день для новых точек.

Телефон может досылать точки с задержкой, поэтому день закрывается примерно через двое суток после его окончания. Итоговое расстояние за день берите, когда `isClosed` равен `true`.

Возможные значения:

- `true` — новые точки за этот день больше не принимаются, расстояние не изменится
- `false` — за день еще могут прийти точки, расстояние может вырасти ||
|| **longestGapSec**
[`integer`](../data-types.md) | Самый длинный промежуток между соседними точками дня в секундах. Большой промежуток означает, что часть пути телефон мог не записать ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Укажите в limit целое число от 1 до 10, а в offset и page — целое число не меньше 0",
                "field": "pagination"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `dateFrom`
`dateTo` | Обязательное поле `dateFrom` не указано | Передайте `dateFrom` и `dateTo` ||
|| `dateFrom`
`dateTo` | Укажите дату в формате ГГГГ-ММ-ДД | Передайте дату в формате `YYYY-MM-DD`, например `2026-11-10` ||
|| `dateTo` | Укажите дату окончания не раньше даты начала | Проверьте, что `dateTo` не раньше `dateFrom` ||
|| `dateTo` | Укажите период не длиннее 31 дня | Сократите период или разбейте его на несколько запросов ||
|| `pagination` | Укажите в limit целое число от 1 до 10, а в offset и page — целое число не меньше 0 | Передайте `limit` от `1` до `10`, `offset` и `page` — от `0`. Передайте `pagination` объектом ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Чекины доступны только сотрудникам компании | Метод вызвал экстранет-пользователь. Вызовите метод от имени сотрудника компании ||
|#

#### Чекин недоступен

HTTP-статус: **409**

#|
|| **Код** | **Описание ошибки** | **Как исправить** ||
|| `STAFFTRACK_CHECK_IN_UNAVAILABLE` | Чекины недоступны в вашем Битрикс24 | Чекин выключен в настройках или недоступен в регионе или на тарифе Битрикс24 ||
|| `STAFFTRACK_CHECK_IN_GEO_ENCRYPTION_UNAVAILABLE` | Чекины недоступны, пока в вашем Битрикс24 не настроено шифрование геоданных. Обратитесь к администратору | Обратитесь к администратору Битрикс24 ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`

HTTP-статус: **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Метод `stafftrack.checkin.distance.list` не найден | Методы чекина появляются, только если чекин включен и доступен в регионе и на тарифе Битрикс24. Проверьте имя метода: оно пишется в нижнем регистре ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./stafftrack-checkin-distance-get.md)
- [{#T}](./stafftrack-checkin-list.md)
- [{#T}](./stafftrack-checkin-distance-field-list.md)
- [{#T}](./stafftrack-checkin-distance-field-get.md)
- [{#T}](./index.md)
