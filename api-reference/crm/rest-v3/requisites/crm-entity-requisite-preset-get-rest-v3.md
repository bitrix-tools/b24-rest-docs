# Получить шаблон реквизита v 3.0 crm.<тип>.requisite.preset.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр контактов или компаний

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.requisite.preset.get` возвращает шаблон реквизита по идентификатору вместе с составом полей. По составу видно, какие поля можно заполнить в реквизите с этим шаблоном. Тип владельца в имени метода влияет только на признак `isDefault`.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Компания | `crm.company.requisite.preset.get` ||
|| Компания-поставщик | `crm.contractorcompany.requisite.preset.get` ||
|| Контакт | `crm.contact.requisite.preset.get` ||
|| Контакт поставщика | `crm.contractorcontact.requisite.preset.get` ||
|| Контакт для подписи | `crm.documentcontact.requisite.preset.get` ||
|#

Методы `crm.contractorcontact.*`, `crm.documentcontact.*` и `crm.contractorcompany.*` в этой группе действуют на все контакты или все компании, а не только на записи своей воронки. [Подробнее о группах методов](../items/index.md#system-categories)

Методы шаблонов только читают данные. Шаблоны создают и настраивают в интерфейсе Битрикс24.

Имя метода пишется в нижнем регистре: `crm.company.requisite.preset.get`, а не `crm.company.requisite.Preset.Get`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор шаблона.

Идентификатор можно получить методом [crm.<тип>.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md). Неактивный шаблон метод не возвращает ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.company.requisite.preset.get`

{% endnote %}

Примеры получают шаблон «Организация» с идентификатором `1`. Для контакта замените имя метода на `crm.contact.requisite.preset.get`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.requisite.preset.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.company.requisite.preset.get
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PresetField = {
      name: string
      kind: 'requisiteField' | 'address' | 'userField'
      title: string
      inShortList: boolean
      sort: number
    }

    type PresetGetResult = {
      item: {
        id: number
        name: string
        isDefault: boolean
        sort: number
        countryId: number
        fields: PresetField[]
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<PresetGetResult>(
        'crm.company.requisite.preset.get',
        {
          id: 1,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Preset:', result.item)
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
      async function getPreset() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.company.requisite.preset.get',
            {
              id: 1,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Preset:', result.item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPreset)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.company.requisite.preset.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1,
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
                'crm.company.requisite.preset.get',
                [
                    'id' => 1,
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
        'crm.company.requisite.preset.get',
        {
            id: 1,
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
        'crm.company.requisite.preset.get',
        [
            'id' => 1,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.company.requisite.preset.get", b24.Params{
    	"id": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.company.requisite.preset.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID        int    `json:"id"`
    		Name      string `json:"name"`
    		IsDefault bool   `json:"isDefault"`
    		CountryID int    `json:"countryId"`
    		Fields    []struct {
    			Name string `json:"name"`
    			Kind string `json:"kind"`
    		} `json:"fields"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, field := range result.Item.Fields {
    	fmt.Println(field.Kind, field.Name)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 1,
            "name": "Организация",
            "isDefault": true,
            "sort": 510,
            "countryId": 1,
            "fields": [
                {
                    "name": "inn",
                    "kind": "requisiteField",
                    "title": "",
                    "inShortList": true,
                    "sort": 500
                },
                {
                    "name": "companyTitle",
                    "kind": "requisiteField",
                    "title": "",
                    "inShortList": true,
                    "sort": 510
                },
                {
                    "name": "kpp",
                    "kind": "requisiteField",
                    "title": "",
                    "inShortList": true,
                    "sort": 540
                },
                {
                    "name": "",
                    "kind": "address",
                    "title": "",
                    "inShortList": false,
                    "sort": 600
                }
            ]
        }
    },
    "time": {
        "start": 1793711900,
        "finish": 1793711900.089311,
        "duration": 0.08931088447570801,
        "processing": 0,
        "date_start": "2026-11-03T16:18:20+03:00",
        "date_finish": "2026-11-03T16:18:20+03:00",
        "operating_reset_at": 1793712480,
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
|| **result.item.id**
[`integer`](../../../data-types.md) | Идентификатор шаблона. Передается в `presetId` реквизита ||
|| **result.item.name**
[`string`](../../../data-types.md) | Название шаблона ||
|| **result.item.isDefault**
[`boolean`](../../../data-types.md) | `true`, если шаблон используется по умолчанию для типа владельца из имени метода. Один и тот же шаблон может быть основным для компаний и обычным для контактов ||
|| **result.item.sort**
[`integer`](../../../data-types.md) | Сортировка шаблона ||
|| **result.item.countryId**
[`integer`](../../../data-types.md) | Идентификатор страны, к которой относится шаблон, например `1` — Россия. Список стран возвращает метод [crm.requisite.preset.countries](../../requisites/presets/crm-requisite-preset-countries.md) ||
|| **result.item.fields**
[`object[]`](../../../data-types.md) | Состав шаблона в порядке показа в карточке. Каждый элемент:

- `name` — имя поля. Для `kind: "requisiteField"` — имя поля реквизита, которое можно передать в `fields` методов `add` и `update`. Для `kind: "address"` — пустая строка
- `kind` — вид элемента: `requisiteField` — поле реквизита, `address` — в шаблоне есть адреса, `userField` — пользовательское поле
- `title` — название поля в шаблоне. Пустая строка, если используется стандартное название
- `inShortList` — показывается ли поле в краткой форме карточки
- `sort` — порядок поля в шаблоне ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` шаблона ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте идентификатор числом ||
|#

#### Шаблон не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `#ID#` не найдена | Шаблона нет или он неактивен. Получите доступные шаблоны методом [crm.<тип>.requisite.preset.list](./crm-entity-requisite-preset-list-rest-v3.md) ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `select` для сущности `PresetDto` | Уберите `select` и `filter` из запроса: шаблон возвращается целиком ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Нужно право на просмотр контактов или компаний — по типу из имени метода ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `#METHOD#` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.company.requisite.preset.get`. Методы реквизитов есть только у контактов и компаний: сегмент `company` или `contact` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-requisite-preset-list-rest-v3.md)
- [{#T}](./crm-entity-requisite-add-rest-v3.md)
