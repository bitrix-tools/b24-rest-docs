# Получить список записей о рабочем времени timeman.worktimerecord.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод:
> - администратор и пользователь с правом «Чтение всех записей» или «Редактирование всех записей» — записи любого сотрудника
> - пользователь с правом «Чтение в соответствии с настройками субординации» — свои записи и записи подчиненных, [подробнее о доступе](../index.md#access)

Метод `timeman.worktimerecord.list` возвращает список записей о рабочем времени сотрудников с постраничной навигацией.

{% note info "" %}

Записи одного сотрудника вместе с комментариями к рабочим дням возвращает метод REST 3.0 [timeman.record.list](./timeman-record-list.md) v 3.0.

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Список полей записи, которые нужно вернуть. Коды полей передавайте в верхнем регистре. Если параметр не передан, метод возвращает все поля. Поле `ID` возвращается всегда.

Доступные поля:
- `ID` — идентификатор записи
- `USER_ID` — идентификатор сотрудника
- `CURRENT_STATUS` — статус рабочего дня
- `DATE_START` — дата и время начала рабочего дня
- `DATE_FINISH` — дата и время завершения рабочего дня
- `TIME_START` — время начала дня в секундах от полуночи по часовому поясу сотрудника
- `TIME_FINISH` — время завершения дня в секундах от полуночи по часовому поясу сотрудника
- `RECORDED_START_TIMESTAMP` — время начала дня в формате Unix
- `ACTUAL_START_TIMESTAMP` — фактическое время начала дня в формате Unix
- `START_OFFSET` — смещение часового пояса сотрудника от UTC в секундах на момент начала дня
- `RECORDED_STOP_TIMESTAMP` — время завершения дня в формате Unix
- `ACTUAL_STOP_TIMESTAMP` — фактическое время завершения дня в формате Unix
- `STOP_OFFSET` — смещение часового пояса сотрудника от UTC в секундах на момент завершения дня
- `DURATION` — отработанное время в секундах
- `RECORDED_DURATION` — записанная длительность рабочего дня в секундах
- `TIME_LEAKS` — длительность перерывов в секундах
- `ACTUAL_BREAK_LENGTH` — фактическая длительность перерывов в секундах
- `PAUSED` — признак паузы
- `ACTIVE` — признак подтвержденного рабочего дня, совпадает с `APPROVED`
- `APPROVED` — признак подтверждения записи руководителем
- `APPROVED_BY` — идентификатор пользователя, который подтвердил запись
- `MODIFIED_BY` — идентификатор пользователя, который последним изменил запись
- `TIMESTAMP_X` — дата и время последнего изменения записи
- `SCHEDULE_ID` — идентификатор рабочего графика
- `SHIFT_ID` — идентификатор смены
- `AUTO_CLOSING_AGENT_ID` — идентификатор агента автоматического закрытия дня
- `TASKS` — задачи рабочего дня
- `IP_OPEN` — IP-адрес, с которого начат день
- `IP_CLOSE` — IP-адрес, с которого завершен день
- `LAT_OPEN` — широта точки начала дня
- `LON_OPEN` — долгота точки начала дня
- `LAT_CLOSE` — широта точки завершения дня
- `LON_CLOSE` — долгота точки завершения дня
- `FORUM_TOPIC_ID` — идентификатор темы с комментариями к рабочему дню

Значения полей описаны в разделе [Объект записи](#record).

Вместо массива можно передать объект `{"псевдоним": "КОД_ПОЛЯ"}`. Псевдоним можно использовать в `filter` и `order`. В ответе поле приходит под кодом поля в camelCase, а не под псевдонимом: при `{"DUR": "DURATION"}` ключ в ответе — `duration`. Псевдоним не должен совпадать с кодом другого поля записи ||
|| **filter**
[`object`](../../data-types.md) | Фильтр по полям записи в формате `{"поле": "значение"}`. Можно использовать любое поле из списка `select`. Без фильтра метод возвращает записи всех сотрудников, доступных пользователю.

Перед кодом поля можно указать оператор:
- без оператора или `=` — равно
- `!` — не равно
- `>`, `>=`, `<`, `<=` — больше, больше или равно, меньше, меньше или равно
- `@` — равно одному из значений массива, например `{"@USER_ID": [1, 503]}`
- `!@` — не равно ни одному из значений массива
- `><` — в диапазоне, значение — массив из двух границ, обе входят в диапазон
- `%` — содержит подстроку, для строковых полей

Условия объединяются через `И`. Чтобы объединить условия верхнего уровня через `ИЛИ`, добавьте ключ `"LOGIC": "OR"`, например `{"LOGIC": "OR", "USER_ID": 503, "CURRENT_STATUS": "OPENED"}` вернет записи сотрудника `503` и все открытые дни других сотрудников.

Для отбора за период используйте поле `RECORDED_START_TIMESTAMP` со значением в формате Unix. Поля `DATE_START`, `DATE_FINISH` и `TIMESTAMP_X` для фильтра не используйте: метод принимает их только в формате даты из настроек конкретного Битрикс24, а на значение в другом формате, например ISO 8601, возвращает ошибку `Internal server error.`

Идентификатор сотрудника для `USER_ID` можно получить методом [user.get](../../user/user-get.md) ||
|| **order**
[`object`](../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. Можно сортировать по любому полю из списка `select`.

Возможные направления:
- `ASC` — по возрастанию
- `DESC` — по убыванию

Можно передать код поля строкой, например `"DURATION"`, тогда записи отсортируются по возрастанию.

По умолчанию — `{"ID": "DESC"}`, сначала новые записи ||
|| **start**
[`integer`](../../data-types.md) | Смещение для постраничной навигации. Метод возвращает по 50 записей. Чтобы получить следующую страницу, передайте значение `next` из предыдущего ответа.

Значение округляется вниз до числа, кратного 50: при `start` = `99` метод вернет записи с 51-й по 100-ю. Отрицательное или нечисловое значение метод считает равным `0` и не возвращает ошибку.

По умолчанию — `0` ||
|#

{% note info "" %}

Если у пользователя нет права на чтение записей о рабочем времени, метод возвращает пустой массив `[]` без ключей `WORKTIME_RECORDS` и `total`. Записи сотрудников, которые пользователю недоступны, метод пропускает без ошибки.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

Пример получает записи сотрудника с идентификатором `503`, начатые в декабре 2026 года по московскому времени: `1796072400` — 1 декабря 2026, 00:00, `1798750800` — 1 января 2027, 00:00.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","USER_ID","DATE_START","DATE_FINISH","DURATION","TIME_LEAKS","CURRENT_STATUS","APPROVED"],"filter":{"USER_ID":503,">=RECORDED_START_TIMESTAMP":1796072400,"<RECORDED_START_TIMESTAMP":1798750800},"order":{"ID":"ASC"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.worktimerecord.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","USER_ID","DATE_START","DATE_FINISH","DURATION","TIME_LEAKS","CURRENT_STATUS","APPROVED"],"filter":{"USER_ID":503,">=RECORDED_START_TIMESTAMP":1796072400,"<RECORDED_START_TIMESTAMP":1798750800},"order":{"ID":"ASC"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.worktimerecord.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type WorktimeRecord = {
      id: number
      userId: number
      dateStart: ISODate
      dateFinish: ISODate | null
      duration: number
      timeLeaks: number
      currentStatus: 'OPENED' | 'PAUSED' | 'CLOSED'
      approved: boolean
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WorktimeRecordListResult = {
      WORKTIME_RECORDS: WorktimeRecord[]
    }

    try {
      const response = await $b24.actions.v2.call.make<WorktimeRecordListResult | []>({
        method: 'timeman.worktimerecord.list',
        params: {
          select: ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
          filter: {
            'USER_ID': 503,
            '>=RECORDED_START_TIMESTAMP': 1796072400,
            '<RECORDED_START_TIMESTAMP': 1798750800,
          },
          order: {
            ID: 'ASC',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        // Without read access the method returns an empty array
        const records = Array.isArray(result) ? [] : result.WORKTIME_RECORDS
        console.info('Records fetched:', records.length, records)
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
      async function getWorktimeRecords() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.worktimerecord.list',
            params: {
              select: ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
              filter: {
                'USER_ID': 503,
                '>=RECORDED_START_TIMESTAMP': 1796072400,
                '<RECORDED_START_TIMESTAMP': 1798750800,
              },
              order: {
                ID: 'ASC',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // Without read access the method returns an empty array
          const records = Array.isArray(result) ? [] : result.WORKTIME_RECORDS
          console.info('Records fetched:', records.length, records)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getWorktimeRecords)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # В b24pysdk нет готовой обертки для timeman.worktimerecord.*, поэтому метод
        # вызывается напрямую через bitrix_token.call_method()
        response = bitrix_token.call_method(
            api_method="timeman.worktimerecord.list",
            params={
                "select": [
                    "ID",
                    "USER_ID",
                    "DATE_START",
                    "DATE_FINISH",
                    "DURATION",
                    "TIME_LEAKS",
                    "CURRENT_STATUS",
                    "APPROVED",
                ],
                "filter": {
                    "USER_ID": 503,
                    ">=RECORDED_START_TIMESTAMP": 1796072400,
                    "<RECORDED_START_TIMESTAMP": 1798750800,
                },
                "order": {
                    "ID": "ASC",
                },
                "start": 0,
            },
        )
        result = response["result"]
        # Без права на чтение записей метод возвращает пустой массив
        records = result.get("WORKTIME_RECORDS", []) if isinstance(result, dict) else []
        for record in records:
            print(record["id"], record["dateStart"], record["duration"])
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
                'timeman.worktimerecord.list',
                [
                    'select' => ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
                    'filter' => [
                        'USER_ID' => 503,
                        '>=RECORDED_START_TIMESTAMP' => 1796072400,
                        '<RECORDED_START_TIMESTAMP' => 1798750800,
                    ],
                    'order' => [
                        'ID' => 'ASC',
                    ],
                    'start' => 0,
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

    ```js
    BX24.callMethod(
        'timeman.worktimerecord.list',
        {
            select: ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
            filter: {
                'USER_ID': 503,
                '>=RECORDED_START_TIMESTAMP': 1796072400,
                '<RECORDED_START_TIMESTAMP': 1798750800,
            },
            order: {
                ID: 'ASC',
            },
            start: 0,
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
        'timeman.worktimerecord.list',
        [
            'select' => ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
            'filter' => [
                'USER_ID' => 503,
                '>=RECORDED_START_TIMESTAMP' => 1796072400,
                '<RECORDED_START_TIMESTAMP' => 1798750800,
            ],
            'order' => [
                'ID' => 'ASC',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "timeman.worktimerecord.list", b24.Params{
    	"select": []string{"ID", "USER_ID", "DATE_START", "DATE_FINISH", "DURATION", "TIME_LEAKS", "CURRENT_STATUS", "APPROVED"},
    	"filter": b24.Params{
    		"USER_ID":                    503,
    		">=RECORDED_START_TIMESTAMP": 1796072400,
    		"<RECORDED_START_TIMESTAMP":  1798750800,
    	},
    	"order": b24.Params{
    		"ID": "ASC",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.worktimerecord.list: %w", err)
    }

    // Записи лежат в ключе WORKTIME_RECORDS. Без права на чтение записей
    // метод возвращает пустой массив, и ключа нет
    raw, ok := b24.Unwrap(res.Result, "WORKTIME_RECORDS")
    if !ok {
    	fmt.Println("записей нет")
    	return nil
    }

    var records []struct {
    	ID            b24.ID `json:"id"`
    	UserID        b24.ID `json:"userId"`
    	DateStart     string `json:"dateStart"`
    	DateFinish    string `json:"dateFinish"`
    	Duration      int    `json:"duration"`
    	TimeLeaks     int    `json:"timeLeaks"`
    	CurrentStatus string `json:"currentStatus"`
    	Approved      bool   `json:"approved"`
    }
    if err := json.Unmarshal(raw, &records); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, r := range records {
    	fmt.Println(r.ID, r.DateStart, r.Duration)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "ID",
            "USER_ID",
            "DATE_START",
            "DATE_FINISH",
            "DURATION",
            "TIME_LEAKS",
            "CURRENT_STATUS",
            "APPROVED"
        ],
        "filter": {
            "USER_ID": 503,
            ">=RECORDED_START_TIMESTAMP": 1796072400,
            "<RECORDED_START_TIMESTAMP": 1798750800
        },
        "order": {"ID": "ASC"},
        "start": 0
    });
    let page = client.call("timeman.worktimerecord.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "WORKTIME_RECORDS": [
            {
                "id": 195,
                "userId": 503,
                "dateStart": "2026-12-09T09:02:13+03:00",
                "dateFinish": "2026-12-09T18:05:41+03:00",
                "duration": 29008,
                "timeLeaks": 3600,
                "currentStatus": "CLOSED",
                "approved": true
            },
            {
                "id": 197,
                "userId": 503,
                "dateStart": "2026-12-14T08:57:40+03:00",
                "dateFinish": null,
                "duration": 0,
                "timeLeaks": 0,
                "currentStatus": "OPENED",
                "approved": true
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1797250055.123456,
        "finish": 1797250055.234567,
        "duration": 0.11111092567443848,
        "processing": 0.05234789848327637,
        "date_start": "2026-12-14T15:07:35+03:00",
        "date_finish": "2026-12-14T15:07:35+03:00",
        "operating_reset_at": 1797250655,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит ключ `WORKTIME_RECORDS`.

Если у пользователя нет права на чтение записей о рабочем времени, в `result` приходит пустой массив `[]`, а ключей `total` и `next` в ответе нет ||
|| **WORKTIME_RECORDS**
[`array`](../../data-types.md) | Массив [записей о рабочем времени](#record). Набор полей зависит от `select`, ключи полей приходят в camelCase. Если записей нет, массив пустой ||
|| **next**
[`integer`](../../data-types.md) | Значение `start` для следующей страницы. Приходит, только если есть следующая страница ||
|| **total**
[`integer`](../../data-types.md) | Общее количество записей, подходящих под фильтр ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект записи {#record}

Поле `id` есть в записи всегда, остальные — если указаны в `select` или `select` не передан.

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор записи ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор сотрудника ||
|| **recordedStartTimestamp**
[`integer`](../../data-types.md) | Время начала рабочего дня в формате Unix. Если сотрудник или руководитель изменил время начала, содержит измененное значение ||
|| **startOffset**
[`integer`](../../data-types.md) | Смещение часового пояса сотрудника от UTC в секундах на момент начала дня, например `10800` для UTC+3 ||
|| **actualStartTimestamp**
[`integer`](../../data-types.md) | Время, когда сотрудник фактически начал рабочий день, в формате Unix ||
|| **recordedStopTimestamp**
[`integer`](../../data-types.md) | Время завершения рабочего дня в формате Unix. Для незавершенного дня — `0` ||
|| **stopOffset**
[`integer`](../../data-types.md) | Смещение часового пояса сотрудника от UTC в секундах на момент завершения дня. Для незавершенного дня — `0` ||
|| **actualStopTimestamp**
[`integer`](../../data-types.md) | Время, когда сотрудник фактически завершил рабочий день, в формате Unix. Для незавершенного дня — `0` ||
|| **currentStatus**
[`string`](../../data-types.md) | Статус рабочего дня.

Возможные значения:
- `OPENED` — день открыт
- `PAUSED` — день на паузе
- `CLOSED` — день завершен ||
|| **duration**
[`integer`](../../data-types.md) | Отработанное время в секундах без перерывов. Для незавершенного дня — `0` ||
|| **recordedDuration**
[`integer`](../../data-types.md) | Длительность рабочего дня в секундах по записанному времени начала и завершения. Для подсчета отработанного времени используйте `duration` ||
|| **timeLeaks**
[`integer`](../../data-types.md) | Длительность перерывов в секундах, которая учитывается в рабочем дне. Это значение вычитается при расчете `duration` ||
|| **actualBreakLength**
[`integer`](../../data-types.md) | Фактическая длительность перерывов в секундах по нажатиям кнопок паузы и продолжения. Может отличаться от `timeLeaks`, если время дня изменяли вручную ||
|| **scheduleId**
[`integer`](../../data-types.md) | Идентификатор рабочего графика, `0` — день без графика. Получить график можно методом [timeman.schedule.get](../schedule/timeman-schedule-get.md) ||
|| **shiftId**
[`integer`](../../data-types.md) | Идентификатор смены рабочего графика, `0` — день без смены ||
|| **autoClosingAgentId**
[`integer`](../../data-types.md) | Идентификатор агента, который автоматически закроет рабочий день, `0` — агента нет ||
|| **approved**
[`boolean`](../../data-types.md) | Подтверждена ли запись.

Возможные значения:
- `true` — запись подтверждена или не требует подтверждения
- `false` — изменение рабочего дня ждет подтверждения руководителем ||
|| **timestampX**
[`datetime`](../../data-types.md) | Дата и время последнего изменения записи в формате ISO 8601, смещение — как у `dateStart` ||
|| **modifiedBy**
[`integer`](../../data-types.md) | Идентификатор пользователя, который последним изменил запись ||
|| **approvedBy**
[`integer`](../../data-types.md) | Идентификатор пользователя, который подтвердил запись, `0` — значение не заполнено ||
|| **active**
[`boolean`](../../data-types.md) | Подтвержден ли рабочий день. Значение совпадает с `approved`: `false` означает, что изменение дня ждет подтверждения руководителем ||
|| **paused**
[`boolean`](../../data-types.md) | Находится ли рабочий день на паузе ||
|| **dateStart**
[`datetime`](../../data-types.md) | Дата и время начала рабочего дня в формате ISO 8601. Смещение в значении — часовой пояс пользователя, который вызывает метод, а не сотрудника. Смещение сотрудника хранится в `startOffset` ||
|| **dateFinish**
[`datetime`](../../data-types.md) | Дата и время завершения рабочего дня в формате ISO 8601, смещение — как у `dateStart`. Для незавершенного дня — `null` ||
|| **timeStart**
[`integer`](../../data-types.md) | Время начала дня в секундах от полуночи по часовому поясу сотрудника, например `32400` — 09:00 ||
|| **timeFinish**
[`integer`](../../data-types.md) | Время завершения дня в секундах от полуночи по часовому поясу сотрудника. Для незавершенного дня — `0` ||
|| **tasks**
[`array`](../../data-types.md) | Задачи, которые сотрудник указал в отчете за рабочий день. Если задач нет — пустой массив ||
|| **ipOpen**
[`string`](../../data-types.md) | IP-адрес, с которого начат рабочий день. Пустая строка, если адрес не сохранен ||
|| **ipClose**
[`string`](../../data-types.md) | IP-адрес, с которого завершен рабочий день. Пустая строка, если адрес не сохранен ||
|| **forumTopicId**
[`integer`](../../data-types.md) | Идентификатор темы с комментариями к рабочему дню, `0` — комментариев нет ||
|| **latOpen**
[`double`](../../data-types.md) | Географическая широта точки начала рабочего дня, `0` — координаты не сохранены ||
|| **lonOpen**
[`double`](../../data-types.md) | Географическая долгота точки начала рабочего дня, `0` — координаты не сохранены ||
|| **latClose**
[`double`](../../data-types.md) | Географическая широта точки завершения рабочего дня, `0` — координаты не сохранены ||
|| **lonClose**
[`double`](../../data-types.md) | Географическая долгота точки завершения рабочего дня, `0` — координаты не сохранены ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "WorktimeRecord requires a scalar field."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `TIMEMAN_TOOL_DISABLED` | Учет рабочего времени отключен. | Инструмент «Учет рабочего времени» выключен в Битрикс24 ||
|| `400` | `100` | WorktimeRecord requires a scalar field. | В `select`, `filter` или `order` передано поле, которого нет у записи, или поле связи, например `USER` или `USER.NAME` ||
|| `400` | `100` | Select must be an array. | Параметр `select` передан не массивом ||
|| `400` | `100` | Filter must be an array. | Параметр `filter` передан не объектом ||
|| `400` | `100` | Order must be an array or a field name. | Параметр `order` передан не объектом и не строкой ||
|| `400` | `100` | Invalid order "FOO" | В `order` передано направление сортировки, кроме `ASC` и `DESC` ||
|| `400` | `100` | A select alias cannot match another WorktimeRecord field. | В `select` ключом объекта передан код другого поля записи ||
|| `400` | `400` | Internal server error. | В `filter` значение поля даты передано не в формате даты, который задан в настройках Битрикс24, например в формате ISO 8601 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./timeman-worktimerecord-get.md)
- [{#T}](./timeman-record-list.md)
- [{#T}](./index.md)
- [{#T}](../base/timeman-status.md)
