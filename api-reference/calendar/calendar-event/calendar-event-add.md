# Добавить событие calendar.event.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`calendar`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `calendar.event.add` добавляет новое событие в календарь.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../../data-types.md) | Тип календаря: 
- `user` — календарь пользователя
- `group` — календарь группы
- `company_calendar` — календарь компании 
 ||
|| **ownerId***
[`integer`](../../data-types.md) | Идентификатор владельца календаря. 

Для календаря компании параметр `ownerId` имеет значение `0`||
|| **from***
[`datetime`\|`date`](../../data-types.md) | Дата и время начала события.

Можно указать дату без времени. Для этого передайте значение `Y` в параметре `skip_time` ||
|| **to***
[`datetime`\|`date`](../../data-types.md) | Дата окончания события.

Можно указать дату без времени. Для этого передайте значение `Y` в параметре `skip_time` ||
|| **from_ts**
[`integer`](../../data-types.md) | Дата и время в формате timestamp. Можно использовать вместо параметра `from` ||
|| **to_ts**
[`integer`](../../data-types.md) | Дата и время в формате timestamp. Можно использовать вместо параметра `to` ||
|| **section***
[`integer`](../../data-types.md) | Идентификатор календаря.

Параметр обязателен, если `auto_detect_section` передан и не равен `Y` ||
|| **auto_detect_section**
[`string`](../../data-types.md) | Режим автоопределения секции.

Возможные значения:

- `Y` — включить автоопределение секции
- `N` — использовать переданный `section`

Если параметр не передан, метод пытается автоопределить секцию
||
|| **name***
[`string`](../../data-types.md) | Название события ||
|| **skip_time**
[`string`](../../data-types.md) | Передать значение даты без времени в параметрах `from` и `to`. Возможные значения:
- `Y` — использовать только дату
- `N` — использовать дату и время

Формат даты по стандарту ISO-8601 ||
|| **timezone_from**
[`string`](../../data-types.md) | Часовой пояс даты и времени начала события. По умолчанию — таймзона текущего пользователя.

Значение нужно передавать в виде строки, например, `Europe/Riga`.

[Особенности работы с часовыми поясами](#timezone-features) ||
|| **timezone_to**
[`string`](../../data-types.md) | Часовой пояс даты и времени окончания события. Значение по умолчанию — таймзона текущего пользователя.

Значение нужно передавать в виде строки, например, `Europe/Riga`.

[Особенности работы с часовыми поясами](#timezone-features) ||
|| **description**
[`text`](../../data-types.md) | Описание события ||
|| **color**
[`string`](../../data-types.md) | Цвет фона события.

Формат — HEX, например `#9cbe1c`. В JSON-теле запроса передавайте `#` без изменений. В строке URL кодируйте `#` как `%23`: `color=%239cbe1c` ||
|| **text_color**
[`string`](../../data-types.md) | Цвет текста события.

Формат — HEX, например `#283033`. В JSON-теле запроса передавайте `#` без изменений. В строке URL кодируйте `#` как `%23`: `text_color=%23283033` ||
|| **accessibility**
[`string`](../../data-types.md) | Доступность на время события: 
- `busy` — занят 
- `absent` — отсутствую 
- `quest` — под вопросом 
- `free` — свободен 
||
|| **importance**
[`string`](../../data-types.md) | Важность события: 
- `high` — высокая 
- `normal` — средняя 
- `low` — низкая ||
|| **private_event**
[`string`](../../data-types.md) | Отметка, что событие частное. Возможные значения:
- `Y` — частное
- `N` — не частное
||
|| **rrule**
[`object`](../../data-types.md) | Повторяемость события в виде объекта в терминах стандарта iCalendar [(подробное описание)](#rrule)
||
|| **is_meeting**
[`string`](../../data-types.md) | Признак встречи с участниками события. Возможные значения:

- `Y` — встреча с участниками
- `N` — встреча без участников

Для встречи с участниками передайте список участников `attendees`
||
|| **location**
[`string`](../../data-types.md) | Место проведения. Можно передать произвольную строку, например `Офис, 3 этаж`.

Чтобы забронировать переговорную, передайте строку вида `calendar_<id переговорной>`, например `calendar_1`. Метод проверит, свободна ли переговорная в указанное время ||
|| **doCheckOccupancy**
[`string`](../../data-types.md) | Проверять ли занятость переговорной из `location`. Возможные значения:
- `Y` — проверять. Если переговорная занята, метод вернет ошибку `CALENDAR_LOCATION_OCCUPANCY_CONFLICT`
- `N` — не проверять

По умолчанию — `Y` ||
|| **remind**
[`array`](../../data-types.md) | Массив объектов с описанием напоминаний о событии [(подробное описание)](#remind) ||
|| **attendees**
[`array`](../../data-types.md) | Список идентификаторов участников события.

Если не передать параметр для встречи с участниками, участником будет пользователь, от имени которого выполняется метод.

Если метод вызывает гость коллаба, в событие попадут только участники коллаба. Остальных пользователей из `attendees` метод не добавит и ошибку не вернет ||
|| **host**
[`integer`](../../data-types.md) | Идентификатор пользователя, которого нужно назначить организатором встречи. Параметр работает только вместе с `is_meeting = Y`.

Создателем события в поле `CREATED_BY` всегда остается пользователь, от имени которого выполняется метод. Если не передать `host`, он же станет организатором ||
|| **meeting**
[`object`](../../data-types.md) | Объект с параметрами встречи [(подробное описание)](#meeting) ||
|| **crm_fields**
 [`array`](../../data-types.md) | Массив идентификаторов объектов CRM для привязки к событию. Чтобы привязать объекты, перечислите их идентификаторы с [префиксами](../../crm/data-types.md#object_type):
 - `CO_` — компания
 - `C_` — контакт 
 - `L_` — лид
 - `D_` — сделка ||
|#

### Организатор события

По умолчанию организатором события становится пользователь, от имени которого выполняется метод `calendar.event.add`. Чтобы назначить организатором встречи другого пользователя, передайте его идентификатор в параметре `host`.

Идентификатор текущего организатора можно узнать в ответе методов [calendar.event.getbyid](./calendar-event-get-by-id.md) и [calendar.event.get](./calendar-event-get.md) в поле `MEETING_HOST`.

### Особенности работы с часовыми поясами {#timezone-features}

При работе с датами и временем событий можно использовать два подхода:

1. Полный формат даты с часовым поясом.

    Используйте формат ISO-8601 с указанием часового пояса в параметрах `from` и `to`:
    - `2025-03-20T15:00:00+02:00` — с указанием смещения
    - `2025-08-05T10:00:00+11:00` — с указанием смещения
    - `2025-08-04T23:00:00Z` — с указанием UTC

    Параметры `timezone_from` и `timezone_to` игнорируются, так как часовой пояс уже указан в дате.

2. Простой формат даты с отдельными параметрами часового пояса.

    Используйте простой формат в параметрах `from` и `to`:
    - `2025-03-20 15:00:00`
    - `2025-08-05 10:00:00`
    - `2025-08-05T10:00:00`

    Укажите часовой пояс в параметрах `timezone_from` и `timezone_to`:
    - `Europe/Moscow`
    - `America/New_York`
    - `Asia/Tokyo`

    Если указан только `timezone_from`, его значение будет использовано и для `timezone_to`.

Приоритет обработки параметров часового пояса:

- **Высший приоритет.** Если в параметрах `from` и `to` указан полный формат с часовым поясом, параметры `timezone_from` и `timezone_to` игнорируются
- **Средний приоритет.** Если используется простой формат даты и указаны параметры `timezone_from` и `timezone_to`, используются они
- **Низший приоритет.** Если формат даты простой и параметры часового пояса не заданы, используется часовой пояс текущего пользователя

### Параметр rrule {#rrule}

#|
|| **Название**
`тип` | **Описание** ||
|| **FREQ**
[`string`](../../data-types.md) | Частота повторения
- `DAILY` — ежедневно
- `WEEKLY` — еженедельно
- `MONTHLY` — ежемесячно
- `YEARLY` — ежегодно
||
|| **COUNT**
[`integer`](../../data-types.md) | Количество повторений ||
|| **INTERVAL**
[`integer`](../../data-types.md) | Интервал между повторениями ||
||**BYDAY**
[`array`](../../data-types.md) | Дни недели
- `SU` — воскресенье
- `MO` — понедельник
- `TU` — вторник
- `WE` — среда
- `TH` — четверг
- `FR` — пятница
- `SA` — суббота ||
|| **UNTIL**
[`date`](../../data-types.md) | Дата окончания повторений ||
|#

### Параметр remind {#remind}

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../../data-types.md) | Временной тип напоминания
- `min` — минуты
- `hour` – часы
- `day` — дни ||
|| **count**
[`integer`](../../data-types.md) | Числовое значение временного промежутка ||
|#

### Параметр meeting {#meeting}

#|
|| **Название**
`тип` | **Описание** ||
|| **notify**
[`boolean`](../../data-types.md) | Флаг оповещения о подтверждении или отказе участников ||
|| **reinvite**
[`boolean`](../../data-types.md) | Флаг запроса повторного подтверждения участия при редактировании события ||
|| **allow_invite**
[`boolean`](../../data-types.md) | Флаг разрешения участникам приглашать других в событие ||
|| **hide_guests**
[`boolean`](../../data-types.md) | Флаг скрытия списка участников ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"user","ownerId":2,"name":"New Event Name","description":"Description for event","from":"2024-06-14","to":"2024-06-14","skip_time":"Y","section":5,"color":"#9cbe1c","text_color":"#283033","accessibility":"absent","importance":"normal","is_meeting":"Y","private_event":"N","remind":[{"type":"min","count":20}],"location":"London","attendees":[1,2,3],"meeting":{"notify":true,"reinvite":false,"allow_invite":false,"hide_guests":false},"rrule":{"FREQ":"WEEKLY","BYDAY":["MO","WE"],"COUNT":10,"INTERVAL":1},"crm_fields":["C_5","L_11"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.event.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"user","ownerId":2,"name":"New Event Name","description":"Description for event","from":"2024-06-14","to":"2024-06-14","skip_time":"Y","section":5,"color":"#9cbe1c","text_color":"#283033","accessibility":"absent","importance":"normal","is_meeting":"Y","private_event":"N","remind":[{"type":"min","count":20}],"location":"London","attendees":[1,2,3],"meeting":{"notify":true,"reinvite":false,"allow_invite":false,"hide_guests":false},"rrule":{"FREQ":"WEEKLY","BYDAY":["MO","WE"],"COUNT":10,"INTERVAL":1},"crm_fields":["C_5","L_11"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.event.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CalendarEventAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<CalendarEventAddResult>({
        method: 'calendar.event.add',
        params: {
          type: 'user',
          ownerId: 2,
          name: 'New Event Name',
          description: 'Description for event',
          from: '2024-06-14',
          to: '2024-06-14',
          skip_time: 'Y',
          section: 5,
          color: '#9cbe1c',
          text_color: '#283033',
          accessibility: 'absent',
          importance: 'normal',
          is_meeting: 'Y',
          private_event: 'N',
          remind: [
            { type: 'min', count: 20 },
          ],
          location: 'London',
          attendees: [1, 2, 3],
          meeting: {
            notify: true,
            reinvite: false,
            allow_invite: false,
            hide_guests: false,
          },
          rrule: {
            FREQ: 'WEEKLY',
            BYDAY: ['MO', 'WE'],
            COUNT: 10,
            INTERVAL: 1,
          },
          crm_fields: ['C_5', 'L_11'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created event ID:', result)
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
      async function addCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'calendar.event.add',
            params: {
              type: 'user',
              ownerId: 2,
              name: 'New Event Name',
              description: 'Description for event',
              from: '2024-06-14',
              to: '2024-06-14',
              skip_time: 'Y',
              section: 5,
              color: '#9cbe1c',
              text_color: '#283033',
              accessibility: 'absent',
              importance: 'normal',
              is_meeting: 'Y',
              private_event: 'N',
              remind: [
                { type: 'min', count: 20 },
              ],
              location: 'London',
              attendees: [1, 2, 3],
              meeting: {
                notify: true,
                reinvite: false,
                allow_invite: false,
                hide_guests: false,
              },
              rrule: {
                FREQ: 'WEEKLY',
                BYDAY: ['MO', 'WE'],
                COUNT: 10,
                INTERVAL: 1,
              },
              crm_fields: ['C_5', 'L_11'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created event ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.event.add(
            type="user",
            owner_id=2,
            name="New Event Name",
            description="Description for event",
            from_date="2024-06-14",
            to="2024-06-14",
            skip_time="Y",
            section=5,
            color="#9cbe1c",
            text_color="#283033",
            accessibility="absent",
            importance="normal",
            is_meeting="Y",
            private_event="N",
            remind=[
                {
                    "type": "min",
                    "count": 20,
                },
            ],
            location="London",
            attendees=[
                1,
                2,
                3,
            ],
            host=2,
            meeting={
                "notify": True,
                "reinvite": False,
                "allow_invite": False,
                "hide_guests": False,
            },
            rrule={
                "FREQ": "WEEKLY",
                "BYDAY": [
                    "MO",
                    "WE",
                ],
                "COUNT": 10,
                "INTERVAL": 1,
            },
            crm_fields=[
                "C_5",
                "L_11",
            ],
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
                'calendar.event.add',
                [
                    'type'          => 'user',
                    'ownerId'       => 2,
                    'name'          => 'New Event Name',
                    'description'   => 'Description for event',
                    'from'          => '2024-06-14',
                    'to'            => '2024-06-14',
                    'skip_time'     => 'Y',
                    'section'       => 5,
                    'color'         => '#9cbe1c',
                    'text_color'    => '#283033',
                    'accessibility' => 'absent',
                    'importance'    => 'normal',
                    'is_meeting'    => 'Y',
                    'private_event' => 'N',
                    'remind'        => [
                        [
                            'type'  => 'min',
                            'count' => 20
                        ]
                    ],
                    'location'      => 'London',
                    'attendees'     => [1, 2, 3],
                    'meeting'       => [
                        'notify'      => true,
                        'reinvite'    => false,
                        'allow_invite' => false,
                        'hide_guests' => false,
                    ],
                    'rrule'         => [
                        'FREQ'     => 'WEEKLY',
                        'BYDAY'    => ['MO', 'WE'],
                        'COUNT'    => 10,
                        'INTERVAL' => 1,
                    ],
                    'crm_fields'    => ['C_5', 'L_11']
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
        echo 'Error adding calendar event: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'calendar.event.add',
        {
            type: 'user',
            ownerId: 2,
            name: 'New Event Name',
            description: 'Description for event',
            from: '2024-06-14',
            to: '2024-06-14',
            skip_time: 'Y',
            section: 5,
            color: '#9cbe1c',
            text_color: '#283033',
            accessibility: 'absent',
            importance: 'normal',
            is_meeting: 'Y',
            private_event: 'N',
            remind: [
                {
                    type: 'min',
                    count: 20
                }
            ],
            location: 'London',
            attendees: [1, 2, 3],
            meeting: {
                notify: true,
                reinvite: false,
                allow_invite: false,
                hide_guests: false,
            },
            rrule: {
                FREQ: 'WEEKLY',
                BYDAY: ['MO', 'WE'],
                COUNT: 10,
                INTERVAL: 1,
            },
            crm_fields: ['C_5', 'L_11']
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.event.add',
        [
            'type' => 'user',
            'ownerId' => 2,
            'name' => 'New Event Name',
            'description' => 'Description for event',
            'from' => '2024-06-14',
            'to' => '2024-06-14',
            'skip_time' => 'Y',
            'section' => 5,
            'color' => '#9cbe1c',
            'text_color' => '#283033',
            'accessibility' => 'absent',
            'importance' => 'normal',
            'is_meeting' => 'Y',
            'private_event' => 'N',
            'remind' => [
                [
                    'type' => 'min',
                    'count' => 20
                ]
            ],
            'location' => 'London',
            'attendees' => [1, 2, 3],
            'meeting' => [
                'notify' => true,
                'reinvite' => false,
                'allow_invite' => false,
                'hide_guests' => false,
            ],
            'rrule' => [
                'FREQ' => 'WEEKLY',
                'BYDAY' => ['MO', 'WE'],
                'COUNT' => 10,
                'INTERVAL' => 1,
            ],
            'crm_fields' => ['C_5', 'L_11']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "calendar.event.add", b24.Params{
    	"type":          "user",
    	"ownerId":       2,
    	"name":          "New Event Name",
    	"description":   "Description for event",
    	"from":          "2024-06-14",
    	"to":            "2024-06-14",
    	"skip_time":     "Y",
    	"section":       5,
    	"color":         "#9cbe1c",
    	"text_color":    "#283033",
    	"accessibility": "absent",
    	"importance":    "normal",
    	"is_meeting":    "Y",
    	"private_event": "N",
    	"remind": []b24.Params{
    		{
    			"type":  "min",
    			"count": 20,
    		},
    	},
    	"location":  "London",
    	"attendees": []int{1, 2, 3},
    	"meeting": b24.Params{
    		"notify":       true,
    		"reinvite":     false,
    		"allow_invite": false,
    		"hide_guests":  false,
    	},
    	"rrule": b24.Params{
    		"FREQ":     "WEEKLY",
    		"BYDAY":    []string{"MO", "WE"},
    		"COUNT":    10,
    		"INTERVAL": 1,
    	},
    	"crm_fields": []string{"C_5", "L_11"},
    })
    if err != nil {
    	return fmt.Errorf("calendar.event.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "type": "user",
        "ownerId": 2,
        "name": "New Event Name",
        "description": "Description for event",
        "from": "2024-06-14",
        "to": "2024-06-14",
        "skip_time": "Y",
        "section": 5,
        "color": "#9cbe1c",
        "text_color": "#283033",
        "accessibility": "absent",
        "importance": "normal",
        "is_meeting": "Y",
        "private_event": "N",
        "remind": [{"type": "min", "count": 20}],
        "location": "London",
        "attendees": [1, 2, 3],
        "meeting": {
            "notify": true,
            "reinvite": false,
            "allow_invite": false,
            "hide_guests": false
        },
        "rrule": {
            "FREQ": "WEEKLY",
            "BYDAY": ["MO", "WE"],
            "COUNT": 10,
            "INTERVAL": 1
        },
        "crm_fields": ["C_5", "L_11"]
    });
    let result: Value = client.call_json("calendar.event.add", &params).await?;
    ```

{% endlist %}

### Как добавить повторяемое событие в календарь компании

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"company_calendar","ownerId":0,"from":"2025-01-31T18:00:00","to":"2025-01-31T20:00:00","section":1,"name":"Важная встреча","skip_time":"N","timezone_from":"Europe/Moscow","timezone_to":"Europe/Moscow","description":"Описание события","color":"#FF0000","text_color":"#000000","accessibility":"busy","importance":"high","private_event":"N","rrule":{"FREQ":"WEEKLY","COUNT":10,"INTERVAL":1,"BYDAY":["MO","WE","FR"]},"is_meeting":"Y","location":"Конференц-зал","remind":[{"type":"min","count":30}],"attendees":[29,93],"meeting":{"notify":true,"reinvite":false,"allow_invite":true,"hide_guests":false}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.event.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"company_calendar","ownerId":0,"from":"2025-01-31T18:00:00","to":"2025-01-31T20:00:00","section":1,"name":"Важная встреча","skip_time":"N","timezone_from":"Europe/Moscow","timezone_to":"Europe/Moscow","description":"Описание события","color":"#FF0000","text_color":"#000000","accessibility":"busy","importance":"high","private_event":"N","rrule":{"FREQ":"WEEKLY","COUNT":10,"INTERVAL":1,"BYDAY":["MO","WE","FR"]},"is_meeting":"Y","location":"Конференц-зал","remind":[{"type":"min","count":30}],"attendees":[29,93],"meeting":{"notify":true,"reinvite":false,"allow_invite":true,"hide_guests":false},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.event.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CalendarEventAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<CalendarEventAddResult>({
        method: 'calendar.event.add',
        params: {
          type: 'company_calendar',
          ownerId: 0,
          from: '2025-01-31T18:00:00',
          to: '2025-01-31T20:00:00',
          section: 1,
          name: 'Important Meeting',
          skip_time: 'N',
          timezone_from: 'Europe/Moscow',
          timezone_to: 'Europe/Moscow',
          description: 'Event description',
          color: '#FF0000',
          text_color: '#000000',
          accessibility: 'busy',
          importance: 'high',
          private_event: 'N',
          rrule: {
            FREQ: 'WEEKLY',
            COUNT: 10,
            INTERVAL: 1,
            BYDAY: ['MO', 'WE', 'FR'],
          },
          is_meeting: 'Y',
          location: 'Conference room',
          remind: [
            { type: 'min', count: 30 },
          ],
          attendees: [29, 93],
          meeting: {
            notify: true,
            reinvite: false,
            allow_invite: true,
            hide_guests: false,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created event ID:', result)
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
      async function addCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'calendar.event.add',
            params: {
              type: 'company_calendar',
              ownerId: 0,
              from: '2025-01-31T18:00:00',
              to: '2025-01-31T20:00:00',
              section: 1,
              name: 'Important Meeting',
              skip_time: 'N',
              timezone_from: 'Europe/Moscow',
              timezone_to: 'Europe/Moscow',
              description: 'Event description',
              color: '#FF0000',
              text_color: '#000000',
              accessibility: 'busy',
              importance: 'high',
              private_event: 'N',
              rrule: {
                FREQ: 'WEEKLY',
                COUNT: 10,
                INTERVAL: 1,
                BYDAY: ['MO', 'WE', 'FR'],
              },
              is_meeting: 'Y',
              location: 'Conference room',
              remind: [
                { type: 'min', count: 30 },
              ],
              attendees: [29, 93],
              meeting: {
                notify: true,
                reinvite: false,
                allow_invite: true,
                hide_guests: false,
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
          console.info('Created event ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.event.add(
            type="company_calendar",
            owner_id=0,
            from_date="2025-01-31T18:00:00",
            to="2025-01-31T20:00:00",
            section=1,
            name="Важная встреча",
            attendees=[
                29,
                93,
            ],
            host=1,
            skip_time="N",
            timezone_from="Europe/Moscow",
            timezone_to="Europe/Moscow",
            description="Описание события",
            color="#FF0000",
            text_color="#000000",
            accessibility="busy",
            importance="high",
            private_event="N",
            is_meeting="Y",
            location="Конференц-зал",
            remind=[
                {
                    "type": "min",
                    "count": 30,
                },
            ],
            meeting={
                "notify": True,
                "reinvite": False,
                "allow_invite": True,
                "hide_guests": False,
            },
            rrule={
                "FREQ": "WEEKLY",
                "COUNT": 10,
                "INTERVAL": 1,
                "BYDAY": [
                    "MO",
                    "WE",
                    "FR",
                ],
            },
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
                'calendar.event.add',
                [
                    'type'           => 'company_calendar',
                    'ownerId'        => 0,
                    'from'           => '2025-01-31T18:00:00',
                    'to'             => '2025-01-31T20:00:00',
                    'section'        => 1,
                    'name'           => 'Важная встреча',
                    'skip_time'      => 'N',
                    'timezone_from'  => 'Europe/Moscow',
                    'timezone_to'    => 'Europe/Moscow',
                    'description'    => 'Описание события',
                    'color'          => '#FF0000',
                    'text_color'     => '#000000',
                    'accessibility'  => 'busy',
                    'importance'     => 'high',
                    'private_event'  => 'N',
                    'rrule'          => [
                        'FREQ'     => 'WEEKLY',
                        'COUNT'    => 10,
                        'INTERVAL' => 1,
                        'BYDAY'    => ['MO', 'WE', 'FR']
                    ],
                    'is_meeting'     => 'Y',
                    'location'       => 'Конференц-зал',
                    'remind'         => [
                        ['type' => 'min', 'count' => 30]
                    ],
                    'attendees'      => [29, 93],
                    'meeting'        => [
                        'notify'       => true,
                        'reinvite'     => false,
                        'allow_invite' => true,
                        'hide_guests'  => false
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Event added successfully: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding event: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'calendar.event.add',
        {
            type: 'company_calendar', // Тип календаря: календарь компании
            ownerId: 0,
            from: '2025-01-31T18:00:00', // Дата и время начала события
            to: '2025-01-31T20:00:00', // Дата и время окончания события
            section: 1, // Идентификатор календаря
            name: 'Важная встреча', // Название события
            skip_time: 'N', // Использовать дату и время (N)
            timezone_from: 'Europe/Moscow', // Часовой пояс начала события
            timezone_to: 'Europe/Moscow', // Часовой пояс окончания события
            description: 'Описание события', // Описание события
            color: '#FF0000', // Цвет фона события (красный)
            text_color: '#000000', // Цвет текста события (черный)
            accessibility: 'busy', // Доступность на время события: занят
            importance: 'high', // Важность события: высокая
            private_event: 'N', // Событие не является частным
            rrule: { // Параметры повторяемости события
                FREQ: 'WEEKLY', // Частота повторения: еженедельно
                COUNT: 10, // Количество повторений
                INTERVAL: 1, // Интервал между повторениями
                BYDAY: ['MO', 'WE', 'FR'] // Дни недели: понедельник, среда, пятница
            },
            is_meeting: 'Y', // Признак встречи с участниками
            location: 'Конференц-зал', // Место проведения
            remind: [ // Напоминания о событии
                { type: 'min', count: 30 } // Напоминание за 30 минут до события
            ],
            attendees: [29, 93], // Список идентификаторов участников события
            meeting: { // Параметры встречи
                notify: true, // Оповещение о подтверждении или отказе участников
                reinvite: false, // Не запрашивать повторное подтверждение участия
                allow_invite: true, // Разрешить участникам приглашать других
                hide_guests: false // Не скрывать список участников
            }
        },
        function(result) {
            if(result.error()) {
                console.error(result.error()); // Обработка ошибки
            } else {
                console.log('Event added successfully', result.data()); // Успешное добавление события
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.event.add',
        [
            'type' => 'company_calendar', // Тип календаря: календарь компании
            'ownerId' => 0,
            'from' => '2025-01-31T18:00:00', // Дата и время начала события
            'to' => '2025-01-31T20:00:00', // Дата и время окончания события
            'section' => 1, // Идентификатор календаря (замените на реальный)
            'name' => 'Важная встреча', // Название события
            'skip_time' => 'N', // Использовать дату и время (N)
            'timezone_from' => 'Europe/Moscow', // Часовой пояс начала события
            'timezone_to' => 'Europe/Moscow', // Часовой пояс окончания события
            'description' => 'Описание события', // Описание события
            'color' => '#FF0000', // Цвет фона события (красный)
            'text_color' => '#000000', // Цвет текста события (черный)
            'accessibility' => 'busy', // Доступность на время события: занят
            'importance' => 'high', // Важность события: высокая
            'private_event' => 'N', // Событие не является частным
            'rrule' => [ // Параметры повторяемости события
                'FREQ' => 'WEEKLY', // Частота повторения: еженедельно
                'COUNT' => 10, // Количество повторений
                'INTERVAL' => 1, // Интервал между повторениями
                'BYDAY' => ['MO', 'WE', 'FR'] // Дни недели: понедельник, среда, пятница
            ],
            'is_meeting' => 'Y', // Признак встречи с участниками
            'location' => 'Конференц-зал', // Место проведения
            'remind' => [ // Напоминания о событии
                ['type' => 'min', 'count' => 30] // Напоминание за 30 минут до события
            ],
            'attendees' => [29, 93], // Список идентификаторов участников события
            'meeting' => [ // Параметры встречи
                'notify' => true, // Оповещение о подтверждении или отказе участников
                'reinvite' => false, // Не запрашивать повторное подтверждение участия
                'allow_invite' => true, // Разрешить участникам приглашать других
                'hide_guests' => false // Не скрывать список участников
            ]
        ]
    );

    if (isset($result['error'])) {
        echo 'Ошибка: ' . $result['error_description']; // Обработка ошибки
    } else {
        echo 'Событие успешно добавлено: ';
        print_r($result['result']); // Успешное добавление события
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "calendar.event.add", b24.Params{
    	"type":          "company_calendar",
    	"ownerId":       0,
    	"from":          "2025-01-31T18:00:00",
    	"to":            "2025-01-31T20:00:00",
    	"section":       1,
    	"name":          "Важная встреча",
    	"skip_time":     "N",
    	"timezone_from": "Europe/Moscow",
    	"timezone_to":   "Europe/Moscow",
    	"description":   "Описание события",
    	"color":         "#FF0000",
    	"text_color":    "#000000",
    	"accessibility": "busy",
    	"importance":    "high",
    	"private_event": "N",
    	"rrule": b24.Params{
    		"FREQ":     "WEEKLY",
    		"COUNT":    10,
    		"INTERVAL": 1,
    		"BYDAY":    []string{"MO", "WE", "FR"},
    	},
    	"is_meeting": "Y",
    	"location":   "Конференц-зал",
    	"remind": []b24.Params{
    		{
    			"type":  "min",
    			"count": 30,
    		},
    	},
    	"attendees": []int{29, 93},
    	"meeting": b24.Params{
    		"notify":       true,
    		"reinvite":     false,
    		"allow_invite": true,
    		"hide_guests":  false,
    	},
    })
    if err != nil {
    	return fmt.Errorf("calendar.event.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("идентификатор:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "type": "company_calendar",
        "ownerId": 0,
        "from": "2025-01-31T18:00:00",
        "to": "2025-01-31T20:00:00",
        "section": 1,
        "name": "Важная встреча",
        "skip_time": "N",
        "timezone_from": "Europe/Moscow",
        "timezone_to": "Europe/Moscow",
        "description": "Описание события",
        "color": "#FF0000",
        "text_color": "#000000",
        "accessibility": "busy",
        "importance": "high",
        "private_event": "N",
        "rrule": {
            "FREQ": "WEEKLY",
            "COUNT": 10,
            "INTERVAL": 1,
            "BYDAY": ["MO", "WE", "FR"]
        },
        "is_meeting": "Y",
        "location": "Конференц-зал",
        "remind": [{"type": "min", "count": 30}],
        "attendees": [29, 93],
        "meeting": {
            "notify": true,
            "reinvite": false,
            "allow_invite": true,
            "hide_guests": false
        }
    });
    let result: Value = client.call_json("calendar.event.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 1246,
    "time": {
        "start": 1733318565.183275,
        "finish": 1733318565.695058,
        "duration": 0.5117831230163574,
        "processing": 0.29406094551086426,
        "date_start": "2024-12-04T13:22:45+00:00",
        "date_finish": "2024-12-04T13:22:45+00:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного события ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Не задан обязательный параметр \"name\" для метода \"calendar.event.add\""
}
```

Ошибки занятости переговорной приходят с HTTP-статусом **200**:

```json
{
    "error": "CALENDAR_LOCATION_OCCUPANCY_CONFLICT",
    "error_description": "Переговорная занята в указанное время",
    "additional": {
        "occupancy": {
            "dates": [],
            "truncated": false
        }
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Не задан обязательный параметр "type" для метода "calendar.event.add" | Не передан обязательный параметр `type` ||
|| `400` | Пустое значение | Не задан обязательный параметр "ownerId" для метода "calendar.event.add" | Не передан обязательный параметр `ownerId` ||
|| `400` | Пустое значение | Не задан обязательный параметр "name" для метода "calendar.event.add" | Не передан обязательный параметр `name` ||
|| `400` | Пустое значение | Не задан обязательный параметр "from" для метода "calendar.event.add" | Не передан обязательный параметр `from` или `from_ts` ||
|| `400` | Пустое значение | Не задан обязательный параметр "to" для метода "calendar.event.add" | Не передан обязательный параметр `to` или `to_ts` ||
|| `400` | Пустое значение | Недопустимое значение параметра "name" | Передан неверный формат данных в поле `name` ||
|| `400` | Пустое значение | Недопустимое значение параметра "description" | Передан неверный формат данных в поле `description` ||
|| `400` | Пустое значение | Недопустимое значение параметра "host" | `host` передан без `is_meeting = Y` или в нем указан пользователь, которого нет, который неактивен или не является сотрудником ||
|| `400` | Пустое значение | Доступ запрещен | Запрещено создание событий в указанном календаре ||
|| `400` | Пустое значение | Вы задали неверный ID секции календаря или у данного пользователя нет к ней доступа | Передан идентификатор недоступного или несуществующего календаря ||
|| `400` | Пустое значение | Список связей события с CRM должен быть массивом | Передан неверный формат данных в поле `crm_fields` ||
|| `400` | Пустое значение | При создании события произошла ошибка | Другая ошибка ||
|| `400` | Пустое значение | Недопустимое значение параметра "doCheckOccupancy" | В `doCheckOccupancy` передано значение, отличное от `Y` или `N` ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_CONFLICT` | Переговорная занята в указанное время | Переговорная из `location` занята в указанное время или не существует. Ответ содержит объект `additional.occupancy` с полями `dates` — массив дат занятости в формате `ГГГГ-ММ-ДДTчч:мм:ссZ` и `truncated` — признак, что список дат неполный. Даты приходят только если у пользователя есть доступ к их просмотру, иначе массив пустой ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_INVALID_INTERVAL` | ROOM OCCUPANCY INTERVAL IS INVALID | Не удалось проверить занятость переговорной из `location` по датам события. Ошибка возникает, если событие с переговорной начинается 1 января 1970 года или раньше. Чтобы сохранить событие без проверки, передайте `doCheckOccupancy` со значением `N` ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_LOCKED` | Переговорная сейчас выбрана для другого события. Попробуйте позже или выберите новую | Переговорную в этот момент бронирует другое событие. Повторите запрос позже ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./calendar-event-update.md)
- [{#T}](./calendar-event-get-by-id.md)
- [{#T}](./calendar-event-get.md)
- [{#T}](./calendar-event-delete.md)
