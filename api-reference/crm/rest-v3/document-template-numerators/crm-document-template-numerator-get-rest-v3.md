# Получить нумератор по id v 3.0 crm.document.template.numerator.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.document.template.numerator.get` возвращает нумератор шаблонов документов по идентификатору: название, шаблон номера, настройки счетчика, даты и авторов создания и изменения.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор нумератора.

Идентификаторы нумераторов можно получить методом [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть, например `["id","name","template","settings"]`. Доступные поля описаны в разделе [Поля нумератора](#item).

Если параметр не передан, метод возвращает только `id` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.document.template.numerator.get`

{% endnote %}

Примеры получают название, шаблон номера, настройки и дату создания нумератора `1107`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"select":["id","name","template","settings","createdTime","createdById"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"select":["id","name","template","settings","createdTime","createdById"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorGetResult = {
      item: {
        id: number
        name: string
        template: string
        settings: Record<string, Record<string, unknown> | null>
        createdTime: string
        createdById: number | null
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorGetResult>({
        method: 'crm.document.template.numerator.get',
        params: {
          id: 1107,
          select: ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.name, item.template, item.settings)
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
      async function getNumerator() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.get',
            params: {
              id: 1107,
              select: ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.name, item.template, item.settings)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNumerator)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1107,
                "select": ["id", "name", "template", "settings", "createdTime", "createdById"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["name"], item["template"], item["settings"])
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
                'crm.document.template.numerator.get',
                [
                    'id' => 1107,
                    'select' => ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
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
        'crm.document.template.numerator.get',
        {
            id: 1107,
            select: ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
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
        'crm.document.template.numerator.get',
        [
            'id' => 1107,
            'select' => ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.get", b24.Params{
    	"id":     1107,
    	"select": []string{"id", "name", "template", "settings", "createdTime", "createdById"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID          int                        `json:"id"`
    		Name        string                     `json:"name"`
    		Template    string                     `json:"template"`
    		Settings    map[string]json.RawMessage `json:"settings"`
    		CreatedTime string                     `json:"createdTime"`
    		CreatedByID *int                       `json:"createdById"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.Name, result.Item.Template)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1107,
        "select": [
            "id",
            "name",
            "template",
            "settings",
            "createdTime",
            "createdById"
        ]
    });
    let result: Value = client.call_json("crm.document.template.numerator.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 1107,
            "name": "Номер договора",
            "template": "{PREFIX}-{NUMBER}/{YEAR}",
            "settings": {
                "sequence": {
                    "start": 100,
                    "step": 1,
                    "length": 5,
                    "padString": "0",
                    "periodicBy": "year",
                    "timezone": "Europe/Moscow",
                    "isDirectNumeration": false
                },
                "prefix": {
                    "prefix": "МСК"
                },
                "random": null
            },
            "createdTime": "2026-12-15T13:58:34+03:00",
            "createdById": 1295
        }
    },
    "time": {
        "start": 1797332420.78878,
        "finish": 1797332420.82616,
        "duration": 0.03737998008728027,
        "processing": 0.008524894714355469,
        "date_start": "2026-12-15T14:00:20+03:00",
        "date_finish": "2026-12-15T14:00:20+03:00",
        "operating_reset_at": 1797333000,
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
|| **result.item**
[`object`](../../../data-types.md) | Нумератор с полями из `select`. [Описание полей](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля нумератора {#item}

#|
|| **Поле**
`тип` | **Описание** | **Запись** | **Фильтр и сортировка** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор нумератора | Нет | Да ||
|| **name**
[`string`](../../../data-types.md) | Название нумератора, до 255 символов. Обязательно при создании | Да | Да ||
|| **template**
[`string`](../../../data-types.md) | Шаблон номера с метками, например `{PREFIX}-{NUMBER}/{YEAR}`, до 255 символов. Обязателен при создании. Метки описаны в [обзоре методов](./index.md) | Да | Да ||
|| **settings**
[`object`](../../../data-types.md) | Настройки меток шаблона. [Описание объекта](#settings) | Да | Нет ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Дата и время создания | Нет | Да ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Дата и время последнего изменения | Нет | Да ||
|| **createdById**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который создал нумератор | Нет | Да ||
|| **updatedById**
[`integer`](../../../data-types.md) | Идентификатор пользователя, который последним изменил нумератор | Нет | Да ||
|| **createdBy**
[`object`](../../../data-types.md) | Данные пользователя, который создал нумератор: `id`, `firstName`, `lastName`, `personalGender`, `url`, `personalPhoto` | Нет | Нет ||
|| **updatedBy**
[`object`](../../../data-types.md) | Данные пользователя, который последним изменил нумератор, в том же формате, что `createdBy` | Нет | Нет ||
|#

#### Объект settings {#settings}

Объект состоит из трех секций. Секция действует, только если в шаблоне есть ее метка, иначе в ответе она равна `null`.

#|
|| **Секция**
`тип` | **Описание** ||
|| **sequence**
[`object`](../../../data-types.md) | Настройки порядкового номера — метки `{NUMBER}`. [Описание секции](#sequence) ||
|| **prefix**
[`object`](../../../data-types.md) | Настройки префикса — метки `{PREFIX}`. Содержит поле `prefix` — строку префикса до 255 символов ||
|| **random**
[`object`](../../../data-types.md) | Настройки случайной части — метки `{RANDOM}`. Содержит поле `length` — длину случайной последовательности символов от `1` до `255` ||
|#

#### Секция sequence {#sequence}

#|
|| **Поле**
`тип` | **Описание** ||
|| **start**
[`integer`](../../../data-types.md) | С какого значения начинать счетчик ||
|| **step**
[`integer`](../../../data-types.md) | На сколько увеличивать счетчик. Не может быть `0` ||
|| **length**
[`integer`](../../../data-types.md) | Минимальная длина номера, от `0` до `255`. Если больше `0`, номер дополняется слева заполнителем `padString` ||
|| **padString**
[`string`](../../../data-types.md) | Заполнитель, например `0`: при длине `5` номер `100` превращается в `00100`. Обязателен, если `length` больше `0` ||
|| **periodicBy**
[`string`](../../../data-types.md) | Период, после которого счетчик начинается заново.

Возможные значения:

- `none` — не сбрасывать
- `day` — каждый день
- `month` — каждый месяц
- `year` — каждый год ||
|| **timezone**
[`string`](../../../data-types.md) | Часовой пояс для сброса счетчика, например `Europe/Moscow`. `null` — часовой пояс по умолчанию ||
|| **isDirectNumeration**
[`boolean`](../../../data-types.md) | `true` — один общий счетчик для всех моих компаний ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `99999999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Нумератор не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Проверьте `id`. Идентификаторы нумераторов возвращает метод [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` нумератора ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `NumeratorDto` | Передайте в `select` поля из раздела [Поля нумератора](#item) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Выполните метод от имени пользователя с правом на изменение шаблонов генератора документов ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.document.template.numerator.Get` не найден | Напишите имя метода в нижнем регистре: `crm.document.template.numerator.get` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-list-rest-v3.md)
- [{#T}](./crm-document-template-numerator-update-rest-v3.md)
- [{#T}](../../document-generator/templates/crm-document-generator-template-add.md)
