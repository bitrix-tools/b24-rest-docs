# Найти подразделения im.search.department.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.search.department.list` выполняет поиск подразделений по полному названию.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **FIND***
[`string`](../../data-types.md) | Поисковая фраза для поиска по началу слов в полном названии подразделения (поле [full_name](../departments/im-department-get.md#department)).

Если параметр не передать, метод вернет ошибку `FIND_SHORT`. Пустая или очень короткая фраза ошибки не вызывает: фильтр отключается и метод отдает весь список подразделений ||
|| **USER_DATA**
[`string`](../../data-types.md) | Возвращать данные руководителя подразделения в поле [manager_user_data](#manager_user_data).

Доступные значения:
- `Y` — да
- `N` — нет

Значение по умолчанию — `N` ||
|| **OFFSET**
[`integer`](../../data-types.md) | Смещение выборки подразделений. По умолчанию `0` ||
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
      -d '{"FIND":"Отдел","USER_DATA":"Y","OFFSET":0,"LIMIT":10}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.search.department.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"FIND":"Отдел","USER_DATA":"Y","OFFSET":0,"LIMIT":10,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.search.department.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ManagerUserData = {
      id: number
      active: boolean
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      color: string
      avatar: string
      avatar_hr: string
      gender: 'M' | 'F'
      birthday: string
      extranet: boolean
      network: boolean
      bot: boolean
      connector: boolean
      external_auth_id: string
      internal_account: boolean
      intranet_user: boolean
      status: string
      idle: boolean
      last_activity_date: ISODate | false
      mobile_last_date: ISODate | false
      desktop_last_date: ISODate | false
      absent: ISODate | false
      departments: number[]
      phones: { work_phone?: string; personal_mobile?: string; personal_phone?: string; inner_phone?: string } | false
      bot_data: Record<string, unknown> | null
      type: string
      website: string
      email: string
    }

    // Shape of each department item returned in result[]
    type DepartmentItem = {
      id: number
      name: string
      full_name: string
      manager_user_id: number
      manager_user_data?: ManagerUserData
    }

    try {
      // im.search.department.list returns one page (max 50 records). For the next page call it
      // again with OFFSET increased by LIMIT while OFFSET is less than total.
      const response = await $b24.actions.v2.call.make<DepartmentItem[]>({
        method: 'im.search.department.list',
        params: {
          FIND: 'Отдел',
          USER_DATA: 'Y',
          OFFSET: 0,
          LIMIT: 10,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Found departments:', result.length, result)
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
      async function searchDepartmentList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // im.search.department.list returns one page (max 50 records). For the next page call it
          // again with OFFSET increased by LIMIT while OFFSET is less than total.
          const response = await $b24.actions.v2.call.make({
            method: 'im.search.department.list',
            params: {
              FIND: 'Отдел',
              USER_DATA: 'Y',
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

          const result = response.getData().result
          console.info('Found departments:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', searchDepartmentList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.search.department.list(
            find="Отдел",
            user_data=True,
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
            'im.search.department.list',
            [
                'FIND' => 'Отдел',
                'USER_DATA' => 'Y',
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
        'im.search.department.list',
        {
            FIND: 'Отдел',
            USER_DATA: 'Y',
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
        'im.search.department.list',
        [
            'FIND' => 'Отдел',
            'USER_DATA' => 'Y',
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
    res, err := client.Core().Call(ctx, "im.search.department.list", b24.Params{
    	"FIND":      "Отдел",
    	"USER_DATA": "Y",
    	"OFFSET":    0,
    	"LIMIT":     10,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.search.department.list: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"FIND": "Отдел", "USER_DATA": "Y", "OFFSET": 0, "LIMIT": 10});
    let page = client.call("im.search.department.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "id": 9,
            "name": "Отдел маркетинга и рекламы",
            "full_name": "Отдел маркетинга и рекламы / Моя компания",
            "manager_user_id": 3,
            "manager_user_data": {
                "id": 3,
                "active": true,
                "name": "Елена Иванова",
                "first_name": "Елена",
                "last_name": "Иванова",
                "work_position": "",
                "color": "#1eb4aa",
                "avatar": "https://example.bitrix24.ru/upload/main/avatar.png",
                "avatar_hr": "https://example.bitrix24.ru/upload/main/avatar.png",
                "gender": "F",
                "birthday": "06-04",
                "extranet": false,
                "network": false,
                "bot": false,
                "connector": false,
                "external_auth_id": "socservices",
                "internal_account": true,
                "intranet_user": true,
                "status": "online",
                "idle": false,
                "last_activity_date": "2026-03-04T22:08:29+03:00",
                "mobile_last_date": false,
                "desktop_last_date": false,
                "absent": false,
                "departments": [1],
                "phones": {
                    "work_phone": "7495111111",
                    "inner_phone": "222"
                },
                "bot_data": null,
                "type": "user",
                "website": "example.ru",
                "email": "user@example.ru"
            }
        }
    ],
    "total": 1,
    "time": {
        "start": 1772651443,
        "finish": 1772651443.378436,
        "duration": 0.3784360885620117,
        "processing": 0,
        "date_start": "2026-03-04T22:10:43+03:00",
        "date_finish": "2026-03-04T22:10:43+03:00",
        "operating_reset_at": 1772652043,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Список найденных подразделений.

Структура объекта подразделения подробно описана [ниже](#department-object) ||
|| **total**
[`integer`](../../data-types.md) | Общее количество найденных подразделений ||
|| **next**
[`integer`](../../data-types.md) | Поле возвращается, если есть следующая страница. В этом методе `next` считается без учета `OFFSET` и верен только на первой странице. Смещение следующей страницы вычисляйте сами: `OFFSET` + `LIMIT` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект department {#department-object}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор подразделения ||
|| **name**
[`string`](../../data-types.md) | Короткое название подразделения ||
|| **full_name**
[`string`](../../data-types.md) | Полное название подразделения ||
|| **manager_user_id**
[`integer`](../../data-types.md) | Идентификатор руководителя подразделения. Если руководителя нет — `0` ||
|| **manager_user_data**
[`object`](../../data-types.md) | Данные руководителя подразделения [(подробное описание)](#manager_user_data). Возвращается только при `USER_DATA = 'Y'`.

Если у подразделения нет руководителя, `manager_user_id` равен `0`, а в `manager_user_data` приходят данные текущего пользователя — проверяйте `manager_user_id` ||
|#

#### Объект manager_user_data {#manager_user_data}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **active**
[`boolean`](../../data-types.md) | Признак активности пользователя ||
|| **name**
[`string`](../../data-types.md) | Имя и фамилия пользователя ||
|| **first_name**
[`string`](../../data-types.md) | Имя пользователя ||
|| **last_name**
[`string`](../../data-types.md) | Фамилия пользователя ||
|| **work_position**
[`string`](../../data-types.md) | Должность пользователя или `null`, если должность не указана ||
|| **color**
[`string`](../../data-types.md) | Цвет пользователя в формате hex ||
|| **avatar**
[`string`](../../data-types.md) | Ссылка на аватар ||
|| **avatar_hr**
[`string`](../../data-types.md) | Ссылка на аватар высокого разрешения ||
|| **gender**
[`string`](../../data-types.md) | Пол пользователя. Возможные значения:
- `F` — женский
- `M` — мужской или не указан ||
|| **birthday**
[`string`](../../data-types.md) | День рождения в формате `DD-MM` или пустая строка ||
|| **extranet**
[`boolean`](../../data-types.md) | Признак внешнего пользователя ||
|| **network**
[`boolean`](../../data-types.md) | Признак пользователя Битрикс24 Network ||
|| **bot**
[`boolean`](../../data-types.md) | Признак бота ||
|| **connector**
[`boolean`](../../data-types.md) | Признак пользователя открытых линий ||
|| **external_auth_id**
[`string`](../../data-types.md) | Код внешней авторизации ||
|| **internal_account**
[`boolean`](../../data-types.md) | Признак обычной учетной записи Битрикс24. `false` — у служебных пользователей: чат-ботов, пользователей открытых линий, гостей ||
|| **intranet_user**
[`boolean`](../../data-types.md) | Признак пользователя из структуры компании. `true`, если пользователь состоит в подразделении. Чат-бот, добавленный в подразделение, тоже получает `true` ||
|| **status**
[`string`](../../data-types.md) | Всегда `online`. Настоящий статус текущего пользователя возвращает метод [im.user.status.get](../users/im-user-status-get.md) ||
|| **idle**
[`boolean`](../../data-types.md) | Всегда `false` ||
|| **last_activity_date**
[`datetime`](../../data-types.md) | Дата последней активности пользователя или `false`, если пользователь ни разу не входил в Битрикс24. У чат-ботов — `false` ||
|| **mobile_last_date**
[`datetime`](../../data-types.md) | Дата последней активности в мобильном приложении или `false` ||
|| **desktop_last_date**
[`datetime`](../../data-types.md) | Дата последней активности в десктопном приложении или `false` ||
|| **absent**
[`datetime`](../../data-types.md) | Дата окончания отсутствия пользователя или `false` ||
|| **departments**
[`array`](../../data-types.md) | Массив идентификаторов подразделений ||
|| **phones**
[`object`](../../data-types.md) | Телефоны пользователя [(подробное описание)](#phones). В объект попадают только заполненные телефоны. Если не заполнен ни один — `false` ||
|| **bot_data**
[`object`](../../data-types.md) | Данные чат-бота: код, тип и настройки. У пользователя, который не является чат-ботом, — `null` ||
|| **type**
[`string`](../../data-types.md) | Тип пользователя. Возможные значения:
- `user` — сотрудник или пользователь открытых линий
- `bot` — чат-бот
- `extranet` — экстранет-пользователь
- `collaber` — участник коллабы
- `guest` — гость ||
|| **website**
[`string`](../../data-types.md) | Сайт пользователя ||
|| **email**
[`string`](../../data-types.md) | Email пользователя ||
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
|| `400` | `FIND_SHORT` | Too short a search phrase. | Не передан параметр `FIND` ||
|#

{% include [Системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-search-chat-list.md)
- [{#T}](./im-search-user-list.md)
- [{#T}](./im-search-last-add.md)
- [{#T}](./im-search-last-get.md)
- [{#T}](./im-search-last-delete.md)
- [{#T}](./index.md)
