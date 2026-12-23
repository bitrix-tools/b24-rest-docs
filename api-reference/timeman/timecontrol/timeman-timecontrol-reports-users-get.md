# Получить список пользователей подразделения timeman.timecontrol.reports.users.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь. Что вернет метод, зависит от роли:
> - администратор — сотрудников любого подразделения
> - руководитель — сотрудников любого своего подразделения или вложенного в него
> - сотрудник без подчиненных — только себя, [подробнее о доступе](../index.md#access)

Метод `timeman.timecontrol.reports.users.get` возвращает сотрудников подразделения для отчетов контроля времени. Отчет сотрудника из списка может быть недоступен: права на отчет проверяет метод [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md).

## Параметры метода

#|
|| **Название**
`тип` | **Описание** ||
|| **DEPARTMENT_ID**
[`integer`](../../data-types.md) | Идентификатор подразделения. Метод вернет только активных сотрудников этого подразделения, без вложенных.

Подразделения, доступные текущему пользователю, возвращает метод [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) в поле `departments`. Идентификаторы всех подразделений возвращает метод [department.get](../../departments/department-get.md).

Если параметр не передать, администратор получит только себя ||
|#

{% note info "" %}

Метод не возвращает ошибку доступа. Если руководитель не передаст `DEPARTMENT_ID` или передаст не свое и не вложенное в свое подразделение, метод вернет пустой массив `[]`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DEPARTMENT_ID":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.reports.users.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DEPARTMENT_ID":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.reports.users.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each UserItem returned in result[]
    type UserItem = {
      id: number
      active?: boolean
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      avatar: string | null
      personal_gender: string
      last_activity_date: ISODate | null
    }

    try {
      const response = await $b24.actions.v2.call.make<UserItem[]>({
        method: 'timeman.timecontrol.reports.users.get',
        params: {
          DEPARTMENT_ID: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Users count:', result.length, 'First user:', result[0])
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
      async function getDepartmentUsers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.reports.users.get',
            params: {
              DEPARTMENT_ID: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Users count:', result.length, 'First user:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDepartmentUsers)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.reports.users.get(
            department_id=15,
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
                'timeman.timecontrol.reports.users.get',
                [
                    'DEPARTMENT_ID' => 15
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
        echo 'Error getting time control reports: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.timecontrol.reports.users.get',
        {
            'DEPARTMENT_ID': 15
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
        'timeman.timecontrol.reports.users.get',
        [
            'DEPARTMENT_ID' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "timeman.timecontrol.reports.users.get", b24.Params{
    	"DEPARTMENT_ID": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.reports.users.get: %w", err)
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	FirstName    string `json:"first_name"`
    	LastName     string `json:"last_name"`
    	WorkPosition string `json:"work_position"`
    	Avatar       string `json:"avatar"`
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
    let params = json!({"DEPARTMENT_ID": 15});
    let result: Value = client.call_json("timeman.timecontrol.reports.users.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": [
        {
            "id": 3,
            "name": "Мария Ившина",
            "first_name": "Мария",
            "last_name": "Ившина",
            "work_position": "IT-специалист",
            "avatar": "https://example.bitrix24.ru/upload/resize_cache/45749/7acf4ca766af5d8/main/c89/c89c6b73470635c/photo.png",
            "personal_gender": "F",
            "last_activity_date": "2025-05-29T16:41:00+03:00"
        },
        {
            "id": 17,
            "name": "Олег Петров",
            "first_name": "Олег",
            "last_name": "Петров",
            "work_position": null,
            "avatar": null,
            "personal_gender": "M",
            "last_activity_date": null
        }
    ],
    "time": {
        "start": 1748526089.625516,
        "finish": 1748526089.656787,
        "duration": 0.03127098083496094,
        "processing": 0.008746147155761719,
        "date_start": "2025-05-29T16:41:29+03:00",
        "date_finish": "2025-05-29T16:41:29+03:00",
        "operating_reset_at": 1748526689,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../data-types.md) | Список сотрудников [(подробное описание)](#result). Если активных сотрудников нет, придет пустой массив `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент массива result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **active**
[`boolean`](../../data-types.md) | Активен ли пользователь.

Поле приходит, только когда метод возвращает одного текущего пользователя, например администратору без `DEPARTMENT_ID`. В списке сотрудников подразделения поля нет, даже если текущий пользователь в него входит ||
|| **name**
[`string`](../../data-types.md) | Полное имя в формате из настроек Битрикс24, например `Мария Ившина` ||
|| **first_name**
[`string`](../../data-types.md) | Имя пользователя ||
|| **last_name**
[`string`](../../data-types.md) | Фамилия пользователя ||
|| **work_position**
[`string`](../../data-types.md) | Должность. Если должность не указана, придет `null` или пустая строка ||
|| **avatar**
[`string`](../../data-types.md) | URL аватара пользователя. Если аватара нет, придет `null` ||
|| **personal_gender**
[`string`](../../data-types.md) | Пол пользователя. Возможные значения:

- `M` — мужской
- `F` — женский или не указан ||
|| **last_activity_date**
[`datetime`](../../data-types.md) | Дата и время последнего действия пользователя в Битрикс24. Если данных об активности нет, придет `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "TIMEMAN_TOOL_DISABLED",
    "error_description": "Учет рабочего времени отключен."
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `TIMEMAN_TOOL_DISABLED` | Учет рабочего времени отключен. | Инструмент «Учет рабочего времени» выключен в Битрикс24 ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./timeman-timecontrol-reports-settings-get.md)
- [{#T}](./timeman-timecontrol-reports-get.md)
- [{#T}](./timeman-timecontrol-report-add.md)
