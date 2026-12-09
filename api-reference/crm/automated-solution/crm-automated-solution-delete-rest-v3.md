# Удалить цифровое рабочее место v 3.0 crm.automatedsolution.delete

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

Метод `crm.automatedsolution.delete` удаляет цифровое рабочее место по идентификатору `id`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор цифрового рабочего места, которое нужно удалить.

Идентификаторы можно получить методом [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) ||
|#

Метод не удаляет рабочее место, для которого есть основные смарт-процессы, — отвечает ошибкой [`HAS_BOUND_TYPES`](#validation). Перед удалением перенесите эти смарт-процессы в другое рабочее место или отвяжите их методом [crm.automatedsolution.update](./crm-automated-solution-update-rest-v3.md) с пустым `primarySmartProcessTypeIds`. Смарт-процессы можно и удалить методом [crm.smartprocess.delete](../rest-v3/smart-process-types/crm-smart-process-delete-rest-v3.md). Список основных смарт-процессов рабочего места возвращает метод [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) в поле `primarySmartProcessTypeIds`.

Дополнительные смарт-процессы удалению не мешают: метод удаляет рабочее место, а смарт-процессы остаются в своих основных рабочих местах.

После удаления адрес раздела рабочего места освобождается, и его может занять новое рабочее место.

Имя метода пишется в нижнем регистре: `crm.automatedsolution.delete`. На имя `crm.automatedSolution.delete` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.automatedsolution.delete`

{% endnote %}

Примеры удаляют цифровое рабочее место с `id = 15`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.automatedsolution.delete
    ```

- JS (TS)

    Методы CRM пока не входят в список методов REST 3.0, который знает `$b24.actions.v3.call.make`: такой вызов вернет ошибку SDK `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Вызывайте метод через HTTP-клиент REST 3.0 — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type AutomatedSolutionDeleteResult = {
      result: boolean
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<AutomatedSolutionDeleteResult>(
        'crm.automatedsolution.delete',
        {
          id: 15,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Automated solution deleted:', result.result)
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
      async function deleteAutomatedSolution() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.automatedsolution.delete',
            {
              id: 15,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Automated solution deleted:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteAutomatedSolution)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.automatedsolution.delete"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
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
                'crm.automatedsolution.delete',
                [
                    'id' => 15,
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
        'crm.automatedsolution.delete',
        {
            id: 15,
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
        'crm.automatedsolution.delete',
        [
            'id' => 15,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.automatedsolution.delete", b24.Params{
    	"id": 15,
    })
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.delete: %w", err)
    }

    var deleted struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &deleted); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(deleted.Result)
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
        "finish": 1796210636.297135,
        "duration": 0.29713511466979980,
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
[`boolean`](../../data-types.md) | `true`, если цифровое рабочее место удалено. После удаления методы [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md), [crm.automatedsolution.update](./crm-automated-solution-update-rest-v3.md) и повторный вызов `crm.automatedsolution.delete` с этим `id` возвращают ошибку [«Запись не найдена»](#not-found) ||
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
                "message": "Не можем удалить рабочее место, в котором есть смарт-процессы. Перенесите их в другое рабочее место",
                "field": "HAS_BOUND_TYPES"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

Метод проверяет запрос в таком порядке: права пользователя на рабочие места, существование рабочего места, права на это рабочее место, доступность разделов в Битрикс24, наличие основных смарт-процессов.

#### Запись не найдена {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999` не найдена | Цифрового рабочего места с таким `id` нет, оно уже удалено или у пользователя нет к нему доступа. Проверьте `id` методом [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) ||
|#

#### Ошибки валидации запроса {#validation}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` цифрового рабочего места ||
|| `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительный идентификатор ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте идентификатор целым числом, а не строкой или дробным числом ||
|| `HAS_BOUND_TYPES` | Не можем удалить рабочее место, в котором есть смарт-процессы. Перенесите их в другое рабочее место | У рабочего места есть основные смарт-процессы. Перенесите их в другое рабочее место, отвяжите методом [crm.automatedsolution.update](./crm-automated-solution-update-rest-v3.md) или удалите методом [crm.smartprocess.delete](../rest-v3/smart-process-types/crm-smart-process-delete-rest-v3.md) ||
|| `RESTRICTED_BY_TARIFF` | This automated solution is restricted by the tariff. | Рабочее место недоступно на текущем тарифе. Смените тариф или продлите подписку на Маркетплейс ||
|| `INTRANET_CUSTOM_SECTIONS_UNAVAILABLE` | Недоступны разделы Битрикс24, в которых размещаются цифровые рабочие места | Проверьте, что в Битрикс24 установлен и работает модуль «Интранет» ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права удалять это рабочее место. Нужно право «Редактирование» в разделе «Цифровые рабочие места» прав доступа CRM или роль администратора этого рабочего места ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `AutomatedSolutionDto` | Передайте в запросе только `id`. В тексте ошибки — имя лишнего ключа ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.automatedSolution.delete` не найден | Напишите имя метода в нижнем регистре: `crm.automatedsolution.delete` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-add-rest-v3.md)
- [{#T}](./crm-automated-solution-update-rest-v3.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-list-rest-v3.md)
- [{#T}](./crm-automated-solution-delete.md)
- [{#T}](../rest-v3/smart-process-types/crm-smart-process-delete-rest-v3.md)
