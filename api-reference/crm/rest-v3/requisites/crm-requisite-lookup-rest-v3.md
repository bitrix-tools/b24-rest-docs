# Найти организацию по ИНН v 3.0 crm.requisite.lookup

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр компаний

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.requisite.lookup` находит организацию или ИП по ИНН в справочнике организаций и возвращает данные для реквизита компании, ничего не сохраняя.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **inn***
[`string`](../../../data-types.md) | ИНН организации — 10 цифр, или ИНН индивидуального предпринимателя — 12 цифр, например `"7701234567"`. Пробелы в начале и в конце метод отбрасывает. Передавайте ИНН строкой, чтобы не потерять ведущие нули ||
|| **presetId**
[`integer`](../../../data-types.md) | Идентификатор шаблона реквизита. Шаблон должен быть включен и относиться к России. Шаблоны возвращает метод [crm.company.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md).

По умолчанию — шаблон реквизитов компании по умолчанию, у которого в списке шаблонов `isDefault: true` ||
|#

Поиск по ИНН работает только для России. Если `presetId` указывает на шаблон другой страны, метод вернет ошибку `DIRECTORY_COUNTRY_NOT_SUPPORTED`.

Шаблон в ответе может отличаться от переданного. Если справочник определил тип организации и для него в Битрикс24 есть подходящий шаблон с полем ИНН, метод берет этот шаблон, а не `presetId` из запроса. Например, для организации метод вернет шаблон «Организация», даже если в запросе передан шаблон «Физ. лицо».

В поле `existingCompaniesId` метод возвращает компании, у которых уже есть реквизит с этим ИНН. Компании, которые пользователь не может просматривать, в список не попадают. Создать компанию по найденным данным можно методом [crm.company.addbyinn](./crm-company-add-by-inn-rest-v3.md), добавить реквизит к существующей компании — методом [crm.company.requisite.addbyinn](./crm-company-requisite-add-by-inn-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.requisite.lookup`.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.requisite.lookup`

{% endnote %}

Примеры ищут организацию с ИНН `7701234567`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"inn":"7701234567"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.lookup
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"inn":"7701234567","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.requisite.lookup
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type LookupResult = {
      item: {
        title: string
        presetId: number
        requisite: Record<string, string | number>
        address: Record<string, string | number> | null
        existingCompaniesId: number[]
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<LookupResult>(
        'crm.requisite.lookup',
        {
          inn: '7701234567',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Organization:', item.title, 'existing companies:', item.existingCompaniesId)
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
      async function lookupByInn() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.requisite.lookup',
            {
              inn: '7701234567',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Organization:', item.title, 'existing companies:', item.existingCompaniesId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', lookupByInn)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.requisite.lookup"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "inn": "7701234567",
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["title"], item["existingCompaniesId"])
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
                'crm.requisite.lookup',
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
        'crm.requisite.lookup',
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
        'crm.requisite.lookup',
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
    res, err := client.Core().Call(ctx, "crm.requisite.lookup", b24.Params{
    	"inn": "7701234567",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.lookup: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	Title               string         `json:"title"`
    	PresetID            int            `json:"presetId"`
    	Requisite           map[string]any `json:"requisite"`
    	Address             map[string]any `json:"address"`
    	ExistingCompaniesID []int          `json:"existingCompaniesId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Title, item.ExistingCompaniesID)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "title": "ООО \"РОМАШКА\"",
            "presetId": 1,
            "requisite": {
                "presetId": 1,
                "name": "ООО \"РОМАШКА\"",
                "inn": "7701234567",
                "kpp": "770101001",
                "ogrn": "1177746123456",
                "companyTitle": "ООО \"РОМАШКА\"",
                "companyFullName": "ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ \"РОМАШКА\"",
                "companyRegistrationDate": "03/15/2017",
                "directorName": "ИВАНОВ ИВАН ИВАНОВИЧ"
            },
            "address": {
                "typeId": 6,
                "address1": "ЛЕСНАЯ УЛ., Д.5",
                "address2": "",
                "city": "",
                "postalCode": "101000",
                "region": "",
                "province": "Г.МОСКВА",
                "country": "Россия",
                "countryCode": ""
            },
            "existingCompaniesId": [
                3159
            ]
        }
    },
    "time": {
        "start": 1796210293,
        "finish": 1796210293.587279,
        "duration": 0.5872790813446045,
        "processing": 0,
        "date_start": "2026-12-02T14:18:13+03:00",
        "date_finish": "2026-12-02T14:18:13+03:00",
        "operating_reset_at": 1796210880,
        "operating": 0.1754920482635498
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
[`object`](../../../data-types.md) | Данные организации из справочника. [Описание объекта](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../../data-types.md) | Краткое наименование организации из справочника ||
|| **presetId**
[`integer`](../../../data-types.md) | Идентификатор шаблона, по которому собран реквизит. Может отличаться от `presetId` из запроса ||
|| **requisite**
[`object`](../../../data-types.md) | Поля реквизита в тех же именах, что в методах [crm.company.requisite.*](./crm-entity-requisite-add-rest-v3.md). [Описание объекта](#requisite) ||
|| **address**
[```object | null```](../../../data-types.md) | Юридический адрес в тех же именах полей, что в методах [crm.company.requisite.address.*](./crm-entity-requisite-address-add-rest-v3.md). [Описание объекта](#address).

Если адреса в справочнике нет — `null` ||
|| **existingCompaniesId**
[`integer[]`](../../../data-types.md) | Идентификаторы компаний, у которых уже есть реквизит с этим ИНН и которые пользователь может просматривать, по возрастанию. Если таких компаний нет — пустой массив ||
|#

#### Объект requisite {#requisite}

В объекте только поля, которые есть в шаблоне `presetId` и которые заполнил справочник. Например, если в справочнике нет руководителя, поля `directorName` в ответе не будет.

#|
|| **Название**
`тип` | **Описание** ||
|| **presetId**
[`integer`](../../../data-types.md) | Идентификатор шаблона реквизита ||
|| **name**
[`string`](../../../data-types.md) | Название реквизита — краткое наименование организации ||
|| **inn**
[`string`](../../../data-types.md) | ИНН ||
|| **kpp**
[`string`](../../../data-types.md) | КПП ||
|| **ogrn**
[`string`](../../../data-types.md) | ОГРН ||
|| **companyTitle**
[`string`](../../../data-types.md) | Сокращенное наименование организации ||
|| **companyFullName**
[`string`](../../../data-types.md) | Полное наименование организации ||
|| **companyRegistrationDate**
[`string`](../../../data-types.md) | Дата государственной регистрации, например `03/15/2017` ||
|| **directorName**
[`string`](../../../data-types.md) | Руководитель организации ||
|#

Описание всех полей реквизита — в [обзоре методов реквизитов](./index.md#fields).

#### Объект address {#address}

#|
|| **Название**
`тип` | **Описание** ||
|| **typeId**
[`integer`](../../../data-types.md) | Тип адреса. Всегда `6` — юридический адрес ||
|| **address1**
[`string`](../../../data-types.md) | Улица и дом ||
|| **address2**
[`string`](../../../data-types.md) | Квартира или офис ||
|| **city**
[`string`](../../../data-types.md) | Город ||
|| **postalCode**
[`string`](../../../data-types.md) | Почтовый индекс ||
|| **region**
[`string`](../../../data-types.md) | Район ||
|| **province**
[`string`](../../../data-types.md) | Область, край или город федерального значения ||
|| **country**
[`string`](../../../data-types.md) | Страна ||
|| **countryCode**
[`string`](../../../data-types.md) | Код страны. Метод всегда возвращает пустую строку ||
|#

Незаполненные поля адреса приходят пустой строкой.

## Обработка ошибок

HTTP-статус: **404**

```json
{
    "error": {
        "code": "ORGANIZATION_NOT_FOUND",
        "message": "В справочнике нет организации с таким ИНН. Проверьте, правильно ли он указан"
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

#### Организация не найдена

Код ошибки: `ORGANIZATION_NOT_FOUND`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | В справочнике нет организации с таким ИНН. Проверьте, правильно ли он указан | Проверьте ИНН. Если ИНН верный, заполните реквизит вручную методом [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md) ||
|#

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
|| `-` | Функция недоступна на текущем тарифе | Поиск по справочнику организаций недоступен на тарифе Битрикс24. Заполните реквизит вручную методом [crm.company.requisite.add](./crm-entity-requisite-add-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на просмотр компаний. Выполните метод от пользователя с этим правом ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.requisite.Lookup` не найден | Напишите имя метода в нижнем регистре: `crm.requisite.lookup` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-company-add-by-inn-rest-v3.md)
- [{#T}](./crm-company-requisite-add-by-inn-rest-v3.md)
- [{#T}](./crm-entity-requisite-add-rest-v3.md)
- [{#T}](./crm-entity-requisite-preset-list-rest-v3.md)
