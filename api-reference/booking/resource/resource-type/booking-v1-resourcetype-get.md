# Получить тип ресурса booking.v1.resourceType.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.resourceType.get` возвращает информацию о типе ресурса по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор типа ресурса.

Можно получить в методах [booking.v1.resourceType.add](./booking-v1-resourcetype-add.md) и [booking.v1.resourceType.list](./booking-v1-resourcetype-list.md) ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resourceType.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resourceType.get
    ```

- JS (TS)

    ```ts
    // Сниппет — ES-модуль: для top-level await нужен type="module" или сборщик
    // $b24 — уже инициализированный экземпляр SDK, смотрите руководство по началу работы с SDK
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Структура данных в result — совпадает с разделом «Обработка ответа» этой страницы
    type ResourceTypeGetResult = {
      resourceType: {
        cancellationNotificationDelay: number | null,
        code: string | null,
        confirmationCounterDelay: number | null,
        confirmationNotificationDelay: number | null,
        confirmationNotificationRepetitions: number | null,
        confirmationNotificationRepetitionsInterval: number | null,
        delayedCounterDelay: number | null,
        delayedNotificationDelay: number | null,
        id: number,
        infoNotificationDelay: number | null,
        isCancellationNotificationOn: string,
        isConfirmationNotificationOn: string,
        isDelayedNotificationOn: string,
        isFeedbackNotificationOn: string,
        isInfoNotificationOn: string,
        isReminderNotificationOn: string,
        name: string | null,
        reminderNotificationDelay: number | null,
        senderCode: string | null,
        templateTypeConfirmation: string,
        templateTypeDelayed: string,
        templateTypeFeedback: string,
        templateTypeReminder: string,
      },
    }

    try {
      const response = await $b24.actions.v2.call.make<ResourceTypeGetResult>({
        method: 'booking.v1.resourceType.get',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // Данные доступны только при успешном ответе
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.resourceType.id, result.resourceType.code, result.resourceType.name)
      }
    } catch (error) {
      // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Подключаем SDK в UMD-сборке, он доступен как глобальный объект B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getResourceType() {
        try {
          // Инициализируем SDK внутри фрейма Битрикс24
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resourceType.get',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // Данные доступны только при успешном ответе
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.resourceType.id, result.resourceType.code, result.resourceType.name)
        } catch (error) {
          // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getResourceType)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.resource_type.get(
            bitrix_id=15,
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
                'booking.v1.resourceType.get',
                [
                    'id' => 15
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
        "booking.v1.resourceType.get",
        {
            id: 15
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.resourceType.get',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.resourceType.get", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.resourceType.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "resourceType".
    raw, ok := b24.Unwrap(res.Result, "resourceType")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа resourceType")
    }

    var item struct {
    	Code                                        string `json:"code"`
    	ConfirmationCounterDelay                    int    `json:"confirmationCounterDelay"`
    	ConfirmationNotificationDelay               int    `json:"confirmationNotificationDelay"`
    	ConfirmationNotificationRepetitionsInterval int    `json:"confirmationNotificationRepetitionsInterval"`
    	DelayedCounterDelay                         int    `json:"delayedCounterDelay"`
    	DelayedNotificationDelay                    int    `json:"delayedNotificationDelay"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Code, item.ConfirmationCounterDelay)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("booking.v1.resourceType.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "resourceType": {
            "cancellationNotificationDelay": 600,
            "code": "equipment",
            "confirmationCounterDelay": 10800,
            "confirmationNotificationDelay": 86400,
            "confirmationNotificationRepetitions": null,
            "confirmationNotificationRepetitionsInterval": 10800,
            "delayedCounterDelay": 300,
            "delayedNotificationDelay": 300,
            "id": 15,
            "infoNotificationDelay": null,
            "isCancellationNotificationOn": "Y",
            "isConfirmationNotificationOn": "Y",
            "isDelayedNotificationOn": "Y",
            "isFeedbackNotificationOn": "N",
            "isInfoNotificationOn": "Y",
            "isReminderNotificationOn": "Y",
            "name": "Оборудование",
            "reminderNotificationDelay": -1,
            "senderCode": null,
            "templateTypeConfirmation": "inanimate",
            "templateTypeDelayed": "inanimate",
            "templateTypeFeedback": "inanimate",
            "templateTypeReminder": "base"
        }
    },
    "time": {
        "start": 1746539255.201164,
        "finish": 1746539255.280769,
        "duration": 0.0796051025390625,
        "processing": 0.014694929122924805,
        "date_start": "2025-05-06T16:47:35+03:00",
        "date_finish": "2025-05-06T16:47:35+03:00",
        "operating_reset_at": 1746539855,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Корневой элемент ответа. Содержит единственное поле `resourceType` — объект с информацией о типе ресурса, структура описана [ниже](#resource) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Тип ресурса {#resource}

Числовые и строковые поля возвращаются как `null`, если значение не задано. Например, при задержке уведомления `0` в ответе придет `null`. Флаги `is*` и поля `templateType*` приходят заполненными всегда.

#|
|| **Название**
`тип` | **Описание** ||
|| **cancellationNotificationDelay**
[`integer`](../../../data-types.md) | Время в секундах после отмены записи, через которое клиенту приходит сообщение об отмене ||
|| **code**
[`string`](../../../data-types.md) | Символьный код типа ресурса. Уникален в пределах модуля ||
|| **confirmationCounterDelay**
[`integer`](../../../data-types.md) | Время до записи в секундах, после которого включается счетчик неподтвержденной записи ||
|| **confirmationNotificationDelay**
[`integer`](../../../data-types.md) | Время до записи в секундах, когда клиенту приходит первое сообщение для подтверждения записи ||
|| **confirmationNotificationRepetitions**
[`integer`](../../../data-types.md) | Количество сообщений, которые приходят клиенту для подтверждения записи, без учета первого ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../../data-types.md) | Интервал между сообщениями о подтверждении записи, в секундах ||
|| **delayedCounterDelay**
[`integer`](../../../data-types.md) | Время в секундах, через которое в календаре включается счетчик ||
|| **delayedNotificationDelay**
[`integer`](../../../data-types.md) | Время в секундах, через которое клиенту отправляется сообщение об опоздании ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор типа ресурса ||
|| **infoNotificationDelay**
[`integer`](../../../data-types.md) | Время в секундах, через которое клиенту приходит сообщение о записи ||
|| **isCancellationNotificationOn**
[`string`](../../../data-types.md) | Сообщение клиенту после отмены записи. Возможные значения:
- `Y` — включено
- `N` — выключено ||
|| **isConfirmationNotificationOn**
[`string`](../../../data-types.md) | Сообщение клиенту с запросом подтвердить запись. Возможные значения:
- `Y` — включено
- `N` — выключено ||
|| **isDelayedNotificationOn**
[`string`](../../../data-types.md) | Напоминание, когда клиент опаздывает. Возможные значения:
- `Y` — включено
- `N` — выключено ||
|| **isFeedbackNotificationOn**
[`string`](../../../data-types.md) | Запрос обратной связи. Возможные значения:
- `Y` — включено
- `N` — выключено ||
|| **isInfoNotificationOn**
[`string`](../../../data-types.md) | Сообщение клиенту о записи. Возможные значения:
- `Y` — включено
- `N` — выключено ||
|| **isReminderNotificationOn**
[`string`](../../../data-types.md) | Напоминание о записи. Возможные значения:
- `Y` — включено
- `N` — выключено ||
|| **name**
[`string`](../../../data-types.md) | Название типа ресурса ||
|| **reminderNotificationDelay**
[`integer`](../../../data-types.md) | Время до записи в секундах, за которое клиенту приходит напоминание.

Значение `-1` — напоминание приходит утром в день записи ||
|| **senderCode**
[`string`](../../../data-types.md) | Код сервиса, который отправляет клиенту сообщения. Возможные значения:
- `bitrix24` — уведомления Битрикс24
- `ai_call` — звонок AI-агента ||
|| **templateTypeConfirmation**
[`string`](../../../data-types.md) | Тип шаблона сообщения о подтверждении записи. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования ||
|| **templateTypeDelayed**
[`string`](../../../data-types.md) | Тип шаблона сообщения об опоздании. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам ||
|| **templateTypeFeedback**
[`string`](../../../data-types.md) | Тип шаблона сообщения для запроса обратной связи. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам ||
|| **templateTypeReminder**
[`string`](../../../data-types.md) | Тип шаблона сообщения для напоминания. Единственное значение — `base` ||
|#

Тип ресурса не возвращает поле `templateTypeInfo`: через REST шаблон сообщения о записи у типа ресурса недоступен. У самого ресурса это поле есть — смотрите [booking.v1.resource.get](../booking-v1-resource-get.md).

Метод не возвращает и `moduleId` — по ответу нельзя определить, какому модулю принадлежит тип. Метод отдает тип по любому `id`, включая типы других модулей. Чтобы получить только типы модуля `booking`, используйте фильтр `moduleId` в методе [booking.v1.resourceType.list](./booking-v1-resourcetype-list.md).

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "1013",
    "error_description": "Resource type not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `100` | `Could not find value for parameter {id}` | Не передан обязательный параметр ||
|| `100` | `Invalid value {id} to match with parameter {id}. Should be value of type int.` | В параметре `id` передано нечисловое значение ||
|| `1013` | `Resource type not found` | Тип ресурса с таким `id` не найден ||
|| `0` | `Booking tool is disabled. Please contact your administrator.` | В настройках Битрикс24 отключен инструмент «Бронирование» ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-resourcetype-add.md)
- [{#T}](./booking-v1-resourcetype-update.md)
- [{#T}](./booking-v1-resourcetype-list.md)
- [{#T}](./booking-v1-resourcetype-delete.md)
- [{#T}](../index.md)
