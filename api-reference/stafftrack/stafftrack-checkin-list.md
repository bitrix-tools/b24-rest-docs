# Получить отметки чекина сотрудников stafftrack.checkin.list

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

Метод `stafftrack.checkin.list` возвращает отметки чекина сотрудников за период: ручные чекины, остановки, которые записал телефон, и ручные чекины во время остановки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор сотрудника, отметки которого нужно получить.

Если параметр не передан, метод возвращает отметки всех сотрудников, чьи чекины может видеть пользователь: сначала все отметки одного сотрудника, затем следующего. Сотрудники идут по возрастанию идентификатора.

Идентификатор можно получить методом [user.get](../user/user-get.md) ||
|| **dateFrom***
[`date`](../data-types.md) | Первый день периода в формате `YYYY-MM-DD`, например `2026-11-09`. День считается в часовом поясе сотрудника ||
|| **dateTo***
[`date`](../data-types.md) | Последний день периода в формате `YYYY-MM-DD`, например `2026-11-13`. День считается в часовом поясе сотрудника.

Период — не длиннее 31 дня, включая первый и последний день ||
|| **filter**
[`array`](../data-types.md) | Фильтр по типу отметки `kind`. [Описание фильтра](#filter) ||
|| **pagination**
[`object`](../data-types.md) | Постраничная навигация. [Описание объекта](#pagination) ||
|| **pageToken**
[`string`](../data-types.md) | Токен следующей страницы. Передайте значение `nextPageToken` из предыдущего ответа без изменений.

Вместе с токеном передавайте те же `userId`, `dateFrom`, `dateTo` и `filter`, что и в первом запросе. С токеном нельзя передавать `pagination.offset` и `pagination.page` ||
|#

Параметры `select` и `order` метод не учитывает: в ответе всегда все поля отметки, порядок — по сотруднику, затем по времени начала отметки.

### Параметр filter {#filter}

Фильтр принимает только поле `kind` с операторами `=` и `in`. Условия объединяются через «и»: два условия `=` с разными значениями вернут пустой список. Чтобы выбрать несколько типов, используйте `in`, например `[["kind","in",["manual","merged"]]]`.

Логика `or` и условия по другим полям вызывают ошибку валидации.

#|
|| **Поле** | **Описание** ||
|| **kind**
[`string`](../data-types.md) | Тип отметки.

Возможные значения:

- `manual` — ручной чекин: сотрудник отметился в мобильном приложении или в браузере
- `stay` — остановка: телефон сотрудника записал, что он находился на одном месте
- `merged` — ручной чекин, который сотрудник сделал во время остановки

Без фильтра метод возвращает отметки всех типов ||
|#

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../data-types.md) | Количество отметок на странице, от `1`. Значения больше `1000` уменьшаются до `1000`.

По умолчанию: `50` ||
|| **offset**
[`integer`](../data-types.md) | Сколько отметок пропустить от начала списка. Не больше `1000` ||
|| **page**
[`integer`](../data-types.md) | Номер страницы, начиная с `1`. Смещение `(page - 1) * limit` тоже не может быть больше `1000` ||
|#

{% note warning "" %}

Для обхода списка используйте `pageToken`, а не `offset` и `page`. Смещение ограничено 1000 отметками. Список закончился, когда в ответе `nextPageToken` равен `null`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/stafftrack.checkin.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-13","filter":[["kind","in",["manual","merged"]]],"pagination":{"limit":2}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-13","filter":[["kind","in",["manual","merged"]]],"pagination":{"limit":2},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.list
    ```

- JS (TS)

    Методы `stafftrack.*` REST 3.0 пока не входят в список методов, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CheckInListResult = {
      items: Array<{
        id: number
        userId: number
        kind: 'manual' | 'stay' | 'merged'
        time: string
        localDate: string
        localTime: string
        endTime: string | null
        durationSec: number | null
        observedDurationSec: number | null
        sources: Array<'mobile' | 'web'>
        description: string | null
        latitude: number | null
        longitude: number | null
        address: string | null
        addressPending: boolean
        geoRemoved: boolean
      }>
      nextPageToken: string | null
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<CheckInListResult>(
        'stafftrack.checkin.list',
        {
          userId: 15,
          dateFrom: '2026-11-09',
          dateTo: '2026-11-13',
          filter: [
            ['kind', 'in', ['manual', 'merged']],
          ],
          pagination: {
            limit: 2,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(mark => console.info(mark.localDate, mark.localTime, mark.kind, mark.address))
        console.info('Next page token:', result.nextPageToken)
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
      async function listCheckIns() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.list',
            {
              userId: 15,
              dateFrom: '2026-11-09',
              dateTo: '2026-11-13',
              filter: [
                ['kind', 'in', ['manual', 'merged']],
              ],
              pagination: {
                limit: 2,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(mark => console.info(mark.localDate, mark.localTime, mark.kind, mark.address))
          console.info('Next page token:', result.nextPageToken)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCheckIns)
    </script>
    ```

- Python

    SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`, а методов `stafftrack.*` в нем пока нет. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "userId": 15,
                "dateFrom": "2026-11-09",
                "dateTo": "2026-11-13",
                "filter": [
                    ["kind", "in", ["manual", "merged"]],
                ],
                "pagination": {
                    "limit": 2,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        for mark in result["items"]:
            print(mark["localDate"], mark["localTime"], mark["kind"], mark["address"])
        print("Next page token:", result["nextPageToken"])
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
                'stafftrack.checkin.list',
                [
                    'userId' => 15,
                    'dateFrom' => '2026-11-09',
                    'dateTo' => '2026-11-13',
                    'filter' => [
                        ['kind', 'in', ['manual', 'merged']],
                    ],
                    'pagination' => [
                        'limit' => 2,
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
        'stafftrack.checkin.list',
        {
            userId: 15,
            dateFrom: '2026-11-09',
            dateTo: '2026-11-13',
            filter: [
                ['kind', 'in', ['manual', 'merged']],
            ],
            pagination: {
                limit: 2,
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
        'stafftrack.checkin.list',
        [
            'userId' => 15,
            'dateFrom' => '2026-11-09',
            'dateTo' => '2026-11-13',
            'filter' => [
                ['kind', 'in', ['manual', 'merged']],
            ],
            'pagination' => [
                'limit' => 2,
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
    res, err := client.Core().Call(ctx, "stafftrack.checkin.list", b24.Params{
    	"userId":   15,
    	"dateFrom": "2026-11-09",
    	"dateTo":   "2026-11-13",
    	"filter": []any{
    		[]any{"kind", "in", []string{"manual", "merged"}},
    	},
    	"pagination": b24.Params{
    		"limit": 2,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID          int      `json:"id"`
    		UserID      int      `json:"userId"`
    		Kind        string   `json:"kind"`
    		LocalDate   string   `json:"localDate"`
    		LocalTime   string   `json:"localTime"`
    		DurationSec *int     `json:"durationSec"`
    		Description *string  `json:"description"`
    		Address     *string  `json:"address"`
    		Latitude    *float64 `json:"latitude"`
    		Longitude   *float64 `json:"longitude"`
    	} `json:"items"`
    	// Токен передается в pageToken следующего запроса, null — страниц больше нет.
    	NextPageToken *string `json:"nextPageToken"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, mark := range result.Items {
    	fmt.Println(mark.LocalDate, mark.LocalTime, mark.Kind)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "nextPageToken": "q7Hf2nXk0bVd9sLw3PcYe5MtRa8GuJz1oKiN4vEyB6xD",
        "items": [
            {
                "id": 4821,
                "userId": 15,
                "kind": "manual",
                "time": "2026-11-10T06:12:40+00:00",
                "localDate": "2026-11-10",
                "localTime": "09:12:40",
                "endTime": null,
                "durationSec": null,
                "observedDurationSec": null,
                "sources": [
                    "mobile"
                ],
                "description": "Приехал на объект заказчика",
                "latitude": 55.751244,
                "longitude": 37.618423,
                "address": "г. Москва, ул. Лесная, д. 5",
                "addressPending": false,
                "geoRemoved": false
            },
            {
                "id": 4836,
                "userId": 15,
                "kind": "merged",
                "time": "2026-11-10T09:40:05+00:00",
                "localDate": "2026-11-10",
                "localTime": "12:40:05",
                "endTime": "2026-11-10T11:05:30+00:00",
                "durationSec": 5125,
                "observedDurationSec": 4980,
                "sources": [
                    "mobile"
                ],
                "description": "Приемка товара на складе",
                "latitude": 55.760241,
                "longitude": 37.590962,
                "address": "г. Москва, ул. Садовая, д. 12",
                "addressPending": false,
                "geoRemoved": false
            }
        ]
    },
    "time": {
        "start": 1796212990,
        "finish": 1796212990.836006,
        "duration": 0.8360059261322021,
        "processing": 0,
        "date_start": "2026-12-02T15:03:10+03:00",
        "date_finish": "2026-12-02T15:03:10+03:00",
        "operating_reset_at": 1796213580,
        "operating": 0.10865592956542969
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
[`array`](../data-types.md) | Массив [отметок](#item). Пустой, если за период отметок нет ||
|| **nextPageToken**
[`string`](../data-types.md) | Токен следующей страницы. Передайте его в параметр `pageToken` следующего запроса. `null` — отметок больше нет ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект отметки {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../data-types.md) | Идентификатор чекина, по которому построена отметка ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор сотрудника ||
|| **kind**
[`string`](../data-types.md) | Тип отметки.

Возможные значения:

- `manual` — ручной чекин
- `stay` — остановка, которую записал телефон
- `merged` — ручной чекин во время остановки ||
|| **time**
[`datetime`](../data-types.md) | Время начала отметки в UTC, например `2026-11-10T06:12:40+00:00` ||
|| **localDate**
[`date`](../data-types.md) | День отметки в часовом поясе сотрудника в формате `YYYY-MM-DD` ||
|| **localTime**
[`string`](../data-types.md) | Время начала отметки в часовом поясе сотрудника в формате `HH:MM:SS` ||
|| **endTime**
[`datetime`](../data-types.md) | Время окончания остановки в UTC. `null` для ручного чекина ||
|| **durationSec**
[`integer`](../data-types.md) | Длительность остановки в секундах. `null` для ручного чекина.

Если остановка еще не закончилась, длительность считается до конца рабочего дня сотрудника. Если рабочий день не закрыт — до конца дня по часовому поясу сотрудника или до текущего момента ||
|| **observedDurationSec**
[`integer`](../data-types.md) | Часть остановки в секундах, которую подтверждают записанные телефоном точки. `null` для ручного чекина ||
|| **sources**
[`array`](../data-types.md) | Откуда пришли чекины отметки.

Возможные значения:

- `mobile` — мобильное приложение
- `web` — браузер ||
|| **description**
[`string`](../data-types.md) | Комментарий сотрудника к ручному чекину. `null` для остановки и для пустого комментария ||
|| **latitude**
[`double`](../data-types.md) | Широта места отметки. `null`, если координаты не записаны или удалены ||
|| **longitude**
[`double`](../data-types.md) | Долгота места отметки. `null`, если координаты не записаны или удалены ||
|| **address**
[`string`](../data-types.md) | Адрес места отметки. `null`, если адрес еще определяется или неизвестен ||
|| **addressPending**
[`boolean`](../data-types.md) | Определяется ли адрес.

Возможные значения:

- `true` — адрес определяется в фоне, `address` равен `null`. Запросите отметки позже
- `false` — определение адреса завершено ||
|| **geoRemoved**
[`boolean`](../data-types.md) | Удалены ли координаты отметки по сроку хранения.

В некоторых регионах Битрикс24 геоданные чекина хранятся три месяца, затем координаты удаляются. Сама отметка остается в списке, а `latitude` и `longitude` приходят `null`.

Возможные значения:

- `true` — координаты удалены по сроку хранения
- `false` — координаты не удалялись ||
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
                "message": "Укажите период не длиннее 31 дня",
                "field": "dateTo"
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
`dateTo` | Укажите дату в формате ГГГГ-ММ-ДД | Передайте дату в формате `YYYY-MM-DD`, например `2026-11-09` ||
|| `dateTo` | Укажите дату окончания не раньше даты начала | Проверьте, что `dateTo` не раньше `dateFrom` ||
|| `dateTo` | Укажите период не длиннее 31 дня | Сократите период или разбейте его на несколько запросов ||
|| `userId` | В поле `userId` требуется тип данных `int` для такого запроса | Передайте идентификатор сотрудника числом ||
|| `filter` | Оставьте в фильтре только условия по полю kind с операторами = или in, объединенные через «и» | Уберите из фильтра логику `or` и отрицание ||
|| `userId` | В DTO `CheckInMarkerDto` в поле `userId` требуется наличие атрибута `Filterable` для такого запроса | Фильтр принимает только `kind`. Сотрудника передайте в параметре `userId` ||
|| `kind` | В поле `kind` требуется тип данных `CheckInMarkerKind` для такого запроса | Передайте `manual`, `stay` или `merged` ||
|| `pagination` | Смещение pagination.offset, в том числе заданное через pagination.page, не может быть больше 1000. Для следующих страниц передавайте в pageToken значение nextPageToken из предыдущего ответа | Обходите список через `pageToken` ||
|| `pageToken` | pageToken не подходит к этому запросу. Передайте в pageToken значение nextPageToken из предыдущего ответа, не меняя userId, dateFrom, dateTo и filter, или запросите первую страницу без pageToken | Передайте `nextPageToken` без изменений и те же `userId`, `dateFrom`, `dateTo` и `filter`, что в первом запросе ||
|| `pageToken` | pageToken нельзя передавать вместе с pagination.offset или pagination.page. Оставьте что-то одно | Уберите `offset` и `page` из `pagination` ||
|#

#### Ошибка фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Не удается распознать выражение фильтра `Operator ">" cannot be used for dto field "kind" with type CheckInMarkerKind.` | Используйте для `kind` оператор `=` или `in` ||
|#

#### Ошибка пагинации

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP-статус: **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Не удается распознать параметр пагинации `{"limit":0}` | Передайте в `limit` число от `1` ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Недостаточно прав, чтобы посмотреть чекины этого сотрудника | Чужие чекины видит руководитель подразделения сотрудника и его заместитель. [Кто видит чекины](./index.md#access) ||
|| — | Чекины доступны только сотрудникам компании | Метод вызвал экстранет-пользователь. Вызовите метод от имени сотрудника компании ||
|#

#### Сотрудник не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

HTTP-статус: **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| — | Запись с ID = `999999` не найдена | Пользователя с таким `userId` нет. Проверьте идентификатор методом [user.get](../user/user-get.md) ||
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
|| — | Метод `stafftrack.checkin.list` не найден | Методы чекина появляются, только если чекин включен и доступен в регионе и на тарифе Битрикс24. Проверьте имя метода: оно пишется в нижнем регистре ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./stafftrack-checkin-distance-get.md)
- [{#T}](./stafftrack-checkin-distance-list.md)
- [{#T}](./stafftrack-checkin-field-list.md)
- [{#T}](./stafftrack-checkin-field-get.md)
- [{#T}](./index.md)
