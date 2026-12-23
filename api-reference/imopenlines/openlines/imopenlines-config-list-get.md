# Получить список открытых линий imopenlines.config.list.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом просмотра открытых линий

Метод `imopenlines.config.list.get` получает список открытых линий, которые пользователь может просматривать.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **PARAMS**
[`object`](../../data-types.md) | Параметры выборки [(подробное описание)](#params)
||
|| **OPTIONS**
[`object`](../../data-types.md) | Дополнительные опции [(подробное описание)](#options) ||
|#

### Параметр PARAMS {#params}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../data-types.md) | Массив содержит [список полей](#result), которые необходимо выбрать.

Можно указывать поля из таблицы [Элемент массива result](#result). Чтобы вернуть поле под другим именем, передайте объект в формате `{"псевдоним": "поле"}`, например `{"NAME": "LINE_NAME"}`. Псевдоним не должен совпадать с названием существующего поля.

Поля `QUEUE`, `QUEUE_USERS_FIELDS`, `CONFIG_QUEUE` возвращаются только через `OPTIONS` ||
|| **order**
[`object`](../../data-types.md) | Объект для сортировки списка открытых линий в формате `{"field_1": "value_1", ... "field_N": "value_N"}`

Направление сортировки может принимать значения:

- `ASC` — по возрастанию
- `DESC` — по убыванию

Для `field_N` используйте поля из таблицы [Элемент массива result](#result). Поля `QUEUE`, `QUEUE_USERS_FIELDS`, `CONFIG_QUEUE` не поддерживаются в `order`

||
|| **filter**
[`object`](../../data-types.md) | Объект для фильтрации списка открытых линий в формате `{"field_1": "value_1", ... "field_N": "value_N"}`

Для `field_N` используйте поля из таблицы [Элемент массива result](#result). Поля `QUEUE`, `QUEUE_USERS_FIELDS`, `CONFIG_QUEUE` не поддерживаются в `filter` ||
|| **limit**
[`integer`](../../data-types.md) | Количество линий в ответе. Неотрицательное целое число. Если параметр не передан, метод возвращает все линии ||
|| **offset**
[`integer`](../../data-types.md) | Количество линий, которые нужно пропустить от начала выборки. Неотрицательное целое число ||
|#

### Параметр OPTIONS {#options}

#|
|| **Название**
`тип` | **Описание** ||
|| **QUEUE**
[`char`](../../data-types.md) | Возвращать очередь операторов. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию `N` ||
|| **CONFIG_QUEUE**
[`char`](../../data-types.md) | Возвращать очередь линии. Каждый элемент очереди содержит `ENTITY_TYPE` и `ENTITY_ID`. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию `N` ||
|| **CHECK_PERMISSION**
[`string`](../../data-types.md) | Действие для проверки прав. Возможные значения: `VIEW`, `PERFORM`, `MODIFY`.

Параметр не влияет на результат: метод всегда возвращает линии, которые пользователь может просматривать ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PARAMS": {
          "select": ["ID", "LINE_NAME", "ACTIVE"],
          "order": {"ID": "ASC"},
          "filter": {"ACTIVE": "Y"},
          "limit": 50,
          "offset": 0
        },
        "OPTIONS": {
          "QUEUE": "Y",
          "CONFIG_QUEUE": "Y"
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.config.list.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PARAMS": {
          "select": ["ID", "LINE_NAME", "ACTIVE"],
          "order": {"ID": "ASC"},
          "filter": {"ACTIVE": "Y"},
          "limit": 50,
          "offset": 0
        },
        "OPTIONS": {
          "QUEUE": "Y",
          "CONFIG_QUEUE": "Y"
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imopenlines.config.list.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each OpenLineItem returned in result[]
    type OpenLineItem = {
      ID: string
      LINE_NAME: string
      ACTIVE: string
      QUEUE?: number[]
      QUEUE_USERS_FIELDS?: Record<string, {
        USER_NAME: string | null
        USER_WORK_POSITION: string | null
        USER_AVATAR: string | null
        USER_AVATAR_ID: number | null
      }>
      CONFIG_QUEUE?: Array<{
        ENTITY_ID: string
        ENTITY_TYPE: string
      }>
    }

    try {
      // imopenlines.config.list.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<OpenLineItem[]>({
        method: 'imopenlines.config.list.get',
        params: {
          PARAMS: {
            select: ['ID', 'LINE_NAME', 'ACTIVE'],
            order: { ID: 'ASC' },
            filter: { ACTIVE: 'Y' },
            limit: 50,
            offset: 0,
          },
          OPTIONS: {
            QUEUE: 'Y',
            CONFIG_QUEUE: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Open lines count:', result.length, 'First line:', result[0]?.LINE_NAME)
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
      async function getOpenLineList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // imopenlines.config.list.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.config.list.get',
            params: {
              PARAMS: {
                select: ['ID', 'LINE_NAME', 'ACTIVE'],
                order: { ID: 'ASC' },
                filter: { ACTIVE: 'Y' },
                limit: 50,
                offset: 0,
              },
              OPTIONS: {
                QUEUE: 'Y',
                CONFIG_QUEUE: 'Y',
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
          console.info('Open lines count:', result.length, 'First line:', result[0]?.LINE_NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getOpenLineList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.config.list.get(
            params={
                "select": [
                    "ID",
                    "LINE_NAME",
                    "ACTIVE",
                ],
                "order": {
                    "ID": "ASC",
                },
                "filter": {
                    "ACTIVE": "Y",
                },
                "limit": 50,
                "offset": 0,
            },
            options={
                "QUEUE": "Y",
                "CONFIG_QUEUE": "Y",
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
                'imopenlines.config.list.get',
                [
                    'PARAMS' => [
                        'select' => ['ID', 'LINE_NAME', 'ACTIVE'],
                        'order' => ['ID' => 'ASC'],
                        'filter' => ['ACTIVE' => 'Y'],
                        'limit' => 50,
                        'offset' => 0,
                    ],
                    'OPTIONS' => [
                        'QUEUE' => 'Y',
                        'CONFIG_QUEUE' => 'Y',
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

    ```js
    BX24.callMethod(
        'imopenlines.config.list.get',
        {
            PARAMS: {
                select: ['ID', 'LINE_NAME', 'ACTIVE'],
                order: { ID: 'ASC' },
                filter: { ACTIVE: 'Y' },
                limit: 50,
                offset: 0
            },
            OPTIONS: {
                QUEUE: 'Y',
                CONFIG_QUEUE: 'Y'
            }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imopenlines.config.list.get',
        [
            'PARAMS' => [
                'select' => ['ID', 'LINE_NAME', 'ACTIVE'],
                'order' => ['ID' => 'ASC'],
                'filter' => ['ACTIVE' => 'Y'],
                'limit' => 50,
                'offset' => 0,
            ],
            'OPTIONS' => [
                'QUEUE' => 'Y',
                'CONFIG_QUEUE' => 'Y',
            ],
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "imopenlines.config.list.get", b24.Params{
    	"PARAMS": b24.Params{
    		"select": []string{"ID", "LINE_NAME", "ACTIVE"},
    		"order": b24.Params{
    			"ID": "ASC",
    		},
    		"filter": b24.Params{
    			"ACTIVE": "Y",
    		},
    		"limit":  50,
    		"offset": 0,
    	},
    	"OPTIONS": b24.Params{
    		"QUEUE":        "Y",
    		"CONFIG_QUEUE": "Y",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imopenlines.config.list.get: %w", err)
    }

    var items []struct {
    	ID       b24.ID `json:"ID"`
    	LineName string `json:"LINE_NAME"`
    	Active   string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.LineName)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "PARAMS": {
            "select": ["ID", "LINE_NAME", "ACTIVE"],
            "order": {"ID": "ASC"},
            "filter": {"ACTIVE": "Y"},
            "limit": 50,
            "offset": 0
        },
        "OPTIONS": {"QUEUE": "Y", "CONFIG_QUEUE": "Y"}
    });
    let result: Value = client.call_json("imopenlines.config.list.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "ID": "15",
            "LINE_NAME": "Линия поддержки VIP",
            "ACTIVE": "Y",
            "QUEUE": ["101", "205"],
            "QUEUE_USERS_FIELDS": {
                "101": {
                    "USER_NAME": "Иван Петров",
                    "USER_WORK_POSITION": "Оператор",
                    "USER_AVATAR": "https://example.bitrix24.ru/upload/main/a1b/avatar.jpg",
                    "USER_AVATAR_ID": "312"
                },
                "205": {
                    "USER_NAME": "Анна Смирнова",
                    "USER_WORK_POSITION": null,
                    "USER_AVATAR": "",
                    "USER_AVATAR_ID": "0"
                }
            },
            "CONFIG_QUEUE": [
                {
                    "ENTITY_ID": "10",
                    "ENTITY_TYPE": "department"
                }
            ]
        },
        {
            "ID": "16",
            "LINE_NAME": "Линия продаж",
            "ACTIVE": "Y",
            "QUEUE": ["101"],
            "QUEUE_USERS_FIELDS": {
                "101": {
                    "USER_NAME": "Иван Петров",
                    "USER_WORK_POSITION": "Оператор",
                    "USER_AVATAR": "https://example.bitrix24.ru/upload/main/a1b/avatar.jpg",
                    "USER_AVATAR_ID": "312"
                }
            },
            "CONFIG_QUEUE": []
        }
    ],
    "time": {
        "start": 1741688574.50636,
        "finish": 1741688574.701981,
        "duration": 0.19562101364135742,
        "processing": 0.09473705291748047,
        "date_start": "2025-03-11T10:29:34+03:00",
        "date_finish": "2025-03-11T10:29:34+03:00",
        "operating_reset_at": 1741689174,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Список открытых линий [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID**
[`string`](../../data-types.md) | Идентификатор открытой линии ||
|| **LINE_NAME**
[`string`](../../data-types.md) | Название открытой линии ||
|| **ACTIVE**
[`string`](../../data-types.md) | Признак активности линии. Возможные значения:
- `Y` — линия активна
- `N` — линия неактивна ||
|| **CRM**
[`string`](../../data-types.md) | Признак работы с CRM. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CRM_CREATE**
[`string`](../../data-types.md) | Сценарий создания элемента CRM ||
|| **CRM_CREATE_SECOND**
[`string`](../../data-types.md) | Дополнительный режим создания элемента CRM ||
|| **CRM_CREATE_THIRD**
[`string`](../../data-types.md) | Дополнительный режим создания элемента CRM. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CRM_FORWARD**
[`string`](../../data-types.md) | Признак перенаправления в CRM. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CRM_CHAT_TRACKER**
[`string`](../../data-types.md) | Признак отправки диалога в трекер CRM. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CRM_TRANSFER_CHANGE**
[`string`](../../data-types.md) | Признак смены ответственного при переводе. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CRM_SOURCE**
[`string`](../../data-types.md) | Режим работы с источником в CRM ||
|| **QUEUE_TYPE**
[`string`](../../data-types.md) | Режим распределения обращений ||
|| **QUEUE_TIME**
[`string`](../../data-types.md) | Время перехода обращения к следующему оператору ||
|| **NO_ANSWER_TIME**
[`string`](../../data-types.md) | Время до срабатывания сценария без ответа ||
|| **CHECK_AVAILABLE**
[`string`](../../data-types.md) | Проверять доступность операторов. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **SHOW_NOTIFICATION_REDIRECT**
[`string`](../../data-types.md) | Показывать в диалоге уведомление, когда обращение переходит к оператору, который начал рабочий день. Возможные значения: `Y`, `N` или `null`, если значение не задано. При `null` уведомление не показывается ||
|| **WATCH_TYPING**
[`string`](../../data-types.md) | Показывать набор текста оператором. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **WELCOME_BOT_ENABLE**
[`string`](../../data-types.md) | Признак использования приветственного бота. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **WELCOME_MESSAGE**
[`string`](../../data-types.md) | Признак приветственного сообщения. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **WELCOME_MESSAGE_TEXT**
[`string`](../../data-types.md) | Текст приветственного сообщения ||
|| **VOTE_MESSAGE**
[`string`](../../data-types.md) | Признак запроса оценки. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **VOTE_TIME_LIMIT**
[`string`](../../data-types.md) | Ограничение времени для оценки ||
|| **VOTE_BEFORE_FINISH**
[`string`](../../data-types.md) | Запрашивать оценку до завершения диалога. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **VOTE_CLOSING_DELAY**
[`string`](../../data-types.md) | Использовать задержку закрытия после оценки. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **VOTE_MESSAGE_1_TEXT**
[`string`](../../data-types.md) | Текст первого сценария оценки ||
|| **VOTE_MESSAGE_1_LIKE**
[`string`](../../data-types.md) | Текст при положительной оценке по первому сценарию ||
|| **VOTE_MESSAGE_1_DISLIKE**
[`string`](../../data-types.md) | Текст при отрицательной оценке по первому сценарию ||
|| **VOTE_MESSAGE_2_TEXT**
[`string`](../../data-types.md) | Текст второго сценария оценки ||
|| **VOTE_MESSAGE_2_LIKE**
[`string`](../../data-types.md) | Текст при положительной оценке по второму сценарию ||
|| **VOTE_MESSAGE_2_DISLIKE**
[`string`](../../data-types.md) | Текст при отрицательной оценке по второму сценарию ||
|| **AGREEMENT_MESSAGE**
[`string`](../../data-types.md) | Признак вывода сообщения о согласии. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **AGREEMENT_ID**
[`string`](../../data-types.md) | Идентификатор согласия ||
|| **CATEGORY_ENABLE**
[`string`](../../data-types.md) | Признак использования категорий. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CATEGORY_ID**
[`string`](../../data-types.md) | Идентификатор категории ||
|| **WELCOME_BOT_JOIN**
[`string`](../../data-types.md) | Режим подключения приветственного бота ||
|| **WELCOME_BOT_ID**
[`string`](../../data-types.md) | Идентификатор приветственного бота ||
|| **WELCOME_BOT_TIME**
[`string`](../../data-types.md) | Время ожидания подключения приветственного бота ||
|| **WELCOME_BOT_LEFT**
[`string`](../../data-types.md) | Режим отключения приветственного бота ||
|| **NO_ANSWER_RULE**
[`string`](../../data-types.md) | Сценарий при отсутствии ответа оператора ||
|| **NO_ANSWER_FORM_ID**
[`string`](../../data-types.md) | Идентификатор формы сценария отсутствия ответа ||
|| **NO_ANSWER_BOT_ID**
[`string`](../../data-types.md) | Идентификатор бота сценария отсутствия ответа ||
|| **NO_ANSWER_TEXT**
[`string`](../../data-types.md) | Текст сообщения при отсутствии ответа ||
|| **WORKTIME_ENABLE**
[`string`](../../data-types.md) | Признак учета рабочего времени. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **WORKTIME_FROM**
[`string`](../../data-types.md) | Начало рабочего времени ||
|| **WORKTIME_TO**
[`string`](../../data-types.md) | Конец рабочего времени ||
|| **WORKTIME_TIMEZONE**
[`string`](../../data-types.md) | Часовой пояс рабочего времени ||
|| **WORKTIME_HOLIDAYS**
[`array`](../../data-types.md) | Массив праздничных дней ||
|| **WORKTIME_DAYOFF**
[`array`](../../data-types.md) | Массив выходных дней ||
|| **WORKTIME_DAYOFF_RULE**
[`string`](../../data-types.md) | Сценарий обработки обращений в нерабочее время ||
|| **WORKTIME_DAYOFF_FORM_ID**
[`string`](../../data-types.md) | Идентификатор формы сценария нерабочего времени ||
|| **WORKTIME_DAYOFF_BOT_ID**
[`string`](../../data-types.md) | Идентификатор бота сценария нерабочего времени ||
|| **WORKTIME_DAYOFF_TEXT**
[`string`](../../data-types.md) | Текст сообщения в нерабочее время ||
|| **CLOSE_RULE**
[`string`](../../data-types.md) | Сценарий закрытия диалога ||
|| **CLOSE_FORM_ID**
[`string`](../../data-types.md) | Идентификатор формы закрытия ||
|| **CLOSE_BOT_ID**
[`string`](../../data-types.md) | Идентификатор бота закрытия ||
|| **CLOSE_TEXT**
[`string`](../../data-types.md) | Текст сообщения при закрытии ||
|| **FULL_CLOSE_TIME**
[`string`](../../data-types.md) | Время полного закрытия сессии ||
|| **AUTO_CLOSE_RULE**
[`string`](../../data-types.md) | Сценарий автозакрытия ||
|| **AUTO_CLOSE_FORM_ID**
[`string`](../../data-types.md) | Идентификатор формы автозакрытия ||
|| **AUTO_CLOSE_BOT_ID**
[`string`](../../data-types.md) | Идентификатор бота автозакрытия ||
|| **AUTO_CLOSE_TIME**
[`string`](../../data-types.md) | Время до автозакрытия ||
|| **AUTO_CLOSE_TEXT**
[`string`](../../data-types.md) | Текст автозакрытия ||
|| **AUTO_EXPIRE_TIME**
[`string`](../../data-types.md) | Время истечения активности ||
|| **DATE_CREATE**
[`object`](../../data-types.md) | Дата создания линии. Сейчас метод возвращает пустой объект `{}` ||
|| **DATE_MODIFY**
[`object`](../../data-types.md) | Дата изменения линии. Сейчас метод возвращает пустой объект `{}` ||
|| **MODIFY_USER_ID**
[`string`](../../data-types.md) | Идентификатор пользователя, изменившего настройки ||
|| **TEMPORARY**
[`string`](../../data-types.md) | Признак временной линии. Возможные значения:
- `Y` — временная линия
- `N` — постоянная линия ||
|| **XML_ID**
[`string`](../../data-types.md) | Внешний идентификатор. Возможные значения:
- `string` — внешний идентификатор задан
- `null` — внешний идентификатор не задан ||
|| **LANGUAGE_ID**
[`string`](../../data-types.md) | Язык линии ||
|| **QUICK_ANSWERS_IBLOCK_ID**
[`string`](../../data-types.md) | Идентификатор инфоблока быстрых ответов ||
|| **SESSION_PRIORITY**
[`string`](../../data-types.md) | Приоритет сессии ||
|| **TYPE_MAX_CHAT**
[`string`](../../data-types.md) | Режим ограничения активных диалогов на оператора ||
|| **MAX_CHAT**
[`string`](../../data-types.md) | Максимум активных диалогов на оператора ||
|| **OPERATOR_DATA**
[`string`](../../data-types.md) | Режим отображения данных оператора ||
|| **QUEUE**
[`array`](../../data-types.md) | Идентификаторы операторов в очереди.

Поле возвращается при `OPTIONS.QUEUE = "Y"` ||
|| **QUEUE_USERS_FIELDS**
[`object`](../../data-types.md) | Дополнительные поля пользователей очереди. Ключ — идентификатор пользователя, значение — описание полей очереди [(подробное описание)](#queue-users-fields-item).

Поле возвращается при `OPTIONS.QUEUE = "Y"` ||
|| **CONFIG_QUEUE**
[`array`](../../data-types.md) | Упорядоченный список объектов очереди линии [(подробное описание)](#config-queue-item-fields).

Поле возвращается при `OPTIONS.CONFIG_QUEUE = "Y"` ||
|| **DEFAULT_OPERATOR_DATA**
[`array`](../../data-types.md) | Набор полей отображения оператора по умолчанию ||
|| **KPI_FIRST_ANSWER_TIME**
[`string`](../../data-types.md) | Норматив времени первого ответа ||
|| **KPI_FIRST_ANSWER_ALERT**
[`string`](../../data-types.md) | Признак уведомления о просрочке первого ответа. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **KPI_FIRST_ANSWER_LIST**
[`array`](../../data-types.md) | Список получателей уведомлений о первом ответе. Возможные значения:
- `array` — список получателей задан
- `null` — список получателей не задан ||
|| **KPI_FIRST_ANSWER_TEXT**
[`string`](../../data-types.md) | Текст уведомления о просрочке первого ответа ||
|| **KPI_FURTHER_ANSWER_TIME**
[`string`](../../data-types.md) | Норматив времени последующих ответов ||
|| **KPI_FURTHER_ANSWER_ALERT**
[`string`](../../data-types.md) | Признак уведомления о просрочке последующих ответов. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **KPI_FURTHER_ANSWER_LIST**
[`array`](../../data-types.md) | Список получателей уведомлений о последующих ответах. Возможные значения:
- `array` — список получателей задан
- `null` — список получателей не задан ||
|| **KPI_FURTHER_ANSWER_TEXT**
[`string`](../../data-types.md) | Текст уведомления о просрочке последующих ответов ||
|| **KPI_CHECK_OPERATOR_ACTIVITY**
[`string`](../../data-types.md) | Признак контроля активности оператора. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **SEND_NOTIFICATION_EMPTY_QUEUE**
[`string`](../../data-types.md) | Признак уведомлений о пустой очереди. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **USE_WELCOME_FORM**
[`string`](../../data-types.md) | Признак использования приветственной формы. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **WELCOME_FORM_ID**
[`string`](../../data-types.md) | Идентификатор приветственной формы ||
|| **WELCOME_FORM_DELAY**
[`string`](../../data-types.md) | Признак задержки показа приветственной формы. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **SEND_WELCOME_EACH_SESSION**
[`string`](../../data-types.md) | Показывать приветствие в каждой сессии. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **CONFIRM_CLOSE**
[`string`](../../data-types.md) | Требовать подтверждение закрытия. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **IGNORE_WELCOME_FORM_RESPONSIBLE**
[`string`](../../data-types.md) | Игнорировать ответственного в приветственной форме. Возможные значения:
- `Y` — да
- `N` — нет ||
|#

#### Объект QUEUE_USERS_FIELDS {#queue-users-fields-item}

#|
|| **Название**
`тип` | **Описание** ||
|| **USER_NAME**
[`string`](../../data-types.md) | Имя пользователя. Возможные значения:
- `string` — имя пользователя задано
- `null` — имя пользователя не задано ||
|| **USER_WORK_POSITION**
[`string`](../../data-types.md) | Должность пользователя. Возможные значения:
- `string` — должность задана
- `null` — должность не задана ||
|| **USER_AVATAR**
[`string`](../../data-types.md) | Ссылка на аватар. Возможные значения:
- `string` — ссылка на аватар задана
- `null` — аватар не задан ||
|| **USER_AVATAR_ID**
[`string`](../../data-types.md) | Идентификатор файла аватара ||
|#

#### Объект CONFIG_QUEUE {#config-queue-item-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ENTITY_ID**
[`string`](../../data-types.md) | Идентификатор объекта в очереди ||
|| **ENTITY_TYPE**
[`string`](../../data-types.md) | Тип объекта в очереди ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "INVALID_FORMAT",
    "error_description": "A wrong format for the PARAMS field 'filter' is passed"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `INVALID_FORMAT` | Unsupported PARAMS fields are passed: foo | В `PARAMS` переданы поля, которых нет в списке `select`, `filter`, `order`, `limit`, `offset` ||
|| `400` | `INVALID_FORMAT` | A wrong format for the PARAMS field 'select' is passed | Поле `PARAMS.select` передано не массивом ||
|| `400` | `INVALID_FORMAT` | A wrong format for the PARAMS field 'order' is passed | Поле `PARAMS.order` передано в неверном формате ||
|| `400` | `INVALID_FORMAT` | A wrong format for the PARAMS field 'filter' is passed | Поле `PARAMS.filter` передано в неверном формате ||
|| `400` | `INVALID_FORMAT` | A non-negative integer is expected in the PARAMS field 'limit' | Поле `PARAMS.limit` должно быть неотрицательным целым числом ||
|| `400` | `INVALID_FORMAT` | A non-negative integer is expected in the PARAMS field 'offset' | Поле `PARAMS.offset` должно быть неотрицательным целым числом ||
|| `400` | `INVALID_FORMAT` | A wrong field name is passed in the PARAMS field 'select' | В `PARAMS.select` передано пустое или некорректное имя поля ||
|| `400` | `INVALID_FORMAT` | A wrong field name is passed in the PARAMS field 'order' | В `PARAMS.order` передано пустое или некорректное имя поля ||
|| `400` | `INVALID_FORMAT` | A wrong field name is passed in the PARAMS field 'filter' | В `PARAMS.filter` передано пустое или некорректное имя поля ||
|| `400` | `INVALID_FORMAT` | An unknown field 'FOO' is passed in the PARAMS field 'select' | В `PARAMS.select` передано поле, которого нет у открытой линии. Поля `QUEUE`, `QUEUE_USERS_FIELDS`, `CONFIG_QUEUE` в `select` не передаются ||
|| `400` | `INVALID_FORMAT` | An unknown field 'FOO' is passed in the PARAMS field 'order' | В `PARAMS.order` передано неизвестное поле ||
|| `400` | `INVALID_FORMAT` | An unknown field 'FOO' is passed in the PARAMS field 'filter' | В `PARAMS.filter` передано неизвестное поле ||
|| `400` | `INVALID_FORMAT` | A wrong field alias is passed in the PARAMS field 'select' | Псевдоним в `PARAMS.select` пустой или содержит точку, кавычки или управляющие символы ||
|| `400` | `INVALID_FORMAT` | The alias 'LINE_NAME' matches an existing field in the PARAMS field 'select' | Псевдоним в `PARAMS.select` конфликтует с существующим полем ||
|| `400` | `INVALID_FORMAT` | A wrong sorting direction is passed in the PARAMS field 'order' | В `PARAMS.order` передано направление сортировки, отличное от `ASC` или `DESC` ||
|| `400` | `INVALID_FORMAT` | Unsupported OPTIONS fields are passed: X | В `OPTIONS` переданы поля, которых нет в списке `QUEUE`, `CONFIG_QUEUE`, `CHECK_PERMISSION` ||
|| `400` | `INVALID_FORMAT` | A wrong format for the OPTIONS field 'QUEUE' is passed | Поле `OPTIONS.QUEUE` передано не скалярным значением ||
|| `400` | `INVALID_FORMAT` | A wrong format for the OPTIONS field 'CONFIG_QUEUE' is passed | Поле `OPTIONS.CONFIG_QUEUE` передано не скалярным значением ||
|| `400` | `INVALID_FORMAT` | An unknown value for the OPTIONS field 'CHECK_PERMISSION' is passed | В `OPTIONS.CHECK_PERMISSION` передано значение, отличное от `VIEW`, `PERFORM`, `MODIFY` ||
|| `403` | `CONFIG_WRONG_USER_PERMISSION` | Permission denied | У пользователя нет права просматривать открытые линии ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./imopenlines-config-add.md)
- [{#T}](./imopenlines-config-update.md)
- [{#T}](./imopenlines-config-get.md)
- [{#T}](./imopenlines-config-delete.md)
- [{#T}](./imopenlines-config-path-get.md)
