# Получить информацию о подразделении im.department.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой интранет-пользователь, кроме ботов

Метод `im.department.get` получает данные о подразделениях по их идентификаторам `ID`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`array`](../../data-types.md) | Массив идентификаторов подразделений. Можно передать строку с JSON-массивом идентификаторов. Метод возвращает не больше 50 подразделений: если передать больше, остальные не попадут в ответ без ошибки — разбейте список на части.

Получить идентификатор подразделения можно методом [получения списка подразделений](../../departments/department-get.md) или методом [поиска подразделений по названию](../search/im-search-department-list.md) ||
|| **USER_DATA**
[`string`](../../data-types.md) | Возвращать данные руководителя подразделения.

Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию: `N` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID":[3,7],"USER_DATA":"Y"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.department.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID":[3,7],"USER_DATA":"Y","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.department.get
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
      gender: string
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

    // Shape of each department returned in result[]
    type DepartmentInfo = {
      id: number
      name: string
      full_name: string
      manager_user_id: number
      manager_user_data?: ManagerUserData
    }

    try {
      const response = await $b24.actions.v2.call.make<DepartmentInfo[]>({
        method: 'im.department.get',
        params: {
          ID: [3, 7],
          USER_DATA: 'Y',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Departments fetched:', result.length, result.map(d => d.name))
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
      async function getDepartments() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.department.get',
            params: {
              ID: [3, 7],
              USER_DATA: 'Y',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Departments fetched:', result.length, result.map(d => d.name))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDepartments)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.department.get(
            bitrix_id=[
                3,
                7,
            ],
            user_data=True,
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
                'im.department.get',
                [
                    'ID' => [3, 7],
                    'USER_DATA' => 'Y',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.department.get',
        {
            ID: [3, 7],
            USER_DATA: 'Y'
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
        'im.department.get',
        [
            'ID' => [3, 7],
            'USER_DATA' => 'Y',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "im.department.get", b24.Params{
    	"ID":        []int{3, 7},
    	"USER_DATA": "Y",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.department.get: %w", err)
    }

    var items []struct {
    	ID            b24.ID `json:"id"`
    	Name          string `json:"name"`
    	FullName      string `json:"full_name"`
    	ManagerUserID int    `json:"manager_user_id"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": [3, 7], "USER_DATA": "Y"});
    let result: Value = client.call_json("im.department.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

- При `USER_DATA = 'N'`:

    ```json
    {
        "result": [
            {
                "id": 7,
                "name": "Отдел разработки",
                "full_name": "Отдел разработки / mysite.ru",
                "manager_user_id": 103
            },
            {
                "id": 3,
                "name": "Финансовый отдел",
                "full_name": "Финансовый отдел / mysite.ru",
                "manager_user_id": 13
            }
        ],
        "time": {
            "start": 1772527966,
            "finish": 1772527966.081649,
            "duration": 0.0816490650177002,
            "processing": 0,
            "date_start": "2026-03-03T11:52:46+03:00",
            "date_finish": "2026-03-03T11:52:46+03:00",
            "operating_reset_at": 1772528566,
            "operating": 0
        }
    }
    ```

- При `USER_DATA = 'Y'`:

    ```json
    {
        "result": [
            {
                "id": 7,
                "name": "Отдел разработки",
                "full_name": "Отдел разработки / mysite.ru",
                "manager_user_id": 103,
                "manager_user_data": {
                    "id": 103,
                    "active": true,
                    "name": "Анна Петрова",
                    "first_name": "Анна",
                    "last_name": "Петрова",
                    "work_position": "Руководитель отдела разработки",
                    "color": "#4ba984",
                    "avatar": "https://mysite.ru/upload/avatars/anna-petrova.jpg",
                    "avatar_hr": "https://mysite.ru/upload/avatars/anna-petrova.jpg",
                    "gender": "F",
                    "birthday": "",
                    "extranet": false,
                    "network": false,
                    "bot": false,
                    "connector": false,
                    "external_auth_id": "socservices",
                    "internal_account": true,
                    "intranet_user": true,
                    "status": "online",
                    "idle": false,
                    "last_activity_date": "2025-11-06T16:59:28+03:00",
                    "mobile_last_date": false,
                    "desktop_last_date": false,
                    "absent": false,
                    "departments": [
                        1,
                        7
                    ],
                    "phones": false,
                    "bot_data": null,
                    "type": "user",
                    "website": "",
                    "email": "anna.petrova@mysite.ru"
                }
            },
            {
                "id": 3,
                "name": "Финансовый отдел",
                "full_name": "Финансовый отдел / mysite.ru",
                "manager_user_id": 13,
                "manager_user_data": {
                    "id": 13,
                    "active": true,
                    "name": "Иван Иванов",
                    "first_name": "Иван",
                    "last_name": "Иванов",
                    "work_position": "Главный бухгалтер",
                    "color": "#728f7a",
                    "avatar": "https://mysite.ru/upload/avatars/ivan-ivanov.jpg",
                    "avatar_hr": "https://mysite.ru/upload/avatars/ivan-ivanov.jpg",
                    "gender": "M",
                    "birthday": "10-09",
                    "extranet": false,
                    "network": false,
                    "bot": false,
                    "connector": false,
                    "external_auth_id": "socservices",
                    "internal_account": true,
                    "intranet_user": true,
                    "status": "online",
                    "idle": false,
                    "last_activity_date": "2024-02-19T00:40:41+03:00",
                    "mobile_last_date": false,
                    "desktop_last_date": false,
                    "absent": false,
                    "departments": [
                        9,
                        3
                    ],
                    "phones": {
                        "personal_mobile": "71234567890",
                        "inner_phone": "55"
                    },
                    "bot_data": null,
                    "type": "user",
                    "website": "",
                    "email": "ivan.ivanov@mysite.ru"
                }
            }
        ],
        "time": {
            "start": 1772461967,
            "finish": 1772461967.997741,
            "duration": 0.9977409839630127,
            "processing": 0,
            "date_start": "2026-03-02T17:32:47+03:00",
            "date_finish": "2026-03-02T17:32:47+03:00",
            "operating_reset_at": 1772462567,
            "operating": 0
        }
    }
    ```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Список подразделений [(подробное описание)](#department).

При `USER_DATA = 'N'` содержит краткое описание подразделений, при `USER_DATA = 'Y'` дополнительно содержит объект с данными о руководителе подразделения.

Порядок подразделений в `result` не гарантирован и может не совпадать с порядком в `ID`. Сопоставляйте их по полю `id` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект department {#department}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор подразделения ||
|| **name**
[`string`](../../data-types.md) | Название подразделения ||
|| **full_name**
[`string`](../../data-types.md) | Полное название подразделения в структуре компании ||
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
    "error": "INVALID_FORMAT",
    "error_description": "A wrong format for the ID field is passed"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `INVALID_FORMAT` | A wrong format for the ID field is passed | Не передан, передан неверно или пустым обязательный параметр `ID` ||
|| `403` | `ACCESS_ERROR` | Only intranet users have access to this method. | Метод недоступен для экстранет-пользователей и ботов ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-department-managers-get.md)
- [{#T}](./im-department-employees-get.md)
- [{#T}](./im-department-colleagues-list.md)
- [{#T}](./index.md)
