# Создать дело To-do v 3.0 crm.<тип>.activity.todo.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение элемента CRM, к которому создается дело

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.todo.add` создает универсальное дело To-do в элементе CRM и возвращает созданное дело со всеми полями. Тип объекта задает сегмент `<тип>` в имени метода, элемент — поле `ownerId`.

Дело To-do — то же дело, которое пользователь создает в таймлайне карточки: тема, описание, крайний срок, напоминания, цвет, клиенты, адрес, ссылка и событие календаря.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.todo.add` ||
|| Лид | `crm.lead.activity.todo.add` ||
|| Контакт | `crm.contact.activity.todo.add` ||
|| Компания | `crm.company.activity.todo.add` ||
|| Контакт поставщика | `crm.contractorcontact.activity.todo.add` ||
|| Контакт для подписи | `crm.documentcontact.activity.todo.add` ||
|| Компания-поставщик | `crm.contractorcompany.activity.todo.add` ||
|| Счет | `crm.smartinvoice.activity.todo.add` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.todo.add`, например `crm.smartprocess1038.activity.todo.add` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

У предложений, документов CRM, моей компании и документов КЭДО методов дел To-do нет. Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.todo.add`, а не `crm.smartInvoice.activity.todo.add`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Поля нового дела. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор элемента, в котором создается дело. Тип элемента задает имя метода: у `crm.deal.activity.todo.add` это сделка.

Идентификаторы элементов можно получить методом [crm.<тип>.list](../items/crm-entity-list-rest-v3.md) ||
|| **deadlineTime***
[`datetime`](../../../data-types.md) | Крайний срок в формате ISO 8601, например `2026-12-22T15:00:00+03:00` ||
|| **subject**
[`string`](../../../data-types.md) | Тема дела ||
|| **description**
[`string`](../../../data-types.md) | Описание дела ||
|| **isImportant**
[`boolean`](../../../data-types.md) | `true` — высокая важность ||
|| **assignedById**
[`integer`](../../../data-types.md) | Идентификатор ответственного — активного сотрудника. По умолчанию — пользователь, который вызывает метод ||
|| **pingOffsets**
[`integer[]`](../../../data-types.md) | Напоминания: за сколько минут до крайнего срока напомнить ответственному. По умолчанию — `[0, 15]` ||
|| **colorId**
[`string`](../../../data-types.md) | Цвет карточки дела в таймлайне, например `default` ||
|| **bindings**
[`object[]`](../../../data-types.md) | Элементы CRM, к которым нужно привязать дело, парами `entityTypeId` и `entityId` ||
|| **clients**
[`object[]`](../../../data-types.md) | Контакты и компании дела парами `entityTypeId` и `entityId` ||
|| **address**
[`string`](../../../data-types.md) | Адрес встречи свободным текстом ||
|| **link**
[`string`](../../../data-types.md) | Ссылка, например на видеовстречу ||
|| **files**
[`object[]`](../../../data-types.md) | Файлы дела ||
|| **calendar**
[`object`](../../../data-types.md) | Событие календаря. [Описание объекта](./crm-entity-activity-todo-get-rest-v3.md#calendar) ||
|#

Подробнее о каждом поле и о его ограничениях — в разделе [Поля дела To-do](./crm-entity-activity-todo-get-rest-v3.md#item) метода `crm.<тип>.activity.todo.get`.

Метод проверяет все поля сразу и возвращает список нарушений в одном ответе, например неизвестный цвет и неактивного ответственного вместе.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.todo.add`

{% endnote %}

Примеры создают в сделке `10223` важное дело «Позвонить клиенту» со сроком 22 декабря 2026 года в 15:00 и напоминаниями за 15 и 60 минут. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":10223,"deadlineTime":"2026-12-22T15:00:00+03:00","subject":"Позвонить клиенту","description":"Уточнить адрес доставки","isImportant":true,"pingOffsets":[15,60]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":10223,"deadlineTime":"2026-12-22T15:00:00+03:00","subject":"Позвонить клиенту","description":"Уточнить адрес доставки","isImportant":true,"pingOffsets":[15,60]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoAddResult = {
      item: {
        id: number
        subject: string
        deadlineTime: string
        pingOffsets: number[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoAddResult>({
        method: 'crm.deal.activity.todo.add',
        params: {
          fields: {
            ownerId: 10223,
            deadlineTime: '2026-12-22T15:00:00+03:00',
            subject: 'Позвонить клиенту',
            description: 'Уточнить адрес доставки',
            isImportant: true,
            pingOffsets: [15, 60],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('To-do created:', result.item.id)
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
      async function addTodo() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.add',
            params: {
              fields: {
                ownerId: 10223,
                deadlineTime: '2026-12-22T15:00:00+03:00',
                subject: 'Позвонить клиенту',
                description: 'Уточнить адрес доставки',
                isImportant: true,
                pingOffsets: [15, 60],
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('To-do created:', result.item.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTodo)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "ownerId": 10223,
                    "deadlineTime": "2026-12-22T15:00:00+03:00",
                    "subject": "Позвонить клиенту",
                    "description": "Уточнить адрес доставки",
                    "isImportant": True,
                    "pingOffsets": [15, 60],
                },
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["id"], item["deadlineTime"])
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
                'crm.deal.activity.todo.add',
                [
                    'fields' => [
                        'ownerId' => 10223,
                        'deadlineTime' => '2026-12-22T15:00:00+03:00',
                        'subject' => 'Позвонить клиенту',
                        'description' => 'Уточнить адрес доставки',
                        'isImportant' => true,
                        'pingOffsets' => [15, 60],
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
        'crm.deal.activity.todo.add',
        {
            fields: {
                ownerId: 10223,
                deadlineTime: '2026-12-22T15:00:00+03:00',
                subject: 'Позвонить клиенту',
                description: 'Уточнить адрес доставки',
                isImportant: true,
                pingOffsets: [15, 60],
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
        'crm.deal.activity.todo.add',
        [
            'fields' => [
                'ownerId' => 10223,
                'deadlineTime' => '2026-12-22T15:00:00+03:00',
                'subject' => 'Позвонить клиенту',
                'description' => 'Уточнить адрес доставки',
                'isImportant' => true,
                'pingOffsets' => [15, 60],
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
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.add", b24.Params{
    	"fields": b24.Params{
    		"ownerId":      10223,
    		"deadlineTime": "2026-12-22T15:00:00+03:00",
    		"subject":      "Позвонить клиенту",
    		"description":  "Уточнить адрес доставки",
    		"isImportant":  true,
    		"pingOffsets":  []int{15, 60},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.add: %w", err)
    }

    var result struct {
    	Item struct {
    		ID           int    `json:"id"`
    		Subject      string `json:"subject"`
    		DeadlineTime string `json:"deadlineTime"`
    		PingOffsets  []int  `json:"pingOffsets"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.DeadlineTime)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "ownerId": 10223,
            "deadlineTime": "2026-12-22T15:00:00+03:00",
            "subject": "Позвонить клиенту",
            "description": "Уточнить адрес доставки",
            "isImportant": true,
            "pingOffsets": [15, 60]
        }
    });
    let result: Value = client.call_json("crm.deal.activity.todo.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "subject": "Позвонить клиенту",
            "description": "Уточнить адрес доставки",
            "assignedById": 1295,
            "isImportant": true,
            "deadlineTime": "2026-12-22T15:00:00+03:00",
            "bindings": [
                {
                    "entityTypeId": 2,
                    "entityId": 10223
                }
            ],
            "files": [],
            "colorId": null,
            "pingOffsets": [
                15,
                60
            ],
            "clients": [],
            "address": null,
            "link": null,
            "calendar": null,
            "calendarEventId": null,
            "isOverlappingEvent": false,
            "id": 8885,
            "providerId": "CRM_TODO",
            "isCompleted": false,
            "authorId": 1295,
            "editorId": 1295,
            "createdTime": "2026-12-15T13:48:41+03:00",
            "updatedTime": "2026-12-15T13:48:41+03:00",
            "startTime": "2026-12-22T15:00:00+03:00",
            "endTime": "2026-12-22T15:00:00+03:00"
        }
    },
    "time": {
        "start": 1797331721.146043,
        "finish": 1797331721.276073,
        "duration": 0.13002991676330566,
        "processing": 0.11591100692749023,
        "date_start": "2026-12-15T13:48:41+03:00",
        "date_finish": "2026-12-15T13:48:41+03:00",
        "operating_reset_at": 1797332160,
        "operating": 0.5361058712005615
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../../data-types.md) | Созданное дело со всеми полями. [Описание полей](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|| **result.item.id**
[`integer`](../../../data-types.md) | Идентификатор созданного дела ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта",
        "validation": [
            {
                "message": "Не заполнено обязательное поле \"deadlineTime\"",
                "field": "deadlineTime"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте поля дела в `fields` ||
|| `deadlineTime` | В поле `deadlineTime` требуется тип данных `DateTime` для такого запроса | Передайте дату и время в формате ISO 8601, например `2026-12-22T15:00:00+03:00` ||
|| `colorId` | Такого цвета дела нет | Передайте цвет, который есть на Битрикс24, например `default` ||
|| `assignedById` | Ответственным может быть только активный сотрудник | Передайте идентификатор активного сотрудника ||
|| `pingOffsets` | Время напоминания не может быть отрицательным | Передайте напоминания в минутах, от `0` и больше ||
|| `calendar.startTime` | Начало события календаря не совпадает с крайним сроком дела | Передайте в `calendar.startTime` то же время, что в `deadlineTime`, или не передавайте его ||
|#

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `deadlineTime` | Не заполнено обязательное поле "deadlineTime" | Передайте крайний срок в `fields.deadlineTime` ||
|| `ownerId` | Не заполнено обязательное поле "ownerId" | Передайте идентификатор элемента в `fields.ownerId` ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `TodoActivityDto` | Передайте в `fields` только поля из [описания параметра](#fields) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте `ownerId`: элемента с таким идентификатором нет у этого типа объекта или у вас нет права на его изменение ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.todo.Add` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.activity.todo.add`. Проверьте тип объекта по таблице в начале страницы: у предложений методов дел To-do нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-get-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-update-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](./crm-entity-activity-complete-rest-v3.md)
