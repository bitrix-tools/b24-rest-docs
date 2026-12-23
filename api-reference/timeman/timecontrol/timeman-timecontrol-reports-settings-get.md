# Получить настройки отчетов timeman.timecontrol.reports.settings.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `timeman.timecontrol.reports.settings.get` возвращает настройки отчетов контроля времени для текущего пользователя: включен ли контроль времени, какие отчеты пользователю доступны и по каким подразделениям.

## Параметры метода

Без параметров.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.reports.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.reports.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimeControlReportsSettingsResult = {
      active: boolean
      user_id: number
      user_admin: boolean
      user_head: boolean
      departments: { id: string; name: string }[]
      minimum_idle_for_report: number
      report_view_type: 'none' | 'head' | 'full' | 'simple'
    }

    try {
      const response = await $b24.actions.v2.call.make<TimeControlReportsSettingsResult>({
        method: 'timeman.timecontrol.reports.settings.get',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(
          'active:', result.active,
          'user_id:', result.user_id,
          'report_view_type:', result.report_view_type,
          'departments:', result.departments
        )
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
      async function getTimeControlReportsSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.reports.settings.get',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(
            'active:', result.active,
            'user_id:', result.user_id,
            'report_view_type:', result.report_view_type,
            'departments:', result.departments
          )
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTimeControlReportsSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.reports.settings.get().response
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
                'timeman.timecontrol.reports.settings.get',
                []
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
        'timeman.timecontrol.reports.settings.get',
        {},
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
        'timeman.timecontrol.reports.settings.get',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "timeman.timecontrol.reports.settings.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.reports.settings.get: %w", err)
    }

    var item struct {
    	Active               bool   `json:"active"`
    	UserID               int    `json:"user_id"`
    	UserAdmin            bool   `json:"user_admin"`
    	UserHead             bool   `json:"user_head"`
    	MinimumIdleForReport int    `json:"minimum_idle_for_report"`
    	ReportViewType       string `json:"report_view_type"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Active, item.UserID)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let result: Value = client.call_json("timeman.timecontrol.reports.settings.get", &()).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "active": true,
        "user_id": 547,
        "user_admin": false,
        "user_head": true,
        "departments": [
            {
                "id": "9",
                "name": "Отдел маркетинга и рекламы"
            }
        ],
        "minimum_idle_for_report": 15,
        "report_view_type": "head"
    },
    "time": {
        "start": 1749211142.210397,
        "finish": 1749211142.280698,
        "duration": 0.07030105590820312,
        "processing": 0.03640604019165039,
        "date_start": "2025-06-06T14:59:02+03:00",
        "date_finish": "2025-06-06T14:59:02+03:00",
        "operating_reset_at": 1749211742,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Настройки отчетов текущего пользователя [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **active**
[`boolean`](../../data-types.md) | Включен ли контроль времени ||
|| **user_id**
[`integer`](../../data-types.md) | Идентификатор текущего пользователя ||
|| **user_admin**
[`boolean`](../../data-types.md) | Является ли пользователь администратором. В облачном Битрикс24 `true` получает и интегратор ||
|| **user_head**
[`boolean`](../../data-types.md) | Может ли пользователь смотреть отчеты как руководитель. Значение `true` получают руководитель подразделения и администратор, даже если администратор не руководит ни одним подразделением ||
|| **departments**
[`array`](../../data-types.md) | Подразделения, по которым пользователь смотрит отчеты как руководитель [(подробное описание)](#departments). Содержимое зависит от роли:

- администратор — все подразделения
- руководитель — подразделения, которыми он руководит, и вложенные в них
- остальные пользователи — пустой массив

Пустой массив не значит, что отчеты недоступны: какие отчеты доступны пользователю, показывает `report_view_type` ||
|| **minimum_idle_for_report**
[`integer`](../../data-types.md) | Минимальное время отсутствия в минутах, после которого Битрикс24 просит сотрудника указать причину ||
|| **report_view_type**
[`string`](../../data-types.md) | Какие отчеты доступны пользователю в методе [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md). Возможные значения:

- `head` — руководитель получает отчеты сотрудников своих подразделений, администратор — любых сотрудников. Если руководителю открыт и полный отчет, придет `head`, а не `full`, но запросить он сможет отчет любого сотрудника
- `full` — отчеты любого сотрудника: в настройках контроля времени пользователю открыт полный отчет
- `simple` — только собственный отчет: в настройках контроля времени пользователю открыт простой отчет
- `none` — отчеты недоступны

Если контроль времени выключен, вместо `full` и `simple` придет `none`. Руководитель и администратор получают `head` и при выключенном контроле ||
|#

#### Элемент массива departments {#departments}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../data-types.md) | Идентификатор подразделения, например `"9"`. Его можно передать в `DEPARTMENT_ID` метода [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md) без преобразования ||
|| **name**
[`string`](../../data-types.md) | Название подразделения ||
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
- [{#T}](./timeman-timecontrol-reports-users-get.md)
- [{#T}](./timeman-timecontrol-reports-get.md)
- [{#T}](./timeman-timecontrol-report-add.md)
