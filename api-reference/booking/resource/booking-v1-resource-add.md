# Добавить новый ресурс booking.v1.resource.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.resource.add` добавляет новый ресурс.

Новый ресурс сразу получает недельный шаблон слотов по расписанию компании. Чтобы задать свои часы работы, вызовите метод [booking.v1.resource.slots.set](./slots/booking-v1-resource-slots-set.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Объект, содержащий значения полей для создания ресурса [(подробное описание)](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Название ресурса ||
|| **description**
[`string`](../../data-types.md) | Описание ресурса.

По умолчанию поле не заполнено ||
|| **typeId***
[`integer`](../../data-types.md) | Идентификатор типа ресурса.

Список доступных типов можно узнать с помощью метода [booking.v1.resourceType.list](./resource-type/booking-v1-resourcetype-list.md) ||
|| **isMain**
[`string`](../../data-types.md) | Как показывать ресурс. Возможные значения:
- `Y` — в колонках расписания
- `N` — при пересечении ресурсов

По умолчанию `Y` ||
|| **isOverbookingAllowed**
[`string`](../../data-types.md) | Разрешен ли овербукинг: можно ли записать еще одного клиента на время, которое у ресурса уже занято. Возможные значения:
- `Y` — разрешен. На одно время у ресурса может быть не больше двух записей. Работает, только если овербукинг доступен на тарифе
- `N` — запрещен. Нельзя создать запись или изменить ее так, чтобы она пересекалась по времени с другой записью ресурса

По умолчанию `Y` ||
|| **isDealCreationEnabled**
[`string`](../../data-types.md) | Создавать ли сделку автоматически по бронированиям ресурса. Возможные значения:
- `Y` — создавать
- `N` — не создавать

По умолчанию `Y` ||
|| **dealCategoryId**
[`integer`](../../data-types.md) | Идентификатор воронки сделок для бронирований ресурса. `0` — воронка по умолчанию.

Если воронка не выбрана, сделки создаются в воронке по умолчанию.

Список воронок можно получить методом [crm.category.list](../../crm/universal/category/crm-category-list.md) с `entityTypeId = 2`.

Метод проверяет переданную воронку: она должна существовать, а у пользователя, который вызывает метод, должно быть право добавлять в ней сделки ||
|| **slotSize**
[`integer`](../../data-types.md) | Длительность записи в минутах — шаг, с которым Битрикс24 предлагает время для записи в расписании ресурса. Целое число больше 0.

По умолчанию `60` ||
|| **skuIds**
[`array`](../../data-types.md) | Массив идентификаторов услуг каталога, которые оказывает ресурс. Не больше 1000 элементов.

Идентификаторы услуг возвращает метод [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md).

Пустой массив `[]` — услуги не привязаны.

Чтобы передать поле, нужны право изменять ресурсы и право на чтение каталога ||
|| **isInfoNotificationOn**
[`string`](../../data-types.md) | Сообщение клиенту о записи. Возможные значения:
- `Y` — включено
- `N` — выключено

По умолчанию `Y` ||
|| **templateTypeInfo**
[`string`](../../data-types.md) | Тип шаблона сообщения о записи. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования

По умолчанию `inanimate` ||
|| **isConfirmationNotificationOn**
[`string`](../../data-types.md) | Сообщение клиенту с запросом подтвердить запись. Возможные значения:
- `Y` — включено
- `N` — выключено

По умолчанию `Y` ||
|| **templateTypeConfirmation**
[`string`](../../data-types.md) | Тип шаблона сообщения о подтверждении записи. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования

По умолчанию `inanimate` ||
|| **isReminderNotificationOn**
[`string`](../../data-types.md) | Напоминание о записи. Возможные значения:
- `Y` — включено
- `N` — выключено

По умолчанию `Y` ||
|| **templateTypeReminder**
[`string`](../../data-types.md) | Тип шаблона сообщения для напоминания. Единственное значение — `base` ||
|| **isFeedbackNotificationOn**
[`string`](../../data-types.md) | Запрос обратной связи. Возможные значения:
- `Y` — включено
- `N` — выключено

По умолчанию `Y` ||
|| **templateTypeFeedback**
[`string`](../../data-types.md) | Тип шаблона сообщения для запроса обратной связи. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам

По умолчанию `inanimate` ||
|| **isDelayedNotificationOn**
[`string`](../../data-types.md) | Напоминание, когда клиент опаздывает. Возможные значения:
- `Y` — включено
- `N` — выключено

По умолчанию `Y` ||
|| **templateTypeDelayed**
[`string`](../../data-types.md) | Тип шаблона сообщения об опоздании. Возможные значения:
- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам

По умолчанию `inanimate` ||
|| **isCancellationNotificationOn**
[`string`](../../data-types.md) | Сообщение клиенту после отмены записи. Возможные значения:
- `Y` — включено
- `N` — выключено

По умолчанию `Y` ||
|| **cancellationNotificationDelay**
[`integer`](../../data-types.md) | Время после отмены записи, через которое клиенту приходит сообщение об отмене. Указывается в секундах.

По умолчанию 600 ||
|| **infoNotificationDelay**
[`integer`](../../data-types.md) | Время, через которое клиенту приходит сообщение о записи. Указывается в секундах.

По умолчанию 0 ||
|| **reminderNotificationDelay**
[`integer`](../../data-types.md) | Время до записи, за которое клиенту приходит напоминание. Указывается в секундах.

Значение `-1` — напоминание приходит утром в день записи.

По умолчанию `-1` ||
|| **delayedNotificationDelay**
[`integer`](../../data-types.md) | Время, через которое клиенту отправляется сообщение об опоздании. Указывается в секундах.

По умолчанию 300 ||
|| **delayedCounterDelay**
[`integer`](../../data-types.md) | Время, через которое в календаре включается счетчик. Указывается в секундах.

По умолчанию 300 ||
|| **confirmationNotificationDelay**
[`integer`](../../data-types.md) | Время до записи, когда клиенту приходит первое сообщение для подтверждения записи. Указывается в секундах.

По умолчанию 86400 ||
|| **confirmationNotificationRepetitions**
[`integer`](../../data-types.md) | Количество сообщений, которые приходят клиенту для подтверждения записи, без учета первого.

По умолчанию 0 ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../data-types.md) | Интервал между сообщениями о подтверждении записи. Указывается в секундах.

По умолчанию 10800 ||
|| **confirmationCounterDelay**
[`integer`](../../data-types.md) | Время до записи, после которого включается счетчик неподтвержденной записи. Указывается в секундах.

По умолчанию 10800 ||
|| **senderCode**
[`string`](../../data-types.md) | Код сервиса, который отправляет клиенту сообщения. Возможные значения:
- `bitrix24` — уведомления Битрикс24
- `ai_call` — звонок AI-агента

Метод проверяет код: он должен принадлежать сервису отправки, который доступен в Битрикс24. Неизвестный код метод не сохраняет и возвращает ошибку `422`

По умолчанию `bitrix24` ||
|#

Поля с флагами `Y` и `N` принимают только строки. Метод игнорирует без ошибки значения других типов, например `true`, и поля, которых нет в таблице.

Настройки уведомлений ресурс не наследует от своего типа: при создании ресурса поля, которые вы не передали, получают значения по умолчанию из таблицы выше.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Название","description":"Описание","typeId":1,"isMain":"N","isOverbookingAllowed":"Y","isDealCreationEnabled":"Y","dealCategoryId":0,"isInfoNotificationOn":"Y","templateTypeInfo":"inanimate","isConfirmationNotificationOn":"Y","templateTypeConfirmation":"animate","isReminderNotificationOn":"N","templateTypeReminder":"base","isFeedbackNotificationOn":"Y","templateTypeFeedback":"inanimate","isDelayedNotificationOn":"Y","templateTypeDelayed":"inanimate","infoNotificationDelay":60,"reminderNotificationDelay":-1,"delayedNotificationDelay":300,"delayedCounterDelay":7200,"confirmationNotificationDelay":86400,"confirmationNotificationRepetitions":1,"confirmationNotificationRepetitionsInterval":3600,"confirmationCounterDelay":7200}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Название","description":"Описание","typeId":1,"isMain":"N","isOverbookingAllowed":"Y","isDealCreationEnabled":"Y","dealCategoryId":0,"isInfoNotificationOn":"Y","templateTypeInfo":"inanimate","isConfirmationNotificationOn":"Y","templateTypeConfirmation":"animate","isReminderNotificationOn":"N","templateTypeReminder":"base","isFeedbackNotificationOn":"Y","templateTypeFeedback":"inanimate","isDelayedNotificationOn":"Y","templateTypeDelayed":"inanimate","infoNotificationDelay":60,"reminderNotificationDelay":-1,"delayedNotificationDelay":300,"delayedCounterDelay":7200,"confirmationNotificationDelay":86400,"confirmationNotificationRepetitions":1,"confirmationNotificationRepetitionsInterval":3600,"confirmationCounterDelay":7200},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.add
    ```

- JS (TS)

    ```ts
    // Сниппет — ES-модуль: для top-level await нужен type="module" или сборщик
    // $b24 — уже инициализированный экземпляр SDK, смотрите руководство по началу работы с SDK
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Метод возвращает идентификатор созданного ресурса числом, без объекта-обертки
    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'booking.v1.resource.add',
        params: {
          fields: {
            name: 'Name',
            description: 'Description',
            typeId: 1,
            isMain: 'N',
            isOverbookingAllowed: 'Y',
            isDealCreationEnabled: 'Y',
            dealCategoryId: 0,
            isInfoNotificationOn: 'Y',
            templateTypeInfo: 'inanimate',
            isConfirmationNotificationOn: 'Y',
            templateTypeConfirmation: 'animate',
            isReminderNotificationOn: 'N',
            templateTypeReminder: 'base',
            isFeedbackNotificationOn: 'Y',
            templateTypeFeedback: 'inanimate',
            isDelayedNotificationOn: 'Y',
            templateTypeDelayed: 'inanimate',
            infoNotificationDelay: 60,
            reminderNotificationDelay: -1,
            delayedNotificationDelay: 300,
            delayedCounterDelay: 7200,
            confirmationNotificationDelay: 86400,
            confirmationNotificationRepetitions: 1,
            confirmationNotificationRepetitionsInterval: 3600,
            confirmationCounterDelay: 7200,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // Данные доступны только при успешном ответе
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Идентификатор нового ресурса:', result)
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
      async function addResource() {
        try {
          // Инициализируем SDK внутри фрейма Битрикс24
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.add',
            params: {
              fields: {
                name: 'Name',
                description: 'Description',
                typeId: 1,
                isMain: 'N',
                isOverbookingAllowed: 'Y',
                isDealCreationEnabled: 'Y',
                dealCategoryId: 0,
                isInfoNotificationOn: 'Y',
                templateTypeInfo: 'inanimate',
                isConfirmationNotificationOn: 'Y',
                templateTypeConfirmation: 'animate',
                isReminderNotificationOn: 'N',
                templateTypeReminder: 'base',
                isFeedbackNotificationOn: 'Y',
                templateTypeFeedback: 'inanimate',
                isDelayedNotificationOn: 'Y',
                templateTypeDelayed: 'inanimate',
                infoNotificationDelay: 60,
                reminderNotificationDelay: -1,
                delayedNotificationDelay: 300,
                delayedCounterDelay: 7200,
                confirmationNotificationDelay: 86400,
                confirmationNotificationRepetitions: 1,
                confirmationNotificationRepetitionsInterval: 3600,
                confirmationCounterDelay: 7200,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // Данные доступны только при успешном ответе
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Идентификатор нового ресурса:', result)
        } catch (error) {
          // Возникает при ошибках транспорта или SDK: AjaxError, SdkError и других
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addResource)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.resource.add(
            fields={
                "name": "Name",
                "description": "Description",
                "typeId": 1,
                "isMain": "N",
                "isOverbookingAllowed": "Y",
                "isDealCreationEnabled": "Y",
                "dealCategoryId": 0,
                "isInfoNotificationOn": "Y",
                "templateTypeInfo": "inanimate",
                "isConfirmationNotificationOn": "Y",
                "templateTypeConfirmation": "animate",
                "isReminderNotificationOn": "N",
                "templateTypeReminder": "base",
                "isFeedbackNotificationOn": "Y",
                "templateTypeFeedback": "inanimate",
                "isDelayedNotificationOn": "Y",
                "templateTypeDelayed": "inanimate",
                "infoNotificationDelay": 60,
                "reminderNotificationDelay": -1,
                "delayedNotificationDelay": 300,
                "delayedCounterDelay": 7200,
                "confirmationNotificationDelay": 86400,
                "confirmationNotificationRepetitions": 1,
                "confirmationNotificationRepetitionsInterval": 3600,
                "confirmationCounterDelay": 7200,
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
                'booking.v1.resource.add',
                [
                    'fields' => [
                        'name' => 'Название',
                        'description' => 'Описание',
                        'typeId' => 1,
                        'isMain' => 'N',
                        'isOverbookingAllowed' => 'Y',
                        'isDealCreationEnabled' => 'Y',
                        'dealCategoryId' => 0,
                        'isInfoNotificationOn' => 'Y',
                        'templateTypeInfo' => 'inanimate',
                        'isConfirmationNotificationOn' => 'Y',
                        'templateTypeConfirmation' => 'animate',
                        'isReminderNotificationOn' => 'N',
                        'templateTypeReminder' => 'base',
                        'isFeedbackNotificationOn' => 'Y',
                        'templateTypeFeedback' => 'inanimate',
                        'isDelayedNotificationOn' => 'Y',
                        'templateTypeDelayed' => 'inanimate',
                        'infoNotificationDelay' => 60,
                        'reminderNotificationDelay' => -1,
                        'delayedNotificationDelay' => 300,
                        'delayedCounterDelay' => 7200,
                        'confirmationNotificationDelay' => 86400,
                        'confirmationNotificationRepetitions' => 1,
                        'confirmationNotificationRepetitionsInterval' => 3600,
                        'confirmationCounterDelay' => 7200,
                    ],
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
        echo 'Error adding resource: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "booking.v1.resource.add",
        {
            fields: {
                name: "Название",
                description: "Описание",
                typeId: 1,
                isMain: "N",
                isOverbookingAllowed: "Y",
                isDealCreationEnabled: "Y",
                dealCategoryId: 0,
                isInfoNotificationOn: "Y",
                templateTypeInfo: "inanimate",
                isConfirmationNotificationOn: "Y",
                templateTypeConfirmation: "animate",
                isReminderNotificationOn: "N",
                templateTypeReminder: "base",
                isFeedbackNotificationOn: "Y",
                templateTypeFeedback: "inanimate",
                isDelayedNotificationOn: "Y",
                templateTypeDelayed: "inanimate",
                infoNotificationDelay: 60,
                reminderNotificationDelay: -1,
                delayedNotificationDelay: 300,
                delayedCounterDelay: 7200,
                confirmationNotificationDelay: 86400,
                confirmationNotificationRepetitions: 1,
                confirmationNotificationRepetitionsInterval: 3600,
                confirmationCounterDelay: 7200
            }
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
        'booking.v1.resource.add',
        [
            'fields' => [
                'name' => 'Название',
                'description' => 'Описание',
                'typeId' => 1,
                'isMain' => 'N',
                'isOverbookingAllowed' => 'Y',
                'isDealCreationEnabled' => 'Y',
                'dealCategoryId' => 0,
                'isInfoNotificationOn' => 'Y',
                'templateTypeInfo' => 'inanimate',
                'isConfirmationNotificationOn' => 'Y',
                'templateTypeConfirmation' => 'animate',
                'isReminderNotificationOn' => 'N',
                'templateTypeReminder' => 'base',
                'isFeedbackNotificationOn' => 'Y',
                'templateTypeFeedback' => 'inanimate',
                'isDelayedNotificationOn' => 'Y',
                'templateTypeDelayed' => 'inanimate',
                'infoNotificationDelay' => 60,
                'reminderNotificationDelay' => -1,
                'delayedNotificationDelay' => 300,
                'delayedCounterDelay' => 7200,
                'confirmationNotificationDelay' => 86400,
                'confirmationNotificationRepetitions' => 1,
                'confirmationNotificationRepetitionsInterval' => 3600,
                'confirmationCounterDelay' => 7200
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
    res, err := client.Core().Call(ctx, "booking.v1.resource.add", b24.Params{
    	"fields": b24.Params{
    		"name":                                        "Название",
    		"description":                                 "Описание",
    		"typeId":                                      1,
    		"isMain":                                      "N",
    		"isOverbookingAllowed":                        "Y",
    		"isDealCreationEnabled":                       "Y",
    		"dealCategoryId":                              0,
    		"isInfoNotificationOn":                        "Y",
    		"templateTypeInfo":                            "inanimate",
    		"isConfirmationNotificationOn":                "Y",
    		"templateTypeConfirmation":                    "animate",
    		"isReminderNotificationOn":                    "N",
    		"templateTypeReminder":                        "base",
    		"isFeedbackNotificationOn":                    "Y",
    		"templateTypeFeedback":                        "inanimate",
    		"isDelayedNotificationOn":                     "Y",
    		"templateTypeDelayed":                         "inanimate",
    		"infoNotificationDelay":                       60,
    		"reminderNotificationDelay":                   -1,
    		"delayedNotificationDelay":                    300,
    		"delayedCounterDelay":                         7200,
    		"confirmationNotificationDelay":               86400,
    		"confirmationNotificationRepetitions":         1,
    		"confirmationNotificationRepetitionsInterval": 3600,
    		"confirmationCounterDelay":                    7200,
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.resource.add: %w", err)
    }

    // Метод возвращает идентификатор числом, без объекта-обертки
    var id b24.ID
    if err := json.Unmarshal(res.Result, &id); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(id)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Название",
            "description": "Описание",
            "typeId": 1,
            "isMain": "N",
            "isOverbookingAllowed": "Y",
            "isDealCreationEnabled": "Y",
            "dealCategoryId": 0,
            "isInfoNotificationOn": "Y",
            "templateTypeInfo": "inanimate",
            "isConfirmationNotificationOn": "Y",
            "templateTypeConfirmation": "animate",
            "isReminderNotificationOn": "N",
            "templateTypeReminder": "base",
            "isFeedbackNotificationOn": "Y",
            "templateTypeFeedback": "inanimate",
            "isDelayedNotificationOn": "Y",
            "templateTypeDelayed": "inanimate",
            "infoNotificationDelay": 60,
            "reminderNotificationDelay": -1,
            "delayedNotificationDelay": 300,
            "delayedCounterDelay": 7200,
            "confirmationNotificationDelay": 86400,
            "confirmationNotificationRepetitions": 1,
            "confirmationNotificationRepetitionsInterval": 3600,
            "confirmationCounterDelay": 7200
        }
    });
    let result: Value = client.call_json("booking.v1.resource.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 17,
    "time": {
        "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`integer`](../../data-types.md) | Идентификатор созданного ресурса ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "1013",
    "error_description": "Resource type with id 17 does not exist"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Код** | **Описание** | **Значение** ||
|| `0` | `Required fields: name` | Не передан обязательный параметр внутри `fields` ||
|| `100` | `Could not find value for parameter {fields}` | Не передан обязательный параметр `fields` ||
|| `1006` | `ResourceType not found` | Не указан `typeId` ||
|| `1006` | `Failed creating new resource` | Не удалось сохранить ресурс ||
|| `1006` | `Deal category does not exist` | В `dealCategoryId` передан идентификатор несуществующей воронки ||
|| `1006` | `Access denied to add deals in the chosen category` | У пользователя нет права добавлять сделки в воронке из `dealCategoryId` ||
|| `1006` | `Deal category cannot be chosen while the crm module is off` | Передан `dealCategoryId`, а модуль CRM недоступен ||
|| `1013` | `Resource type with id {id} does not exist` | Указан несуществующий `typeId` ||
|| `422` | `Invalid value of the {field} field` | Недопустимое значение поля из перечисления, например `templateTypeInfo` ||
|| `422` | `Invalid value of the dealCategoryId field` | В `dealCategoryId` передано не целое число ||
|| `422` | `Invalid value of the slotSize field` | В `slotSize` передано не целое число или число меньше 1 ||
|| `422` | `Invalid value of the skuIds field` | В `skuIds` больше 1000 элементов, передан несуществующий идентификатор или идентификатор товара, а не услуги. Метод не создает ресурс ||
|| `422` | `Invalid value of the senderCode field` | Передан неизвестный код сервиса отправки в `senderCode`. Метод не создает ресурс ||
|| `403` | `Permission denied` | Передан `skuIds`, а у пользователя нет права изменять ресурсы или читать каталог ||
|| `0` | `Feature is not available` | Инструмент «Бронирование» недоступен на текущем тарифе ||
|| `0` | `Booking tool is disabled. Please contact your administrator.` | В настройках Битрикс24 отключен инструмент «Бронирование» ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-update.md)
- [{#T}](./booking-v1-resource-get.md)
- [{#T}](./booking-v1-resource-list.md)
- [{#T}](./booking-v1-resource-delete.md)
- [{#T}](./resource-type/index.md)
- [{#T}](./slots/index.md)
- [{#T}](./events/on-booking-resource-add.md)
