# Конвертировать лид v 3.0 crm.lead.convert

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр и изменение лида и на добавление сделок, контактов или компаний

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.lead.convert` конвертирует лид: создает из него сделку, контакт или компанию либо привязывает существующие контакт и компанию. Метод работает так же, как конвертация в карточке лида, и возвращает созданные и привязанные элементы.

После конвертации лид переходит в успешную стадию: `stageId` равен `CONVERTED`, `stageSemanticId` — `S`. Повторно конвертировать его нельзя: метод отвечает ошибкой [«Лид уже сконвертирован»](#already-converted).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор лида.

Идентификаторы лидов можно получить методом [crm.lead.list](./crm-entity-list-rest-v3.md) ||
|| **entityTypeIds**
[`integer[]`](../../../data-types.md) | Во что конвертировать лид — массив идентификаторов типов объектов.

Возможные значения:

- `2` — сделка
- `3` — контакт
- `4` — компания

Например, `[2, 3]` создает сделку и контакт. Если параметр не передан, метод конвертирует лид по схеме из настроек конвертации CRM ||
|| **categoryId**
[`integer`](../../../data-types.md) | Идентификатор воронки новой сделки. Идентификаторы воронок можно получить методом [crm.deal.category.list](../categories/crm-entity-category-list-rest-v3.md) ||
|| **contactId**
[`integer`](../../../data-types.md) | Идентификатор существующего контакта, который нужно привязать вместо создания нового. Идентификаторы контактов можно получить методом [crm.contact.list](./crm-entity-list-rest-v3.md) ||
|| **companyId**
[`integer`](../../../data-types.md) | Идентификатор существующей компании, которую нужно привязать вместо создания новой. Идентификаторы компаний можно получить методом [crm.company.list](./crm-entity-list-rest-v3.md) ||
|| **fields**
[`object`](../../../data-types.md) | Значения полей новых элементов. [Описание параметра](#fields) ||
|| **userFieldsSync**
[`string`](../../../data-types.md) | Что делать с пользовательскими полями лида, которых нет у сделок, контактов или компаний.

Возможные значения:

- `create` — добавить недостающие пользовательские поля в тип объекта и перенести в них значения из лида. Поля добавляются во все элементы этого типа. Значение может передать только администратор CRM
- `skip` — конвертировать без недостающих полей

Если параметр не передан, а у типа объекта есть не все пользовательские поля лида, метод вернет ошибку [«Пользовательские поля не синхронизированы»](#userfields-not-synchronized) и ничего не создаст ||
|#

### Параметр fields {#fields}

Значения полей передайте в ключе своего типа объекта: `deal`, `contact` или `company`. Они заменяют значения, которые метод переносит из лида.

#|
|| **Название**
`тип` | **Описание** ||
|| **deal**
[`object`](../../../data-types.md) | Поля новой сделки, например `{"title": "Поставка оборудования"}`. Подходят поля, которые принимает метод [crm.deal.add](./crm-entity-add-rest-v3.md). Список полей — на странице [Поля сделки в REST 3.0](./fields-deal.md) ||
|| **contact**
[`object`](../../../data-types.md) | Поля нового контакта. Список полей — на странице [Поля контакта в REST 3.0](./fields-contact.md) ||
|| **company**
[`object`](../../../data-types.md) | Поля новой компании. Список полей — на странице [Поля компании в REST 3.0](./fields-company.md) ||
|#

Ограничения для `fields`:

- передавайте только простые и пользовательские поля, кроме файлов. Связанные объекты и списки, например наблюдатели `observers`, вызывают ошибку валидации
- клиента `contactId`, `contactsId`, `companyId` не передавайте: существующие контакт и компанию задают параметры `contactId` и `companyId`
- воронку сделки `categoryId` не передавайте в `fields.deal`: ее задает параметр `categoryId`
- если передан параметр `contactId`, ключ `fields.contact` не передавайте, а если `companyId` — ключ `fields.company`

Обязательные поля сделки, контакта или компании должны быть заполнены после конвертации. Если значения нет ни в лиде, ни в `fields`, метод отвечает ошибкой [«Поля новых элементов не заполнены»](#target-fields-invalid) со списком полей.

Имя метода пишется в нижнем регистре: `crm.lead.convert`. На имя `crm.lead.Convert` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.lead.convert`

{% endnote %}

Примеры конвертируют лид `1001627` в сделку «Поставка оборудования» в воронке `0` и привязывают к ней существующий контакт `5057`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1001627,"entityTypeIds":[2],"categoryId":0,"contactId":5057,"fields":{"deal":{"title":"Поставка оборудования"}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.lead.convert
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1001627,"entityTypeIds":[2],"categoryId":0,"contactId":5057,"fields":{"deal":{"title":"Поставка оборудования"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.lead.convert
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type LeadConvertResult = {
      leadId: number
      entities: {
        entityTypeId: number
        id: number
        action: string
        url: string | null
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<LeadConvertResult>({
        method: 'crm.lead.convert',
        params: {
          id: 1001627,
          entityTypeIds: [2],
          categoryId: 0,
          contactId: 5057,
          fields: {
            deal: {
              title: 'Поставка оборудования',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.entities.forEach(entity => console.info(entity.entityTypeId, entity.id, entity.action))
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
      async function convertLead() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.lead.convert',
            params: {
              id: 1001627,
              entityTypeIds: [2],
              categoryId: 0,
              contactId: 5057,
              fields: {
                deal: {
                  title: 'Поставка оборудования',
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.entities.forEach(entity => console.info(entity.entityTypeId, entity.id, entity.action))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', convertLead)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.lead.convert"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1001627,
                "entityTypeIds": [2],
                "categoryId": 0,
                "contactId": 5057,
                "fields": {
                    "deal": {
                        "title": "Поставка оборудования",
                    },
                },
            },
            prefer_version=3,
        )
        for entity in response["result"]["entities"]:
            print(entity["entityTypeId"], entity["id"], entity["action"])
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
                'crm.lead.convert',
                [
                    'id' => 1001627,
                    'entityTypeIds' => [2],
                    'categoryId' => 0,
                    'contactId' => 5057,
                    'fields' => [
                        'deal' => [
                            'title' => 'Поставка оборудования',
                        ],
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
        'crm.lead.convert',
        {
            id: 1001627,
            entityTypeIds: [2],
            categoryId: 0,
            contactId: 5057,
            fields: {
                deal: {
                    title: 'Поставка оборудования',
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
        'crm.lead.convert',
        [
            'id' => 1001627,
            'entityTypeIds' => [2],
            'categoryId' => 0,
            'contactId' => 5057,
            'fields' => [
                'deal' => [
                    'title' => 'Поставка оборудования',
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
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.lead.convert", b24.Params{
    	"id":            1001627,
    	"entityTypeIds": []int{2},
    	"categoryId":    0,
    	"contactId":     5057,
    	"fields": b24.Params{
    		"deal": b24.Params{
    			"title": "Поставка оборудования",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.lead.convert: %w", err)
    }

    var result struct {
    	LeadID   int `json:"leadId"`
    	Entities []struct {
    		EntityTypeID int     `json:"entityTypeId"`
    		ID           int     `json:"id"`
    		Action       string  `json:"action"`
    		URL          *string `json:"url"`
    	} `json:"entities"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, e := range result.Entities {
    	fmt.Println(e.EntityTypeID, e.ID, e.Action)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1001627,
        "entityTypeIds": [2],
        "categoryId": 0,
        "contactId": 5057,
        "fields": {"deal": {"title": "Поставка оборудования"}}
    });
    let result: Value = client.call_json("crm.lead.convert", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "leadId": 1001627,
        "entities": [
            {
                "entityTypeId": 3,
                "id": 5057,
                "action": "linked",
                "url": "https://example.bitrix24.ru/crm/contact/details/5057/"
            },
            {
                "entityTypeId": 2,
                "id": 10229,
                "action": "created",
                "url": "https://example.bitrix24.ru/crm/deal/details/10229/"
            }
        ]
    },
    "time": {
        "start": 1797332181.374299,
        "finish": 1797332182.138906,
        "duration": 0.7646069526672363,
        "processing": 0.7496898174285889,
        "date_start": "2026-12-15T13:56:21+03:00",
        "date_finish": "2026-12-15T13:56:22+03:00",
        "operating_reset_at": 1797332580,
        "operating": 4.412466287612915
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.leadId**
[`integer`](../../../data-types.md) | Идентификатор сконвертированного лида ||
|| **result.entities**
[`object[]`](../../../data-types.md) | Созданные и привязанные элементы. Подробнее — в разделе [Объект элемента](#entity) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект элемента {#entity}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | Идентификатор типа объекта:

- `2` — сделка
- `3` — контакт
- `4` — компания ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор элемента. Данные элемента возвращает метод [crm.<тип>.get](./crm-entity-get-rest-v3.md) ||
|| **action**
[`string`](../../../data-types.md) | Что метод сделал с элементом:

- `created` — создал
- `linked` — привязал существующий элемент ||
|| **url**
[`string`](../../../data-types.md) | Адрес карточки элемента в Битрикс24 ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_TARGETFIELDSINVALIDEXCEPTION",
        "message": "Лид не сконвертирован: поля сделки, контакта или компании не заполнены или заполнены неверно",
        "details": {
            "fields": [
                {
                    "entityTypeId": 3,
                    "field": "UF_CRM_LCC_REQ_0804",
                    "title": "Live check required string 2026-08-04",
                    "message": "Не введено значение обязательного поля Live check required string 2026-08-04."
                }
            ]
        }
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Лид не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999999` не найдена | Проверьте идентификатор лида. Лида с таким `id` нет или он удален ||
|#

#### Поля новых элементов не заполнены {#target-fields-invalid}

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_TARGETFIELDSINVALIDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Лид не сконвертирован: поля сделки, контакта или компании не заполнены или заполнены неверно | Передайте значения полей из `error.details.fields` в `fields.deal`, `fields.contact` или `fields.company` и повторите вызов ||
|#

В `error.details.fields` метод перечисляет поля с ошибками: тип объекта `entityTypeId`, код поля `field`, название `title` и текст ошибки `message`. Чаще всего это обязательные пользовательские поля, которых нет у лида.

#### Пользовательские поля не синхронизированы {#userfields-not-synchronized}

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Лид не сконвертирован: в сделках, контактах или компаниях нет некоторых пользовательских полей лида. В параметре userFieldsSync укажите create, чтобы создать эти поля, или skip, чтобы конвертировать без них | Передайте `userFieldsSync`: `create` — чтобы добавить поля в тип объекта, `skip` — чтобы конвертировать без них ||
|#

Список недостающих полей метод возвращает в `error.details.fields`:

```json
{
    "error": {
        "code": "BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_USERFIELDSNOTSYNCHRONIZEDEXCEPTION",
        "message": "Лид не сконвертирован: в сделках, контактах или компаниях нет некоторых пользовательских полей лида. В параметре userFieldsSync укажите create, чтобы создать эти поля, или skip, чтобы конвертировать без них",
        "details": {
            "fields": [
                {
                    "entityTypeId": 4,
                    "field": "UF_CRM_1708410155",
                    "title": "Число1",
                    "message": "Такого поля нет в компаниях"
                }
            ]
        }
    }
}
```

#### Лид уже сконвертирован {#already-converted}

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_LEADALREADYCONVERTEDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Лид уже сконвертирован | Не повторяйте вызов. Элементы, созданные из лида, метод возвращает в `error.details.entities` в том же формате, что [объект элемента](#entity) ||
|#

#### Контакт или компания не найдены

Код ошибки: `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_LINKEDENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Контакт или компания для создания связи не найдены либо нет прав на их изменение | Проверьте `contactId` и `companyId`. Элемента нет или у пользователя нет права на его изменение ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` лида ||
|| `entityTypeIds` | Лид можно конвертировать только в сделку (2), контакт (3) и компанию (4) | Передайте в массиве числа `2`, `3` или `4`, не строки ||
|| `entityTypeIds` | Укажите, во что конвертировать лид: в сделку (2), контакт (3) или компанию (4) | Передайте непустой массив или не передавайте параметр ||
|| `entityTypeIds` | В поле `entityTypeIds` требуется тип данных `array` для такого запроса | Передайте идентификаторы типов массивом: `[2]`, а не `2` ||
|| `categoryId` | ID воронки не может быть отрицательным | Передайте идентификатор воронки сделок от `0` ||
|| `contactId` | ID контакта может быть только положительным числом | Передайте идентификатор существующего контакта ||
|| `companyId` | ID компании может быть только положительным числом | Передайте идентификатор существующей компании ||
|| `userFieldsSync` | Укажите create, чтобы создать недостающие пользовательские поля, или skip, чтобы конвертировать без них | Передайте `create` или `skip` ||
|| `fields.quote` | Значения полей можно передать только для сделки (deal), контакта (contact) и компании (company) | Передайте поля в ключах `deal`, `contact` или `company` ||
|| `fields.deal` | Передайте значения полей в виде объекта, где каждый ключ — код поля | Передайте поля объектом, например `{"title": "Поставка оборудования"}` ||
|| `fields.deal.categoryId` | ID воронки сделки передайте в параметре categoryId, а не в полях сделки | Перенесите воронку в параметр `categoryId` ||
|| `fields.deal.contactsId` | Связи с клиентами создаются при конвертации. ID существующих контакта и компании передайте в параметрах contactId и companyId | Уберите поле из `fields`, передайте контакт в `contactId`, компанию — в `companyId` ||
|| `fields.deal.observers` | Это поле нельзя задать при конвертации: принимаются только простые и пользовательские поля, кроме файлов | Уберите поле из `fields` и задайте его после конвертации методом [crm.deal.update](./crm-entity-update-rest-v3.md) ||
|| `fields.contact` | Контакт уже существует: связь с ним создаётся по contactId, поэтому значения его полей не принимаются | Уберите `fields.contact` или параметр `contactId` ||
|#

В `field` метод указывает путь к полю с ошибкой, например `fields.deal.categoryId` или `fields.company`.

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `EntityTypeDealDto` | Уберите поле, которого нет у типа объекта. Имена полей — на страницах [Поля сделки](./fields-deal.md), [Поля контакта](./fields-contact.md) и [Поля компании](./fields-company.md) ||
|#

#### Другие отказы конвертации {#conversion-refusals}

Эти ошибки метод возвращает, когда лид нельзя конвертировать из-за прав пользователя, настроек CRM или сбоя на одном из шагов. Все коды начинаются с `BITRIX_CRM_V2_INFRASTRUCTURE_REST_EXCEPTION_CONVERSION_`. Подробности приходят в `error.details`: поля с ошибками — в `fields`, созданные элементы — в `entities`.

Тексты ошибок приходят на языке ответа, в таблице — русский вариант.

#|
|| **Код** | **HTTP-статус** | **Описание ошибки** | **Как исправить** ||
|| `..._LEADACCESSDENIEDEXCEPTION` | 403 | Недостаточно прав доступа для просмотра или изменения лида | Выполните метод от имени пользователя с правом на просмотр и изменение лида ||
|| `..._LEADSTATUSACCESSDENIEDEXCEPTION` | 403 | Недостаточно прав доступа для перевода лида в статус «Сконвертирован» | Выполните метод от имени пользователя с правом перевести лид в стадию `CONVERTED` ||
|| `..._TARGETCREATEACCESSDENIEDEXCEPTION` | 403 | Лид не сконвертирован: нет прав на создание сделки, контакта или компании | Выполните метод от имени пользователя с правом на добавление элементов этого типа, в этой воронке и стадии ||
|| `..._USERFIELDSSYNCACCESSDENIEDEXCEPTION` | 403 | Создать недостающие пользовательские поля при конвертации может только администратор CRM | Передайте `skip` или выполните метод от имени администратора CRM: только он может передать `create` ||
|| `..._LEADSDISABLEDEXCEPTION` | 400 | Лид не сконвертирован: лиды выключены в настройках CRM. Включить их может администратор CRM | Включите лиды методом [crm.lead.enable](../lead-mode/crm-lead-enable-rest-v3.md) ||
|| `..._AUTOCREATIONDISABLEDEXCEPTION` | 400 | Лид не сконвертирован: в настройках CRM выключено создание контактов, компаний и сделок без участия пользователя | Включите автоматическое создание элементов при конвертации в настройках CRM ||
|| `..._LEADREQUIREDFIELDSEXCEPTION` | 400 | Лид не сконвертирован: в нём не заполнены обязательные поля | Заполните обязательные поля лида методом [crm.lead.update](./crm-entity-update-rest-v3.md) ||
|| `..._TARGETNOTSUPPORTEDEXCEPTION` | 400 | Лид не сконвертирован: его нельзя конвертировать в запрошенные элементы или они не указаны. Повторный лид конвертируется только в сделку | Конвертируйте повторный лид только в сделку: `entityTypeIds` — `[2]` ||
|| `..._LINKEDENTITYCONFLICTEXCEPTION` | 400 | Лид не сконвертирован: из него уже созданы контакт, компания или сделка. Нельзя заменить их указанными элементами или создать с ними связь | Не передавайте `contactId` или `companyId`: из лида уже создан другой элемент ||
|| `..._CONVERSIONINPROGRESSEXCEPTION` | 409 | Этот лид уже конвертируется в другом запросе. Повторите попытку позже | Повторите вызов позже ||
|| `..._CONVERSIONPARTIALLYAPPLIEDEXCEPTION` | 400 | Лид сконвертирован не полностью: один из шагов не выполнен. Созданные элементы не удалены. Повторный вызов со связью с этими элементами не создаст дублей | Проверьте элементы из `error.details.entities` и повторите вызов, передав их в `contactId` и `companyId` ||
|| `..._CONVERSIONFAILEDEXCEPTION` | 400 | Не удалось сконвертировать лид. Ничего не создано, лид не изменён | Проверьте лид и параметры запроса и повторите вызов ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.lead.Convert` не найден | Напишите имя метода в нижнем регистре: `crm.lead.convert` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./fields-lead.md)
- [{#T}](./fields-deal.md)
- [{#T}](./crm-deal-convert-rest-v3.md)
- [{#T}](./crm-quote-convert-rest-v3.md)
- [{#T}](../lead-mode/index.md)
