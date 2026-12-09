# Создать цифровое рабочее место v 3.0 crm.automatedsolution.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24 или пользователь с правом «Редактирование» в разделе «Цифровые рабочие места» прав доступа CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `crm.automatedsolution.add` создает цифровое рабочее место и привязывает к нему смарт-процессы.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Значения полей нового цифрового рабочего места. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **title***
[`string`](../../data-types.md) | Название цифрового рабочего места, от 1 до 255 символов. Строка из одних пробелов считается пустой. Название не обязано быть уникальным ||
|| **description**
[`string`](../../data-types.md) | Описание цифрового рабочего места, до 1000 символов.

По умолчанию: `null` ||
|| **primarySmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Идентификаторы типов `entityTypeId` смарт-процессов, для которых это рабочее место станет основным. Идентификаторы можно получить методом [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md).

Если смарт-процесс уже основной в другом рабочем месте, метод переносит его в новое рабочее место без ошибки.

По умолчанию: `[]` ||
|| **additionalSmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Идентификаторы типов `entityTypeId` смарт-процессов, которые нужно дополнительно разместить в этом рабочем месте. Смарт-процесс в этом списке уже должен быть основным в другом рабочем месте: у него заполнено поле `primaryCustomSectionId` в ответе метода [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md).

По умолчанию: `[]` ||
|#

Один смарт-процесс нельзя передать одновременно в `primarySmartProcessTypeIds` и `additionalSmartProcessTypeIds`.

Перенести в рабочее место смарт-процесс, который сейчас размещен в CRM, может только администратор CRM. Чтобы перенести смарт-процесс из другого рабочего места, нужно право на изменение этого рабочего места.

Цифровое рабочее место без смарт-процессов не выводится в левом меню, но его возвращает метод [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md).

Метод прошлой версии [crm.automatedsolution.add](./crm-automated-solution-add.md) принимает смарт-процессы в поле `typeIds` по `id` типа. Метод REST 3.0 такого поля не знает и отвечает [ошибкой неизвестного поля](#unknown-field).

Имя метода пишется в нижнем регистре: `crm.automatedsolution.add`. На имя `crm.automatedSolution.add` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.automatedsolution.add`

{% endnote %}

Примеры создают цифровое рабочее место «Закупки» и делают его основным для смарт-процесса с `entityTypeId = 1038`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Закупки","description":"Заявки поставщикам и договоры","primarySmartProcessTypeIds":[1038]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Закупки","description":"Заявки поставщикам и договоры","primarySmartProcessTypeIds":[1038]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.add
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionAddResult = {
      id: number
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionAddResult>(
        'crm.automatedsolution.add',
        {
          fields: {
            title: 'Закупки',
            description: 'Заявки поставщикам и договоры',
            primarySmartProcessTypeIds: [1038],
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Automated solution created:', result.id)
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
      async function addAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.add',
            {
              fields: {
                title: 'Закупки',
                description: 'Заявки поставщикам и договоры',
                primarySmartProcessTypeIds: [1038],
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Automated solution created:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addAutomatedSolution)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "title": "Закупки",
                    "description": "Заявки поставщикам и договоры",
                    "primarySmartProcessTypeIds": [1038],
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["id"])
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
                'crm.automatedsolution.add',
                [
                    'fields' => [
                        'title' => 'Закупки',
                        'description' => 'Заявки поставщикам и договоры',
                        'primarySmartProcessTypeIds' => [1038],
                    ],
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
        'crm.automatedsolution.add',
        {
            fields: {
                title: 'Закупки',
                description: 'Заявки поставщикам и договоры',
                primarySmartProcessTypeIds: [1038],
            },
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
        'crm.automatedsolution.add',
        [
            'fields' => [
                'title' => 'Закупки',
                'description' => 'Заявки поставщикам и договоры',
                'primarySmartProcessTypeIds' => [1038],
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.add", b24.Params{
    	"fields": b24.Params{
    		"title":                      "Закупки",
    		"description":                "Заявки поставщикам и договоры",
    		"primarySmartProcessTypeIds": []int{1038},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.add: %w", err)
    }

    var created struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &created); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(created.ID)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 15
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.412871,
        "duration": 0.41287112236022949,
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
|| **result.id**
[`integer`](../../data-types.md) | Идентификатор созданного цифрового рабочего места. Поля рабочего места и привязанные смарт-процессы возвращает метод [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "Unknown smart process type: 999999.",
                "field": "INVALID_ARG_VALUE"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` ||
|| `fields` | В поле `fields` требуется тип данных `object` для такого запроса | Передайте `fields` объектом, а не строкой или массивом ||
|| `fields.title` | Обязательное поле `fields.title` не указано | Передайте `title` в `fields` ||
|| `fields.title` | В поле `fields.title` требуется тип данных `string` для такого запроса | Передайте название строкой ||
|| `fields.description` | В поле `fields.description` требуется тип данных `string` для такого запроса | Передайте описание строкой ||
|| `fields.primarySmartProcessTypeIds` | В поле `fields.primarySmartProcessTypeIds` требуется тип данных `array` для такого запроса | Передайте идентификаторы массивом, даже если смарт-процесс один. Ошибка с тем же текстом возникает для `additionalSmartProcessTypeIds` ||
|| `fields.primarySmartProcessTypeIds.0` | В поле `fields.primarySmartProcessTypeIds.0` требуется тип данных `positive integer` для такого запроса | Передайте в массиве положительные целые числа. Номер в имени поля — позиция неверного значения в массиве ||
|| `INVALID_ARG_VALUE` | The title must contain between 1 and 255 UTF-8 characters. | Передайте непустое название длиной не больше 255 символов ||
|| `INVALID_ARG_VALUE` | Unknown smart process type: 999999. | Смарт-процесса с таким `entityTypeId` нет. Проверьте идентификатор методом [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) ||
|| `INVALID_ARG_VALUE` | A smart process cannot be both primary and additional in the same automated solution. | Уберите смарт-процесс из одного из списков `primarySmartProcessTypeIds` и `additionalSmartProcessTypeIds` ||
|| `INVALID_ARG_VALUE` | An additional smart process requires a primary automated solution. | Смарт-процесс из `additionalSmartProcessTypeIds` размещен в CRM. Сначала сделайте его основным в другом рабочем месте или передайте в `primarySmartProcessTypeIds` ||
|| `DESCRIPTION_TOO_LONG` | Описание должно быть не больше 1000 символов | Сократите `description` до 1000 символов ||
|| `IMPORTED_PRIMARY` | The primary binding of an imported automated solution cannot be changed. | Смарт-процесс основной в рабочем месте, установленном из Маркетплейса. Такие смарт-процессы нельзя переносить в другое рабочее место ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права «Редактирование» в разделе «Цифровые рабочие места» прав доступа CRM. Ошибка возникает и при переносе смарт-процесса из CRM без прав администратора CRM или из рабочего места, которое пользователь не может изменять ||
|#

#### Ошибка неизвестного поля {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `typeIds` для сущности `AutomatedSolutionDto` | Передайте в `fields` только поля из описания параметра. Вместо `typeIds` из метода прошлой версии используйте `primarySmartProcessTypeIds`. Ошибку с тем же текстом вызывает и лишний ключ в корне запроса ||
|| `-` | Неизвестное поле `id` для сущности `AutomatedSolutionDto` | Уберите `id` из `fields`: идентификатор назначается автоматически ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.automatedSolution.add` не найден | Напишите имя метода в нижнем регистре: `crm.automatedsolution.add` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-update-rest-v3.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-delete-rest-v3.md)
- [{#T}](./crm-automated-solution-add.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
