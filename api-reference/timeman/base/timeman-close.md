# Завершить текущий день timeman.close

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод:
> - любой пользователь — для своего рабочего дня
> - пользователь с правом «Открытие/закрытие чужого рабочего дня» или «Редактирование всех записей» — для рабочего дня другого сотрудника

Метод `timeman.close` завершает текущий рабочий день.

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **USER_ID**
[`integer`](../../data-types.md) | Идентификатор пользователя.

По умолчанию — текущий пользователь.

Чтобы передать идентификатор другого сотрудника, нужно право «Открытие/закрытие чужого рабочего дня» или «Редактирование всех записей» ||
|| **TIME**
[`datetime`](../../data-types.md) | Время и дата окончания рабочего дня в формате стандарта [ATOM](https://www.php.net/manual/ru/class.datetimeinterface.php#datetimeinterface.constants.atom) (ISO-8601), например, `2025-02-12T15:52:01+00:00`. Дата в часовом поясе сотрудника должна совпадать с датой начала рабочего дня.

По умолчанию рабочий день закрывается текущим временем.

Значение переводится в часовой пояс сотрудника. Например, для сотрудника в часовом поясе UTC+3 значение `2025-02-12T15:52:01+00:00` завершит рабочий день в 18:52:01 по его времени ||
|| **REPORT**
[`string`](../../data-types.md) | Причина изменения рабочего дня.

Обязателен при условиях:
- указан параметр `TIME`
- у сотрудника не свободный график ||
|| **LAT**
[`double`](../../data-types.md) | Географическая широта окончания рабочего дня ||
|| **LON**
[`double`](../../data-types.md) | Географическая долгота окончания рабочего дня ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":503,"TIME":"2025-03-27T17:00:01+00:00","REPORT":"Забыла закрыть рабочий день","LAT":53.548841,"LON":9.987274}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.close
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":503,"TIME":"2025-03-27T17:00:01+00:00","REPORT":"Забыла закрыть рабочий день","LAT":53.548841,"LON":9.987274,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.close
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimemanCloseResult = {
      STATUS: string,
      ID: number,
      TIME_START: ISODate,
      TIME_FINISH: ISODate | null,
      DURATION: string,
      TIME_LEAKS: string,
      ACTIVE: boolean,
      IP_OPEN: string,
      IP_CLOSE: string | null,
      LAT_OPEN: number,
      LON_OPEN: number,
      LAT_CLOSE: number,
      LON_CLOSE: number,
      TZ_OFFSET: number,
      TIME_FINISH_DEFAULT?: ISODate | null,
    }

    try {
      const response = await $b24.actions.v2.call.make<TimemanCloseResult>({
        method: 'timeman.close',
        params: {
          USER_ID: 503,
          TIME: '2025-03-27T17:00:01+00:00',
          REPORT: 'Forgot to close the workday',
          LAT: 53.548841,
          LON: 9.987274,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.STATUS, result.TIME_START, result.TIME_FINISH, result.DURATION)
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
      async function closeWorkday() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.close',
            params: {
              USER_ID: 503,
              TIME: '2025-03-27T17:00:01+00:00',
              REPORT: 'Forgot to close the workday',
              LAT: 53.548841,
              LON: 9.987274,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.STATUS, result.TIME_START, result.TIME_FINISH, result.DURATION)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', closeWorkday)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.close(
            user_id=503,
            time="2025-03-27T17:00:01+00:00",
            report="Forgot to close the workday",
            lat=53.548841,
            lon=9.987274,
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
                'timeman.close',
                [
                    'USER_ID' => 503,
                    'TIME'    => '2025-03-27T17:00:01+00:00',
                    'REPORT'  => 'Забыла закрыть рабочий день',
                    'LAT'     => 53.548841,
                    'LON'     => 9.987274,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error closing timeman: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.close',
        {
            'USER_ID' : 503,
            'TIME': '2025-03-27T17:00:01+00:00',
            'REPORT': 'Забыла закрыть рабочий день',
            'LAT': 53.548841, 
            'LON': 9.987274
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'timeman.close',
        [
            'USER_ID' => 503,
            'TIME' => '2025-03-27T17:00:01+00:00',
            'REPORT' => 'Забыла закрыть рабочий день',
            'LAT' => 53.548841,
            'LON' => 9.987274
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "timeman.close", b24.Params{
    	"USER_ID": 503,
    	"TIME":    "2025-03-27T17:00:01+00:00",
    	"REPORT":  "Забыла закрыть рабочий день",
    	"LAT":     53.548841,
    	"LON":     9.987274,
    })
    if err != nil {
    	return fmt.Errorf("timeman.close: %w", err)
    }

    var item struct {
    	Status     string `json:"STATUS"`
    	TimeStart  string `json:"TIME_START"`
    	TimeFinish string `json:"TIME_FINISH"`
    	Duration   string `json:"DURATION"`
    	TimeLeaks  string `json:"TIME_LEAKS"`
    	Active     bool   `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Status, item.TimeStart)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "USER_ID": 503,
        "TIME": "2025-03-27T17:00:01+00:00",
        "REPORT": "Забыла закрыть рабочий день",
        "LAT": 53.548841,
        "LON": 9.987274
    });
    let result: Value = client.call_json("timeman.close", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "STATUS": "CLOSED",
        "ID": 3473,
        "TIME_START": "2025-03-27T08:00:01+02:00",
        "TIME_FINISH": "2025-03-27T19:00:01+02:00",
        "DURATION": "09:37:04",
        "TIME_LEAKS": "01:22:56",
        "ACTIVE": false,
        "IP_OPEN": "",
        "IP_CLOSE": "83.219.151.30",
        "LAT_OPEN": 53.548841000000003,
        "LON_OPEN": 9.9872739999999993,
        "LAT_CLOSE": 53.548841000000003,
        "LON_CLOSE": 9.9872739999999993,
        "TZ_OFFSET": 7200
    },
    "time": {
        "start": 1743057653.725821,
        "finish": 1743057654.0894129,
        "duration": 0.36359190940856934,
        "processing": 0.3278491497039795,
        "date_start": "2025-03-27T09:40:53+03:00",
        "date_finish": "2025-03-27T09:40:54+03:00",
        "operating_reset_at": 1743058253,
        "operating": 0.32782983779907227
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа.

Содержит объект с описанием рабочего дня ||
|| **STATUS**
 [`string`](../../data-types.md) | Статус текущего рабочего дня.
 
 Варианты значений:
- `OPENED` — открыт
- `CLOSED` — закрыт
- `PAUSED` — приостановлен
- `EXPIRED` — истек, то есть открыт до начала текущих календарных суток и не закрыт ||
|| **ID**
[`integer`](../../data-types.md) | Идентификатор записи рабочего дня ||
|| **TIME_START**
[`datetime`](../../data-types.md) | Дата и время начала рабочего дня.

Часовой пояс соответствует часовому поясу начала рабочего дня ||
|| **TIME_FINISH**
[`datetime`](../../data-types.md) | Дата и время завершения рабочего дня.

Часовой пояс соответствует часовому поясу сотрудника на момент завершения рабочего дня.

Если рабочий день не завершен, в том числе приостановлен, возвращается `null` ||
|| **DURATION**
[`string`](../../data-types.md) | Длительность рабочего дня в формате `HH:MM:SS`.

Для незавершенного рабочего дня возвращается `00:00:00` ||
|| **TIME_LEAKS**
[`string`](../../data-types.md) | Суммарная длительность перерыва за день в формате `HH:MM:SS`. ||
|| **ACTIVE**
[`boolean`](../../data-types.md) | Подтвержденность рабочего дня.

Значение `false` означает, что изменение рабочего дня ожидает подтверждения руководителем ||
|| **IP_OPEN**
[`string`](../../data-types.md) | IP-адрес, с которого начат рабочий день ||
|| **IP_CLOSE**
[`string`](../../data-types.md) | IP-адрес, с которого завершен рабочий день.

Для незавершенного рабочего дня возвращается `null` ||
|| **LAT_OPEN**
[`double`](../../data-types.md) | Географическая широта точки начала рабочего дня ||
|| **LON_OPEN**
[`double`](../../data-types.md) | Географическая долгота точки начала рабочего дня ||
|| **LAT_CLOSE**
[`double`](../../data-types.md) | Географическая широта точки завершения рабочего дня ||
|| **LON_CLOSE**
[`double`](../../data-types.md) | Географическая долгота точки завершения рабочего дня ||
|| **TZ_OFFSET**
[`integer`](../../data-types.md) | Смещение часового пояса сотрудника относительно UTC в секундах на момент начала рабочего дня.

Совпадает со смещением в значении `TIME_START` ||
|| **TIME_FINISH_DEFAULT**
[`datetime`](../../data-types.md) | Рекомендуемое значение завершения дня, которое можно выводить пользователю в качестве значения по умолчанию.

Выводится только для рабочих дней в статусе истек `EXPIRED` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error":"WRONG_DATETIME",
    "error_description":"Day close date should correspond to the day open date"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `TIMEMAN_TOOL_DISABLED` | Учет рабочего времени отключен. | Инструмент Учет рабочего времени отключен ||
|| пустая строка | User not found | Пользователь с указанным `USER_ID` не найден ||
|| пустая строка | User does not have access to managing other users work time | У пользователя нет прав на управление рабочим временем других сотрудников. Ошибка возникает, если в `USER_ID` передан идентификатор другого сотрудника ||
|| `WRONG_DATETIME` | Day close date should correspond to the day open date | Дата закрытия рабочего дня в часовом поясе сотрудника должна совпадать с датой открытия ||
|| `WRONG_DATETIME_FORMAT` | Wrong datetime format | Значение `TIME` передано не в формате ATOM ||
|| `ALERT_WARNING` | Невозможно выполнить действие | Рабочий день уже закрыт ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./timeman-open.md)
- [{#T}](./timeman-pause.md)
- [{#T}](./timeman-status.md)
- [{#T}](./timeman-settings.md)
