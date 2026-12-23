# Найти пользователей im.search.user.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.search.user.list` выполняет поиск пользователей по имени, фамилии, должности и подразделению.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **FIND***
[`string`](../../data-types.md) | Поисковая фраза. Минимальное количество символов для поиска — `2` ||
|| **BUSINESS**
[`string`](../../data-types.md) | Искать только среди бизнес-пользователей. Фильтр действует, только если на тарифе число бизнес-пользователей ограничено, иначе метод ищет среди всех.

Допустимые значения:
- `Y` — да
- `N` — нет

Значение по умолчанию — `N` ||
|| **OFFSET**
[`integer`](../../data-types.md) | Смещение выборки пользователей. По умолчанию `0` ||
|| **LIMIT**
[`integer`](../../data-types.md) | Количество элементов в выборке. По умолчанию `10`. Максимальное значение `50` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FIND":"Иван","BUSINESS":"N","OFFSET":0,"LIMIT":10}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.search.user.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FIND":"Иван","BUSINESS":"N","OFFSET":0,"LIMIT":10,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.search.user.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each user in result. result is an object keyed by user ID,
    // or an empty array when nothing is found
    type UserResult = {
      id: number
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      color: string
      avatar: string | null
      gender: 'M' | 'F'
      birthday: string | false
      extranet: boolean
      network: boolean
      bot: boolean
      connector: boolean
      external_auth_id: string
      status: string | null
      idle: ISODate | false
      last_activity_date: ISODate | false
      mobile_last_date: ISODate | false
      departments: number[]
      absent: ISODate | false
      phones?: {
        work_phone?: string
        personal_mobile?: string
        personal_phone?: string
        inner_phone?: string
      }
    }

    type SearchUserResult = Record<string, UserResult> | []

    try {
      const response = await $b24.actions.v2.call.make<SearchUserResult>({
        method: 'im.search.user.list',
        params: {
          FIND: 'Иван',
          BUSINESS: 'N',
          OFFSET: 0,
          LIMIT: 10,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        // result is an object keyed by user ID, not an array
        const users = Object.values(response.getData()!.result)
        console.info('Found users:', users.length, users[0]?.name)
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
      async function searchUserList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.search.user.list',
            params: {
              FIND: 'Иван',
              BUSINESS: 'N',
              OFFSET: 0,
              LIMIT: 10,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          // result is an object keyed by user ID, not an array
          const users = Object.values(response.getData().result)
          console.info('Found users:', users.length, users[0]?.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchUserList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.search.user.list(
            find="Иван",
            business=False,
            offset=0,
            limit=10,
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
        $response = $b24Service->core->call(
            'im.search.user.list',
            [
                'FIND' => 'Иван',
                'BUSINESS' => 'N',
                'OFFSET' => 0,
                'LIMIT' => 10,
            ]
        );

        $result = $response->getResponseData()->getResult();

        print_r($result);
    } catch (Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.search.user.list',
        {
            FIND: 'Иван',
            BUSINESS: 'N',
            OFFSET: 0,
            LIMIT: 10,
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data(), result.total(), result.next());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.search.user.list',
        [
            'FIND' => 'Иван',
            'BUSINESS' => 'N',
            'OFFSET' => 0,
            'LIMIT' => 10,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        var_dump($result['result']);
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.search.user.list", b24.Params{
    	"FIND":     "Иван",
    	"BUSINESS": "N",
    	"OFFSET":   0,
    	"LIMIT":    10,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.search.user.list: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"FIND": "Иван", "BUSINESS": "N", "OFFSET": 0, "LIMIT": 10});
    let page = client.call("im.search.user.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "103": {
            "id": 103,
            "name": "Светлана Иванова",
            "first_name": "Светлана",
            "last_name": "Иванова",
            "work_position": "Руководитель ИТ-отдела",
            "color": "#4ba984",
            "avatar": "https://example.bitrix24.ru/upload/main/avatar.png",
            "gender": "F",
            "birthday": "08-03",
            "extranet": false,
            "network": false,
            "bot": false,
            "connector": false,
            "external_auth_id": "socservices",
            "status": "online",
            "idle": false,
            "last_activity_date": "2026-03-04T15:40:56+03:00",
            "mobile_last_date": false,
            "departments": [1, 7],
            "absent": false,
            "phones": {
                "work_phone": "79123456789",
                "personal_mobile": "81234567890",
                "inner_phone": "78"
            }
        }
    },
    "total": 1,
    "time": {
        "start": 1772628089,
        "finish": 1772628089.061656,
        "duration": 0.06165599822998047,
        "processing": 0,
        "date_start": "2026-03-04T15:41:29+03:00",
        "date_finish": "2026-03-04T15:41:29+03:00",
        "operating_reset_at": 1772628689,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Найденные пользователи. Ключ каждого элемента равен идентификатору пользователя. Если ничего не найдено, метод возвращает пустой массив.

Структура объекта пользователя подробно описана [ниже](#user-object) ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных пользователей ||
|| **next**
[`integer`](../../data-types.md) | Смещение следующей страницы. Поле возвращается, если есть следующая страница ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект user {#user-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **name**
[`string`](../../data-types.md) | Имя и фамилия пользователя ||
|| **first_name**
[`string`](../../data-types.md) | Имя пользователя ||
|| **last_name**
[`string`](../../data-types.md) | Фамилия пользователя ||
|| **work_position**
[`string`](../../data-types.md) | Должность пользователя или `null`, если должность не указана ||
|| **color**
[`string`](../../data-types.md) | Цвет пользователя в формате HEX ||
|| **avatar**
[`string`](../../data-types.md)
[`null`](../../data-types.md) | Ссылка на аватар пользователя ||
|| **gender**
[`string`](../../data-types.md) | Пол пользователя: `M` или `F` ||
|| **birthday**
[`string`](../../data-types.md)
[`boolean`](../../data-types.md) | День рождения в формате `DD-MM` или `false` ||
|| **extranet**
[`boolean`](../../data-types.md) | Признак экстранет-пользователя ||
|| **network**
[`boolean`](../../data-types.md) | Признак пользователя Bitrix24 Network ||
|| **bot**
[`boolean`](../../data-types.md) | Признак пользователя-бота ||
|| **connector**
[`boolean`](../../data-types.md) | Признак пользователя-коннектора открытых линий ||
|| **external_auth_id**
[`string`](../../data-types.md) | Идентификатор внешней авторизации. Если он не задан — `default` ||
|| **status**
[`string`](../../data-types.md)
[`null`](../../data-types.md) | Сохраненный статус пользователя, например `online` или `dnd`. Если пользователь ни разу не менял статус, приходит `null`. Другие методы чатов в этом поле всегда возвращают `online` ||
|| **idle**
[`string`](../../data-types.md)
[`boolean`](../../data-types.md) | Время перехода в статус «Отошел» в формате ISO 8601 (RFC3339) или `false` ||
|| **last_activity_date**
[`string`](../../data-types.md)
[`boolean`](../../data-types.md) | Время последней активности в мобильном приложении в формате ISO 8601 (RFC3339) или `false`. В этом методе значения `last_activity_date` и `mobile_last_date` переставлены: общее время последней активности приходит в `mobile_last_date` ||
|| **mobile_last_date**
[`string`](../../data-types.md)
[`boolean`](../../data-types.md) | Время последней активности пользователя в Битрикс24 в формате ISO 8601 (RFC3339) или `false`. То же значение метод [im.user.get](../users/im-user-get.md) возвращает в `last_activity_date` ||
|| **departments**
[`array`](../../data-types.md) | Массив идентификаторов подразделений ||
|| **absent**
[`string`](../../data-types.md)
[`boolean`](../../data-types.md) | Дата окончания отсутствия в формате ISO 8601 (RFC3339) или `false` ||
|| **phones**
[`object`](../../data-types.md) | Телефоны пользователя [(подробное описание)](#phones). В объект попадают только заполненные телефоны. Если не заполнен ни один, поля `phones` в ответе нет ||
|#

#### Объект phones {#phones}

#|
|| **Название**
`тип` | **Описание** ||
|| **work_phone**
[`string`](../../data-types.md) | Рабочий телефон ||
|| **personal_mobile**
[`string`](../../data-types.md) | Мобильный телефон ||
|| **personal_phone**
[`string`](../../data-types.md) | Личный телефон ||
|| **inner_phone**
[`string`](../../data-types.md) | Внутренний телефон ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "FIND_SHORT",
    "error_description": "Too short a search phrase."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `FIND_SHORT` | Too short a search phrase. | Параметр `FIND` не передан или фраза короче двух символов ||
|#

{% include [Системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-search-chat-list.md)
- [{#T}](./im-search-department-list.md)
- [{#T}](./im-search-last-add.md)
- [{#T}](./im-search-last-get.md)
- [{#T}](./im-search-last-delete.md)
- [{#T}](./index.md)
