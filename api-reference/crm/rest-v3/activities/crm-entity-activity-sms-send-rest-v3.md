# Отправить СМС v 3.0 crm.<тип>.activity.sms.send

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение элемента CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.activity.sms.send` отправляет клиенту СМС из элемента CRM и сохраняет его делом этого элемента. Метод сразу отправляет сообщение через выбранный канал и возвращает его в том же виде, что и метод [crm.<тип>.activity.sms.get](./crm-entity-activity-sms-get-rest-v3.md).

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.sms.send` ||
|| Лид | `crm.lead.activity.sms.send` ||
|| Контакт | `crm.contact.activity.sms.send` ||
|| Компания | `crm.company.activity.sms.send` ||
|| Контакт поставщика | `crm.contractorcontact.activity.sms.send` ||
|| Контакт для подписи | `crm.documentcontact.activity.sms.send` ||
|| Компания-поставщик | `crm.contractorcompany.activity.sms.send` ||
|| Предложение | `crm.quote.activity.sms.send` ||
|| Счет | `crm.smartinvoice.activity.sms.send` ||
|| Документ CRM | `crm.smartdocument.activity.sms.send` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.sms.send`, например `crm.smartprocess1038.activity.sms.send` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.sms.send`, а не `crm.smartInvoice.activity.Sms.send`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Поля сообщения. Обязательные поля — `ownerId`, `body`, `to`, `senderId` и `from`. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор элемента CRM, из которого отправляется сообщение. Элемент должен относиться к типу объекта из имени метода. В ответе поле не приходит.

Идентификатор можно получить методом [crm.<тип>.list](../items/crm-entity-list-rest-v3.md) ||
|| **body***
[`string`](../../../data-types.md) | Текст сообщения. Пустая строка и строка из пробелов не принимаются ||
|| **to***
[`string`](../../../data-types.md) | Номер телефона получателя. Номер должен быть среди телефонов самого элемента или его контактов и компаний, которые вам доступны. Номера получателей возвращает метод [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) в массиве `recipients` ||
|| **senderId***
[`string`](../../../data-types.md) | Код канала, через который отправляется сообщение, например `rest`. Канал должен быть в массиве `channels` ответа метода [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) со значением `canUse` = `true` ||
|| **from***
[`string`](../../../data-types.md) | Идентификатор отправителя — номера или имени, от которого уходит сообщение. Отправитель должен быть в массиве `fromList` выбранного канала ||
|| **toEntityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа объекта CRM, которому принадлежит номер `to`, например `3` — контакт. Передается вместе с `toEntityId`. В ответе поле не приходит ||
|| **toEntityId**
[`integer`](../../../data-types.md) | Идентификатор элемента CRM, которому принадлежит номер `to`. Передается вместе с `toEntityTypeId`. В ответе поле не приходит ||
|#

Поля `toEntityTypeId` и `toEntityId` уточняют получателя, если один номер есть у нескольких клиентов элемента. Без них получателем становится первый элемент из `recipients`, у которого есть этот номер.

Метод проверяет канал, отправителя, получателя и текст до отправки. Если хотя бы одно значение не подходит, сообщение не отправляется и дело не создается, а ошибки по всем полям приходят в одном ответе.

Отправленное сообщение:

- сохраняется завершенным исходящим делом с `providerId` = `CRM_SMS`, ответственный — пользователь, который вызвал метод
- привязывается к элементу из `ownerId` и к получателю
- получает идентификатор сообщения `messageId` и статус доставки `deliveryStatus`. Текущий статус возвращают методы [crm.<тип>.activity.sms.get](./crm-entity-activity-sms-get-rest-v3.md) и [crm.<тип>.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md)

Метод поддерживает заголовок `Idempotency-Key`: повтор запроса с тем же ключом и тем же телом вернет то же сообщение и не отправит его второй раз. Ключ действует 24 часа в пределах одного приложения или вебхука, одного пользователя и этого метода. Ответ сохраняется только при успешной отправке, поэтому повтор после ошибки отправит сообщение заново. Подробнее — в разделе [Повторный вызов без дублей](../../../rest-v3.md#idempotency).

Чтобы сохранить сообщение, которое уже отправлено другим способом, используйте метод [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.sms.send`

{% endnote %}

Примеры отправляют СМС контакту сделки через СМС-провайдера приложения. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Idempotency-Key: 3c6e0b8a-9f2d-4b1e-a7c5-5d8e2f4a6b10" \
    -d '{"fields":{"ownerId":741,"body":"Ваш заказ № 1075 готов к выдаче","to":"+79990000011","senderId":"rest","from":"b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.send
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Idempotency-Key: 3c6e0b8a-9f2d-4b1e-a7c5-5d8e2f4a6b10" \
    -d '{"fields":{"ownerId":741,"body":"Ваш заказ № 1075 готов к выдаче","to":"+79990000011","senderId":"rest","from":"b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.send
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsSendResult = {
      item: {
        id: number
        body: string
        to: string | null
        senderId: string | null
        from: string | null
        messageId: number | null
        deliveryStatus: string | null
        createdTime: string
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsSendResult>(
        'crm.deal.activity.sms.send',
        {
          fields: {
            ownerId: 741,
            body: 'Ваш заказ № 1075 готов к выдаче',
            to: '+79990000011',
            senderId: 'rest',
            from: 'b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider',
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('SMS sent:', result.item.id, result.item.deliveryStatus)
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
      async function sendSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.send',
            {
              fields: {
                ownerId: 741,
                body: 'Ваш заказ № 1075 готов к выдаче',
                to: '+79990000011',
                senderId: 'rest',
                from: 'b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider',
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('SMS sent:', result.item.id, result.item.deliveryStatus)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendSms)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.send"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "ownerId": 741,
                    "body": "Ваш заказ № 1075 готов к выдаче",
                    "to": "+79990000011",
                    "senderId": "rest",
                    "from": "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider",
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'crm.deal.activity.sms.send',
                [
                    'fields' => [
                        'ownerId' => 741,
                        'body' => 'Ваш заказ № 1075 готов к выдаче',
                        'to' => '+79990000011',
                        'senderId' => 'rest',
                        'from' => 'b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider',
                    ],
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
        'crm.deal.activity.sms.send',
        {
            fields: {
                ownerId: 741,
                body: 'Ваш заказ № 1075 готов к выдаче',
                to: '+79990000011',
                senderId: 'rest',
                from: 'b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider',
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
        'crm.deal.activity.sms.send',
        [
            'fields' => [
                'ownerId' => 741,
                'body' => 'Ваш заказ № 1075 готов к выдаче',
                'to' => '+79990000011',
                'senderId' => 'rest',
                'from' => 'b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider',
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
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.send", b24.Params{
    	"fields": b24.Params{
    		"ownerId":  741,
    		"body":     "Ваш заказ № 1075 готов к выдаче",
    		"to":       "+79990000011",
    		"senderId": "rest",
    		"from":     "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.send: %w", err)
    }

    var result struct {
    	Item struct {
    		ID             int     `json:"id"`
    		MessageID      *int    `json:"messageId"`
    		DeliveryStatus *string `json:"deliveryStatus"`
    		CreatedTime    string  `json:"createdTime"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.MessageID)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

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
            "senderId": "rest",
            "from": "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider",
            "messageId": 31,
            "deliveryStatus": "queued",
            "id": 8721,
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
        "start": 1796210345,
        "finish": 1796210346.297522,
        "duration": 1.2975220680236816,
        "processing": 1,
        "date_start": "2026-12-02T14:19:05+03:00",
        "date_finish": "2026-12-02T14:19:06+03:00",
        "operating_reset_at": 1796210940,
        "operating": 1.353581190109253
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
[`object`](../../../data-types.md) | Отправленное сообщение со всеми полями. Состав полей тот же, что у [объекта item](./crm-entity-activity-sms-get-rest-v3.md#item) метода `crm.<тип>.activity.sms.get`. Поля `ownerId`, `toEntityTypeId` и `toEntityId` в ответ не попадают: элемент и получатель приходят в `bindings` и `communications` ||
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
                "message": "Канал недоступен или не подходит для сообщений этого типа. Укажите другой канал",
                "field": "senderId"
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
|| `fields` | Обязательное поле `fields` не указано | Передайте поля сообщения в `fields` ||
|| `ownerId` | В поле `ownerId` требуется тип данных `int` для такого запроса | Передайте идентификатор элемента числом ||
|| `to` | to must be a non-empty phone number | Передайте номер телефона в `to` ||
|| `body` | body must be a non-empty string | Передайте текст сообщения в `body` ||
|| `toEntityId` | toEntityTypeId and toEntityId are given together or not at all | Передайте `toEntityTypeId` и `toEntityId` вместе или не передавайте ни одно из них. Если не хватает `toEntityTypeId`, ошибка приходит по этому полю ||
|| `senderId` | Канал недоступен или не подходит для сообщений этого типа. Укажите другой канал | Канала нет среди каналов СМС или он не настроен. Возьмите канал с `canUse` = `true` из ответа метода [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) ||
|| `from` | Этот отправитель недоступен в выбранном канале. Укажите другого | Возьмите отправителя из `fromList` выбранного канала ||
|| `to` | Укажите номер телефона элемента CRM или его клиентов, доступных вам | Номера нет среди телефонов элемента и его клиентов, или он принадлежит не тому элементу, который указан в `toEntityTypeId` и `toEntityId`. Возьмите номер из `recipients` ||
|| `senderId` | Отправка сообщений недоступна. В вашем Битрикс24 не установлена «Служба сообщений» | Отправлять СМС на этом Битрикс24 нельзя. Сохраните отправленное другим способом сообщение методом [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) ||
|| `senderId` | Не удалось отправить сообщение через выбранный канал. Попробуйте еще раз или укажите другой канал | Канал отклонил сообщение, сообщение не отправлено и дело не создано. Повторите запрос позже или передайте другой канал ||
|| `-` | Дело не сохранено. Проверьте значения пользовательских полей дела | В Битрикс24 есть обязательное пользовательское поле дела, которое метод не заполняет. Если в настройках поля задан текст ошибки, он приходит по коду поля. Сообщение в этом случае не отправляется ||
|#

#### Ошибки валидации полей

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `senderId` | Не заполнено обязательное поле "senderId" | Передайте код канала. Также метод проверяет `body`, `to`, `from` и `ownerId` ||
|| `ownerId` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор элемента. Также метод проверяет `toEntityTypeId` и `toEntityId` ||
|| `id` | Поле "id" не доступно к заполнению | Уберите из `fields` поля, которых нет в таблице [Параметр fields](#fields) ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `SmsActivityDto` | Проверьте имена полей в `fields` по таблице [Параметр fields](#fields) ||
|#

#### Элемент не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999999` не найдена | Элемента из `ownerId` нет у этого типа объекта или у вас нет права на его изменение. Проверьте `ownerId` и имя метода ||
|#

#### Ключ идемпотентности использован повторно

Код ошибки: `BITRIX_REST_V3_EXCEPTION_IDEMPOTENCYKEYREUSEDEXCEPTION`, HTTP-статус **422**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Idempotency-Key уже использовался с другим телом запроса. Используйте новый ключ для другого запроса | Для нового сообщения передайте новый `Idempotency-Key`. Прежний ключ отправляйте только при повторе того же запроса ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Для `crm.lead.activity.sms.send`: лиды выключены на Битрикс24. Включите лиды или отправляйте СМС из элемента другого типа объекта ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.Sms.send` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.deal.activity.sms.send`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов КЭДО методов СМС нет ||
|#

Если канал отправил сообщение, но дело не сохранилось, метод отвечает внутренней ошибкой сервера. Сообщение при этом уже ушло клиенту, но в элементе его нет. Не повторяйте отправку, чтобы клиент не получил сообщение второй раз. Чтобы сообщение появилось в элементе, сохраните его методом [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md).

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-send-config-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
