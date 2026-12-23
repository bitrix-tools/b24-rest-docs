# Добавить календарь calendar.section.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`calendar`](../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь, кроме пользователей коллаб

Метод `calendar.section.add` добавляет новый календарь.

Существование пользователя из `ownerId` и права вызывающего на его календарь метод не проверяет.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **type***
[`string`](../data-types.md) | Тип календаря. Возможные значения:
- `user` — календарь пользователя
- `group` — календарь группы ||
|| **ownerId**
[`integer`](../data-types.md) | Идентификатор владельца календаря.

Обязателен для всех типов календаря, кроме `user`. Для типа `user` параметр можно не передавать — тогда используется идентификатор текущего пользователя ||
|| **name***
[`string`](../data-types.md) | Название календаря ||
|| **description**
[`string`](../data-types.md) | Описание календаря ||
|| **color**
[`string`](../data-types.md) | Цвет календаря в формате `#RRGGBB`. Значение по умолчанию — `#E6A469` ||
|| **text_color**
[`string`](../data-types.md) | Цвет текста в календаре в формате `#RRGGBB`. Значение по умолчанию — `#000000` ||
|| **export**
[`object`](../data-types.md) | Объект параметров экспорта календаря [(подробное описание)](#export) ||
|| **access**
[`object`](../data-types.md) | Объект прав доступа к календарю [(подробное описание)](#access) ||
|#

### Параметр export {#export}

Настройки экспорта сохраняются, только если переданы оба поля — `ALLOW` и `SET`. Если передать одно поле, метод создаст календарь со значениями по умолчанию.

#|
|| **Название**
`тип` | **Описание** ||
|| **ALLOW**
[`boolean`](../data-types.md) | Разрешить экспорт календаря. Возможные значения:
- `true` — разрешить
- `false` — запретить ||
|| **SET**
[`string`](../data-types.md) | Период, за который производить экспорт. Возможные значения:
- `all` — за весь период
- `3_9` — 3 месяца до и 9 после
- `6_12` — 6 месяцев до и 12 после

Значение параметра метод не сохраняет: период экспорта всегда `all` ||
|#

### Параметр access {#access}

Ключ объекта — код доступа, значение — числовой идентификатор разрешения. Формат совпадает с полем `ACCESS` в ответе [calendar.section.get](./calendar-section-get.md).

Если у пользователя нет права управлять доступом к календарю, переданный объект метод молча игнорирует и ставит права по умолчанию. Пустой объект `{}` тоже ставит права по умолчанию.

#|
|| **Название**
`тип` | **Описание** ||
|| **Код доступа**
[`string`](../data-types.md) | Код объекта, которому выдается право: `U<id>` — пользователь, `G<id>` — группа пользователей, `D<id>` — отдел. Для календаря группы код обозначает роль в группе: `SG<id>_A` — владелец группы, `SG<id>_E` — модераторы, `SG<id>_K` — все участники. Само право задает значение по ключу. Например, `U1` — пользователь с идентификатором `1` ||
|| **Идентификатор разрешения**
[`integer`](../data-types.md) | Числовой код разрешения на право доступа. Идентификаторы отличаются в разных Битрикс24: узнать их может администратор коробочной версии Битрикс24 ||
|#

Пример значения:

```json
{
    "access": {
        "U1": 19,
        "G2": 13
    }
}
```

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"user","ownerId":2,"name":"New Section","description":"Description for section","color":"#9cbeee","text_color":"#283000","export":{"ALLOW":false,"SET":"3_9"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.section.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"user","ownerId":2,"name":"New Section","description":"Description for section","color":"#9cbeee","text_color":"#283000","export":{"ALLOW":false,"SET":"3_9"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.section.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CalendarSectionAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<CalendarSectionAddResult>({
        method: 'calendar.section.add',
        params: {
          type: 'user',
          ownerId: 2,
          name: 'New Section',
          description: 'Description for section',
          color: '#9cbeee',
          text_color: '#283000',
          export: {
            ALLOW: false,
            SET: '3_9',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created calendar with ID:', result)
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
      async function addCalendarSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'calendar.section.add',
            params: {
              type: 'user',
              ownerId: 2,
              name: 'New Section',
              description: 'Description for section',
              color: '#9cbeee',
              text_color: '#283000',
              export: {
                ALLOW: false,
                SET: '3_9',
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
          console.info('Created calendar with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCalendarSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.section.add(
            type="user",
            owner_id=2,
            name="New Section",
            description="Description for section",
            color="#9cbeee",
            text_color="#283000",
            export={
                "ALLOW": False,
                "SET": "3_9",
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
                'calendar.section.add',
                [
                    'type'        => 'user',
                    'ownerId'     => 2,
                    'name'        => 'New Section',
                    'description' => 'Description for section',
                    'color'       => '#9cbeee',
                    'text_color'  => '#283000',
                    'export'      => [
                        'ALLOW' => false,
                        'SET'   => '3_9',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // Дальше обработайте $result в своем коде

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding calendar section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'calendar.section.add',
        {
            type: 'user',
            ownerId: 2,
            name: 'New Section',
            description: 'Description for section',
            color: '#9cbeee',
            text_color: '#283000',
            export: {
                ALLOW: false,
                SET: '3_9'
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.section.add',
        [
            'type' => 'user',
            'ownerId' => 2,
            'name' => 'New Section',
            'description' => 'Description for section',
            'color' => '#9cbeee',
            'text_color' => '#283000',
            'export' => [
                'ALLOW' => false,
                'SET' => '3_9'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "calendar.section.add", b24.Params{
    	"type":        "user",
    	"ownerId":     2,
    	"name":        "New Section",
    	"description": "Description for section",
    	"color":       "#9cbeee",
    	"text_color":  "#283000",
    	"export": b24.Params{
    		"ALLOW": false,
    		"SET":   "3_9",
    	},
    })
    if err != nil {
    	return fmt.Errorf("calendar.section.add: %w", err)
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
        "name": "New Section",
        "description": "Description for section",
        "color": "#9cbeee",
        "text_color": "#283000",
        "export": {"ALLOW": false, "SET": "3_9"}
    });
    let result: Value = client.call_json("calendar.section.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 190,
    "time": {
        "start": 1733812564.64201,
        "finish": 1733812565.71673,
        "duration": 1.0747201442718506,
        "processing": 0.05963897705078125,
        "date_start": "2024-12-08T06:36:04+00:00",
        "date_finish": "2024-12-08T06:36:05+00:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../data-types.md) | Идентификатор созданного календаря ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Не задан обязательный параметр \"type\" для метода \"calendar.section.add\""
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | Не задан обязательный параметр "type" для метода "calendar.section.add" | Не передан обязательный параметр `type` ||
|| `400` | Пустое значение | Не задан обязательный параметр "ownerId" для метода "calendar.section.add" | Не передан обязательный параметр `ownerId` и параметр `type` не равен `user` ||
|| `400` | Пустое значение | Недопустимое значение параметра "name" | Параметр `name` не передан или передан не строкой ||
|| `400` | Пустое значение | Недопустимое значение параметра "description" | Передан неверный формат данных в поле `description` ||
|| `400` | Пустое значение | Доступ запрещен | Для `type` со значением `group` у пользователя нет права изменять календари групп, или метод вызывает пользователь коллабы ||
|| `400` | Пустое значение | При создании секции произошла ошибка | Другая ошибка ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./calendar-section-update.md)
- [{#T}](./calendar-section-get.md)
- [{#T}](./calendar-section-delete.md)
