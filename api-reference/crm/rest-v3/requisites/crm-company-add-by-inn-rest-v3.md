# Создать компанию по ИНН v 3.0 crm.company.addbyinn

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр, добавление и изменение компаний

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.company.addbyinn` создает компанию с реквизитом и юридическим адресом по ИНН из справочника организаций или возвращает компанию, у которой уже есть этот ИНН.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **inn***
[`string`](../../../data-types.md) | ИНН организации — 10 цифр, или ИНН индивидуального предпринимателя — 12 цифр, например `"7701234567"`. Пробелы в начале и в конце метод отбрасывает ||
|| **presetId**
[`integer`](../../../data-types.md) | Идентификатор шаблона реквизита. Шаблон должен быть включен и относиться к России. Шаблоны возвращает метод [crm.company.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md).

По умолчанию — шаблон реквизитов компании по умолчанию, у которого в списке шаблонов `isDefault: true` ||
|#

Сначала метод ищет компанию, у которой уже есть реквизит с этим ИНН и которую пользователь может просматривать. Если такая компания есть, метод возвращает ее с `created: false` и ничего не меняет: справочник не запрашивается, `presetId` не проверяется. Если таких компаний несколько, метод вернет компанию с меньшим идентификатором.

Если компании нет, метод находит организацию в справочнике и создает:

- компанию — название из справочника, ответственный — текущий пользователь
- реквизит компании — поля, которые возвращает метод [crm.requisite.lookup](./crm-requisite-lookup-rest-v3.md)
- юридический адрес реквизита, если адрес есть в справочнике

Шаблон реквизита метод выбирает так же, как [crm.requisite.lookup](./crm-requisite-lookup-rest-v3.md): шаблон, который подходит организации по данным справочника, важнее `presetId` из запроса.

Метод не откатывает созданное. Если компания создана, а реквизит или адрес сохранить не удалось, метод вернет ошибку [`PARTIALLY_APPLIED`](#partially-applied) с идентификатором компании. Чтобы дополнить компанию, вызовите метод [crm.company.requisite.addbyinn](./crm-company-requisite-add-by-inn-rest-v3.md) с этим `companyId`.

Если компания с этим ИНН есть, но пользователь не может ее просматривать, метод не создаст дубль и вернет ошибку `COMPANY_EXISTS_NOT_ACCESSIBLE`.

Поиск по ИНН работает только для России. Найти организацию без создания компании можно методом [crm.requisite.lookup](./crm-requisite-lookup-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.company.addbyinn`. На имя `crm.company.addByInn` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.company.addbyinn`

{% endnote %}

Примеры создают компанию по ИНН `7701234567`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"inn":"7701234567"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.addbyinn
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"inn":"7701234567","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.company.addbyinn
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AddByInnResult = {
      id: number
      requisiteId: number
      created: boolean
      addressCreated: boolean
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AddByInnResult>(
        'crm.company.addbyinn',
        {
          inn: '7701234567',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Company:', result.id, 'created:', result.created)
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
      async function addCompanyByInn() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.company.addbyinn',
            {
              inn: '7701234567',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Company:', result.id, 'created:', result.created)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCompanyByInn)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.company.addbyinn"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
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
                'crm.company.addbyinn',
                [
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
        'crm.company.addbyinn',
        {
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
        'crm.company.addbyinn',
        [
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
    res, err := client.Core().Call(ctx, "crm.company.addbyinn", b24.Params{
    	"inn": "7701234567",
    })
    if err != nil {
    	return fmt.Errorf("crm.company.addbyinn: %w", err)
    }

    var company struct {
    	ID             int  `json:"id"`
    	RequisiteID    int  `json:"requisiteId"`
    	Created        bool `json:"created"`
    	AddressCreated bool `json:"addressCreated"`
    }
    if err := json.Unmarshal(res.Result, &company); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(company.ID, company.Created)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 3161,
        "requisiteId": 553,
        "created": true,
        "addressCreated": true
    },
    "time": {
        "start": 1796210338,
        "finish": 1796210340.163441,
        "duration": 2.1634409427642822,
        "processing": 2,
        "date_start": "2026-12-02T14:18:58+03:00",
        "date_finish": "2026-12-02T14:19:00+03:00",
        "operating_reset_at": 1796210880,
        "operating": 1.5499770641326904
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
[`integer`](../../../data-types.md) | Идентификатор созданной или найденной компании. Данные компании возвращает метод [crm.company.get](../items/crm-entity-get-rest-v3.md) ||
|| **result.requisiteId**
[`integer`](../../../data-types.md) | Идентификатор реквизита компании с этим ИНН. Данные реквизита возвращает метод [crm.company.requisite.get](./crm-entity-requisite-get-rest-v3.md) ||
|| **result.created**
[`boolean`](../../../data-types.md) | Признак создания компании.

Возможные значения:

- `true` — метод создал компанию
- `false` — компания с этим ИНН уже была, метод вернул ее ||
|| **result.addressCreated**
[`boolean`](../../../data-types.md) | Признак создания юридического адреса.

Возможные значения:

- `true` — метод добавил юридический адрес к реквизиту
- `false` — адрес не добавлен: компания уже была или в справочнике нет адреса ||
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
                "message": "Укажите ИНН из 10 или 12 цифр",
                "field": "inn"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `inn` | Обязательное поле `inn` не указано | Передайте ИНН ||
|| `inn` | Укажите ИНН из 10 или 12 цифр | Передайте ИНН организации из 10 цифр или ИНН ИП из 12 цифр без пробелов и других символов внутри ||
|| `presetId` | В поле `presetId` требуется тип данных `int` для такого запроса | Передайте идентификатор шаблона числом ||
|| `presetId` | Шаблон реквизитов не найден или отключен. Укажите другой шаблон | Передайте включенный шаблон из ответа метода [crm.company.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md) или не передавайте `presetId` ||
|#

С этим же кодом метод возвращает ошибки записи компании или реквизита, например незаполненное обязательное поле компании. Тогда в `field` приходит имя поля или код ошибки записи, в `message` — текст ошибки, как у методов [crm.company.add](../items/crm-entity-add-rest-v3.md) и [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md). Если отказ пришел при записи компании, ничего не создано.

#### Организация не найдена

Код ошибки: `ORGANIZATION_NOT_FOUND`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | В справочнике нет организации с таким ИНН. Проверьте, правильно ли он указан | Проверьте ИНН. Если ИНН верный, создайте компанию методом [crm.company.add](../items/crm-entity-add-rest-v3.md) и реквизит методом [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md) ||
|#

#### Компания с этим ИНН недоступна

Код ошибки: `COMPANY_EXISTS_NOT_ACCESSIBLE`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Компания с таким ИНН уже есть в CRM. Недостаточно прав для ее просмотра | Компания с этим ИНН есть, но пользователь не может ее просматривать. Выполните метод от пользователя с доступом к компании или попросите открыть доступ ||
|#

#### Компания создана не полностью {#partially-applied}

Код ошибки: `PARTIALLY_APPLIED`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Компания есть в CRM. Не удалось сохранить ее реквизиты или адрес. Чтобы добавить недостающие данные, вызовите метод crm.company.requisite.addByInn с companyId = 3161 | Вызовите метод [crm.company.requisite.addbyinn](./crm-company-requisite-add-by-inn-rest-v3.md) с `companyId` из ошибки и тем же ИНН. Имя метода пишется в нижнем регистре ||
|#

В этой ошибке есть объект `details`: `companyId` — идентификатор созданной компании, `completeWith` — метод, который дополнит компанию. Берите идентификатор из `details.companyId`, а не из текста `message`:

```json
{
    "error": {
        "code": "PARTIALLY_APPLIED",
        "message": "Компания есть в CRM. Не удалось сохранить ее реквизиты или адрес. Чтобы добавить недостающие данные, вызовите метод crm.company.requisite.addByInn с companyId = 3161",
        "details": {
            "companyId": 3161,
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
|| `-` | Функция недоступна на текущем тарифе | Поиск по справочнику организаций недоступен на тарифе Битрикс24. Создайте компанию методом [crm.company.add](../items/crm-entity-add-rest-v3.md) и реквизит методом [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на просмотр, добавление или изменение компаний. Выполните метод от пользователя с этими правами ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.company.addByInn` не найден | Напишите имя метода в нижнем регистре: `crm.company.addbyinn` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-requisite-lookup-rest-v3.md)
- [{#T}](./crm-company-requisite-add-by-inn-rest-v3.md)
- [{#T}](./crm-entity-requisite-get-rest-v3.md)
- [{#T}](../items/crm-entity-add-rest-v3.md)
