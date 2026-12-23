# Передать значения полей HCM Link humanresources.hcmlink.field.value.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор

Метод `humanresources.hcmlink.field.value.set` передает значения полей системы кадрового учета для сотрудников.

Метод работает только в контексте авторизации [приложения](../../../settings/app-installation/index.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **company***
[`string`](../../data-types.md) | Код компании в системе кадрового учета или идентификатор компании CRM.

Код компании можно получить методом [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md).

Идентификатор компании CRM можно получить методом [crm.item.list](../../crm/universal/crm-item-list.md) с параметром `entityTypeId = 4` и фильтром `isMyCompany = Y`. Если передан `job`, компания может быть определена по заданию ||
|| **data***
[`array`](../../data-types.md) | Список значений полей [(подробное описание)](#data) ||
|| **job**
[`object`](../../data-types.md) | Данные для обновления задания синхронизации [(подробное описание)](#job).

Передавайте параметр, если метод выполняется в ответ на событие `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkPinRequested` или `OnHumanResourcesHcmLinkSalaryVacationRequested`. Идентификатор задания приходит в событии в поле `jobId`.

Для задания на расчетный листок или остатки отпусков сохраняется первый ответ: повторный вызов с тем же заданием его не заменяет ||
|#

### Элемент массива data {#data}

#|
|| **Название**
`тип` | **Описание** ||
|| **field***
[`string`](../../data-types.md) | Код поля в системе кадрового учета.

Получить код можно из `fields[].field` в ответе метода [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md) ||
|| **employee***
[`string`](../../data-types.md) | Код сотрудника в системе кадрового учета.

Получить код можно из `employees[].employee` в ответе метода [humanresources.hcmlink.employee.list](./humanresources-hcmlink-employee-list.md) ||
|| **value***
[`string`](../../data-types.md) | Значение поля ||
|#

### Параметр job {#job}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор задания синхронизации.

Приходит в событиях `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkPinRequested` или `OnHumanResourcesHcmLinkSalaryVacationRequested` в поле `jobId` ||
|| **fields***
[`object`](../../data-types.md) | Новые данные задания синхронизации [(подробное описание)](#job-fields) ||
|#

### Параметр job.fields {#job-fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **status***
[`string`](../../data-types.md) | Новый статус задания.

Возможные значения:

- `IN_PROGRESS` — выполняется
- `DONE` — выполнено
- `CANCELED` — отменено ||
|| **total**
[`integer`](../../data-types.md) | Общее количество элементов в задании ||
|| **sent**
[`integer`](../../data-types.md) | Количество обработанных элементов ||
|| **data**
[`object`](../../data-types.md) | Дополнительные данные задания ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"company":"hr-company-001","data":[{"field":"personal_number","employee":"employee-001","value":"TN-1001"}],"job":{"id":101,"fields":{"status":"DONE","total":1,"sent":1}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.field.value.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.field.value.set',
        params: {
          company: 'hr-company-001',
          data: [
            {
              field: 'personal_number',
              employee: 'employee-001',
              value: 'TN-1001',
            },
          ],
          job: {
            id: 101,
            fields: {
              status: 'DONE',
              total: 1,
              sent: 1,
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function setHcmLinkFieldValues() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.field.value.set',
            params: {
              company: 'hr-company-001',
              data: [
                {
                  field: 'personal_number',
                  employee: 'employee-001',
                  value: 'TN-1001'
                }
              ],
              job: {
                id: 101,
                fields: {
                  status: 'DONE',
                  total: 1,
                  sent: 1
                }
              }
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result)
        } catch (error) {
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setHcmLinkFieldValues)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.field.value.set(
            company="hr-company-001",
            data=[
                {
                    "field": "personal_number",
                    "employee": "employee-001",
                    "value": "TN-1001",
                },
            ],
            job={
                "id": 101,
                "fields": {
                    "status": "DONE",
                    "total": 1,
                    "sent": 1,
                },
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
                'humanresources.hcmlink.field.value.set',
                [
                    'company' => 'hr-company-001',
                    'data' => [
                        [
                            'field' => 'personal_number',
                            'employee' => 'employee-001',
                            'value' => 'TN-1001',
                        ],
                    ],
                    'job' => [
                        'id' => 101,
                        'fields' => [
                            'status' => 'DONE',
                            'total' => 1,
                            'sent' => 1,
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting field values: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.field.value.set',
        {
            company: 'hr-company-001',
            data: [{ field: 'personal_number', employee: 'employee-001', value: 'TN-1001' }],
            job: { id: 101, fields: { status: 'DONE', total: 1, sent: 1 } }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.hcmlink.field.value.set',
        [
            'company' => 'hr-company-001',
            'data' => [
                [
                    'field' => 'personal_number',
                    'employee' => 'employee-001',
                    'value' => 'TN-1001',
                ],
            ],
            'job' => [
                'id' => 101,
                'fields' => [
                    'status' => 'DONE',
                    'total' => 1,
                    'sent' => 1,
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.field.value.set", b24.Params{
    	"company": "hr-company-001",
    	"data": []b24.Params{
    		{
    			"field":    "personal_number",
    			"employee": "employee-001",
    			"value":    "TN-1001",
    		},
    	},
    	"job": b24.Params{
    		"id": 101,
    		"fields": b24.Params{
    			"status": "DONE",
    			"total":  1,
    			"sent":   1,
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.hcmlink.field.value.set: %w", err)
    }

    var result struct {
    	Status string   `json:"status"`
    	Errors []string `json:"errors"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Status, result.Errors)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "company": "hr-company-001",
        "data": [
            {
                "field": "personal_number",
                "employee": "employee-001",
                "value": "TN-1001"
            }
        ],
        "job": {
            "id": 101,
            "fields": {"status": "DONE", "total": 1, "sent": 1}
        }
    });
    let result: Value = client.call_json("humanresources.hcmlink.field.value.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "status": "ok",
        "errors": []
    },
    "time": {
        "start": 1739860000.123,
        "finish": 1739860000.456,
        "duration": 0.333,
        "processing": 0.111,
        "date_start": "2026-08-06T19:51:02+03:00",
        "date_finish": "2026-08-06T19:51:02+03:00"
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Результат обработки значений полей [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **status**
[`string`](../../data-types.md) | Статус обработки.

Возможные значения:

- `ok` — значения обработаны без ошибок
- `error` — при обработке возникли ошибки ||
|| **errors**
[`array`](../../data-types.md) | Массив строк с текстами ошибок. Если ошибок нет — пустой массив `[]`.

Ошибка элемента содержит его номер в массиве `data` с нуля, например `Item #0 employee 'employee-001' not found for company '3'`. Элемент с ошибкой пропускается, остальные сохраняются. Возможные тексты — в таблице [Возможные коды ошибок](#error-codes) ||
|#

## Обработка ошибок

HTTP-статус: **200**, **403**

```json
{
    "result": {
        "status": "error",
        "errors": [
            "Item #0 employee 'employee-001' not found for company '3'"
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок {#error-codes}

Ошибки обработки значений метод возвращает с HTTP-статусом 200 в массиве `result.errors` и статусом `result.status` = `error`. Кода у таких ошибок нет. В текстах `#N` — номер элемента в массиве `data` с нуля, в кавычках — переданный код или внутренний идентификатор.

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `200` | Пустое значение | Parameter 'data' must be a non empty array | Параметр `data` не передан, пустой или не массив. Текст ошибки заканчивается пробелом ||
|| `200` | Пустое значение | Item #N field '...' not found for company '...' | У компании нет поля с кодом `field`. В тексте указан внутренний `id` компании HCM Link. Элемент пропущен ||
|| `200` | Пустое значение | Item #N employee '...' not found for company '...' | В компании нет сотрудника с кодом `employee`. Элемент пропущен ||
|| `200` | Пустое значение | Item #N does not match PIN request job '...' | Для задания на ПИН-код передан не запрошенный сотрудник или поле, отличное от поля ПИН-кода. Элемент пропущен ||
|| `200` | Пустое значение | Item #N does not match salary/vacation request job '...' | Для задания на расчетный листок или остатки отпусков передан не запрошенный сотрудник или поле. Элемент пропущен ||
|| `200` | Пустое значение | Item #N PIN for job '...' is invalid or expired | Для задания на ПИН-код передано пустое значение или срок действия ПИН-кода уже истек. Элемент пропущен ||
|| `200` | Пустое значение | Job '...' result is incomplete | Для задания на ПИН-код, расчетный листок или остатки отпусков передан статус `DONE`, но в ответе нет всех запрошенных значений. Статус задания не меняется ||
|| `200` | Пустое значение | Job not found | Задание с идентификатором `job.id` не найдено. Значения не сохраняются ||
|| `200` | Пустое значение | Company not found | Компания не найдена ни по коду, ни по идентификатору компании CRM, ни по заданию. Значения не сохраняются ||
|| `200` | Пустое значение | Job does not belong to the specified company | Задание `job.id` относится к другой компании, чем `company`. Значения не сохраняются ||
|| `200` | Пустое значение | Payroll job is no longer active | Задание на ПИН-код, расчетный листок или остатки отпусков уже не активно: оно отменено или истекло. Эту же ошибку метод вернет, если для завершенного задания на расчетный листок или остатки отпусков передан статус `CANCELED`. Значения не сохраняются ||
|| `200` | Пустое значение | Job '...' result exceeds the storage limit | Расчетный листок не помещается в хранилище задания даже после сжатия. Значения не сохраняются ||
|| `200` | Пустое значение | Payroll job has no current mapping | Сотрудник из задания на ПИН-код, расчетный листок или остатки отпусков больше не сопоставлен с пользователем. Значения не сохраняются ||
|| `200` | `0` | Operation failed | Не удалось обновить задание из параметра `job`, например передан недопустимый `job.fields.status`. Ошибка приходит внутри `result`: `{"result": {"error": 0, "error_description": "Operation failed"}}` ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | Пользователь, от имени которого работает приложение, не администратор ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | Метод вызван не из приложения с OAuth-авторизацией, например через вебхук ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-employee-list.md)
- [{#T}](./humanresources-hcmlink-job-update.md)
- [{#T}](./humanresources-hcmlink-job-status-get.md)
