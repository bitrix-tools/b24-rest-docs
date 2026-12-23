# Изменить дело To-do v 3.0 crm.<тип>.activity.todo.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение дела и элемента CRM, к которому оно привязано

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.todo.update` изменяет незавершенное дело To-do и возвращает его. Тип объекта задает сегмент `<тип>` в имени метода.

Метод меняет только переданные поля:

- `null` оставляет значение прежним
- пустой массив `[]` очищает список, например напоминания `pingOffsets`
- `bindings`, `clients` и `files` заменяются целиком. Файл, который уже прикреплен и должен остаться, передайте объектом `{"id": <идентификатор>}`

Завершенное дело изменить нельзя: метод отвечает ошибкой [«Дело завершено»](#completed). Вернуть дело в работу можно методом [crm.<тип>.activity.uncomplete](./crm-entity-activity-uncomplete-rest-v3.md).

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.todo.update` ||
|| Лид | `crm.lead.activity.todo.update` ||
|| Контакт | `crm.contact.activity.todo.update` ||
|| Компания | `crm.company.activity.todo.update` ||
|| Контакт поставщика | `crm.contractorcontact.activity.todo.update` ||
|| Контакт для подписи | `crm.documentcontact.activity.todo.update` ||
|| Компания-поставщик | `crm.contractorcompany.activity.todo.update` ||
|| Счет | `crm.smartinvoice.activity.todo.update` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.todo.update`, например `crm.smartprocess1038.activity.todo.update` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

У предложений, документов CRM, моей компании и документов КЭДО методов дел To-do нет. Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.todo.update`, а не `crm.smartInvoice.activity.todo.update`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор дела.

Идентификаторы дел элемента можно получить методом [crm.<тип>.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) ||
|| **fields***
[`object`](../../../data-types.md) | Поля, которые нужно изменить. Принимает те же поля, что метод [crm.<тип>.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md#fields), все необязательные. Пустой объект `{}` ничего не меняет, метод возвращает дело ||
|| **select**
[`array`](../../../data-types.md) | Список полей дела, которые нужно вернуть в ответе, например `["id","deadlineTime"]`. Доступные поля описаны в разделе [Поля дела To-do](./crm-entity-activity-todo-get-rest-v3.md#item).

По умолчанию: все поля дела ||
|#

Метод меняет одно дело за вызов: параметр `filter` вызывает ошибку валидации. Если в `fields` передан `calendar.startTime`, он должен совпадать с крайним сроком `deadlineTime`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.todo.update`

{% endnote %}

Примеры переносят крайний срок дела `8885` на 23 декабря 2026 года в 11:00 и задают карточке цвет `default`. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"fields":{"deadlineTime":"2026-12-23T11:00:00+03:00","colorId":"default"},"select":["id","deadlineTime","colorId","updatedTime"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"fields":{"deadlineTime":"2026-12-23T11:00:00+03:00","colorId":"default"},"select":["id","deadlineTime","colorId","updatedTime"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoUpdateResult = {
      item: {
        id: number
        deadlineTime: string
        colorId: string | null
        updatedTime: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoUpdateResult>({
        method: 'crm.deal.activity.todo.update',
        params: {
          id: 8885,
          fields: {
            deadlineTime: '2026-12-23T11:00:00+03:00',
            colorId: 'default',
          },
          select: ['id', 'deadlineTime', 'colorId', 'updatedTime'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('New deadline:', item.deadlineTime)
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
      async function updateTodo() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.update',
            params: {
              id: 8885,
              fields: {
                deadlineTime: '2026-12-23T11:00:00+03:00',
                colorId: 'default',
              },
              select: ['id', 'deadlineTime', 'colorId', 'updatedTime'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('New deadline:', item.deadlineTime)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTodo)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 8885,
                "fields": {
                    "deadlineTime": "2026-12-23T11:00:00+03:00",
                    "colorId": "default",
                },
                "select": ["id", "deadlineTime", "colorId", "updatedTime"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["deadlineTime"], item["colorId"])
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
                'crm.deal.activity.todo.update',
                [
                    'id' => 8885,
                    'fields' => [
                        'deadlineTime' => '2026-12-23T11:00:00+03:00',
                        'colorId' => 'default',
                    ],
                    'select' => ['id', 'deadlineTime', 'colorId', 'updatedTime'],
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
        'crm.deal.activity.todo.update',
        {
            id: 8885,
            fields: {
                deadlineTime: '2026-12-23T11:00:00+03:00',
                colorId: 'default',
            },
            select: ['id', 'deadlineTime', 'colorId', 'updatedTime'],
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
        'crm.deal.activity.todo.update',
        [
            'id' => 8885,
            'fields' => [
                'deadlineTime' => '2026-12-23T11:00:00+03:00',
                'colorId' => 'default',
            ],
            'select' => ['id', 'deadlineTime', 'colorId', 'updatedTime'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.update", b24.Params{
    	"id": 8885,
    	"fields": b24.Params{
    		"deadlineTime": "2026-12-23T11:00:00+03:00",
    		"colorId":      "default",
    	},
    	"select": []string{"id", "deadlineTime", "colorId", "updatedTime"},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.update: %w", err)
    }

    var result struct {
    	Item struct {
    		ID           int     `json:"id"`
    		DeadlineTime string  `json:"deadlineTime"`
    		ColorID      *string `json:"colorId"`
    		UpdatedTime  string  `json:"updatedTime"`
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
        "id": 8885,
        "fields": {
            "deadlineTime": "2026-12-23T11:00:00+03:00",
            "colorId": "default"
        },
        "select": ["id", "deadlineTime", "colorId", "updatedTime"]
    });
    let result: Value = client.call_json("crm.deal.activity.todo.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "deadlineTime": "2026-12-23T11:00:00+03:00",
            "colorId": "default",
            "id": 8885,
            "updatedTime": "2026-12-15T13:48:41+03:00"
        }
    },
    "time": {
        "start": 1797331721.858284,
        "finish": 1797331722.040056,
        "duration": 0.18177199363708496,
        "processing": 0.1673750877380371,
        "date_start": "2026-12-15T13:48:41+03:00",
        "date_finish": "2026-12-15T13:48:42+03:00",
        "operating_reset_at": 1797332220,
        "operating": 0.8103811740875244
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
[`object`](../../../data-types.md) | Дело после изменения с полями из `select`. [Описание полей](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "CRM_ACTIVITY_COMPLETED",
        "message": "Завершённое дело нельзя изменить"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Дело завершено {#completed}

Код ошибки: `CRM_ACTIVITY_COMPLETED`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Завершённое дело нельзя изменить | Верните дело в работу методом [crm.<тип>.activity.uncomplete](./crm-entity-activity-uncomplete-rest-v3.md) и повторите запрос ||
|#

#### Дело не найдено

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999999` не найдена | Проверьте `id` и имя метода. Дела нет, это дело другого вида или оно не привязано к элементу этого типа объекта ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` дела ||
|| `filter` | A to-do is changed by its id; filter is not accepted | Уберите `filter` и передайте `id` одного дела ||
|| `colorId` | Такого цвета дела нет | Передайте цвет, который есть на Битрикс24, например `default` ||
|| `assignedById` | Ответственным может быть только активный сотрудник | Передайте идентификатор активного сотрудника ||
|| `pingOffsets` | Время напоминания не может быть отрицательным | Передайте напоминания в минутах, от `0` и больше ||
|| `calendar.startTime` | Начало события календаря не совпадает с крайним сроком дела | Передайте в `calendar.startTime` то же время, что в `deadlineTime`, или не передавайте его ||
|#

Если нарушений несколько, метод возвращает их все в массиве `validation`.

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.todo.Update` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.activity.todo.update`. Проверьте тип объекта по таблице в начале страницы ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-get-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-add-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](./crm-entity-activity-uncomplete-rest-v3.md)
