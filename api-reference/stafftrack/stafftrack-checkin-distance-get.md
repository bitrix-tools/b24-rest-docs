# Получить расстояние сотрудника по дням stafftrack.checkin.distance.get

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

Метод `stafftrack.checkin.distance.get` возвращает расстояние, которое сотрудник проехал или прошел за каждый день периода, например для учета топлива.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId***
[`integer`](../data-types.md) | Идентификатор сотрудника.

Идентификатор можно получить методом [user.get](../user/user-get.md) ||
|| **dateFrom***
[`date`](../data-types.md) | Первый день периода в формате `YYYY-MM-DD`, например `2026-11-09`. День считается в часовом поясе сотрудника ||
|| **dateTo***
[`date`](../data-types.md) | Последний день периода в формате `YYYY-MM-DD`, например `2026-11-11`. День считается в часовом поясе сотрудника.

Период — не длиннее 31 дня, включая первый и последний день ||
|#

Расстояние считается по прямой между соседними точками, которые записал телефон сотрудника. Ручные чекины из браузера в расчет не входят. Расстояние всех доступных сотрудников за период можно получить методом [stafftrack.checkin.distance.list](./stafftrack-checkin-distance-list.md).

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/stafftrack.checkin.distance.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-11"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.distance.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-11","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.distance.get
    ```

- JS (TS)

    Методы `stafftrack.*` REST 3.0 пока не входят в список методов, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DistanceGetResult = {
      item: {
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
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<DistanceGetResult>(
        'stafftrack.checkin.distance.get',
        {
          userId: 15,
          dateFrom: '2026-11-09',
          dateTo: '2026-11-11',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Total, km:', item.totalKm)
        item.days.forEach(day => console.info(day.date, day.distanceKm, day.isClosed))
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
      async function getDistance() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.distance.get',
            {
              userId: 15,
              dateFrom: '2026-11-09',
              dateTo: '2026-11-11',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Total, km:', item.totalKm)
          item.days.forEach(day => console.info(day.date, day.distanceKm, day.isClosed))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDistance)
    </script>
    ```

- Python

    SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`, а методов `stafftrack.*` в нем пока нет. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.distance.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "userId": 15,
                "dateFrom": "2026-11-09",
                "dateTo": "2026-11-11",
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print("Всего, км:", item["totalKm"])
        for day in item["days"]:
            print(day["date"], day["distanceKm"], day["isClosed"])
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
                'stafftrack.checkin.distance.get',
                [
                    'userId' => 15,
                    'dateFrom' => '2026-11-09',
                    'dateTo' => '2026-11-11',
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
        'stafftrack.checkin.distance.get',
        {
            userId: 15,
            dateFrom: '2026-11-09',
            dateTo: '2026-11-11',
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
        'stafftrack.checkin.distance.get',
        [
            'userId' => 15,
            'dateFrom' => '2026-11-09',
            'dateTo' => '2026-11-11',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "stafftrack.checkin.distance.get", b24.Params{
    	"userId":   15,
    	"dateFrom": "2026-11-09",
    	"dateTo":   "2026-11-11",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.distance.get: %w", err)
    }

    var result struct {
    	Item struct {
    		UserID  int     `json:"userId"`
    		TotalKm float64 `json:"totalKm"`
    		Days    []struct {
    			Date       string  `json:"date"`
    			DistanceKm float64 `json:"distanceKm"`
    			PointCount int     `json:"pointCount"`
    			IsClosed   bool    `json:"isClosed"`
    		} `json:"days"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, day := range result.Item.Days {
    	fmt.Println(day.Date, day.DistanceKm, day.IsClosed)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "userId": 15,
            "dateFrom": "2026-11-09",
            "dateTo": "2026-11-11",
            "totalKm": 61.223,
            "days": [
                {
                    "date": "2026-11-09",
                    "distanceKm": 42.318,
                    "pointCount": 57,
                    "hasRemovedGeo": false,
                    "isClosed": true,
                    "longestGapSec": 2710
                },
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
        }
    },
    "time": {
        "start": 1796212993,
        "finish": 1796212993.948597,
        "duration": 0.9485969543457031,
        "processing": 0,
        "date_start": "2026-12-02T15:03:13+03:00",
        "date_finish": "2026-12-02T15:03:13+03:00",
        "operating_reset_at": 1796213580,
        "operating": 0.39759087562561035
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Объект с данными ответа ||
|| **item**
[`object`](../data-types.md) | [Расстояние сотрудника за период](#item) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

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

HTTP-статус: **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION",
        "message": "Недостаточно прав, чтобы посмотреть чекины этого сотрудника"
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
|| `userId` | Обязательное поле `userId` не указано | Передайте идентификатор сотрудника ||
|| `userId` | В поле `userId` требуется тип данных `int` для такого запроса | Передайте идентификатор сотрудника числом ||
|| `dateFrom`
`dateTo` | Обязательное поле `dateFrom` не указано | Передайте `dateFrom` и `dateTo` ||
|| `dateFrom`
`dateTo` | Укажите дату в формате ГГГГ-ММ-ДД | Передайте дату в формате `YYYY-MM-DD`, например `2026-11-09` ||
|| `dateTo` | Укажите дату окончания не раньше даты начала | Проверьте, что `dateTo` не раньше `dateFrom` ||
|| `dateTo` | Укажите период не длиннее 31 дня | Сократите период или разбейте его на несколько запросов ||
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
|| — | Запись с ID = `999999` не найдена | Пользователя с таким `userId` нет или передан `0`. Проверьте идентификатор методом [user.get](../user/user-get.md) ||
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
|| — | Метод `stafftrack.checkin.distance.get` не найден | Методы чекина появляются, только если чекин включен и доступен в регионе и на тарифе Битрикс24. Проверьте имя метода: оно пишется в нижнем регистре ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./stafftrack-checkin-distance-list.md)
- [{#T}](./stafftrack-checkin-list.md)
- [{#T}](./stafftrack-checkin-distance-field-list.md)
- [{#T}](./stafftrack-checkin-distance-field-get.md)
- [{#T}](./index.md)
