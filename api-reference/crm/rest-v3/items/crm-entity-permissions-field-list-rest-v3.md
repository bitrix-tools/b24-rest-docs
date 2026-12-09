# Получить список полей прав на элемент CRM v 3.0 crm.<тип>.permissions.field.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.permissions.field.list` возвращает список полей ответа метода [crm.<тип>.permissions.get](./crm-entity-permissions-get-rest-v3.md) — прав текущего пользователя на элемент CRM.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.permissions.field.list` ||
|| Лид | `crm.lead.permissions.field.list` ||
|| Контакт | `crm.contact.permissions.field.list` ||
|| Компания | `crm.company.permissions.field.list` ||
|| Контакт поставщика | `crm.contractorcontact.permissions.field.list` ||
|| Контакт для подписи | `crm.documentcontact.permissions.field.list` ||
|| Компания-поставщик | `crm.contractorcompany.permissions.field.list` ||
|| Предложение | `crm.quote.permissions.field.list` ||
|| Счет | `crm.smartinvoice.permissions.field.list` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.permissions.field.list`, например `crm.smartprocess1038.permissions.field.list` ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов CRM метода нет.

Имя метода пишется в нижнем регистре: `crm.smartinvoice.permissions.field.list`, а не `crm.smartInvoice.permissions.field.list`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

Состав и признаки полей одинаковые для всех типов объекта: поле `allowedStagesId` есть и у типов без стадий, например у контакта.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **select**
[`array`](../../../data-types.md) | Список полей описания, которые нужно вернуть, например `["name", "type", "description"]`. [Поля описания](#item).

По умолчанию метод возвращает все поля описания ||
|#

Метод возвращает полный список полей: параметры `filter`, `order` и `pagination` он пропускает без ошибки.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.permissions.field.list`

{% endnote %}

Примеры получают имена, типы и описания полей прав на сделку. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","description"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.permissions.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","description"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.permissions.field.list
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldListResult = {
      items: Array<{
        name: string
        type: string
        description: string | null
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FieldListResult>(
        'crm.deal.permissions.field.list',
        {
          select: ['name', 'type', 'description'],
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((field) => console.info(field.name, field.type, field.description))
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
      async function listFields() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.permissions.field.list',
            {
              select: ['name', 'type', 'description'],
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((field) => console.info(field.name, field.type, field.description))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listFields)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.permissions.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "description"],
            },
            prefer_version=3,
        )
        result = response["result"]
        for field in result["items"]:
            print(field["name"], field["type"], field["description"])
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
                'crm.deal.permissions.field.list',
                [
                    'select' => ['name', 'type', 'description'],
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
        'crm.deal.permissions.field.list',
        {
            select: ['name', 'type', 'description'],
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
        'crm.deal.permissions.field.list',
        [
            'select' => ['name', 'type', 'description'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.deal.permissions.field.list", b24.Params{
    	"select": []string{"name", "type", "description"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.permissions.field.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		Name        string  `json:"name"`
    		Type        string  `json:"type"`
    		Description *string `json:"description"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, f := range out.Items {
    	fmt.Println(f.Name, f.Type, f.Description)
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int",
                "description": "ID of the item."
            },
            {
                "name": "canRead",
                "type": "bool",
                "description": "Whether the current user may read the item."
            },
            {
                "name": "canUpdate",
                "type": "bool",
                "description": "Whether the current user may update the item."
            },
            {
                "name": "canDelete",
                "type": "bool",
                "description": "Whether the current user may delete the item."
            },
            {
                "name": "allowedStagesId",
                "type": "array",
                "description": "IDs of the stages of the current pipeline the item can be moved to by update, current stage excluded."
            }
        ]
    },
    "time": {
        "start": 1796219144,
        "finish": 1796219144.596765,
        "duration": 0.5967650413513184,
        "processing": 0,
        "date_start": "2026-12-02T16:45:44+03:00",
        "date_finish": "2026-12-02T16:45:44+03:00",
        "operating_reset_at": 1796219700,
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
|| **result.items**
[`object[]`](../../../data-types.md) | Массив описаний полей прав. [Поля описания](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Метод возвращает пять полей: `id`, `canRead`, `canUpdate`, `canDelete`, `allowedStagesId`. Их значения описаны в [таблице объекта item](./crm-entity-permissions-get-rest-v3.md#item).

#### Поля описания {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../../data-types.md) | Имя поля, например `canUpdate` ||
|| **type**
[`string`](../../../data-types.md) | Тип данных: `int`, `bool` или `array` ||
|| **title**
[`string`](../../../data-types.md) | Название поля. Совпадает с `name` ||
|| **description**
[`string`](../../../data-types.md) | Описание поля на английском языке ||
|| **validationRules**
[`array`](../../../data-types.md) | Правила проверки значения. У полей прав — пустой массив ||
|| **requiredGroups**
[`array`](../../../data-types.md) | Методы, которые требуют это поле. У полей прав — `null` ||
|| **filterable**
[`boolean`](../../../data-types.md) | Можно ли фильтровать по полю. У полей прав — `false` ||
|| **sortable**
[`boolean`](../../../data-types.md) | Можно ли сортировать по полю. У полей прав — `false` ||
|| **editable**
[`boolean`](../../../data-types.md) | Можно ли изменять поле. У полей прав — `false`: права только читаются ||
|| **editableGroups**
[`array`](../../../data-types.md) | Методы, в которых поле можно изменять. У полей прав — `null` ||
|| **multiple**
[`boolean`](../../../data-types.md) | Множественное ли поле. У полей прав — `false` ||
|| **elementType**
[`string`](../../../data-types.md) | Тип элемента для составных полей. У `allowedStagesId` — `object`, у остальных полей — `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Неизвестное поле `foo` для сущности `DtoFieldDto`"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `DtoFieldDto` | Проверьте имена в `select` по [таблице полей описания](#item) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.smartInvoice.permissions.field.list` не найден | Проверьте имя метода: оно пишется в нижнем регистре, например `crm.smartinvoice.permissions.field.list`. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md). У моей компании и документов CRM метода нет ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-permissions-field-get-rest-v3.md)
- [{#T}](./crm-entity-permissions-get-rest-v3.md)
- [{#T}](../fields/crm-entity-field-list-rest-v3.md)
