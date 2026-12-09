# Сделать привязанную компанию основной у контакта v 3.0 crm.contact.setprimarycompany

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение контакта

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.contact.setprimarycompany` делает основной одну из компаний, которые уже привязаны к контакту.

Для контакта поставщика используйте метод `crm.contractorcontact.setprimarycompany`, для контакта для подписи — `crm.documentcontact.setprimarycompany`. Параметры и ответ у них такие же. [Подробнее о группах методов](./index.md#system-categories)

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор контакта. Идентификаторы контактов можно получить методом [crm.contact.list](./crm-entity-list-rest-v3.md) ||
|| **companyId***
[`integer`](../../../data-types.md) | Идентификатор компании, которую нужно сделать основной. Компания должна быть в поле `companiesId` контакта. Привязанные компании возвращает метод [crm.contact.get](./crm-entity-get-rest-v3.md) ||
|#

Основная компания — та, чей идентификатор контакт возвращает в поле `companyId`. Все привязанные компании перечислены в поле `companiesId`. Метод не привязывает новую компанию: сначала добавьте ее методом [crm.contact.addfieldvalue](./crm-entity-add-field-value-rest-v3.md) с полем `companiesId`.

Метод ставит компанию первой в списке `companiesId`, остальные компании сохраняют свой порядок. Если компания уже основная, метод отвечает `true` и ничего не меняет. В методе прошлой версии [crm.contact.company.items.set](../../contacts/company/crm-contact-company-items-set.md) основную компанию задает флаг `IS_PRIMARY`.

Имя метода пишется в нижнем регистре: `crm.contact.setprimarycompany`. На имя `crm.contact.setPrimaryCompany` метод отвечает ошибкой [«Метод не найден»](#method-not-found). У сделки, лида и других типов объектов метода нет. Основной контакт элемента меняет метод [crm.<тип>.setprimarycontact](./crm-entity-set-primary-contact-rest-v3.md).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.contact.setprimarycompany`

{% endnote %}

Примеры делают основной компанию `3159` у контакта `3215`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":3215,"companyId":3159}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.contact.setprimarycompany
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":3215,"companyId":3159,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.contact.setprimarycompany
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SetPrimaryCompanyResult = {
      result: boolean
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SetPrimaryCompanyResult>(
        'crm.contact.setprimarycompany',
        {
          id: 3215,
          companyId: 3159,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Primary company set:', result.result)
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
      async function setPrimaryCompany() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.contact.setprimarycompany',
            {
              id: 3215,
              companyId: 3159,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Primary company set:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setPrimaryCompany)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.contact.setprimarycompany"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 3215,
                "companyId": 3159,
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
                'crm.contact.setprimarycompany',
                [
                    'id' => 3215,
                    'companyId' => 3159,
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
        'crm.contact.setprimarycompany',
        {
            id: 3215,
            companyId: 3159,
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
        'crm.contact.setprimarycompany',
        [
            'id' => 3215,
            'companyId' => 3159,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.contact.setprimarycompany", b24.Params{
    	"id":        3215,
    	"companyId": 3159,
    })
    if err != nil {
    	return fmt.Errorf("crm.contact.setprimarycompany: %w", err)
    }

    var updated struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &updated); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(updated.Result)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1796210112,
        "finish": 1796210112.50605,
        "duration": 0.5060501098632812,
        "processing": 0,
        "date_start": "2026-12-02T14:15:12+03:00",
        "date_finish": "2026-12-02T14:15:12+03:00",
        "operating_reset_at": 1796210700,
        "operating": 0.3070638179779053
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.result**
[`boolean`](../../../data-types.md) | `true`, если компания основная. Идентификатор основной компании можно получить методом [crm.contact.get](./crm-entity-get-rest-v3.md) в поле `companyId` ||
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
                "message": "Элемент не связан с карточкой",
                "field": "companyId"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Контакт не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Проверьте идентификатор контакта. Контакта с таким `id` нет, он удален или у пользователя нет права на его просмотр ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` контакта ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `companyId` | Обязательное поле `companyId` не указано | Передайте идентификатор компании ||
|| `companyId` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `companyId` | В поле `companyId` требуется тип данных `int` для такого запроса | Передайте идентификатор числом ||
|| `companyId` | Элемент не связан с карточкой | Компания не привязана к контакту, ее нет или у пользователя нет права на ее просмотр. Привяжите компанию методом [crm.contact.addfieldvalue](./crm-entity-add-field-value-rest-v3.md) с полем `companiesId` ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на изменение контакта. Выполните метод от пользователя с этим правом ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.contact.setPrimaryCompany` не найден | Напишите имя метода в нижнем регистре: `crm.contact.setprimarycompany` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-add-field-value-rest-v3.md)
- [{#T}](./crm-entity-delete-field-value-rest-v3.md)
- [{#T}](./crm-entity-set-primary-contact-rest-v3.md)
- [{#T}](./fields-contact.md)
