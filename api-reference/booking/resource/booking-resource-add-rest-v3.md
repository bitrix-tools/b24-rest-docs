# Добавить ресурс v 3.0 booking.resource.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `booking.resource.add` создает ресурс онлайн-записи — то, на что записывают клиентов: специалиста, кабинет, оборудование. Новый ресурс получает график работы компании. Изменить график можно методом [booking.resource.slots.set](./slots/booking-resource-slots-set-rest-v3.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей нового ресурса. [Описание параметра](#fields) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть в ответе, например `["id", "name"]`. [Поля ресурса](./booking-resource-get-rest-v3.md#item).

По умолчанию метод возвращает все поля ||
|#

### Параметр fields {#fields}

В полях `*Delay` и `confirmationNotificationRepetitionsInterval` время указано в секундах. Логические поля принимают только `true` и `false`. Поля, которые не переданы, получают значения по умолчанию.

#|
|| **Название**
`тип` | **Описание** ||
|| **name***
[`string`](../../data-types.md) | Название ресурса ||
|| **typeId***
[`integer`](../../data-types.md) | Идентификатор типа ресурса. Идентификаторы типов можно получить методом [booking.resourcetype.list](./resource-type/booking-resourcetype-list-rest-v3.md), создать тип — методом [booking.resourcetype.add](./resource-type/booking-resourcetype-add-rest-v3.md) ||
|| **description**
[`string`](../../data-types.md) | Описание ресурса. Чтобы очистить описание, передайте пустую строку или `null` ||
|| **skuIds**
[`array`](../../data-types.md) | Идентификаторы услуг каталога, которые оказывает ресурс, — до 1000 положительных чисел. Список услуг можно получить методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md). Пустой массив `[]` отвязывает все услуги. Чтобы передать поле, нужно право на чтение каталога ||
|| **isMain**
[`boolean`](../../data-types.md) | Как показывать ресурс в расписании.

Возможные значения:

- `true` — в колонках расписания
- `false` — только при пересечении ресурсов

По умолчанию: `true` ||
|| **isOverbookingAllowed**
[`boolean`](../../data-types.md) | Можно ли записать клиента на время, которое у ресурса уже занято. Работает, если пересечения бронирований доступны на тарифе.

Возможные значения:

- `true` — можно
- `false` — нельзя: бронирование, которое пересекается с другим, метод не создаст

По умолчанию: `true` ||
|| **isDealCreationEnabled**
[`boolean`](../../data-types.md) | Создавать ли сделку CRM для новых бронирований ресурса.

Возможные значения:

- `true` — создавать
- `false` — не создавать

По умолчанию: `true` ||
|| **dealCategoryId**
[`integer`](../../data-types.md) | Идентификатор воронки сделок для бронирований ресурса. `0` — общая воронка. `null` снимает выбор воронки. Список воронок можно получить методом [crm.category.list](../../crm/universal/category/crm-category-list.md) с `entityTypeId = 2` ||
|| **slotSize**
[`integer`](../../data-types.md) | Длительность записи в минутах — шаг, с которым Битрикс24 предлагает время для записи. Целое число от `1` ||
|| **isInfoNotificationOn**
[`boolean`](../../data-types.md) | Отправлять ли клиенту сообщение о записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeInfo**
[`string`](../../data-types.md) | Шаблон сообщения о записи.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования

По умолчанию: `inanimate` ||
|| **infoNotificationDelay**
[`integer`](../../data-types.md) | Через сколько секунд после записи клиенту приходит сообщение о ней.

По умолчанию: `0` ||
|| **isCancellationNotificationOn**
[`boolean`](../../data-types.md) | Отправлять ли клиенту сообщение об отмене записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **cancellationNotificationDelay**
[`integer`](../../data-types.md) | Через сколько секунд после отмены клиенту приходит сообщение об отмене.

По умолчанию: `600` ||
|| **isConfirmationNotificationOn**
[`boolean`](../../data-types.md) | Отправлять ли клиенту просьбу подтвердить запись.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeConfirmation**
[`string`](../../data-types.md) | Шаблон сообщения с просьбой подтвердить запись.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам
- `inanimate_long` — шаблон для многодневного бронирования

По умолчанию: `inanimate` ||
|| **confirmationNotificationDelay**
[`integer`](../../data-types.md) | За сколько секунд до записи приходит первое сообщение с просьбой подтвердить ее.

По умолчанию: `86400` ||
|| **confirmationNotificationRepetitions**
[`integer`](../../data-types.md) | Сколько раз повторить просьбу подтвердить запись, не считая первого сообщения.

По умолчанию: `0` ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../data-types.md) | Интервал между повторными просьбами подтвердить запись, в секундах.

По умолчанию: `10800` ||
|| **confirmationCounterDelay**
[`integer`](../../data-types.md) | За сколько секунд до записи включается счетчик неподтвержденной записи.

По умолчанию: `10800` ||
|| **isReminderNotificationOn**
[`boolean`](../../data-types.md) | Отправлять ли клиенту напоминание о записи.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeReminder**
[`string`](../../data-types.md) | Шаблон напоминания. Единственное значение — `base`.

По умолчанию: `base` ||
|| **reminderNotificationDelay**
[`integer`](../../data-types.md) | За сколько секунд до записи приходит напоминание. Значение `-1` — напоминание приходит утром в день записи.

По умолчанию: `-1` ||
|| **isFeedbackNotificationOn**
[`boolean`](../../data-types.md) | Отправлять ли клиенту просьбу оставить отзыв после визита.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeFeedback**
[`string`](../../data-types.md) | Шаблон просьбы оставить отзыв.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам

По умолчанию: `inanimate` ||
|| **isDelayedNotificationOn**
[`boolean`](../../data-types.md) | Отправлять ли клиенту сообщение, если он опаздывает.

Возможные значения:

- `true` — отправлять
- `false` — не отправлять

По умолчанию: `true` ||
|| **templateTypeDelayed**
[`string`](../../data-types.md) | Шаблон сообщения об опоздании.

Возможные значения:

- `inanimate` — шаблон для бронирования оборудования и помещений
- `animate` — шаблон для записи к специалистам

По умолчанию: `inanimate` ||
|| **delayedNotificationDelay**
[`integer`](../../data-types.md) | Через сколько секунд после начала записи клиенту приходит сообщение об опоздании.

По умолчанию: `300` ||
|| **delayedCounterDelay**
[`integer`](../../data-types.md) | Через сколько секунд после начала записи включается счетчик опоздания.

По умолчанию: `300` ||
|| **senderCode**
[`string`](../../data-types.md) | Код сервиса, который отправляет клиенту сообщения, например `bitrix24` — уведомления Битрикс24. Код должен принадлежать сервису отправки, который доступен в Битрикс24 ||
|#

Поля `id`, `ownChannel`, `unavailableFrom` и `unavailableUntil` заполнить нельзя.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.resource.add`

{% endnote %}

Примеры создают ресурс «W-test v3 Кабинет 1» типа `59` с длительностью записи 30 минут.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"W-test v3 Кабинет 1","typeId":59,"description":"Первый этаж","slotSize":30}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"W-test v3 Кабинет 1","typeId":59,"description":"Первый этаж","slotSize":30},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        name: string
        typeId: number
        isMain: boolean
        slotSize: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.add',
        params: {
          fields: {
            name: 'W-test v3 Кабинет 1',
            typeId: 59,
            description: 'Первый этаж',
            slotSize: 30,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callResourceAdd() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.add',
            params: {
              fields: {
                name: 'W-test v3 Кабинет 1',
                typeId: 59,
                description: 'Первый этаж',
                slotSize: 30,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourceAdd)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "name": "W-test v3 Кабинет 1",
                    "typeId": 59,
                    "description": "Первый этаж",
                    "slotSize": 30,
                },
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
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
                'booking.resource.add',
                [
                    'fields' => [
                        'name' => 'W-test v3 Кабинет 1',
                        'typeId' => 59,
                        'description' => 'Первый этаж',
                        'slotSize' => 30,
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
        'booking.resource.add',
        {
            fields: {
                name: 'W-test v3 Кабинет 1',
                typeId: 59,
                description: 'Первый этаж',
                slotSize: 30,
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
        'booking.resource.add',
        [
            'fields' => [
                'name' => 'W-test v3 Кабинет 1',
                'typeId' => 59,
                'description' => 'Первый этаж',
                'slotSize' => 30,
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
    res, err := client.Core().Call(ctx, "booking.resource.add", b24.Params{
    	"fields": b24.Params{
    		"name":        "W-test v3 Кабинет 1",
    		"typeId":      59,
    		"description": "Первый этаж",
    		"slotSize":    30,
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.resource.add: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID       int    `json:"id"`
    	Name     string `json:"name"`
    	TypeID   int    `json:"typeId"`
    	IsMain   bool   `json:"isMain"`
    	SlotSize int    `json:"slotSize"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "name": "W-test v3 Кабинет 1",
            "typeId": 59,
            "description": "Первый этаж",
            "slotSize": 30
        }
    });
    let result: Value = client.call_json("booking.resource.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 99,
            "name": "W-test v3 Кабинет 1",
            "description": "Первый этаж",
            "typeId": 59,
            "skuIds": [],
            "isInfoNotificationOn": true,
            "templateTypeInfo": "inanimate",
            "infoNotificationDelay": 0,
            "isCancellationNotificationOn": true,
            "cancellationNotificationDelay": 600,
            "isConfirmationNotificationOn": true,
            "templateTypeConfirmation": "inanimate",
            "confirmationNotificationDelay": 86400,
            "confirmationNotificationRepetitions": 0,
            "confirmationNotificationRepetitionsInterval": 10800,
            "confirmationCounterDelay": 10800,
            "isReminderNotificationOn": true,
            "templateTypeReminder": "base",
            "reminderNotificationDelay": -1,
            "isFeedbackNotificationOn": true,
            "templateTypeFeedback": "inanimate",
            "isDelayedNotificationOn": true,
            "templateTypeDelayed": "inanimate",
            "delayedNotificationDelay": 300,
            "delayedCounterDelay": 300,
            "senderCode": "bitrix24",
            "ownChannel": null,
            "isMain": true,
            "unavailableFrom": null,
            "unavailableUntil": null,
            "isOverbookingAllowed": true,
            "isDealCreationEnabled": true,
            "dealCategoryId": null,
            "slotSize": 30
        }
    },
    "time": {
        "start": 1797328434.59457,
        "finish": 1797328434.642973,
        "duration": 0.048403024673461914,
        "processing": 0.03492093086242676,
        "date_start": "2026-12-15T12:53:54+03:00",
        "date_finish": "2026-12-15T12:53:54+03:00",
        "operating_reset_at": 1797328980,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../data-types.md) | Созданный ресурс с полями из `select`. [Поля ресурса](./booking-resource-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Slot size must be between 1 and 2147483647 minutes.",
                "field": "slotSize"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` ||
|| `slotSize` | Slot size must be between 1 and 2147483647 minutes. | Передайте `slotSize` целым числом от `1` ||
|| `skuIds` | Service does not exist. | Проверьте идентификаторы услуг методом [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) ||
|| `name` | Invalid JSON field type. | Передайте значение того типа, который указан в таблице полей. `null` принимают только `description` и `dealCategoryId` ||
|| `templateTypeReminder` | Unknown notification template. | Передайте шаблон из списка возможных значений поля ||
|| `senderCode` | Unknown notification sender. | Передайте код сервиса отправки, который доступен в Битрикс24 ||
|| `1013` | Ошибка при валидации объекта запроса | Типа ресурса с таким `typeId` нет. Проверьте идентификатор методом [booking.resourcetype.list](./resource-type/booking-resourcetype-list-rest-v3.md) ||
|#

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `typeId` | Не заполнено обязательное поле "typeId" | Передайте `name` и `typeId` ||
|#

#### Неизвестное поле {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `ResourceDto` | Уберите из `fields` поле, которого нет в [описании параметра](#fields) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.resource.Add` не найден | Напишите имя метода в нижнем регистре: `booking.resource.add` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-resource-get-rest-v3.md)
- [{#T}](./booking-resource-update-rest-v3.md)
- [{#T}](./slots/booking-resource-slots-set-rest-v3.md)
- [{#T}](./index.md)
