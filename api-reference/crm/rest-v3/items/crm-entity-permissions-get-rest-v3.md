# Получить права пользователя на элемент CRM v 3.0 crm.<тип>.permissions.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на чтение элемента

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.permissions.get` возвращает права текущего пользователя на элемент CRM: может ли он изменить и удалить элемент и на какие стадии может его перевести.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.permissions.get` ||
|| Лид | `crm.lead.permissions.get` ||
|| Контакт | `crm.contact.permissions.get` ||
|| Компания | `crm.company.permissions.get` ||
|| Контакт поставщика | `crm.contractorcontact.permissions.get` ||
|| Контакт для подписи | `crm.documentcontact.permissions.get` ||
|| Компания-поставщик | `crm.contractorcompany.permissions.get` ||
|| Предложение | `crm.quote.permissions.get` ||
|| Счет | `crm.smartinvoice.permissions.get` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.permissions.get`, например `crm.smartprocess1038.permissions.get` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.permissions.get`, а не `crm.smartInvoice.permissions.get`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

У моей компании и документов CRM метода нет. Моя компания не находится и через `crm.company.permissions.get`: метод отвечает ошибкой «не найдено», как и [crm.company.get](./crm-entity-get-rest-v3.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор элемента.

Идентификаторы элементов можно получить методом [crm.<тип>.list](./crm-entity-list-rest-v3.md) ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть в ответе, например `["id","canUpdate"]`. Доступные поля — `id`, `canRead`, `canUpdate`, `canDelete`, `allowedStagesId`. Описание полей — в таблице [Объект item](#item).

По умолчанию: все поля ||
|#

Метод проверяет права пользователя, от имени которого выполняется запрос: владельца вебхука или пользователя, который авторизовал приложение. Вызовите метод перед [crm.<тип>.update](./crm-entity-update-rest-v3.md) или [crm.<тип>.delete](./crm-entity-delete-rest-v3.md), чтобы не получить ошибку доступа, и перед сменой стадии, чтобы предложить пользователю только доступные стадии.

Если элемента нет или у пользователя нет права на его чтение, метод отвечает одной и той же ошибкой «не найдено». Так метод не раскрывает, существует ли элемент, который пользователь не видит.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.permissions.get`

{% endnote %}

Примеры получают права текущего пользователя на сделку. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":741}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.permissions.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":741,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.permissions.get
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PermissionsGetResult = {
      item: {
        id: number
        canRead: boolean
        canUpdate: boolean
        canDelete: boolean
        allowedStagesId: string[]
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<PermissionsGetResult>(
        'crm.deal.permissions.get',
        {
          id: 741,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.canUpdate, item.canDelete, item.allowedStagesId)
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
      async function getPermissions() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.permissions.get',
            {
              id: 741,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.canUpdate, item.canDelete, item.allowedStagesId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPermissions)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.permissions.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 741,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item)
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
                'crm.deal.permissions.get',
                [
                    'id' => 741,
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
        'crm.deal.permissions.get',
        {
            id: 741,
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
        'crm.deal.permissions.get',
        [
            'id' => 741,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.permissions.get", b24.Params{
    	"id": 741,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.permissions.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет item")
    }

    var item struct {
    	ID              int      `json:"id"`
    	CanRead         bool     `json:"canRead"`
    	CanUpdate       bool     `json:"canUpdate"`
    	CanDelete       bool     `json:"canDelete"`
    	AllowedStagesID []string `json:"allowedStagesId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.CanUpdate, item.CanDelete, item.AllowedStagesID)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Пользователь может изменять и удалять сделку и перевести ее на любую стадию воронки:

```json
{
    "result": {
        "item": {
            "id": 741,
            "canRead": true,
            "canUpdate": true,
            "canDelete": true,
            "allowedStagesId": [
                "PREPARATION",
                "PREPAYMENT_INVOICE",
                "EXECUTING",
                "FINAL_INVOICE",
                "WON",
                "LOSE",
                "APOLOGY"
            ]
        }
    },
    "time": {
        "start": 1796210157,
        "finish": 1796210157.179089,
        "duration": 0.17908906936645508,
        "processing": 0,
        "date_start": "2026-12-02T14:15:57+03:00",
        "date_finish": "2026-12-02T14:15:57+03:00",
        "operating_reset_at": 1796210700,
        "operating": 0
    }
}
```

Пользователь видит сделку, но не может ее изменять и удалять. Список стадий в этом случае пустой:

```json
{
    "result": {
        "item": {
            "id": 743,
            "canRead": true,
            "canUpdate": false,
            "canDelete": false,
            "allowedStagesId": []
        }
    },
    "time": {
        "start": 1796210214,
        "finish": 1796210214.291427,
        "duration": 0.2914268970489502,
        "processing": 0,
        "date_start": "2026-12-02T14:16:54+03:00",
        "date_finish": "2026-12-02T14:16:54+03:00",
        "operating_reset_at": 1796210760,
        "operating": 0.11574101448059082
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
[`object`](../../../data-types.md) | Права пользователя на элемент. Содержит поля из `select`, без `select` — все поля. [Описание полей](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор элемента ||
|| **canRead**
[`boolean`](../../../data-types.md) | Признак права на чтение элемента. В успешном ответе всегда `true`: если права на чтение нет, метод отвечает ошибкой «не найдено» ||
|| **canUpdate**
[`boolean`](../../../data-types.md) | Признак права на изменение элемента.

Возможные значения:

- `true` — пользователь может изменять элемент
- `false` — не может ||
|| **canDelete**
[`boolean`](../../../data-types.md) | Признак права на удаление элемента.

Возможные значения:

- `true` — пользователь может удалить элемент
- `false` — не может ||
|| **allowedStagesId**
[`string[]`](../../../data-types.md) | Идентификаторы стадий, на которые пользователь может перевести элемент, в порядке стадий воронки. В список входят стадии текущей воронки элемента, кроме текущей стадии. Стадии других воронок в список не попадают.

Список пустой, если:

- у пользователя нет права на изменение элемента
- у типа объекта нет стадий, например у контакта и компании
- у смарт-процесса выключены стадии

Стадии воронки сделки или смарт-процесса с названиями возвращает метод [crm.<тип>.category.stage.list](../categories/crm-entity-category-stage-list-rest-v3.md), стадии предложений — метод [crm.quote.stage.list](../categories/crm-quote-stage-list-rest-v3.md) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `745` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Элемент не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `745` не найдена | Элемента с таким `id` нет у этого типа объекта, он удален или у пользователя нет права на его чтение. Проверьте `id` методом [crm.<тип>.list](./crm-entity-list-rest-v3.md) и имя метода ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` элемента ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте `id` числом ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `stageId` для сущности `ItemPermissionsDto` | Передайте в `select` только `id`, `canRead`, `canUpdate`, `canDelete`, `allowedStagesId`. Звездочка `*` не поддерживается ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.smartInvoice.permissions.get` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.smartinvoice.permissions.get`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов CRM метода нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-update-rest-v3.md)
- [{#T}](./crm-entity-delete-rest-v3.md)
- [{#T}](../categories/crm-entity-category-stage-list-rest-v3.md)
- [{#T}](./crm-entity-permissions-field-list-rest-v3.md)
