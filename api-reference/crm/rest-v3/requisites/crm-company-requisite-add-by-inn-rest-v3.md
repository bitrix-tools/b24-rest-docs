# Добавить реквизит компании по ИНН v 3.0 crm.company.requisite.addbyinn

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение компании

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.company.requisite.addbyinn` добавляет к существующей компании реквизит с юридическим адресом по ИНН из справочника организаций.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **companyId***
[`integer`](../../../data-types.md) | Идентификатор компании. Идентификаторы компаний можно получить методом [crm.company.list](../items/crm-entity-list-rest-v3.md) ||
|| **inn***
[`string`](../../../data-types.md) | ИНН организации — 10 цифр, или ИНН индивидуального предпринимателя — 12 цифр, например `"7701234567"`. Пробелы в начале и в конце метод отбрасывает ||
|| **presetId**
[`integer`](../../../data-types.md) | Идентификатор шаблона реквизита. Шаблон должен быть включен и относиться к России. Шаблоны возвращает метод [crm.company.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md).

По умолчанию — шаблон реквизитов компании по умолчанию, у которого в списке шаблонов `isDefault: true` ||
|#

Метод находит организацию в справочнике и создает реквизит компании с полями, которые возвращает метод [crm.requisite.lookup](./crm-requisite-lookup-rest-v3.md). Если в справочнике есть адрес, метод добавляет его к реквизиту как юридический. Шаблон реквизита метод выбирает так же, как `crm.requisite.lookup`: шаблон, который подходит организации по данным справочника, важнее `presetId` из запроса.

Если у компании уже есть реквизит с этим ИНН, метод не создает второй и возвращает его с `created: false`. Если у этого реквизита нет юридического адреса, метод добавляет адрес из справочника — так можно дополнить компанию после ошибки `PARTIALLY_APPLIED` метода [crm.company.addbyinn](./crm-company-add-by-inn-rest-v3.md).

Реквизиты с этим ИНН у других компаний метод не проверяет. Найти компании с этим ИНН можно методом [crm.requisite.lookup](./crm-requisite-lookup-rest-v3.md) в поле `existingCompaniesId`.

Поиск по ИНН работает только для России.

Имя метода пишется в нижнем регистре: `crm.company.requisite.addbyinn`. На имя `crm.company.requisite.addByInn` метод отвечает ошибкой [«Метод не найден»](#method-not-found). Для контакта метода нет.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.company.requisite.addbyinn`

{% endnote %}

Примеры добавляют компании `3159` реквизит по ИНН `7701234567`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"companyId":3159,"inn":"7701234567"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.requisite.addbyinn
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"companyId":3159,"inn":"7701234567","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.company.requisite.addbyinn
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AddRequisiteByInnResult = {
      id: number
      requisiteId: null
      created: boolean
      addressCreated: boolean
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AddRequisiteByInnResult>(
        'crm.company.requisite.addbyinn',
        {
          companyId: 3159,
          inn: '7701234567',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Requisite:', result.id, 'created:', result.created)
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
      async function addRequisiteByInn() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.company.requisite.addbyinn',
            {
              companyId: 3159,
              inn: '7701234567',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Requisite:', result.id, 'created:', result.created)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRequisiteByInn)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.company.requisite.addbyinn"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "companyId": 3159,
                "inn": "7701234567",
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["id"], result["created"])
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
                'crm.company.requisite.addbyinn',
                [
                    'companyId' => 3159,
                    'inn' => '7701234567',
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
        'crm.company.requisite.addbyinn',
        {
            companyId: 3159,
            inn: '7701234567',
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
        'crm.company.requisite.addbyinn',
        [
            'companyId' => 3159,
            'inn' => '7701234567',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.company.requisite.addbyinn", b24.Params{
    	"companyId": 3159,
    	"inn":       "7701234567",
    })
    if err != nil {
    	return fmt.Errorf("crm.company.requisite.addbyinn: %w", err)
    }

    var requisite struct {
    	ID             int  `json:"id"`
    	Created        bool `json:"created"`
    	AddressCreated bool `json:"addressCreated"`
    }
    if err := json.Unmarshal(res.Result, &requisite); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(requisite.ID, requisite.Created)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 555,
        "requisiteId": null,
        "created": true,
        "addressCreated": true
    },
    "time": {
        "start": 1796210369,
        "finish": 1796210369.845163,
        "duration": 0.845163106918335,
        "processing": 0,
        "date_start": "2026-12-02T14:19:29+03:00",
        "date_finish": "2026-12-02T14:19:29+03:00",
        "operating_reset_at": 1796210940,
        "operating": 0.14339303970336914
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.id**
[`integer`](../../../data-types.md) | Идентификатор реквизита — созданного или уже существующего с этим ИНН. Данные реквизита возвращает метод [crm.company.requisite.get](./crm-entity-requisite-get-rest-v3.md) ||
|| **result.requisiteId**
[`null`](../../../data-types.md) | Всегда `null`. Идентификатор реквизита — в поле `id` ||
|| **result.created**
[`boolean`](../../../data-types.md) | Признак создания реквизита.

Возможные значения:

- `true` — метод создал реквизит
- `false` — у компании уже был реквизит с этим ИНН, метод вернул его ||
|| **result.addressCreated**
[`boolean`](../../../data-types.md) | Признак создания юридического адреса.

Возможные значения:

- `true` — метод добавил юридический адрес к реквизиту
- `false` — адрес не добавлен: он уже был у реквизита или его нет в справочнике ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `999999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Компания не найдена

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999999` не найдена | Проверьте `companyId`. Компании с таким идентификатором нет, она удалена или у пользователя нет права на ее просмотр ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `companyId` | Обязательное поле `companyId` не указано | Передайте идентификатор компании ||
|| `companyId` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `companyId` | В поле `companyId` требуется тип данных `int` для такого запроса | Передайте идентификатор компании числом ||
|| `inn` | Обязательное поле `inn` не указано | Передайте ИНН ||
|| `inn` | Укажите ИНН из 10 или 12 цифр | Передайте ИНН организации из 10 цифр или ИНН ИП из 12 цифр без пробелов и других символов внутри ||
|| `presetId` | В поле `presetId` требуется тип данных `int` для такого запроса | Передайте идентификатор шаблона числом ||
|| `presetId` | Шаблон реквизитов не найден или отключен. Укажите другой шаблон | Передайте включенный шаблон из ответа метода [crm.company.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md) или не передавайте `presetId` ||
|#

С этим же кодом метод возвращает ошибки записи реквизита. Тогда в `field` приходит имя поля, в `message` — текст ошибки, как у метода [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md).

#### Организация не найдена

Код ошибки: `ORGANIZATION_NOT_FOUND`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | В справочнике нет организации с таким ИНН. Проверьте, правильно ли он указан | Проверьте ИНН. Если ИНН верный, добавьте реквизит вручную методом [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md) ||
|#

#### Адрес не сохранен

Код ошибки: `PARTIALLY_APPLIED`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Компания есть в CRM. Не удалось сохранить ее реквизиты или адрес. Чтобы добавить недостающие данные, вызовите метод crm.company.requisite.addByInn с companyId = 3159 | Реквизит создан, а юридический адрес сохранить не удалось. Повторите вызов `crm.company.requisite.addbyinn` с тем же `companyId` и ИНН: метод найдет реквизит и добавит адрес. Имя метода пишется в нижнем регистре ||
|#

В этой ошибке есть объект `details`: `companyId` — идентификатор компании, `completeWith` — метод, который дополнит реквизит:

```json
{
    "error": {
        "code": "PARTIALLY_APPLIED",
        "message": "Компания есть в CRM. Не удалось сохранить ее реквизиты или адрес. Чтобы добавить недостающие данные, вызовите метод crm.company.requisite.addByInn с companyId = 3159",
        "details": {
            "companyId": 3159,
            "completeWith": "crm.company.requisite.addByInn"
        }
    }
}
```

#### Страна шаблона не поддерживается

Код ошибки: `DIRECTORY_COUNTRY_NOT_SUPPORTED`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Поиск по ИНН работает только для России. Укажите шаблон реквизитов для России | Передайте в `presetId` шаблон для России или не передавайте параметр ||
|#

#### Справочник недоступен

Код ошибки: `DIRECTORY_UNAVAILABLE`, HTTP-статус **503**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Справочник организаций сейчас недоступен. Попробуйте позже | Повторите запрос позже ||
|#

#### Поиск недоступен на тарифе

Код ошибки: `FEATURE_NOT_AVAILABLE_ON_CURRENT_PLAN`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Функция недоступна на текущем тарифе | Поиск по справочнику организаций недоступен на тарифе Битрикс24. Добавьте реквизит вручную методом [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на изменение компании или на добавление ей реквизитов. Выполните метод от пользователя с этими правами ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.company.requisite.addByInn` не найден | Напишите имя метода в нижнем регистре: `crm.company.requisite.addbyinn` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-requisite-lookup-rest-v3.md)
- [{#T}](./crm-company-add-by-inn-rest-v3.md)
- [{#T}](./crm-entity-requisite-get-rest-v3.md)
- [{#T}](./crm-entity-requisite-address-list-rest-v3.md)
