# Изменить цифровое рабочее место v 3.0 crm.automatedsolution.update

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

Метод `crm.automatedsolution.update` изменяет название, описание и привязки смарт-процессов цифрового рабочего места по идентификатору `id`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор цифрового рабочего места.

Идентификатор возвращает метод [crm.automatedsolution.add](./crm-automated-solution-add-rest-v3.md) при создании рабочего места. Идентификаторы существующих рабочих мест можно получить методом [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) ||
|| **fields***
[`object`](../../data-types.md) | Объект с новыми значениями полей. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

Передавайте только поля, которые нужно изменить. Поля, которых нет в `fields`, сохраняют текущие значения. Если `fields` — пустой объект, метод отвечает `true` и ничего не меняет.

#|
|| **Название**
`тип` | **Описание** ||
|| **title**
[`string`](../../data-types.md) | Название цифрового рабочего места, от 1 до 255 символов. Пустую строку, строку из одних пробелов и `null` метод не принимает ||
|| **description**
[```string | null```](../../data-types.md) | Описание цифрового рабочего места, до 1000 символов. Чтобы удалить описание, передайте `null` или пустую строку — метод сохранит `null` ||
|| **primarySmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Идентификаторы типов `entityTypeId` смарт-процессов, для которых это рабочее место должно быть основным. Идентификаторы можно получить методом [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md), текущие привязки — методом [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) ||
|| **additionalSmartProcessTypeIds**
[`integer[]`](../../data-types.md) | Идентификаторы типов `entityTypeId` смарт-процессов, которые нужно дополнительно разместить в этом рабочем месте. Смарт-процесс в этом списке уже должен быть основным в другом рабочем месте ||
|#

{% note warning "" %}

Списки `primarySmartProcessTypeIds` и `additionalSmartProcessTypeIds` перезаписываются целиком: передайте полный набор нужных смарт-процессов. Пустой массив `[]` отвязывает все смарт-процессы этого списка. Если список не передан, его привязки не меняются. Значение `null` списки не принимают.

{% endnote %}

Как метод меняет привязки смарт-процессов:

- если смарт-процесс уже основной в другом рабочем месте, метод переносит его в это рабочее место без ошибки
- если смарт-процесс убрать из `primarySmartProcessTypeIds` и у него нет дополнительных рабочих мест, он возвращается в CRM
- если смарт-процесс убрать из `primarySmartProcessTypeIds`, а он размещен еще в других рабочих местах как дополнительный, основным для него становится одно из этих рабочих мест
- если смарт-процесс убрать из `additionalSmartProcessTypeIds`, он остается в своем основном рабочем месте

Один смарт-процесс нельзя держать в одном рабочем месте и основным, и дополнительным. Проверка учитывает текущие привязки: чтобы сделать основным смарт-процесс, который сейчас в этом рабочем месте дополнительный, передайте в одном запросе новый `primarySmartProcessTypeIds` и `additionalSmartProcessTypeIds` без этого смарт-процесса.

Убрать смарт-процесс из основного рабочего места или перенести в рабочее место смарт-процесс из CRM может только администратор CRM. Чтобы перенести смарт-процесс из другого рабочего места, нужно право на изменение того рабочего места.

Метод прошлой версии [crm.automatedsolution.update](./crm-automated-solution-update.md) принимает смарт-процессы в поле `typeIds` по `id` типа. Метод REST 3.0 такого поля не знает и отвечает [ошибкой неизвестного поля](#unknown-field).

Имя метода пишется в нижнем регистре: `crm.automatedsolution.update`. На имя `crm.automatedSolution.update` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.automatedsolution.update`

{% endnote %}

Примеры меняют описание цифрового рабочего места с `id = 15` и задают ему основные смарт-процессы с `entityTypeId` `1038` и `1046`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"description":"Заявки поставщикам, договоры и счета","primarySmartProcessTypeIds":[1038,1046]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"description":"Заявки поставщикам, договоры и счета","primarySmartProcessTypeIds":[1038,1046]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.update
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionUpdateResult>(
        'crm.automatedsolution.update',
        {
          id: 15,
          fields: {
            description: 'Заявки поставщикам, договоры и счета',
            primarySmartProcessTypeIds: [1038, 1046],
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Automated solution updated:', result.result)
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
      async function updateAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.update',
            {
              id: 15,
              fields: {
                description: 'Заявки поставщикам, договоры и счета',
                primarySmartProcessTypeIds: [1038, 1046],
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Automated solution updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateAutomatedSolution)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
                "fields": {
                    "description": "Заявки поставщикам, договоры и счета",
                    "primarySmartProcessTypeIds": [1038, 1046],
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result["result"])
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
                'crm.automatedsolution.update',
                [
                    'id' => 15,
                    'fields' => [
                        'description' => 'Заявки поставщикам, договоры и счета',
                        'primarySmartProcessTypeIds' => [1038, 1046],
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
        'crm.automatedsolution.update',
        {
            id: 15,
            fields: {
                description: 'Заявки поставщикам, договоры и счета',
                primarySmartProcessTypeIds: [1038, 1046],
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
        'crm.automatedsolution.update',
        [
            'id' => 15,
            'fields' => [
                'description' => 'Заявки поставщикам, договоры и счета',
                'primarySmartProcessTypeIds' => [1038, 1046],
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
    res, err := client.Core().Call(ctx, "crm.automatedsolution.update", b24.Params{
    	"id": 15,
    	"fields": b24.Params{
    		"description":                "Заявки поставщикам, договоры и счета",
    		"primarySmartProcessTypeIds": []int{1038, 1046},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.update: %w", err)
    }

    var updated struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &updated); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(updated.Result)
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1796210636,
        "finish": 1796210636.385214,
        "duration": 0.38521409034729004,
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
|| **result.result**
[`boolean`](../../data-types.md) | `true`, если изменения сохранены. Новые значения полей и привязки смарт-процессов возвращает метод [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) ||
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
                "message": "A smart process cannot be both primary and additional in the same automated solution.",
                "field": "INVALID_ARG_VALUE"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Запись не найдена {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999` не найдена | Цифрового рабочего места с таким `id` нет или у пользователя нет к нему доступа. Проверьте `id` методом [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) ||
|#

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` цифрового рабочего места ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте идентификатор числом, а не строкой ||
|| `fields` | Обязательное поле `fields` не указано | Передайте объект `fields` ||
|| `fields.title` | В поле `fields.title` требуется тип данных `string` для такого запроса | Передайте название строкой. Значение `null` поле не принимает ||
|| `fields.description` | В поле `fields.description` требуется тип данных `string` для такого запроса | Передайте описание строкой или `null` ||
|| `fields.primarySmartProcessTypeIds` | В поле `fields.primarySmartProcessTypeIds` требуется тип данных `array` для такого запроса | Передайте идентификаторы массивом. Чтобы отвязать все смарт-процессы, передайте `[]`, а не `null`. Ошибка с тем же текстом возникает для `additionalSmartProcessTypeIds` ||
|| `fields.primarySmartProcessTypeIds.0` | В поле `fields.primarySmartProcessTypeIds.0` требуется тип данных `positive integer` для такого запроса | Передайте в массиве положительные целые числа. Номер в имени поля — позиция неверного значения в массиве ||
|| `INVALID_ARG_VALUE` | The title must contain between 1 and 255 UTF-8 characters. | Передайте непустое название длиной не больше 255 символов ||
|| `INVALID_ARG_VALUE` | Unknown smart process type: 999999. | Смарт-процесса с таким `entityTypeId` нет. Проверьте идентификатор методом [crm.smartprocess.list](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) ||
|| `INVALID_ARG_VALUE` | A smart process cannot be both primary and additional in the same automated solution. | Смарт-процесс оказался в обоих списках с учетом текущих привязок. Передайте в одном запросе оба списка так, чтобы смарт-процесс был только в одном из них ||
|| `INVALID_ARG_VALUE` | An additional smart process requires a primary automated solution. | Смарт-процесс из `additionalSmartProcessTypeIds` размещен в CRM. Сначала сделайте его основным в другом рабочем месте ||
|| `INVALID_ARG_VALUE` | The intranet custom section is unavailable. | Раздел Битрикс24, в котором размещается рабочее место, недоступен. Проверьте, что цифровые рабочие места доступны на тарифе ||
|| `DESCRIPTION_TOO_LONG` | Описание должно быть не больше 1000 символов | Сократите `description` до 1000 символов ||
|| `IMPORTED_PRIMARY` | The primary binding of an imported automated solution cannot be changed. | Рабочее место установлено из Маркетплейса: его основные смарт-процессы нельзя отвязать или перенести в другое рабочее место ||
|| `RESTRICTED_BY_TARIFF` | This automated solution is restricted by the tariff. | Рабочее место недоступно на текущем тарифе. Смените тариф или продлите подписку на Маркетплейс ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права изменять это рабочее место. Ошибка возникает и при отвязке основного смарт-процесса или переносе смарт-процесса из CRM без прав администратора CRM, а также при переносе из рабочего места, которое пользователь не может изменять ||
|#

#### Ошибка неизвестного поля {#unknown-field}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `typeIds` для сущности `AutomatedSolutionDto` | Передайте в `fields` только поля из описания параметра. Вместо `typeIds` из метода прошлой версии используйте `primarySmartProcessTypeIds`. Ошибку с тем же текстом вызывает и лишний ключ в корне запроса ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.automatedSolution.update` не найден | Напишите имя метода в нижнем регистре: `crm.automatedsolution.update` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-add-rest-v3.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-delete-rest-v3.md)
- [{#T}](./crm-automated-solution-update.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md)
