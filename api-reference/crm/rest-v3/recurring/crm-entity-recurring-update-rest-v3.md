# Изменить шаблон регулярного элемента v 3.0 crm.<тип>.recurring.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение элементов этого типа объекта CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.recurring.update` изменяет шаблон регулярного элемента: поля элемента, расписание, настройки новых элементов. Через `isActive` метод приостанавливает и возобновляет расписание. Тип объекта задает сегмент `<тип>` в имени метода.

Метод меняет только переданные поля:

- `schedule` заменяется целиком: передавайте все поля нужного вида расписания
- в `onCreate` каждая переданная настройка, например `closeDate`, заменяется целиком, остальные сохраняются
- `isActive: false` приостанавливает шаблон: `nextExecutionDate` становится `null`. `isActive: true` возобновляет его

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.recurring.update` ||
|| Счет | `crm.smartinvoice.recurring.update` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.recurring.update`, например `crm.smartprocess185.recurring.update` ||
|#

Методы есть только у смарт-процессов с настройкой `isRecurringEnabled: true`. Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.recurring.update`, а не `crm.smartInvoice.recurring.update`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор шаблона.

Идентификаторы шаблонов можно получить методом [crm.<тип>.recurring.list](./crm-entity-recurring-list-rest-v3.md) ||
|| **fields***
[`object`](../../../data-types.md) | Поля, которые нужно изменить. Принимает те же поля, что метод [crm.<тип>.recurring.add](./crm-entity-recurring-add-rest-v3.md#fields), все необязательные, и `isActive` со значениями `true` или `false` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.recurring.update`

{% endnote %}

Примеры приостанавливают шаблон регулярной сделки `10235`. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"fields":{"isActive":false}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"fields":{"isActive":false},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringUpdateResult>({
        method: 'crm.deal.recurring.update',
        params: {
          id: 10235,
          fields: {
            isActive: false,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Template updated:', result.result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function pauseRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.update',
            params: {
              id: 10235,
              fields: {
                isActive: false,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Template updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', pauseRecurringTemplate)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 10235,
                "fields": {
                    "isActive": False,
                },
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    except Exception as error:
        print(f"Непредвиденная ошибка: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.recurring.update',
                [
                    'id' => 10235,
                    'fields' => [
                        'isActive' => false,
                    ],
                ],
                ApiVersion::v3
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'crm.deal.recurring.update',
        {
            id: 10235,
            fields: {
                isActive: false,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.update',
        [
            'id' => 10235,
            'fields' => [
                'isActive' => false,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.recurring.update", b24.Params{
    	"id": 10235,
    	"fields": b24.Params{
    		"isActive": false,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.update: %w", err)
    }

    var result struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 10235, "fields": {"isActive": false}});
    let result: Value = client.call_json("crm.deal.recurring.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797332707.507221,
        "finish": 1797332707.636803,
        "duration": 0.12958192825317383,
        "processing": 0.07018113136291504,
        "date_start": "2026-12-15T14:05:07+03:00",
        "date_finish": "2026-12-15T14:05:07+03:00",
        "operating_reset_at": 1797333300,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.result**
[`boolean`](../../../data-types.md) | `true`, если шаблон изменен ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Новые значения и ближайшую дату создания возвращает метод [crm.<тип>.recurring.get](./crm-entity-recurring-get-rest-v3.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Email settings are available for Smart Invoice only.",
                "field": "onCreate.email"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Шаблон не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Проверьте `id`. Шаблона нет, это обычный элемент, а не шаблон, или у вас нет права на его изменение ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` шаблона ||
|| `schedule` | Schedule fields do not match the selected mode | Передайте в `schedule.mode` значение `repeat` или `once` и поля этого вида расписания ||
|| `schedule.end` | The end field does not match the selected schedule mode | Передайте расписание целиком, для `repeat` — вместе с `end` ||
|| `onCreate.categoryId` | The instance category is unavailable | Передайте воронку из метода [crm.<тип>.category.list](../categories/crm-entity-category-list-rest-v3.md) ||
|| `onCreate.email` | Email settings are available for Smart Invoice only | Не передавайте `email` в шаблоне сделки или смарт-процесса ||
|#

Остальные ошибки полей те же, что у метода [crm.<тип>.recurring.add](./crm-entity-recurring-add-rest-v3.md#validation).

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `RecurringTemplateEntityTypeDealDto` | Проверьте имена полей методом `crm.<тип>.recurring.field.list` ||
|#

#### Расписание восстанавливается

Код ошибки: `RECURRING_SCHEDULE_REPAIR_CONFLICT`, HTTP-статус **409**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Another request is restoring or has already restored the schedule. Reload the template before retrying | Получите шаблон заново методом [crm.<тип>.recurring.get](./crm-entity-recurring-get-rest-v3.md) и повторите запрос ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.recurring.Update` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.recurring.update` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-add-rest-v3.md)
- [{#T}](./crm-entity-recurring-expose-rest-v3.md)
