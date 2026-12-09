# Сохранить отправленное СМС v 3.0 crm.<тип>.activity.sms.add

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

Метод `crm.<тип>.activity.sms.add` сохраняет делом элемента CRM СМС, которое уже отправлено другим способом, например через внешний сервис рассылок. Сам метод сообщение не отправляет.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.sms.add` ||
|| Лид | `crm.lead.activity.sms.add` ||
|| Контакт | `crm.contact.activity.sms.add` ||
|| Компания | `crm.company.activity.sms.add` ||
|| Контакт поставщика | `crm.contractorcontact.activity.sms.add` ||
|| Контакт для подписи | `crm.documentcontact.activity.sms.add` ||
|| Компания-поставщик | `crm.contractorcompany.activity.sms.add` ||
|| Предложение | `crm.quote.activity.sms.add` ||
|| Счет | `crm.smartinvoice.activity.sms.add` ||
|| Документ CRM | `crm.smartdocument.activity.sms.add` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.sms.add`, например `crm.smartprocess1038.activity.sms.add` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.sms.add`, а не `crm.smartInvoice.activity.Sms.add`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Поля сообщения. Обязательные поля — `ownerId`, `body` и `to`. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор элемента CRM, к которому относится сообщение. Элемент должен относиться к типу объекта из имени метода. В ответе поле не приходит.

Идентификатор можно получить методом [crm.<тип>.list](../items/crm-entity-list-rest-v3.md) ||
|| **body***
[`string`](../../../data-types.md) | Текст сообщения. Пустая строка и строка из пробелов не принимаются ||
|| **to***
[`string`](../../../data-types.md) | Номер телефона получателя. Номер должен быть среди телефонов самого элемента или его контактов и компаний, которые вам доступны.

Номера получателей возвращает метод [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) в массиве `recipients` ||
|| **toEntityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа объекта CRM, которому принадлежит номер `to`, например `3` — контакт. Передается вместе с `toEntityId`. В ответе поле не приходит ||
|| **toEntityId**
[`integer`](../../../data-types.md) | Идентификатор элемента CRM, которому принадлежит номер `to`. Передается вместе с `toEntityTypeId`. В ответе поле не приходит ||
|#

Поля `toEntityTypeId` и `toEntityId` уточняют получателя, если один номер есть у нескольких клиентов элемента. Без них получателем становится первый элемент из `recipients`, у которого есть этот номер.

Сохраненное сообщение:

- становится завершенным исходящим делом с `providerId` = `CRM_SMS`, ответственный — пользователь, который вызвал метод
- привязывается к элементу из `ownerId` и к получателю
- приходит с пустыми `senderId`, `from`, `messageId` и `deliveryStatus`: сообщение не проходило через службу сообщений Битрикс24

Метод не учитывает заголовок `Idempotency-Key`: повтор запроса с тем же ключом создаст второе дело. Чтобы отправить СМС и сохранить его одним вызовом, используйте метод [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.sms.add`

{% endnote %}

Примеры сохраняют в сделке СМС, которое отправлено контакту сделки через внешний сервис. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":741,"body":"Ваш заказ № 1075 готов к выдаче","to":"+79990000011","toEntityTypeId":3,"toEntityId":2297}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":741,"body":"Ваш заказ № 1075 готов к выдаче","to":"+79990000011","toEntityTypeId":3,"toEntityId":2297},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.add
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsAddResult = {
      item: {
        id: number
        body: string
        to: string | null
        deliveryStatus: string | null
        createdTime: string
        bindings: Array<{ entityTypeId: number; entityId: number }>
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsAddResult>(
        'crm.deal.activity.sms.add',
        {
          fields: {
            ownerId: 741,
            body: 'Ваш заказ № 1075 готов к выдаче',
            to: '+79990000011',
            toEntityTypeId: 3,
            toEntityId: 2297,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('SMS saved:', result.item.id)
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
      async function addSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.add',
            {
              fields: {
                ownerId: 741,
                body: 'Ваш заказ № 1075 готов к выдаче',
                to: '+79990000011',
                toEntityTypeId: 3,
                toEntityId: 2297,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('SMS saved:', result.item.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addSms)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "ownerId": 741,
                    "body": "Ваш заказ № 1075 готов к выдаче",
                    "to": "+79990000011",
                    "toEntityTypeId": 3,
                    "toEntityId": 2297,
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
                'crm.deal.activity.sms.add',
                [
                    'fields' => [
                        'ownerId' => 741,
                        'body' => 'Ваш заказ № 1075 готов к выдаче',
                        'to' => '+79990000011',
                        'toEntityTypeId' => 3,
                        'toEntityId' => 2297,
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
        'crm.deal.activity.sms.add',
        {
            fields: {
                ownerId: 741,
                body: 'Ваш заказ № 1075 готов к выдаче',
                to: '+79990000011',
                toEntityTypeId: 3,
                toEntityId: 2297,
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
        'crm.deal.activity.sms.add',
        [
            'fields' => [
                'ownerId' => 741,
                'body' => 'Ваш заказ № 1075 готов к выдаче',
                'to' => '+79990000011',
                'toEntityTypeId' => 3,
                'toEntityId' => 2297,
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
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.add", b24.Params{
    	"fields": b24.Params{
    		"ownerId":        741,
    		"body":           "Ваш заказ № 1075 готов к выдаче",
    		"to":             "+79990000011",
    		"toEntityTypeId": 3,
    		"toEntityId":     2297,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.add: %w", err)
    }

    var result struct {
    	Item struct {
    		ID          int     `json:"id"`
    		Body        string  `json:"body"`
    		To          *string `json:"to"`
    		CreatedTime string  `json:"createdTime"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.Body)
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
[`object`](../../../data-types.md) | Сохраненное сообщение со всеми полями. Состав полей тот же, что у [объекта item](./crm-entity-activity-sms-get-rest-v3.md#item) метода `crm.<тип>.activity.sms.get`. Поля `ownerId`, `toEntityTypeId` и `toEntityId` в ответ не попадают: элемент и получатель приходят в `bindings` и `communications` ||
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
                "message": "Укажите номер телефона элемента CRM или его клиентов, доступных вам",
                "field": "to"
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
|| `to` | Укажите номер телефона элемента CRM или его клиентов, доступных вам | Номера нет среди телефонов элемента и его клиентов, или он принадлежит не тому элементу, который указан в `toEntityTypeId` и `toEntityId`. Возьмите номер из `recipients` в ответе метода [crm.<тип>.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) ||
|| `toEntityId` | toEntityTypeId and toEntityId are given together or not at all | Передайте `toEntityTypeId` и `toEntityId` вместе или не передавайте ни одно из них. Если не хватает `toEntityTypeId`, ошибка приходит по этому полю ||
|| `-` | Дело не сохранено. Проверьте значения пользовательских полей дела | В Битрикс24 есть обязательное пользовательское поле дела, которое метод не заполняет. Если в настройках поля задан текст ошибки, он приходит по коду поля. Уберите обязательность поля в настройках дел ||
|#

#### Ошибки валидации полей

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `body` | Не заполнено обязательное поле "body" | Передайте текст сообщения. Также метод проверяет `to` и `ownerId` ||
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

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Для `crm.lead.activity.sms.add`: лиды выключены на Битрикс24. Включите лиды или сохраняйте сообщение в элементе другого типа объекта ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.Sms.add` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.deal.activity.sms.add`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов КЭДО методов СМС нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-config-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
