# Создать счет или предложение из сделки v 3.0 crm.deal.convert

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр сделки и на добавление счетов или предложений

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.deal.convert` создает на основании сделки счет или предложение и возвращает идентификатор и ссылку на созданный документ.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор сделки. Идентификаторы сделок можно получить методом [crm.deal.list](./crm-entity-list-rest-v3.md) ||
|| **entityTypeIds***
[`integer[]`](../../../data-types.md) | Массив с одним идентификатором типа документа, который нужно создать.

Возможные значения:

- `[31]` — счет
- `[7]` — предложение

За один вызов метод создает один документ. Чтобы создать из сделки и счет, и предложение, вызовите метод дважды ||
|| **fields**
[`object`](../../../data-types.md) | Значения полей создаваемого документа. Подробнее — в разделе [Параметр fields](#fields) ||
|| **userFieldsSync**
[`string`](../../../data-types.md) | Что делать с пользовательскими полями сделки, которых нет у документа.

Возможные значения:

- `create` — добавить недостающие пользовательские поля в документ этого типа и перенести в них значения из сделки. Поля добавляются во все документы этого типа. Значение может передать только администратор CRM, для счета также учитываются ограничения тарифа на количество полей
- `skip` — создать документ без недостающих полей

Если параметр не передан, а у документа есть не все пользовательские поля сделки, метод вернет [ошибку](#userfields-not-synchronized) со списком недостающих полей и документ не создаст ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **smartInvoice**
[`object`](../../../data-types.md) | Поля счета. Передавайте, если `entityTypeIds` равно `[31]`.

Подходят поля, которые принимает метод `crm.smartinvoice.add`. Список полей — на странице [Поля счета в REST 3.0](./fields-smart-invoice.md) ||
|| **quote**
[`object`](../../../data-types.md) | Поля предложения. Передавайте, если `entityTypeIds` равно `[7]`.

Подходят поля, которые принимает метод `crm.quote.add`. Список полей — на странице [Поля предложения в REST 3.0](./fields-quote.md) ||
|#

Метод создает документ так же, как кнопка создания счета или предложения в карточке сделки. В документ переносятся название, сумма, валюта, компания, контакты и товары сделки, а сам документ привязывается к сделке. Значения из `fields` заменяют перенесенные из сделки.

Ограничения для `fields`:

- валюта `currencyId` должна совпадать с валютой сделки. Другую валюту метод не принимает
- привязку к сделке `relatedDealId` у счета и `dealId` у предложения не передавайте: сделку задает параметр `id`
- клиента `companyId`, `contactsId` и свою компанию `myCompanyId` не передавайте: они переносятся из сделки. На каждое такое поле метод возвращает отдельную ошибку валидации
- поля с пометкой «только чтение», например `id`, метод не принимает
- если у приложения или вебхука доступ только к отдельным полям, поля из `fields` проверяются по этому списку

Метод не проверяет, есть ли у сделки другие счета или предложения: каждый вызов создает новый документ. Товары сделки, которые уже есть в другом счете этой сделки, в новый счет не переносятся. Так же с товарами в предложениях. Если все товары уже в других документах, новый документ создается без товаров и с суммой `0`.

Имя метода пишется в нижнем регистре: `crm.deal.convert`. На имя `crm.deal.Convert` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.convert`

{% endnote %}

Примеры создают счет из сделки `9787` с названием «Счет по договору поставки» и без пользовательских полей, которых нет у счетов.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9787,"entityTypeIds":[31],"userFieldsSync":"skip","fields":{"smartInvoice":{"title":"Счет по договору поставки"}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.convert
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9787,"entityTypeIds":[31],"userFieldsSync":"skip","fields":{"smartInvoice":{"title":"Счет по договору поставки"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.convert
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ConvertResult = {
      dealId: number
      entities: {
        entityTypeId: number
        id: number
        action: string
        url: string
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<ConvertResult>(
        'crm.deal.convert',
        {
          id: 9787,
          entityTypeIds: [31],
          userFieldsSync: 'skip',
          fields: {
            smartInvoice: {
              title: 'Счет по договору поставки',
            },
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.entities.forEach((entity) => {
          console.info('Created:', entity.entityTypeId, entity.id, entity.url)
        })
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
      async function convertDeal() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.convert',
            {
              id: 9787,
              entityTypeIds: [31],
              userFieldsSync: 'skip',
              fields: {
                smartInvoice: {
                  title: 'Счет по договору поставки',
                },
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.entities.forEach((entity) => {
            console.info('Created:', entity.entityTypeId, entity.id, entity.url)
          })
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', convertDeal)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.convert"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 9787,
                "entityTypeIds": [31],
                "userFieldsSync": "skip",
                "fields": {
                    "smartInvoice": {
                        "title": "Счет по договору поставки",
                    },
                },
            },
            prefer_version=3,
        )
        for entity in response["result"]["entities"]:
            print(entity["entityTypeId"], entity["id"], entity["url"])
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
                'crm.deal.convert',
                [
                    'id' => 9787,
                    'entityTypeIds' => [31],
                    'userFieldsSync' => 'skip',
                    'fields' => [
                        'smartInvoice' => [
                            'title' => 'Счет по договору поставки',
                        ],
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
        'crm.deal.convert',
        {
            id: 9787,
            entityTypeIds: [31],
            userFieldsSync: 'skip',
            fields: {
                smartInvoice: {
                    title: 'Счет по договору поставки',
                },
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
        'crm.deal.convert',
        [
            'id' => 9787,
            'entityTypeIds' => [31],
            'userFieldsSync' => 'skip',
            'fields' => [
                'smartInvoice' => [
                    'title' => 'Счет по договору поставки',
                ],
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
    res, err := client.Core().Call(ctx, "crm.deal.convert", b24.Params{
    	"id":             9787,
    	"entityTypeIds":  []int{31},
    	"userFieldsSync": "skip",
    	"fields": map[string]any{
    		"smartInvoice": map[string]any{
    			"title": "Счет по договору поставки",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.convert: %w", err)
    }

    var result struct {
    	DealID   int `json:"dealId"`
    	Entities []struct {
    		EntityTypeID int    `json:"entityTypeId"`
    		ID           int    `json:"id"`
    		Action       string `json:"action"`
    		URL          string `json:"url"`
    	} `json:"entities"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, entity := range result.Entities {
    	fmt.Println(entity.EntityTypeID, entity.ID, entity.URL)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "dealId": 9787,
        "entities": [
            {
                "entityTypeId": 31,
                "id": 165,
                "action": "created",
                "url": "https://example.bitrix24.ru/crm/type/31/details/165/"
            }
        ]
    },
    "time": {
        "start": 1796210436,
        "finish": 1796210436.603966,
        "duration": 0.6039659976959229,
        "processing": 0,
        "date_start": "2026-12-02T14:20:36+03:00",
        "date_finish": "2026-12-02T14:20:36+03:00",
        "operating_reset_at": 1796211000,
        "operating": 0.3754749298095703
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.dealId**
[`integer`](../../../data-types.md) | Идентификатор сделки, из которой создан документ ||
|| **result.entities**
[`object[]`](../../../data-types.md) | Массив созданных документов. Подробнее — в разделе [Объект документа](#entity) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект документа {#entity}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа документа:

- `31` — счет
- `7` — предложение ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор документа. Данные счета возвращает метод [crm.smartinvoice.get](./crm-entity-get-rest-v3.md), предложения — метод [crm.quote.get](./crm-entity-get-rest-v3.md) ||
|| **action**
[`string`](../../../data-types.md) | Что метод сделал с документом. Метод всегда возвращает `created` — документ создан ||
|| **url**
[`string`](../../../data-types.md) | Адрес карточки документа в Битрикс24 ||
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
                "message": "Pass [31] for a smart invoice or [7] for an estimate in entityTypeIds",
                "field": "entityTypeIds"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Сделка не найдена

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Проверьте идентификатор сделки. Сделки с таким `id` нет, она удалена или у пользователя нет права на ее просмотр ||
|#

#### Пользовательские поля не синхронизированы {#userfields-not-synchronized}

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | This document type is missing some custom fields from the deal. Set userFieldsSync to create to add them to the document type or to skip to leave them out | У документа нет части пользовательских полей сделки. Передайте `userFieldsSync`: `create` — чтобы добавить поля в документ, `skip` — чтобы создать документ без них ||
|#

Список недостающих полей метод возвращает в `error.details.fields`. Для каждого поля — тип документа `entityTypeId`, код поля `field`, название `title` и текст `message`:

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION",
        "message": "This document type is missing some custom fields from the deal. Set userFieldsSync to create to add them to the document type or to skip to leave them out",
        "details": {
            "fields": [
                {
                    "entityTypeId": 31,
                    "field": "UF_CRM_1740471712",
                    "title": "Аванс",
                    "message": "The field is missing or invalid"
                }
            ]
        }
    }
}
```

Пользовательские поля документа можно получить методом [crm.<тип>.field.custom.list](../fields/crm-entity-field-custom-list-rest-v3.md).

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` сделки ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте идентификатор числом ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `entityTypeIds` | Pass a list with one document type ID in entityTypeIds | Параметр не передан, массив пуст или в нем больше одного значения. Передайте массив с одним значением: `[31]` или `[7]` ||
|| `entityTypeIds` | Pass [31] for a smart invoice or [7] for an estimate in entityTypeIds | Метод создает только счет и предложение. Передайте `[31]` или `[7]` числом, не строкой ||
|| `entityTypeIds` | В поле `entityTypeIds` требуется тип данных `array` для такого запроса | Передайте идентификатор типа в массиве: `[31]`, а не `31` ||
|| `userFieldsSync` | Set userFieldsSync to create to add the missing custom fields to the document type, or to skip to leave them out | Передайте `create` или `skip` ||
|| `fields` | В поле `fields` требуется тип данных `array` для такого запроса | Передайте `fields` объектом ||
|| `fields.quote` | Pass fields for the document type specified in entityTypeIds. Use fields.smartInvoice for a smart invoice or fields.quote for an estimate | Ключ в `fields` не совпадает с типом документа. Для счета передайте `fields.smartInvoice`, для предложения — `fields.quote` ||
|| `fields.smartInvoice.currencyId` | Use the same currency as the deal or omit the currency field | Передайте валюту сделки или не передавайте `currencyId`. Валюту сделки возвращает метод [crm.deal.get](./crm-entity-get-rest-v3.md) ||
|| `fields.smartInvoice.relatedDealId` | Pass the source deal ID in id. Remove the deal reference from fields | Уберите привязку к сделке из `fields`, сделку задает параметр `id` ||
|| `fields.smartInvoice.id` | Поле "id" не доступно к заполнению | Уберите из `fields` поле только для чтения ||
|#

В `field` метод указывает путь к полю с ошибкой: для предложения — `fields.quote.currencyId`, для счета — `fields.smartInvoice.currencyId`.

#### Неизвестное поле

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `unknownField` для сущности `EntityTypeSmartInvoiceDto` | В `fields.smartInvoice` или `fields.quote` передано поле, которого нет у документа. Проверьте имя поля по странице [Поля счета в REST 3.0](./fields-smart-invoice.md) или [Поля предложения в REST 3.0](./fields-quote.md) ||
|#

#### Отказы конвертации {#conversion-refusals}

Эти ошибки метод возвращает, когда документ создать нельзя из-за прав пользователя, настроек Битрикс24 или сбоя при создании. Все коды начинаются с `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_`. Подробности ошибки приходят в `error.details`: поля с ошибками — в `fields`, созданные документы — в `entities`, шаг, на котором произошел сбой, — в `failedStep`.

#|
|| **Код** | **HTTP-статус** | **Описание ошибки** | **Как исправить** ||
|| `..._DEALACCESSDENIEDEXCEPTION` | 403 | You don't have permission to view this deal | Выполните метод от пользователя с правом на просмотр сделки ||
|| `..._TARGETCREATEACCESSDENIEDEXCEPTION` | 403 | You don't have permission to create a document from this deal | Выполните метод от пользователя с правом на добавление счетов или предложений ||
|| `..._USERFIELDSSYNCACCESSDENIEDEXCEPTION` | 403 | Only a CRM administrator can create the missing custom fields | Значение `create` в `userFieldsSync` может передать только администратор CRM. Передайте `skip` или выполните метод от администратора ||
|| `..._SMARTINVOICESDISABLEDEXCEPTION` | 400 | Smart invoices are disabled in the CRM settings | Включите счета в настройках CRM или создайте предложение: `entityTypeIds` — `[7]` ||
|| `..._AUTOCREATIONDISABLEDEXCEPTION` | 400 | Automatic creation of documents from deals is disabled | Включите создание документов из сделки в настройках CRM ||
|| `..._TARGETNOTSUPPORTEDEXCEPTION` | 400 | You cannot create a document of the specified type from this deal | Сделка — шаблон регулярной сделки, или из нее уже создано предложение. Создавайте документы из обычной сделки ||
|| `..._TARGETFIELDSINVALIDEXCEPTION` | 400 | Check the document fields in the error list. Pass the corrected values in fields.smartInvoice for a smart invoice or fields.quote for an estimate | Исправьте поля из `error.details.fields` и повторите вызов ||
|| `..._CONVERSIONINPROGRESSEXCEPTION` | 409 | This deal is already being converted to this document type. Try again later | Повторите вызов позже ||
|| `..._CONVERSIONPARTIALLYAPPLIEDEXCEPTION` | 400 | The document was created, but one step failed. Open the document and check its details | Документ создан, его данные — в `error.details.entities`. Не повторяйте вызов: он создаст еще один документ ||
|| `..._CONVERSIONOUTCOMEUNKNOWNEXCEPTION` | 500 | We couldn't verify whether the document was created. Check the deal documents. Don't resend the request because it could create a duplicate | Найдите документы сделки методами [crm.smartinvoice.list](./crm-entity-list-rest-v3.md) по полю `relatedDealId` или [crm.quote.list](./crm-entity-list-rest-v3.md) по полю `dealId`, прежде чем повторять вызов ||
|| `..._CONVERSIONFAILEDEXCEPTION` | 400 | Couldn't create a document from the deal | Проверьте сделку и параметры запроса и повторите вызов ||
|#

Пример ответа при отсутствии прав на сделку:

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_DEALACCESSDENIEDEXCEPTION",
        "message": "You don't have permission to view this deal"
    }
}
```

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.Convert` не найден | Напишите имя метода в нижнем регистре: `crm.deal.convert` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./fields-deal.md)
- [{#T}](./fields-smart-invoice.md)
- [{#T}](./fields-quote.md)
- [{#T}](./crm-quote-convert-rest-v3.md)
- [{#T}](../product-rows/crm-entity-product-row-list-rest-v3.md)
