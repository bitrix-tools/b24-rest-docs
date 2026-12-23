# Обновить существующую компанию crm.company.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Изменение» компаний

{% note warning "DEPRECATED" %}

Развитие метода остановлено. Используйте метод REST 3.0 [crm.company.update](../rest-v3/items/crm-entity-update-rest-v3.md).

{% endnote %}

Метод `crm.company.update` обновляет существующую компанию.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор компании ||
|| **fields**
[`object`](../../data-types.md) | Объект формата:

```text
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

где:
- `field_n` — название поля
- `value_n` — новое значение поля

Список доступных полей описан [ниже](#parameter-fields), полный список можно получить методом [crm.company.fields](crm-company-fields.md).

Некорректное поле в `fields` будет проигнорировано.

Если не передать `fields`, метод вернет `true` и не изменит поля компании
||
|| **params**
[`object`](../../data-types.md) | Объект, содержащий набор дополнительных параметров. Структура и возможные значения описаны [ниже](#parameter-params) ||
|#

### Параметр fields {#parameter-fields}

В `PHONE`, `EMAIL`, `WEB`, `IM` передавайте массив объектов. Для изменения существующего значения укажите его `ID`, новый `VALUE` и `VALUE_TYPE`; для добавления — `VALUE` и `VALUE_TYPE` без `ID`. Значения, которые не переданы, сохраняются. Подробнее — [crm_multifield](../data-types.md#crm_multifield).

#|
|| **Название**
`тип` | **Описание** ||
|| **TITLE**
[`string`](../../data-types.md) | Название компании ||
|| **COMPANY_TYPE**
[`crm_status`](../data-types.md) | Тип компании. Значения можно получить методом [crm.status.list](../status/crm-status-list.md) с фильтром по `ENTITY_ID=COMPANY_TYPE` ||
|| **LOGO**
[`file`](../../data-types.md) | Логотип ||
|| **INDUSTRY**
[`crm_status`](../data-types.md) | Сфера деятельности. Значения можно получить методом [crm.status.list](../status/crm-status-list.md) с фильтром по `ENTITY_ID=INDUSTRY` ||
|| **EMPLOYEES**
[`crm_status`](../data-types.md) | Количество сотрудников. Значения можно получить методом [crm.status.list](../status/crm-status-list.md) с фильтром по `ENTITY_ID=EMPLOYEES` ||
|| **CURRENCY_ID**
[`crm_currency`](../data-types.md) | Валюта ||
|| **REVENUE**
[`double`](../../data-types.md) | Годовой оборот ||
|| **OPENED**
[`char`](../../data-types.md) | Доступна ли компания для всех. Возможные значения:
- `Y` — да
- `N` — нет ||
|| **COMMENTS**
[`string`](../../data-types.md) | Комментарий ||
|| **ASSIGNED_BY_ID**
[`user`](../../data-types.md) | Ответственный ||
|| **CONTACT_ID**
[`crm_contact[]`](../data-types.md) | Массив идентификаторов связанных контактов, например `[13, 15]`. Переданный массив заменяет текущий набор связей, пустой массив отвязывает все контакты ||
|| **ORIGINATOR_ID**
[`string`](../../data-types.md) | Идентификатор источника данных. Используется только для привязки к внешнему источнику ||
|| **ORIGIN_ID**
[`string`](../../data-types.md) | Идентификатор элемента в источнике данных. Используется только для привязки к внешнему источнику ||
|| **ORIGIN_VERSION**
[`string`](../../data-types.md) | Оригинальная версия. Используется для защиты данных от случайного перетирания внешней системой ||
|| **UTM_SOURCE**
[`string`](../../data-types.md) | Рекламная система. Yandex-Direct, Google-Adwords и другие ||
|| **UTM_MEDIUM**
[`string`](../../data-types.md) | Тип трафика. Возможные значения:
- `CPC` — объявления
- `CPM` — баннеры ||
|| **UTM_CAMPAIGN**
[`string`](../../data-types.md) | Обозначение рекламной кампании ||
|| **UTM_CONTENT**
[`string`](../../data-types.md) | Содержание кампании. Например, для контекстных объявлений ||
|| **UTM_TERM**
[`string`](../../data-types.md) | Условие поиска кампании. Например, ключевые слова контекстной рекламы ||
||**PARENT_ID_...** | Поля связей.

Если в Битрикс24 есть смарт-процессы, связанные с компаниями, для каждого такого смарт-процесса существует поле, хранящее связь между этим смарт-процессом и компанией. Само поле хранит идентификатор элемента такого смарт-процесса ||
|| **PHONE**
[`crm_multifield[]`](../data-types.md) | Телефон. Множественное ||
|| **EMAIL**
[`crm_multifield[]`](../data-types.md) | E-mail. Множественное ||
|| **WEB**
[`crm_multifield[]`](../data-types.md) | Сайт. Множественное ||
|| **IM**
[`crm_multifield[]`](../data-types.md) | Мессенджер. Множественное ||
|| **LINK**
[`crm_multifield[]`](../data-types.md) | LINK. Множественное ||
||**UF_...**  | Пользовательские поля. Например, `UF_CRM_25534736`.

В зависимости от настроек Битрикс24 у компаний может быть набор пользовательских полей определенных типов.

Добавить пользовательское поле в компанию можно с помощью метода [crm.company.userfield.add](./userfields/crm-company-userfield-add.md) ||
|#

{% note info " " %}

Чтобы изменить адрес и банковские реквизиты компании, используйте методы [реквизитов](../requisites/index.md)

{% endnote %}

### Параметр params {#parameter-params}

#|
|| **Название**
`тип` | **Описание** ||
|| **REGISTER_SONET_EVENT**
[`boolean`](../../data-types.md) | Регистрировать уведомление при изменении ответственного. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию `N` ||
|| **REGISTER_HISTORY_EVENT**
[`boolean`](../../data-types.md) | Записывать ли обновление компании в историю. Возможные значения:
- `Y` — да
- `N` — нет

По умолчанию `Y` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":43,"fields":{"CURRENCY_ID":"RUB","REVENUE":500000,"EMPLOYEES":"EMPLOYEES_3"},"params":{"REGISTER_SONET_EVENT":"Y","REGISTER_HISTORY_EVENT":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":43,"fields":{"CURRENCY_ID":"RUB","REVENUE":500000,"EMPLOYEES":"EMPLOYEES_3"},"params":{"REGISTER_SONET_EVENT":"Y","REGISTER_HISTORY_EVENT":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.company.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.company.update',
        params: {
          id: 43,
          fields: {
            CURRENCY_ID: 'RUB',
            REVENUE: 500000,
            EMPLOYEES: 'EMPLOYEES_3',
          },
          params: { REGISTER_SONET_EVENT: 'Y' },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Company updated:', result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function updateCompany() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.company.update',
            params: {
              id: 43,
              fields: {
                CURRENCY_ID: 'RUB',
                REVENUE: 500000,
                EMPLOYEES: 'EMPLOYEES_3',
              },
              params: { REGISTER_SONET_EVENT: 'Y' },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Company updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateCompany)
    </script>
    ```

- PHP

    ```php
    $id = readline("Введите ID");
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.company.update',
                [
                    'id' => $id,
                    'fields' => [
                        'CURRENCY_ID' => 'RUB',
                        'REVENUE' => 500000,
                        'EMPLOYEES' => 'EMPLOYEES_3',
                    ],
                    'params' => ['REGISTER_SONET_EVENT' => 'Y'],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
        } else {
            echo 'Success: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating company: ' . $e->getMessage();
    }
    ```
- BX24.js

    ```js
    var id = prompt("Введите ID");
    BX24.callMethod(
        "crm.company.update",
        {
            id: id,
            fields:
            {
                "CURRENCY_ID": "RUB",
                "REVENUE" : 500000,
                "EMPLOYEES": "EMPLOYEES_3"
            },
            params: { "REGISTER_SONET_EVENT": "Y" }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.company.update',
        [
            'id' => 43,
            'fields' => [
                'CURRENCY_ID' => 'RUB',
                'REVENUE' => 500000,
                'EMPLOYEES' => 'EMPLOYEES_3',
            ],
            'params' => [
                'REGISTER_SONET_EVENT' => 'Y',
                'REGISTER_HISTORY_EVENT' => 'Y',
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
    res, err := client.Core().Call(ctx, "crm.company.update", b24.Params{
    	"id": 43,
    	"fields": b24.Params{
    		"CURRENCY_ID": "RUB",
    		"REVENUE":     500000,
    		"EMPLOYEES":   "EMPLOYEES_3",
    	},
    	"params": b24.Params{
    		"REGISTER_SONET_EVENT":   "Y",
    		"REGISTER_HISTORY_EVENT": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.company.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 43,
        "fields": {
            "CURRENCY_ID": "RUB",
            "REVENUE": 500000,
            "EMPLOYEES": "EMPLOYEES_3"
        },
        "params": {"REGISTER_SONET_EVENT": "Y", "REGISTER_HISTORY_EVENT": "Y"}
    });
    let result: Value = client.call_json("crm.company.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1769499930,
        "finish": 1769499931.074515,
        "duration": 1.0745151042938232,
        "processing": 1,
        "date_start": "2026-01-27T10:45:30+03:00",
        "date_finish": "2026-01-27T10:45:31+03:00",
        "operating_reset_at": 1769500530,
        "operating": 0.2604348659515381
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../data-types.md) | Корневой элемент ответа, возвращает `true` в случае успеха ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "",
    "error_description": "Company is not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | Пустое значение | `ID is not defined or invalid.` | Не передан или некорректен идентификатор компании ||
|| `400` | Пустое значение | `Company is not found` | Компания не найдена ||
|| `400` | Пустое значение | `Parameter 'fields' must be array.` | В параметр `fields` передан не объект ||
|| `400` | Пустое значение | `Parameter 'params' must be array.` | В параметр `params` передан не объект ||
|| `400` | Пустое значение | `Access denied.` | У пользователя нет права «Изменение» компаний ||
|| `400` | Пустое значение | `Исчерпан выделенный дисковый ресурс` | Недостаточно свободного места для изменения компании ||
|| `400` | `ERROR_CORE` | `Поле "Рабочий e-mail" содержит некорректный адрес.<br>` | Передан некорректный адрес электронной почты ||
|#

{% include [системные ошибки](./../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-company-add.md)
- [{#T}](./crm-company-get.md)
- [{#T}](./crm-company-list.md)
- [{#T}](./crm-company-delete.md)
- [{#T}](./crm-company-fields.md)
- [{#T}](../../../tutorials/crm/how-to-edit-crm-objects/how-to-change-email-or-phone.md)





