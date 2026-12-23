# Обновить событие calendar.event.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`calendar`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `calendar.event.update` обновляет существующее событие.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор события.

Получить идентификатор можно методом [calendar.event.get](./calendar-event-get.md) или [calendar.event.get.nearest](./calendar-event-get-nearest.md) ||
|| **type***
[`string`](../../data-types.md) | Тип календаря: 
- `user` — календарь пользователя
- `group` — календарь группы
- `company_calendar` — календарь компании  ||
|| **ownerId***
[`integer`](../../data-types.md) | Идентификатор владельца календаря. 

Для календаря компании параметр `ownerId` имеет значение `0` ||
|| **from**
[`datetime`\|`date`](../../data-types.md) | Дата и время начала события.

Можно указать дату без времени. Для этого передайте значение `Y` в параметре `skip_time` ||
|| **to**
[`datetime`\|`date`](../../data-types.md) | Дата окончания события.

Можно указать дату без времени. Для этого передайте значение `Y` в параметре `skip_time` ||
|| **from_ts**
[`integer`](../../data-types.md) | Дата и время в формате timestamp. Можно использовать вместо параметра `from` ||
|| **to_ts**
[`integer`](../../data-types.md) | Дата и время в формате timestamp. Можно использовать вместо параметра `to` ||
|| **section**
[`integer`](../../data-types.md) | Идентификатор календаря ||
|| **name**
[`string`](../../data-types.md) | Название события ||
|| **skip_time**
[`string`](../../data-types.md) | Передать значение даты без времени в параметрах `from` и `to`. Возможные значения:
- `Y` — использовать только дату
- `N` — использовать дату и время

Формат даты по стандарту ISO-8601 ||
|| **timezone_from**
[`string`](../../data-types.md) | Часовой пояс даты и времени начала события. По умолчанию — таймзона текущего пользователя.

Значение нужно передавать в виде строки, например, `Europe/Riga`.

[Особенности работы с часовыми поясами](#timezone-features)||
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
- `free` — свободен  ||
|| **importance**
[`string`](../../data-types.md) | Важность события: 
- `high` — высокая 
- `normal` — средняя 
- `low` — низкая ||
|| **private_event**
[`string`](../../data-types.md) | Отметка, что событие частное. Возможные значения:
- `Y` — частное
- `N` — не частное ||
|| **recurrence_mode**
 [`string`](../../data-types.md) | Параметр частичного редактирования повторяемого события. Возможные значения:
 - `this` — изменения применяются только к текущему событию. Обязательно указать `current_date_from`
 - `next` — изменения применяются к текущему и ко всем следующим событиям. Обязательно указать `current_date_from`
 - `all` — изменения применяются ко всем событиям в цепочке повторений ||
|| **current_date_from**
[`date`](../../data-types.md) | Дата текущего события для частичного редактирования повторяемого события.

Нужен только для `recurrence_mode` со значениями `this` или `next` ||
|| **rrule**
[`object`](../../data-types.md) | Повторяемость события в виде объекта в терминах стандарта iCalendar [(подробное описание)](#rrule) ||
|| **is_meeting**
[`string`](../../data-types.md) | Признак встречи с участниками события. Возможные значения:

- `Y` — встреча с участниками
- `N` — встреча без участников

Для встречи с участниками передайте список участников `attendees` ||
|| **location**
[`string`](../../data-types.md) | Место проведения. Можно передать произвольную строку, например `Офис, 3 этаж`.

Чтобы забронировать переговорную, передайте строку вида `calendar_<id переговорной>`, например `calendar_1`. Метод проверит, свободна ли переговорная в указанное время.

Если не передать параметр, место проведения и бронь переговорной сохранятся. Чтобы очистить место проведения и снять бронь, передайте `null` ||
|| **doCheckOccupancy**
[`string`](../../data-types.md) | Проверять ли занятость переговорной из `location`. Возможные значения:
- `Y` — проверять. Если переговорная занята, метод вернет ошибку `CALENDAR_LOCATION_OCCUPANCY_CONFLICT`
- `N` — не проверять

По умолчанию — `Y` ||
|| **remind**
[`array`](../../data-types.md) | Массив объектов с описанием напоминаний о событии [(подробное описание)](#remind) ||
|| **attendees**
[`array`](../../data-types.md) | Список идентификаторов участников события.

Если передать `is_meeting = Y` и не передать `attendees`, список участников будет очищен. Если не передавать `is_meeting`, текущий список участников сохранится.

Если метод вызывает гость коллаба, в событии останутся только участники коллаба. Остальных пользователей из `attendees` метод не добавит и ошибку не вернет ||
|| **host**
[`integer`](../../data-types.md) | Идентификатор организатора встречи.

Параметр учитывается только вместе с `is_meeting = Y`. Для события без встречи он игнорируется.

Если передать `is_meeting = Y` без `host`, организатором станет пользователь, от имени которого выполняется метод. Если не передавать ни `is_meeting`, ни `host`, текущий организатор сохранится.

Параметр не дает прав на календарь, не меняет пользователя, от имени которого выполняется метод, и не добавляет организатора в список участников автоматически.

Идентификатор текущего организатора можно узнать в ответе методов [calendar.event.getbyid](./calendar-event-get-by-id.md) и [calendar.event.get](./calendar-event-get.md) в поле `MEETING_HOST` ||
|| **meeting**
[`object`](../../data-types.md) | Объект с параметрами встречи [(подробное описание)](#meeting) ||
|| **crm_fields**
 [`array`](../../data-types.md) | Массив идентификаторов объектов CRM для привязки к событию. Чтобы привязать объекты, перечислите их идентификаторы с [префиксами](../../crm/data-types.md#object_type):
 - `CO_` — компания
 - `C_` — контакт 
 - `L_` — лид
 - `D_` — сделка ||
|#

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

- **Высший приоритет.** Если в параметрах `from` и `to` указан полный формат с часовым поясом, параметры `timezone_from` и `timezone_to` игнорируются.
- **Средний приоритет.** Если используется простой формат даты и указаны параметры `timezone_from` и `timezone_to`, используются они.
- **Низший приоритет.** Если формат даты простой и параметры часового пояса не заданы, используется часовой пояс текущего пользователя.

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
    -d '{"id":699,"type":"user","ownerId":2,"name":"Changed Event Name","description":"New description for event","from":"2024-06-17","to":"2024-06-17","skip_time":"Y","section":5,"color":"#9cbe1c","text_color":"#283033","accessibility":"free","importance":"normal","is_meeting":"Y","private_event":"Y","recurrence_mode":"next","current_date_from":"2024-12-04","remind":[{"type":"min","count":10}],"location":"London","attendees":[1,2,3],"host":2,"meeting":{"notify":true,"reinvite":false,"allow_invite":false,"hide_guests":false},"rrule":{"FREQ":"WEEKLY","BYDAY":["MO","WE"],"COUNT":10,"INTERVAL":1},"crm_fields":["C_5","L_11"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.event.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":699,"type":"user","ownerId":2,"name":"Changed Event Name","description":"New description for event","from":"2024-06-17","to":"2024-06-17","skip_time":"Y","section":5,"color":"#9cbe1c","text_color":"#283033","accessibility":"free","importance":"normal","is_meeting":"Y","private_event":"Y","recurrence_mode":"next","current_date_from":"2024-12-04","remind":[{"type":"min","count":10}],"location":"London","attendees":[1,2,3],"host":2,"meeting":{"notify":true,"reinvite":false,"allow_invite":false,"hide_guests":false},"rrule":{"FREQ":"WEEKLY","BYDAY":["MO","WE"],"COUNT":10,"INTERVAL":1},"crm_fields":["C_5","L_11"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.event.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CalendarEventUpdateResult =
      | number
      | {
          originalDate: string
          originalDavXmlId: string
          instanceTz: string
          recEventId: number
          id: number
        }

    try {
      const response = await $b24.actions.v2.call.make<CalendarEventUpdateResult>({
        method: 'calendar.event.update',
        params: {
          id: 699,
          type: 'user',
          ownerId: 2,
          name: 'Changed Event Name',
          description: 'New description for event',
          from: '2024-06-17',
          to: '2024-06-17',
          skip_time: 'Y',
          section: 5,
          color: '#9cbe1c',
          text_color: '#283033',
          accessibility: 'free',
          importance: 'normal',
          is_meeting: 'Y',
          private_event: 'Y',
          recurrence_mode: 'next',
          current_date_from: '2024-12-04',
          remind: [
            {
              type: 'min',
              count: 10,
            },
          ],
          location: 'London',
          attendees: [1, 2, 3],
          host: 2,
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
        console.info('Updated calendar event:', result)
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
      async function updateCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'calendar.event.update',
            params: {
              id: 699,
              type: 'user',
              ownerId: 2,
              name: 'Changed Event Name',
              description: 'New description for event',
              from: '2024-06-17',
              to: '2024-06-17',
              skip_time: 'Y',
              section: 5,
              color: '#9cbe1c',
              text_color: '#283033',
              accessibility: 'free',
              importance: 'normal',
              is_meeting: 'Y',
              private_event: 'Y',
              recurrence_mode: 'next',
              current_date_from: '2024-12-04',
              remind: [
                {
                  type: 'min',
                  count: 10,
                },
              ],
              location: 'London',
              attendees: [1, 2, 3],
              host: 2,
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
          console.info('Updated calendar event:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.event.update(
            bitrix_id=699,
            type="user",
            owner_id=2,
            name="Changed Event Name",
            description="New description for event",
            from_date="2024-06-17",
            to="2024-06-17",
            skip_time="Y",
            section=5,
            color="#9cbe1c",
            text_color="#283033",
            accessibility="free",
            importance="normal",
            is_meeting="Y",
            private_event="Y",
            recurrence_mode="next",
            current_date_from="2024-12-04",
            remind=[
                {
                    "type": "min",
                    "count": 10,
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
                'calendar.event.update',
                [
                    'id'              => 699,
                    'type'            => 'user',
                    'ownerId'         => 2,
                    'name'            => 'Changed Event Name',
                    'description'     => 'New description for event',
                    'from'            => '2024-06-17',
                    'to'              => '2024-06-17',
                    'skip_time'       => 'Y',
                    'section'         => 5,
                    'color'           => '#9cbe1c',
                    'text_color'      => '#283033',
                    'accessibility'   => 'free',
                    'importance'      => 'normal',
                    'is_meeting'      => 'Y',
                    'private_event'   => 'Y',
                    'recurrence_mode' => 'next',
                    'current_date_from' => '2024-12-04',
                    'remind'          => [
                        [
                            'type'  => 'min',
                            'count' => 10
                        ]
                    ],
                    'location'        => 'London',
                    'attendees'       => [1, 2, 3],
                    'host'            => 2,
                    'meeting'         => [
                        'notify'      => true,
                        'reinvite'    => false,
                        'allow_invite' => false,
                        'hide_guests' => false,
                    ],
                    'rrule'           => [
                        'FREQ'     => 'WEEKLY',
                        'BYDAY'    => ['MO', 'WE'],
                        'COUNT'    => 10,
                        'INTERVAL' => 1,
                    ],
                    'crm_fields'      => ['C_5', 'L_11']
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
        echo 'Error updating calendar event: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'calendar.event.update',
        {
            id: 699,
            type: 'user',
            ownerId: 2,
            name: 'Changed Event Name',
            description: 'New description for event',
            from: '2024-06-17',
            to: '2024-06-17',
            skip_time: 'Y',
            section: 5,
            color: '#9cbe1c',
            text_color: '#283033',
            accessibility: 'free',
            importance: 'normal',
            is_meeting: 'Y',
            private_event: 'Y',
            recurrence_mode: 'next',
            current_date_from: '2024-12-04',
            remind: [
                {
                    type: 'min',
                    count: 10
                }
            ],
            location: 'London',
            attendees: [1, 2, 3],
            host: 2,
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
        'calendar.event.update',
        [
            'id' => 699,
            'type' => 'user',
            'ownerId' => 2,
            'name' => 'Changed Event Name',
            'description' => 'New description for event',
            'from' => '2024-06-17',
            'to' => '2024-06-17',
            'skip_time' => 'Y',
            'section' => 5,
            'color' => '#9cbe1c',
            'text_color' => '#283033',
            'accessibility' => 'free',
            'importance' => 'normal',
            'is_meeting' => 'Y',
            'private_event' => 'Y',
            'recurrence_mode' => 'next',
            'current_date_from' => '2024-12-04',
            'remind' => [
                [
                    'type' => 'min',
                    'count' => 10
                ]
            ],
            'location' => 'London',
            'attendees' => [1, 2, 3],
            'host' => 2,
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
    res, err := client.Core().Call(ctx, "calendar.event.update", b24.Params{
    	"id":                699,
    	"type":              "user",
    	"ownerId":           2,
    	"name":              "Changed Event Name",
    	"description":       "New description for event",
    	"from":              "2024-06-17",
    	"to":                "2024-06-17",
    	"skip_time":         "Y",
    	"section":           5,
    	"color":             "#9cbe1c",
    	"text_color":        "#283033",
    	"accessibility":     "free",
    	"importance":        "normal",
    	"is_meeting":        "Y",
    	"private_event":     "Y",
    	"recurrence_mode":   "next",
    	"current_date_from": "2024-12-04",
    	"remind": []b24.Params{
    		{
    			"type":  "min",
    			"count": 10,
    		},
    	},
    	"location":  "London",
    	"attendees": []int{1, 2, 3},
		"host":      2,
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
    	return fmt.Errorf("calendar.event.update: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("результат:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 699,
        "type": "user",
        "ownerId": 2,
        "name": "Changed Event Name",
        "description": "New description for event",
        "from": "2024-06-17",
        "to": "2024-06-17",
        "skip_time": "Y",
        "section": 5,
        "color": "#9cbe1c",
        "text_color": "#283033",
        "accessibility": "free",
        "importance": "normal",
        "is_meeting": "Y",
        "private_event": "Y",
        "recurrence_mode": "next",
        "current_date_from": "2024-12-04",
        "remind": [{"type": "min", "count": 10}],
        "location": "London",
        "attendees": [1, 2, 3],
        "host": 2,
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
    let result: Value = client.call_json("calendar.event.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

{% list tabs %}

- Одиночное событие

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

- Повторяемое событие

    ```json
    {
        "result": {
            "originalDate": "12/24/2024 05:59:00 pm",
            "originalDavXmlId": "20241205T124346Z-e3ccab8aebc16d0c5cccecb63fef2bc3@b24evo.lan",
            "instanceTz": "Europe/Riga",
            "recEventId": 1261,
            "id": 1260
        },
        "time": {
            "start": 1733402626.139122,
            "finish": 1733402626.740063,
            "duration": 0.6009409427642822,
            "processing": 0.3765721321105957,
            "date_start": "2024-12-05T12:43:46+00:00",
            "date_finish": "2024-12-05T12:43:46+00:00"
        }
    }
    ```

{% endlist %}

### Возвращаемые данные

{% list tabs %}

- Одиночное событие

    #|
    || **Название**
    `тип` | **Описание** ||
    || **result**
    [`integer`](../../data-types.md) | Идентификатор обновленного события ||
    || **time**
    [`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
    |#

- Повторяемое событие

    #|
    || **Название**
    `тип` | **Описание** ||
    || **result**
    [`object`](../../data-types.md) | Данные новой серии повторяемого события [(подробное описание)](#result-recurrence) ||
    || **time**
    [`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
    |#

    #### Объект result {#result-recurrence}

    #|
    || **Название**
    `тип` | **Описание** ||
    || **originalDate**
    [`datetime`](../../data-types.md) | Дата начала новой серии повторяемого события ||
    || **originalDavXmlId**
    [`string`](../../data-types.md) | Идентификатор события для синхронизации ||
    || **instanceTz**
    [`string`](../../data-types.md) | Таймзона события ||
    || **recEventId**
    [`integer`](../../data-types.md) | Идентификатор новой серии повторяемого события ||
    || **id**
    [`integer`](../../data-types.md) | Идентификатор предыдущей серии повторяемого события ||
    |#

{% endlist %}

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Не задан обязательный параметр \"ownerId\" для метода \"calendar.event.update\""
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
|| `400` | Пустое значение | Не задан обязательный параметр "id" для метода "calendar.event.update" | Не передан обязательный параметр `id` ||
|| `400` | Пустое значение | Не задан обязательный параметр "ownerId" для метода "calendar.event.update" | Не передан обязательный параметр `ownerId` ||
|| `400` | Пустое значение | Не задан обязательный параметр "type" для метода "calendar.event.update" | Не передан обязательный параметр `type` ||
|| `400` | Пустое значение | Недопустимое значение параметра "name" | Передан неверный формат данных в поле `name` ||
|| `400` | Пустое значение | Недопустимое значение параметра "description" | Передан неверный формат данных в поле `description` ||
|| `400` | Пустое значение | Доступ запрещен | Запрещено изменение событий в указанном календаре ||
|| `400` | Пустое значение | Вы задали неверный ID секции календаря или у данного пользователя нет к ней доступа | Передан идентификатор недоступного или несуществующего календаря ||
|| `400` | Пустое значение | Указан несуществующий тип редактирования повторяемого события | Передано неверное значение поля `recurrence_mode` ||
|| `400` | Пустое значение | Список связей события с CRM должен быть массивом | Передан неверный формат данных в поле `crm_fields` ||
|| `400` | Пустое значение | При изменении события произошла ошибка | Другая ошибка. Например, бронь переговорной из `location` удалена, а событие по-прежнему на нее ссылается. Такое событие не удастся изменить, даже если передать другое значение `location`, — его можно только удалить методом [calendar.event.delete](./calendar-event-delete.md) и создать заново ||
|| `400` | Пустое значение | Недопустимое значение параметра "doCheckOccupancy" | В `doCheckOccupancy` передано значение, отличное от `Y` или `N` ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_CONFLICT` | Переговорная занята в указанное время | Переговорная из `location` занята в указанное время или не существует. Ответ содержит объект `additional.occupancy` с полями `dates` — массив дат занятости в формате `ГГГГ-ММ-ДДTчч:мм:ссZ` и `truncated` — признак, что список дат неполный. Даты приходят только если у пользователя есть доступ к их просмотру, иначе массив пустой ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_INVALID_INTERVAL` | ROOM OCCUPANCY INTERVAL IS INVALID | Не удалось проверить занятость переговорной из `location` по датам события. Ошибка возникает, если событие с переговорной начинается 1 января 1970 года или раньше, в том числе при изменении других полей такого события. Чтобы сохранить изменения без проверки, передайте `doCheckOccupancy` со значением `N` ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_LOCKED` | Переговорная сейчас выбрана для другого события. Попробуйте позже или выберите новую | Переговорную в этот момент бронирует другое событие. Повторите запрос позже ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./calendar-event-add.md)
- [{#T}](./calendar-event-get-by-id.md)
- [{#T}](./calendar-event-get.md)
- [{#T}](./calendar-event-delete.md)
