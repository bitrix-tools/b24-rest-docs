# Получить цифровое рабочее место по id v 3.0 crm.automatedsolution.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24, пользователь с правом «Редактирование» в разделе «Цифровые рабочие места» прав доступа CRM или администратор этого цифрового рабочего места

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `crm.automatedsolution.get` возвращает цифровое рабочее место и привязанные к нему смарт-процессы по идентификатору `id`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор цифрового рабочего места. Идентификаторы можно получить методом [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) ||
|| **select**
[`array`](../../data-types.md) | Список полей, которые нужно вернуть, например `["id","title","primarySmartProcessTypeIds"]`.

Доступные поля:

- `id` — идентификатор цифрового рабочего места
- `title` — название
- `description` — описание
- `primarySmartProcessTypeIds` — смарт-процессы, для которых это рабочее место основное
- `additionalSmartProcessTypeIds` — смарт-процессы, которые дополнительно размещены в этом рабочем месте

Если параметр не передан, метод возвращает все поля ||
|#

Смарт-процессы метод возвращает идентификаторами типов `entityTypeId`, а не `id` типа, как метод прошлой версии [crm.automatedsolution.get](./crm-automated-solution-get.md) в поле `typeIds`. Данные типа по `entityTypeId` возвращает метод [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md).

Если у пользователя нет доступа к рабочему месту, метод отвечает так же, как на несуществующий `id`, — ошибкой [«Запись не найдена»](#not-found).

Имя метода пишется в нижнем регистре: `crm.automatedsolution.get`. На имя `crm.automatedSolution.get` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.automatedsolution.get`

{% endnote %}

Примеры получают цифровое рабочее место с `id = 1`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.get
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionResult = {
      item: {
        id: number
        title: string
        description: string | null
        primarySmartProcessTypeIds: number[]
        additionalSmartProcessTypeIds: number[]
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionResult>(
        'crm.automatedsolution.get',
        {
          id: 1,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Automated solution:', item.title, item.primarySmartProcessTypeIds)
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
      async function getAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.get',
            {
              id: 1,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Automated solution:', item.title, item.primarySmartProcessTypeIds)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAutomatedSolution)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["title"], item["primarySmartProcessTypeIds"])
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
                'crm.automatedsolution.get',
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
        'crm.automatedsolution.get',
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
        'crm.automatedsolution.get',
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.get", b24.Params{
    	"id": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID                            int     `json:"id"`
    	Title                         string  `json:"title"`
    	Description                   *string `json:"description"`
    	PrimarySmartProcessTypeIDs    []int   `json:"primarySmartProcessTypeIds"`
    	AdditionalSmartProcessTypeIDs []int   `json:"additionalSmartProcessTypeIds"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Title, item.PrimarySmartProcessTypeIDs)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 1,
            "title": "Закупки",
            "description": null,
            "primarySmartProcessTypeIds": [
                174,
                156,
                164
            ],
            "additionalSmartProcessTypeIds": []
        }
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.174929,
        "duration": 0.17492890357971191,
        "processing": 0,
        "date_start": "2026-12-02T14:23:56+03:00",
        "date_finish": "2026-12-02T14:23:56+03:00",
        "operating_reset_at": 1796211180,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../data-types.md) | Цифровое рабочее место. Состав полей задает параметр `select`. [Описание объекта](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор цифрового рабочего места ||
|| **title**
[`string`](../../data-types.md) | Название цифрового рабочего места ||
|| **description**
[```string | null```](../../data-types.md) | Описание цифрового рабочего места. Если описание не задано — `null` ||
|| **primarySmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Идентификаторы типов `entityTypeId` смарт-процессов, для которых это рабочее место основное. У таких типов метод [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md) возвращает идентификатор рабочего места в поле `primaryCustomSectionId`. Если таких смарт-процессов нет — пустой массив ||
|| **additionalSmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Идентификаторы типов `entityTypeId` смарт-процессов, которые размещены в этом рабочем месте дополнительно к своему основному. Если таких смарт-процессов нет — пустой массив ||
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

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Запись не найдена {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `999` не найдена | Цифрового рабочего места с таким `id` нет или у пользователя нет к нему доступа. Проверьте `id` методом [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` цифрового рабочего места ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте идентификатор числом, а не строкой ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `typeIds` для сущности `AutomatedSolutionDto` | Передайте в `select` поля из описания параметра. Поля `typeIds` из метода прошлой версии нет: используйте `primarySmartProcessTypeIds` ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.automatedSolution.get` не найден | Напишите имя метода в нижнем регистре: `crm.automatedsolution.get` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-get.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md)
- [{#T}](./crm-automated-solution-field-list-rest-v3.md)
- [{#T}](./crm-automated-solution-update-rest-v3.md)
