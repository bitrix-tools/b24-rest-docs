# Получить СМС v 3.0 crm.<тип>.activity.sms.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр дела

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.sms.get` возвращает СМС, привязанное к элементу CRM: текст, номер получателя, канал, отправителя и статус доставки.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.sms.get` ||
|| Лид | `crm.lead.activity.sms.get` ||
|| Контакт | `crm.contact.activity.sms.get` ||
|| Компания | `crm.company.activity.sms.get` ||
|| Контакт поставщика | `crm.contractorcontact.activity.sms.get` ||
|| Контакт для подписи | `crm.documentcontact.activity.sms.get` ||
|| Компания-поставщик | `crm.contractorcompany.activity.sms.get` ||
|| Предложение | `crm.quote.activity.sms.get` ||
|| Счет | `crm.smartinvoice.activity.sms.get` ||
|| Документ CRM | `crm.smartdocument.activity.sms.get` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.sms.get`, например `crm.smartprocess1038.activity.sms.get` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.sms.get`, а не `crm.smartInvoice.activity.Sms.get`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор СМС — дела с `providerId` = `CRM_SMS`.

Идентификатор можно получить методом [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) ||
|| **select**
[`array`](../../../data-types.md) | Список полей сообщения, которые нужно вернуть, например `["id","body","to","deliveryStatus"]`. Доступные поля описаны в таблице [Объект item](#item). Для `bindings` и `communications` можно выбрать вложенные поля через точку: `communications.value`.

По умолчанию: все поля сообщения ||
|#

Тип объекта задает сегмент `<тип>` в имени метода: метод находит сообщение, только если оно привязано хотя бы к одному элементу этого типа. Если `id` принадлежит делу другого вида, например звонку или письму, метод отвечает ошибкой «не найдено». Общие поля дела, например `subject`, возвращает метод [crm.<тип>.activity.get](./crm-entity-activity-get-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.sms.get`

{% endnote %}

Примеры получают СМС сделки со всеми полями. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8715}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8715,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.get
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsGetResult = {
      item: {
        id: number
        direction: string
        body: string | null
        to: string | null
        senderId: string | null
        from: string | null
        messageId: number | null
        deliveryStatus: string | null
        createdTime: string
        communications: Array<{ type: string; value: string | null; entityTypeId: number; entityId: number }>
        bindings: Array<{ entityTypeId: number; entityId: number }>
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsGetResult>(
        'crm.deal.activity.sms.get',
        {
          id: 8715,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.body, item.to, item.deliveryStatus)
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
      async function getSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.get',
            {
              id: 8715,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.body, item.to, item.deliveryStatus)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSms)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 8715,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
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
                'crm.deal.activity.sms.get',
                [
                    'id' => 8715,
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
        'crm.deal.activity.sms.get',
        {
            id: 8715,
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
        'crm.deal.activity.sms.get',
        [
            'id' => 8715,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.get", b24.Params{
    	"id": 8715,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID             int     `json:"id"`
    		Body           *string `json:"body"`
    		To             *string `json:"to"`
    		SenderID       *string `json:"senderId"`
    		From           *string `json:"from"`
    		MessageID      *int    `json:"messageId"`
    		DeliveryStatus *string `json:"deliveryStatus"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.To)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Сообщение сохранено методом [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) без отправки, поэтому `senderId`, `from`, `messageId` и `deliveryStatus` пустые:

```json
{
    "result": {
        "item": {
            "direction": "outgoing",
            "communications": [
                {
                    "type": "PHONE",
                    "value": "+79990000011",
                    "entityTypeId": 3,
                    "entityId": 2297
                }
            ],
            "body": "Ваш заказ № 1075 готов к выдаче",
            "to": "+79990000011",
            "senderId": null,
            "from": null,
            "messageId": null,
            "deliveryStatus": null,
            "id": 8715,
            "providerId": "CRM_SMS",
            "isCompleted": true,
            "assignedById": 1,
            "authorId": 1,
            "editorId": 1,
            "createdTime": "2026-12-02T14:19:06+03:00",
            "updatedTime": "2026-12-02T14:19:06+03:00",
            "startTime": "2026-12-02T14:19:06+03:00",
            "endTime": "2026-12-02T14:19:06+03:00",
            "deadlineTime": "2026-12-02T14:19:06+03:00",
            "bindings": [
                {
                    "entityTypeId": 2,
                    "entityId": 741
                },
                {
                    "entityTypeId": 3,
                    "entityId": 2297
                }
            ]
        }
    },
    "time": {
        "start": 1796210354,
        "finish": 1796210354.271472,
        "duration": 0.2714719772338867,
        "processing": 0,
        "date_start": "2026-12-02T14:19:14+03:00",
        "date_finish": "2026-12-02T14:19:14+03:00",
        "operating_reset_at": 1796210940,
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
|| **result.item**
[`object`](../../../data-types.md) | Сообщение с полями из `select`, без `select` — со всеми полями. [Описание полей](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

Колонки «Фильтр» и «Сортировка» относятся к методу [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md).

#|
|| **Название**
`тип` | **Описание** | **Фильтр** | **Сортировка** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор сообщения | + | + ||
|| **providerId**
[`string`](../../../data-types.md) | Провайдер дела, у СМС всегда `CRM_SMS` | + | — ||
|| **isCompleted**
[`boolean`](../../../data-types.md) | Признак, что дело завершено. Отправленное и сохраненное сообщение создается завершенным делом | + | — ||
|| **assignedById**
[`integer`](../../../data-types.md) | Идентификатор ответственного | + | — ||
|| **authorId**
[`integer`](../../../data-types.md) | Идентификатор автора | — | — ||
|| **editorId**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который последним изменил дело | — | — ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Дата и время создания | + | + ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Дата и время последнего изменения | + | + ||
|| **startTime**
[`datetime`](../../../data-types.md) | Дата и время начала дела | + | + ||
|| **endTime**
[`datetime`](../../../data-types.md) | Дата и время окончания дела | — | + ||
|| **deadlineTime**
[`datetime`](../../../data-types.md) | Крайний срок дела, `null` — без срока | + | + ||
|| **bindings**
[`object[]`](../../../data-types.md) | Элементы CRM, к которым привязано сообщение. [Описание объекта](#bindings) | — | — ||
|| **direction**
[`string`](../../../data-types.md) | Направление сообщения. Возможные значения:

- `incoming` — входящее
- `outgoing` — исходящее
- `undefined` — направление не задано | + | — ||
|| **communications**
[`object[]`](../../../data-types.md) | Получатель сообщения. [Описание объекта](#communications) | — | — ||
|| **body**
[`string`](../../../data-types.md) | Текст сообщения | — | — ||
|| **to**
[`string`](../../../data-types.md) | Номер телефона получателя | — | — ||
|| **senderId**
[`string`](../../../data-types.md) | Код канала, через который ушло сообщение, например `rest`. Каналы возвращает метод [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md). `null` — сообщение сохранено без отправки или данные канала не сохранились в деле | — | — ||
|| **from**
[`string`](../../../data-types.md) | Идентификатор отправителя в канале. `null` — сообщение сохранено без отправки или данные отправителя не сохранились в деле | — | — ||
|| **messageId**
[`integer`](../../../data-types.md) | Идентификатор сообщения в службе сообщений Битрикс24. `null` — сообщение сохранено без отправки | — | — ||
|| **deliveryStatus**
[`string`](../../../data-types.md) | Статус доставки. Метод берет текущий статус из службы сообщений, а если его там нет — статус, сохраненный в деле. `null` — статуса нет, например у сообщения без отправки.

Возможные значения:

- `queued` — в очереди
- `sending` — отправляется
- `sent` — отправлено
- `delivered` — доставлено
- `read` — прочитано
- `undelivered` — не доставлено
- `failed` — не отправлено из-за ошибки
- `unknown` — статус неизвестен | — | — ||
|#

Поля `body`, `to`, `senderId`, `from`, `messageId` и `deliveryStatus` в фильтре и сортировке не участвуют.

#### Объект bindings {#bindings}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа объекта CRM, например `2` — сделка, `3` — контакт ||
|| **entityId**
[`integer`](../../../data-types.md) | Идентификатор элемента CRM ||
|#

#### Объект communications {#communications}

#|
|| **Название**
`тип` | **Описание** ||
|| **type**
[`string`](../../../data-types.md) | Тип канала связи, у СМС `PHONE` ||
|| **value**
[`string`](../../../data-types.md) | Номер телефона. Если у вас нет доступа к номеру, приходит `null` ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа объекта CRM получателя ||
|| **entityId**
[`integer`](../../../data-types.md) | Идентификатор элемента CRM получателя ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `7953` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` сообщения ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте идентификатор числом ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|#

#### Сообщение не найдено

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `7953` не найдена | Дела нет, это не СМС, сообщение не привязано к элементу этого типа объекта или у вас нет права на его просмотр. Проверьте `id` методом [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) и имя метода ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `subject` для сущности `SmsActivityDto` | Проверьте имена полей в `select` по таблице [Объект item](#item). Поля `subject`, `description`, `type` и файлы дела возвращает метод [crm.<тип>.activity.get](./crm-entity-activity-get-rest-v3.md) ||
|| `-` | Неизвестное поле `foo` для сущности `ItemIdentifierDto` | Проверьте вложенное поле в `select`: у `bindings` есть только `entityTypeId` и `entityId` ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Для `crm.lead.activity.sms.get`: лиды выключены на Битрикс24. Включите лиды или читайте сообщение через тип объекта, к которому оно тоже привязано ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.Sms.get` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.deal.activity.sms.get`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов КЭДО методов СМС нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
