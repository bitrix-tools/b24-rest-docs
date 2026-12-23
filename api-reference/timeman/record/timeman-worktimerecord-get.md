# Получить запись о рабочем времени timeman.worktimerecord.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод:
> - администратор и пользователь с правом «Чтение всех записей» или «Редактирование всех записей» — запись любого сотрудника
> - пользователь с правом «Чтение в соответствии с настройками субординации» — свою запись и запись подчиненного, [подробнее о доступе](../index.md#access)

Метод `timeman.worktimerecord.get` возвращает запись о рабочем времени по идентификатору. В REST 3.0 отдельного метода для одной записи нет.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор записи о рабочем времени, целое число больше `0`.

Получить идентификатор можно методом [timeman.worktimerecord.list](./timeman-worktimerecord-list.md). Идентификатор текущего рабочего дня сотрудника возвращает метод [timeman.status](../base/timeman-status.md) в поле `ID` ||
|#

{% note info "" %}

Если записи с таким `id` нет или она принадлежит сотруднику, чьи записи пользователю недоступны, метод возвращает пустой массив `[]` без ошибки.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":195}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.worktimerecord.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":195,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.worktimerecord.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WorktimeRecord = {
      id: number
      userId: number
      currentStatus: 'OPENED' | 'PAUSED' | 'CLOSED'
      dateStart: ISODate
      dateFinish: ISODate | null
      duration: number
      timeLeaks: number
      approved: boolean
    }

    try {
      // The method returns an empty array if the record is not found or not accessible
      const response = await $b24.actions.v2.call.make<WorktimeRecord | []>({
        method: 'timeman.worktimerecord.get',
        params: {
          id: 195,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (Array.isArray(result)) {
          console.info('Record not found or not accessible')
        } else {
          console.info('Record:', result.id, result.dateStart, result.duration)
        }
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
      async function getWorktimeRecord() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.worktimerecord.get',
            params: {
              id: 195,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // The method returns an empty array if the record is not found or not accessible
          if (Array.isArray(result)) {
            console.info('Record not found or not accessible')
            return
          }

          console.info('Record:', result.id, result.dateStart, result.duration)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getWorktimeRecord)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # В b24pysdk нет готовой обертки для timeman.worktimerecord.*, поэтому метод
        # вызывается напрямую через bitrix_token.call_method()
        response = bitrix_token.call_method(
            api_method="timeman.worktimerecord.get",
            params={
                "id": 195,
            },
        )
        record = response["result"]
        # Если запись не найдена или недоступна, метод возвращает пустой массив
        if not record:
            print("Запись не найдена или недоступна")
        else:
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
                'timeman.worktimerecord.get',
                [
                    'id' => 195,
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
        'timeman.worktimerecord.get',
        {
            id: 195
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
        'timeman.worktimerecord.get',
        [
            'id' => 195,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "timeman.worktimerecord.get", b24.Params{
    	"id": 195,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.worktimerecord.get: %w", err)
    }

    // Если запись не найдена или недоступна, метод возвращает пустой массив
    if string(res.Result) == "[]" {
    	fmt.Println("запись не найдена или недоступна")
    	return nil
    }

    var record struct {
    	ID            b24.ID `json:"id"`
    	UserID        b24.ID `json:"userId"`
    	CurrentStatus string `json:"currentStatus"`
    	DateStart     string `json:"dateStart"`
    	DateFinish    string `json:"dateFinish"`
    	Duration      int    `json:"duration"`
    	TimeLeaks     int    `json:"timeLeaks"`
    	Approved      bool   `json:"approved"`
    }
    if err := json.Unmarshal(res.Result, &record); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(record.ID, record.DateStart, record.Duration)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 195});
    let result: Value = client.call_json("timeman.worktimerecord.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 195,
        "userId": 503,
        "recordedStartTimestamp": 1796796133,
        "startOffset": 10800,
        "actualStartTimestamp": 1796796133,
        "recordedStopTimestamp": 1796828741,
        "stopOffset": 10800,
        "actualStopTimestamp": 1796828741,
        "currentStatus": "CLOSED",
        "duration": 29008,
        "recordedDuration": 29008,
        "timeLeaks": 3600,
        "actualBreakLength": 3600,
        "scheduleId": 1,
        "shiftId": 0,
        "autoClosingAgentId": 0,
        "approved": true,
        "timestampX": "2026-12-09T18:05:41+03:00",
        "modifiedBy": 503,
        "approvedBy": 0,
        "active": true,
        "paused": false,
        "dateStart": "2026-12-09T09:02:13+03:00",
        "dateFinish": "2026-12-09T18:05:41+03:00",
        "timeStart": 32533,
        "timeFinish": 65141,
        "tasks": [],
        "ipOpen": "192.168.10.25",
        "ipClose": "192.168.10.25",
        "forumTopicId": 0,
        "latOpen": 0,
        "lonOpen": 0,
        "latClose": 0,
        "lonClose": 0
    },
    "time": {
        "start": 1796828800.123456,
        "finish": 1796828800.234567,
        "duration": 0.11111092567443848,
        "processing": 0.05234789848327637,
        "date_start": "2026-12-09T18:06:40+03:00",
        "date_finish": "2026-12-09T18:06:40+03:00",
        "operating_reset_at": 1796829400,
        "operating": 0
    }
}
```

Для незавершенного рабочего дня `dateFinish` равен `null`, а `recordedStopTimestamp`, `stopOffset`, `actualStopTimestamp`, `timeFinish` и `duration` равны `0`.

Если записи с переданным `id` нет или она недоступна пользователю, метод возвращает пустой массив без ошибки:

```json
{
    "result": [],
    "time": {
        "start": 1796828800.123456,
        "finish": 1796828800.198765,
        "duration": 0.07530903816223145,
        "processing": 0.02134513854980469,
        "date_start": "2026-12-09T18:06:40+03:00",
        "date_finish": "2026-12-09T18:06:40+03:00",
        "operating_reset_at": 1796829400,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | [Запись о рабочем времени](#record) со всеми полями.

Если записи с переданным `id` нет или она недоступна пользователю, в `result` приходит пустой массив `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект записи {#record}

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
    "error_description": "id must be integer, greater than 0"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `TIMEMAN_TOOL_DISABLED` | Учет рабочего времени отключен. | Инструмент «Учет рабочего времени» выключен в Битрикс24 ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан обязательный параметр `id` ||
|| `400` | `100` | id must be integer, greater than 0 | В `id` передано не целое число или число меньше `1`, например `0`, `195.5` или `abc` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./timeman-worktimerecord-list.md)
- [{#T}](./timeman-record-list.md)
- [{#T}](./index.md)
- [{#T}](../base/timeman-status.md)
