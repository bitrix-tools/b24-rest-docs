# Получить данные о списке пользователей im.user.list.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `im.user.list.get` возвращает данные о пользователях по списку идентификаторов — весь список за один вызов, без постраничной выборки.

Если текущий пользователь является экстранет-пользователем, метод вернет данные только по пользователям из его экстранет-групп. Идентификаторы пользователей вне этих групп будут пропущены без ошибки.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`array`](../../data-types.md)
[`string`](../../data-types.md) | Массив идентификаторов пользователей или JSON-строка с массивом. Значения приводятся к целому числу, неположительные метод пропускает, повторы убирает.

Получить идентификаторы пользователей можно методами [user.get](../../user/user-get.md), [user.search](../../user/user-search.md) или [im.chat.user.list](../chat-users/im-chat-user-list.md) ||
|| **AVATAR_HR**
[`string`](../../data-types.md) | Параметр для запроса поля `avatar_hr` с адресом аватара в высоком разрешении. Допустимые значения: `Y` или `N`, по умолчанию `N`.

На текущий момент поле `avatar_hr` возвращается всегда, независимо от значения параметра ||
|| **RESULT_TYPE**
[`string`](../../data-types.md) | Формат `result`. Значение `array` в любом регистре вернет обычный массив объектов пользователей, любое другое значение вернет объект с ключами-идентификаторами пользователей ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID":[4,5],"AVATAR_HR":"Y","RESULT_TYPE":"array"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.user.list.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ID":[4,5],"AVATAR_HR":"Y","RESULT_TYPE":"array","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.user.list.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each user returned in result[] (match the "response handling" section of the page)
    type ImUserInfo = {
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
      website: string
      email: string
      bot_data: object | null
      type: string
    }

    try {
      const response = await $b24.actions.v2.call.make<(ImUserInfo | null)[]>({
        method: 'im.user.list.get',
        params: {
          ID: [4, 5],
          AVATAR_HR: 'Y',
          RESULT_TYPE: 'array',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        // A user that does not exist comes as null
        console.info('Users:', result.length, result.map(u => u?.name ?? null))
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
      async function getImUserList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.user.list.get',
            params: {
              ID: [4, 5],
              AVATAR_HR: 'Y',
              RESULT_TYPE: 'array',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // A user that does not exist comes as null
          console.info('Users:', result.length, result.map(u => u?.name ?? null))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getImUserList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.user.list.get(
            bitrix_id=[
                4,
                5,
            ],
            avatar_hr=True,
            result_type="array",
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
            'im.user.list.get',
            [
                'ID' => [4, 5],
                'AVATAR_HR' => 'Y',
                'RESULT_TYPE' => 'array',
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
        'im.user.list.get',
        {
            ID: [4, 5],
            AVATAR_HR: 'Y',
            RESULT_TYPE: 'array',
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.user.list.get',
        [
            'ID' => [4, 5],
            'AVATAR_HR' => 'Y',
            'RESULT_TYPE' => 'array',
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
    res, err := client.Core().Call(ctx, "im.user.list.get", b24.Params{
    	"ID":          []int{4, 5},
    	"AVATAR_HR":   "Y",
    	"RESULT_TYPE": "array",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.user.list.get: %w", err)
    }

    // Несуществующий пользователь приходит как null — указатель станет nil
    var items []*struct {
    	ID           b24.ID `json:"id"`
    	Active       bool   `json:"active"`
    	Name         string `json:"name"`
    	FirstName    string `json:"first_name"`
    	LastName     string `json:"last_name"`
    	WorkPosition string `json:"work_position"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	if it == nil {
    		fmt.Println("пользователь не найден")
    		continue
    	}
    	fmt.Println(it.ID, it.Active)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": [4, 5], "AVATAR_HR": "Y", "RESULT_TYPE": "array"});
    let result: Value = client.call_json("im.user.list.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

- По умолчанию — объект, ключи которого — идентификаторы пользователей. Пример ответа на запрос с `ID` `[4, 9999999]`, где пользователя `9999999` нет:

    ```json
    {
        "result": {
            "4": {
                "id": 4,
                "active": true,
                "name": "Анна Соколова",
                "first_name": "Анна",
                "last_name": "Соколова",
                "work_position": "Аналитик",
                "color": "#df532d",
                "avatar": "https://example.bitrix24.ru/upload/main/avatar4.png",
                "avatar_hr": "https://example.bitrix24.ru/upload/main/avatar4_hr.png",
                "gender": "F",
                "birthday": "",
                "extranet": false,
                "network": false,
                "bot": false,
                "connector": false,
                "external_auth_id": "default",
                "internal_account": true,
                "intranet_user": true,
                "status": "online",
                "idle": false,
                "last_activity_date": "2026-03-02T09:30:00+03:00",
                "mobile_last_date": false,
                "desktop_last_date": false,
                "absent": false,
                "departments": [7, 5],
                "phones": {
                    "work_phone": "+71234567891",
                    "personal_mobile": "+71234567891",
                    "inner_phone": "22"
                },
                "website": "example.ru",
                "email": "anna.sokolova@example.ru",
                "bot_data": null,
                "type": "user"
            },
            "9999999": null
        },
        "time": {
            "start": 1772449081,
            "finish": 1772449081.887056,
            "duration": 0.8870561122894287,
            "processing": 0,
            "date_start": "2026-03-02T13:58:01+03:00",
            "date_finish": "2026-03-02T13:58:01+03:00",
            "operating_reset_at": 1772449681,
            "operating": 0
        }
    }
    ```

- При `RESULT_TYPE = 'array'` — массив объектов в том порядке, в каком идентификаторы впервые встречаются в `ID`. Пример ответа на запрос с `ID` `[4, 5]`:

    ```json
    {
        "result": [
            {
                "id": 4,
                "active": true,
                "name": "Анна Соколова",
                "first_name": "Анна",
                "last_name": "Соколова",
                "work_position": "Аналитик",
                "color": "#df532d",
                "avatar": "https://example.bitrix24.ru/upload/main/avatar4.png",
                "avatar_hr": "https://example.bitrix24.ru/upload/main/avatar4_hr.png",
                "gender": "F",
                "birthday": "",
                "extranet": false,
                "network": false,
                "bot": false,
                "connector": false,
                "external_auth_id": "default",
                "internal_account": true,
                "intranet_user": true,
                "status": "online",
                "idle": false,
                "last_activity_date": "2026-03-02T09:30:00+03:00",
                "mobile_last_date": false,
                "desktop_last_date": false,
                "absent": false,
                "departments": [7, 5],
                "phones": {
                    "work_phone": "+71234567891",
                    "personal_mobile": "+71234567891",
                    "inner_phone": "22"
                },
                "website": "example.ru",
                "email": "anna.sokolova@example.ru",
                "bot_data": null,
                "type": "user"
            },
            {
                "id": 5,
                "active": true,
                "name": "Иван Петров",
                "first_name": "Иван",
                "last_name": "Петров",
                "work_position": "Менеджер",
                "color": "#048bd0",
                "avatar": "https://example.bitrix24.ru/upload/main/avatar.png",
                "avatar_hr": "https://example.bitrix24.ru/upload/main/avatar_hr.png",
                "gender": "M",
                "birthday": "",
                "extranet": false,
                "network": false,
                "bot": false,
                "connector": false,
                "external_auth_id": "default",
                "internal_account": true,
                "intranet_user": true,
                "status": "online",
                "idle": false,
                "last_activity_date": "2026-03-02T09:30:00+03:00",
                "mobile_last_date": false,
                "desktop_last_date": false,
                "absent": false,
                "departments": [10],
                "phones": {
                    "work_phone": "+71234567890",
                    "personal_mobile": "+71234567890",
                    "inner_phone": "21"
                },
                "website": "example.ru",
                "email": "user@example.ru",
                "bot_data": null,
                "type": "user"
            }
        ],
        "time": {
            "start": 1772449081,
            "finish": 1772449081.887056,
            "duration": 0.8870561122894287,
            "processing": 0,
            "date_start": "2026-03-02T13:58:01+03:00",
            "date_finish": "2026-03-02T13:58:01+03:00",
            "operating_reset_at": 1772449681,
            "operating": 0
        }
    }
    ```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md)
[`array`](../../data-types.md) | Данные пользователей. По умолчанию возвращается объект с ключами-идентификаторами, при `RESULT_TYPE = 'array'` возвращается массив.

Если пользователя с переданным `ID` нет, вместо его данных придет `null`: в объекте — как значение его ключа, в массиве — отдельным элементом. Пользователей вне экстранет-групп текущего экстранет-пользователя в ответе нет: ни ключа, ни элемента `null`. Если в ответ не попал ни один пользователь, `result` — пустой массив `[]`.

Структура объекта пользователя подробно описана [ниже](#user-object) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект user {#user-object}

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
[`string`](../../data-types.md) | Всегда `online`. Настоящий статус текущего пользователя возвращает метод [im.user.status.get](./im-user-status-get.md) ||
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
    "error": "INVALID_FORMAT",
    "error_description": "A wrong format for the ID field is passed"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `INVALID_FORMAT` | A wrong format for the ID field is passed | Параметр `ID` не передан, передан в неверном формате или в нем нет ни одного положительного числа ||
|#

{% include [Системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./im-user-get.md)
- [{#T}](./im-user-status-set.md)
- [{#T}](./im-user-status-get.md)
- [{#T}](./im-user-status-idle-start.md) — для предыдущей версии чата
- [{#T}](./im-user-status-idle-end.md) — для предыдущей версии чата
