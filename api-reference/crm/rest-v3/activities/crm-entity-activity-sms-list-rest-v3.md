# Получить список СМС элемента v 3.0 crm.<тип>.activity.sms.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элемента CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.sms.list` возвращает СМС, привязанные к одному элементу CRM, с текстом, номером получателя, каналом и статусом доставки. Тип объекта задает сегмент `<тип>` в имени метода, элемент — условие по `ownerId` в фильтре.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.sms.list` ||
|| Лид | `crm.lead.activity.sms.list` ||
|| Контакт | `crm.contact.activity.sms.list` ||
|| Компания | `crm.company.activity.sms.list` ||
|| Контакт поставщика | `crm.contractorcontact.activity.sms.list` ||
|| Контакт для подписи | `crm.documentcontact.activity.sms.list` ||
|| Компания-поставщик | `crm.contractorcompany.activity.sms.list` ||
|| Предложение | `crm.quote.activity.sms.list` ||
|| Счет | `crm.smartinvoice.activity.sms.list` ||
|| Документ CRM | `crm.smartdocument.activity.sms.list` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.sms.list`, например `crm.smartprocess1038.activity.sms.list` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.sms.list`, а не `crm.smartInvoice.activity.Sms.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter***
[`array`](../../../data-types.md) | Фильтр в формате REST 3.0: массив условий вида `["поле", "оператор", "значение"]`. Обязательно условие `["ownerId","=",<идентификатор элемента>]`, например `[["ownerId","=",741],["direction","=","outgoing"]]`. [Описание параметра](#filter) ||
|| **select**
[`array`](../../../data-types.md) | Список полей сообщения, которые нужно вернуть, например `["id","body","to","deliveryStatus"]`. Доступные поля описаны в таблице [объекта item](./crm-entity-activity-sms-get-rest-v3.md#item) метода `crm.<тип>.activity.sms.get`. Для `bindings` и `communications` можно выбрать вложенные поля через точку: `communications.value`.

По умолчанию: все поля сообщения ||
|| **order**
[`object`](../../../data-types.md) | Сортировка в формате `{"поле": "направление"}`. Сортировать можно по полям `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime`.

Возможные значения направления:

- `asc` — по возрастанию
- `desc` — по убыванию

По умолчанию: `{"id": "asc"}` ||
|| **pagination**
[`object`](../../../data-types.md) | Объект постраничной навигации. [Описание параметра](#pagination) ||
|#

В список попадают только СМС: дела других видов метод пропускает, и они не занимают место на странице. Все дела элемента возвращает метод [crm.<тип>.activity.list](./crm-entity-activity-list-rest-v3.md).

### Параметр filter {#filter}

Условие по `ownerId` задает элемент, сообщения которого нужно получить. Правила для него:

- условие одно, на верхнем уровне фильтра, с оператором `=` и положительным целым числом
- `ownerId` нельзя указать в группе условий, под отрицанием, с другим оператором, дважды или отдельно от `filter`
- если элемента нет, он в корзине или у вас нет права на его просмотр, метод отвечает ошибкой «не найдено», а не пустым списком

Остальные условия объединяются с ним по И. Фильтровать можно по `id`, `providerId`, `isCompleted`, `assignedById`, `direction`, `createdTime`, `updatedTime`, `startTime`, `deadlineTime`. Поддерживаются операторы и группы условий REST 3.0, синтаксис — в [обзоре REST 3.0](../../../rest-v3.md#filter). Группа условий записывается с ключом `"type": "filter"`: `{"type":"filter","logic":"or","conditions":[...]}`.

Поля сообщения — `body`, `to`, `senderId`, `from`, `messageId`, `deliveryStatus` — в фильтре и сортировке не участвуют. Например, чтобы найти недоставленные сообщения, получите сообщения элемента и отберите записи с `deliveryStatus` = `undelivered` на своей стороне.

### Параметр pagination {#pagination}

#|
|| **Название**
`тип` | **Описание** ||
|| **limit**
[`integer`](../../../data-types.md) | Количество сообщений на странице. Значения больше `200` уменьшаются до `200`. Ноль и отрицательное значение вызывают ошибку.

По умолчанию: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Номер страницы, начиная с `1`. Если передан `page`, параметр `offset` не учитывается ||
|| **offset**
[`integer`](../../../data-types.md) | Количество сообщений, которые нужно пропустить от начала списка.

По умолчанию: `0` ||
|#

Ответ не содержит общего количества сообщений. Если на странице вернулось меньше сообщений, чем указано в `limit`, это последняя страница.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.sms.list`

{% endnote %}

Примеры получают исходящие СМС сделки, сначала новые. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",741],["direction","=","outgoing"]],"select":["id","body","to","deliveryStatus","createdTime"],"order":{"id":"desc"},"pagination":{"limit":50}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",741],["direction","=","outgoing"]],"select":["id","body","to","deliveryStatus","createdTime"],"order":{"id":"desc"},"pagination":{"limit":50},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.list
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsListResult = {
      items: Array<{
        id: number
        body: string | null
        to: string | null
        deliveryStatus: string | null
        createdTime: string
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsListResult>(
        'crm.deal.activity.sms.list',
        {
          filter: [
            ['ownerId', '=', 741],
            ['direction', '=', 'outgoing'],
          ],
          select: ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
          order: { id: 'desc' },
          pagination: { limit: 50 },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        for (const item of response.getData()!.result.items) {
          console.info(item.id, item.to, item.deliveryStatus)
        }
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.list',
            {
              filter: [
                ['ownerId', '=', 741],
                ['direction', '=', 'outgoing'],
              ],
              select: ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
              order: { id: 'desc' },
              pagination: { limit: 50 },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          for (const item of response.getData().result.items) {
            console.info(item.id, item.to, item.deliveryStatus)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listSms)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["ownerId", "=", 741],
                    ["direction", "=", "outgoing"],
                ],
                "select": ["id", "body", "to", "deliveryStatus", "createdTime"],
                "order": {"id": "desc"},
                "pagination": {"limit": 50},
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item)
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.activity.sms.list',
                [
                    'filter' => [
                        ['ownerId', '=', 741],
                        ['direction', '=', 'outgoing'],
                    ],
                    'select' => ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
                    'order' => ['id' => 'desc'],
                    'pagination' => ['limit' => 50],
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

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'crm.deal.activity.sms.list',
        {
            filter: [
                ['ownerId', '=', 741],
                ['direction', '=', 'outgoing'],
            ],
            select: ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
            order: { id: 'desc' },
            pagination: { limit: 50 },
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
        'crm.deal.activity.sms.list',
        [
            'filter' => [
                ['ownerId', '=', 741],
                ['direction', '=', 'outgoing'],
            ],
            'select' => ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
            'order' => ['id' => 'desc'],
            'pagination' => ['limit' => 50],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.list", b24.Params{
    	"filter": []any{
    		[]any{"ownerId", "=", 741},
    		[]any{"direction", "=", "outgoing"},
    	},
    	"select": []string{"id", "body", "to", "deliveryStatus", "createdTime"},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"pagination": b24.Params{
    		"limit": 50,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID             int     `json:"id"`
    		Body           *string `json:"body"`
    		To             *string `json:"to"`
    		DeliveryStatus *string `json:"deliveryStatus"`
    		CreatedTime    string  `json:"createdTime"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, item := range result.Items {
    	fmt.Println(item.ID, item.To, item.DeliveryStatus)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "body": "Ваш заказ № 1075 готов к выдаче",
                "to": "+79990000011",
                "deliveryStatus": null,
                "id": 8715,
                "createdTime": "2026-12-02T14:20:54+03:00"
            },
            {
                "body": "Заказ № 1075 передан в доставку",
                "to": "+79990000011",
                "deliveryStatus": null,
                "id": 8713,
                "createdTime": "2026-12-02T14:19:06+03:00"
            }
        ]
    },
    "time": {
        "start": 1796210465,
        "finish": 1796210465.160498,
        "duration": 0.16049790382385254,
        "processing": 0,
        "date_start": "2026-12-02T14:21:05+03:00",
        "date_finish": "2026-12-02T14:21:05+03:00",
        "operating_reset_at": 1796211060,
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
|| **result.items**
[`object[]`](../../../data-types.md) | Массив сообщений с полями из `select`, без `select` — со всеми полями. Если у элемента нет подходящих сообщений, массив пустой. Описание полей — в таблице [объекта item](./crm-entity-activity-sms-get-rest-v3.md#item) метода `crm.<тип>.activity.sms.get` ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "В DTO `SmsActivityDto` в поле `deliveryStatus` требуется наличие атрибута `Filterable` для такого запроса",
                "field": "deliveryStatus"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter` | Обязательное поле `filter` не указано | Передайте `filter` с условием по `ownerId` ||
|| `ownerId` | ownerId is a condition of the filter: name it as ["ownerId", "=", N] there | Уберите `ownerId` из тела запроса и передайте его условием в `filter` ||
|| `deliveryStatus` | В DTO `SmsActivityDto` в поле `deliveryStatus` требуется наличие атрибута `Filterable` для такого запроса | Фильтруйте только по полям из описания [параметра filter](#filter) ||
|| `body` | В DTO `SmsActivityDto` в поле `body` требуется наличие атрибута `Sortable` для такого запроса | Сортируйте только по `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime` ||
|| `direction` | В поле `direction` требуется тип данных `Direction` для такого запроса | Передайте значение из списка поля `direction`: `incoming`, `outgoing`, `undefined` ||
|#

#### Ошибки валидации фильтра

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `filter.ownerId` | Требуется указать фильтр по обязательному полю `ownerId` | Добавьте в `filter` условие `["ownerId","=",<идентификатор элемента>]` ||
|#

#### Неверный фильтр

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать выражение фильтра `["ownerId",">",741]` | Проверьте условие по `ownerId`: одно, на верхнем уровне, с оператором `=`. Группы условий записывайте с ключом `"type": "filter"` ||
|#

#### Неверная пагинация

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Не удается распознать параметр пагинации `{"limit":0}` | Передайте `limit` больше нуля и `offset` не меньше нуля ||
|#

#### Элемент не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999999` не найдена | Элемента из `ownerId` нет у этого типа объекта, он в корзине или у вас нет права на его просмотр. Проверьте `ownerId` и имя метода ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `subject` для сущности `SmsActivityDto` | Проверьте имена полей в `select`, `filter` и `order` по таблице [объекта item](./crm-entity-activity-sms-get-rest-v3.md#item). Поля `subject`, `description`, `type` и файлы дела возвращает метод [crm.<тип>.activity.list](./crm-entity-activity-list-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Для `crm.lead.activity.sms.list`: лиды выключены на Битрикс24. Включите лиды или запрашивайте сообщения другого типа объекта ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.Sms.list` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.deal.activity.sms.list`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов КЭДО методов СМС нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
