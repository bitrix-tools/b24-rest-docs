# Получить настройки отправки СМС v 3.0 crm.<тип>.activity.sms.sendconfig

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

Метод `crm.<тип>.activity.sms.sendconfig` возвращает все, что нужно для отправки СМС из элемента CRM: каналы СМС с номерами отправителя, получателей с телефонами и канал, который пользователь выбрал по умолчанию.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.activity.sms.sendconfig` ||
|| Лид | `crm.lead.activity.sms.sendconfig` ||
|| Контакт | `crm.contact.activity.sms.sendconfig` ||
|| Компания | `crm.company.activity.sms.sendconfig` ||
|| Контакт поставщика | `crm.contractorcontact.activity.sms.sendconfig` ||
|| Контакт для подписи | `crm.documentcontact.activity.sms.sendconfig` ||
|| Компания-поставщик | `crm.contractorcompany.activity.sms.sendconfig` ||
|| Предложение | `crm.quote.activity.sms.sendconfig` ||
|| Счет | `crm.smartinvoice.activity.sms.sendconfig` ||
|| Документ CRM | `crm.smartdocument.activity.sms.sendconfig` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.activity.sms.sendconfig`, например `crm.smartprocess1038.activity.sms.sendconfig` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.activity.sms.sendconfig`, а не `crm.smartInvoice.activity.sms.sendConfig`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ownerId***
[`integer`](../../../data-types.md) | Идентификатор элемента CRM, из которого нужно отправить СМС. Элемент должен относиться к типу объекта из имени метода.

Идентификатор можно получить методом [crm.<тип>.list](../items/crm-entity-list-rest-v3.md) ||
|#

Вызовите метод перед [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md): из ответа берутся код канала `senderId`, отправитель `from` и номер получателя `to`. Номер получателя для [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) тоже должен быть среди телефонов из `recipients`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.activity.sms.sendconfig`

{% endnote %}

Примеры получают настройки отправки СМС из сделки. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerId":741}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.sendconfig
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerId":741,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.sendconfig
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsSendConfigResult = {
      isAvailable: boolean
      channels: Array<{
        id: string
        name: string
        shortName: string
        canUse: boolean
        isDefault: boolean
        isTemplatesBased: boolean
        fromList: Array<{ id: string; name: string; isDefault: boolean }>
      }>
      recipients: Array<{ entityTypeId: number; entityId: number; phones: string[] }>
      defaults: { senderId: string | null; from: string | null } | null
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsSendConfigResult>(
        'crm.deal.activity.sms.sendconfig',
        {
          ownerId: 741,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        const channel = result.channels.find(item => item.canUse)
        console.info(channel?.id, channel?.fromList, result.recipients)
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
      async function getSmsSendConfig() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.sendconfig',
            {
              ownerId: 741,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          const channel = result.channels.find(item => item.canUse)
          console.info(channel?.id, channel?.fromList, result.recipients)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSmsSendConfig)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.sendconfig"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "ownerId": 741,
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
                'crm.deal.activity.sms.sendconfig',
                [
                    'ownerId' => 741,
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
        'crm.deal.activity.sms.sendconfig',
        {
            ownerId: 741,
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
        'crm.deal.activity.sms.sendconfig',
        [
            'ownerId' => 741,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.sendconfig", b24.Params{
    	"ownerId": 741,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.sendconfig: %w", err)
    }

    var result struct {
    	IsAvailable bool `json:"isAvailable"`
    	Channels    []struct {
    		ID       string `json:"id"`
    		Name     string `json:"name"`
    		CanUse   bool   `json:"canUse"`
    		FromList []struct {
    			ID        string `json:"id"`
    			Name      string `json:"name"`
    			IsDefault bool   `json:"isDefault"`
    		} `json:"fromList"`
    	} `json:"channels"`
    	Recipients []struct {
    		EntityTypeID int      `json:"entityTypeId"`
    		EntityID     int      `json:"entityId"`
    		Phones       []string `json:"phones"`
    	} `json:"recipients"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.IsAvailable, len(result.Channels), len(result.Recipients))
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "isAvailable": true,
        "channels": [
            {
                "id": "rest",
                "name": "SMS через REST API",
                "shortName": "REST",
                "canUse": true,
                "isDefault": false,
                "isTemplatesBased": false,
                "fromList": [
                    {
                        "id": "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider",
                        "name": "[SMS-рассылки] Основной отправитель",
                        "isDefault": true
                    },
                    {
                        "id": "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsreserve",
                        "name": "[SMS-рассылки] Резервный отправитель",
                        "isDefault": false
                    }
                ]
            }
        ],
        "recipients": [
            {
                "entityTypeId": 3,
                "entityId": 2297,
                "phones": [
                    "+79990000011"
                ]
            }
        ],
        "defaults": {
            "senderId": null,
            "from": null
        }
    },
    "time": {
        "start": 1796210315,
        "finish": 1796210315.577907,
        "duration": 0.5779070854187012,
        "processing": 0,
        "date_start": "2026-12-02T14:18:35+03:00",
        "date_finish": "2026-12-02T14:18:35+03:00",
        "operating_reset_at": 1796210880,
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
|| **result.isAvailable**
[`boolean`](../../../data-types.md) | Признак, что в Битрикс24 можно отправлять сообщения.

Возможные значения:

- `true` — служба сообщений установлена
- `false` — служба сообщений не установлена. В этом случае `channels` и `recipients` — пустые массивы, `defaults` — `null` ||
|| **result.channels**
[`object[]`](../../../data-types.md) | Каналы СМС в порядке службы сообщений. В список попадают только каналы, у которых есть хотя бы один отправитель СМС. Если каналов нет, массив пустой. [Описание объекта](#channels) ||
|| **result.recipients**
[`object[]`](../../../data-types.md) | Получатели с телефонами: сам элемент, его контакты и компании, которые пользователь может просматривать. Порядок тот же, что в редакторе сообщений в карточке элемента. [Описание объекта](#recipients) ||
|| **result.defaults**
[```object | null```](../../../data-types.md) | Канал и отправитель, которые пользователь выбрал по умолчанию в редакторе сообщений в карточке элемента. Если пользователь их не выбирал, берутся общие настройки Битрикс24. [Описание объекта](#defaults) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект channels {#channels}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../../data-types.md) | Код канала. Передается в поле `senderId` метода [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md), например `rest` — СМС-провайдер приложения ||
|| **name**
[`string`](../../../data-types.md) | Название канала ||
|| **shortName**
[`string`](../../../data-types.md) | Краткое название канала ||
|| **canUse**
[`boolean`](../../../data-types.md) | Признак, что канал настроен и через него можно отправлять сообщения.

Возможные значения:

- `true` — канал можно передать в `senderId`
- `false` — канал не настроен, метод `send` его не примет ||
|| **isDefault**
[`boolean`](../../../data-types.md) | Признак канала по умолчанию в Битрикс24 ||
|| **isTemplatesBased**
[`boolean`](../../../data-types.md) | Признак канала, который отправляет сообщения только по шаблонам ||
|| **fromList**
[`object[]`](../../../data-types.md) | Отправители канала: номера или имена, от которых уходит СМС. [Описание объекта](#from-list) ||
|#

#### Объект fromList {#from-list}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../../../data-types.md) | Идентификатор отправителя. Передается в поле `from` метода [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) ||
|| **name**
[`string`](../../../data-types.md) | Название отправителя. У СМС-провайдера приложения в квадратных скобках указано название приложения ||
|| **isDefault**
[`boolean`](../../../data-types.md) | Признак отправителя по умолчанию в канале ||
|#

#### Объект recipients {#recipients}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа объекта CRM получателя, например `3` — контакт, `4` — компания ||
|| **entityId**
[`integer`](../../../data-types.md) | Идентификатор элемента CRM получателя ||
|| **phones**
[`string[]`](../../../data-types.md) | Телефоны получателя. Один из них передается в поле `to` методов [crm.<тип>.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) и [crm.<тип>.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) ||
|#

#### Объект defaults {#defaults}

#|
|| **Название**
`тип` | **Описание** ||
|| **senderId**
[```string | null```](../../../data-types.md) | Код канала по умолчанию, `null` — канал не выбран ||
|| **from**
[```string | null```](../../../data-types.md) | Идентификатор отправителя по умолчанию, `null` — отправитель не выбран ||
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
                "message": "Обязательное поле `ownerId` не указано",
                "field": "ownerId"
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
|| `ownerId` | Обязательное поле `ownerId` не указано | Передайте идентификатор элемента в `ownerId` ||
|| `ownerId` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор элемента ||
|| `ownerId` | В поле `ownerId` требуется тип данных `int` для такого запроса | Передайте идентификатор элемента числом ||
|#

#### Элемент не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999999` не найдена | Элемента из `ownerId` нет у этого типа объекта или у вас нет права на его просмотр. Проверьте `ownerId` и имя метода ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Для `crm.lead.activity.sms.sendconfig`: лиды выключены на Битрикс24. Включите лиды или отправляйте СМС из элемента другого типа объекта ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.activity.sms.sendConfig` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.deal.activity.sms.sendconfig`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов КЭДО методов СМС нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
