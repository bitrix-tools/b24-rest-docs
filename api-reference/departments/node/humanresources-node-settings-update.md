# Изменить настройки отдела humanresources.node.settings.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Редактирование полномочий руководителей» в отделах или «Настройка полномочий руководителей» в командах

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.settings.update` изменяет настройки отдела или команды — полномочия руководителей: кто согласует бизнес-процессы и кто получает отчеты. У команды можно задать еще участников, которые не сдают отчеты.

Как метод меняет настройки:

- каждый переданный список полностью заменяет прежние значения настройки
- пустой список `[]` очищает настройку
- настройка, которой нет в запросе, не меняется
- повторы в списке сохраняются один раз
- если хотя бы одно значение недопустимо, метод не меняет ни одной настройки

Текущие настройки возвращает метод [humanresources.node.settings.get](./humanresources-node-settings-get.md).

Метод работает только при прямом вызове с телом запроса в формате JSON. В пакетном запросе он возвращает ошибку `DIRECT_REST_REQUIRED`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор отдела или команды, положительное число.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Настройки, которые нужно изменить. Нужно передать хотя бы одну. [Описание объекта](#fields) ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **businessProcAuthority**
[`array`](../../data-types.md) | Роли, которые согласуют бизнес-процессы отдела или команды, например `["HEAD", "DEPUTY_HEAD"]`. Допустимые роли — в разделе [Роли в настройках](#roles) ||
|| **reportsAuthority**
[`array`](../../data-types.md) | Роли, которые получают отчеты сотрудников отдела или команды. Допустимые роли — в разделе [Роли в настройках](#roles) ||
|| **teamReportExceptions**
[`array`](../../data-types.md) | Идентификаторы участников команды, которые не сдают отчеты, например `[7, 12]`. Только для команды. Каждый пользователь должен быть активным участником этой команды, а не ее дочерней команды.

Участников команды возвращает метод [humanresources.node.member.list](../node-member/humanresources-node-member-list.md) ||
|#

### Роли в настройках {#roles}

- `HEAD` — руководитель отдела
- `DEPUTY_HEAD` — заместитель руководителя отдела
- `ALL_DEPARTMENT_HEADS` — все руководители отделов
- `TEAM_HEAD` — руководитель команды
- `TEAM_DEPUTY` — заместитель руководителя команды
- `TEAM_EMPLOYEE` — участник команды

Роль `EMPLOYEE` в настройках не принимается.

Допустимые роли зависят от настройки и от того, отдел это или команда:

#|
|| **Настройка** | **Отдел** | **Команда** ||
|| `businessProcAuthority` | `HEAD`, `DEPUTY_HEAD` | `HEAD`, `TEAM_HEAD`, `TEAM_EMPLOYEE` ||
|| `reportsAuthority` | `HEAD`, `DEPUTY_HEAD` | `HEAD`, `DEPUTY_HEAD`, `ALL_DEPARTMENT_HEADS`, `TEAM_HEAD`, `TEAM_DEPUTY`, `TEAM_EMPLOYEE` ||
|#

Роли заместителей в командах — `DEPUTY_HEAD` и `TEAM_DEPUTY` — есть не на каждом Битрикс24. Если роль недоступна, метод вернет ошибку `Invalid node setting values.`

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.settings.update`

{% endnote %}

Примеры назначают в отделе `15` согласующими бизнес-процессов руководителя и заместителя, а получателем отчетов — руководителя.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"fields":{"businessProcAuthority":["HEAD","DEPUTY_HEAD"],"reportsAuthority":["HEAD"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.settings.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"id":15,"fields":{"businessProcAuthority":["HEAD","DEPUTY_HEAD"],"reportsAuthority":["HEAD"]}}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.settings.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeSettingsUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeSettingsUpdateResult>({
        method: 'humanresources.node.settings.update',
        params: {
          id: 15,
          fields: {
            businessProcAuthority: ['HEAD', 'DEPUTY_HEAD'],
            reportsAuthority: ['HEAD'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Settings updated:', result.result)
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
      async function updateNodeSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.settings.update',
            params: {
              id: 15,
              fields: {
                businessProcAuthority: ['HEAD', 'DEPUTY_HEAD'],
                reportsAuthority: ['HEAD'],
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Settings updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateNodeSettings)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `call_method` токена клиента с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.settings.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
                "fields": {
                    "businessProcAuthority": ["HEAD", "DEPUTY_HEAD"],
                    "reportsAuthority": ["HEAD"],
                },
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

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.settings.update',
                [
                    'id' => 15,
                    'fields' => [
                        'businessProcAuthority' => ['HEAD', 'DEPUTY_HEAD'],
                        'reportsAuthority' => ['HEAD'],
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating node settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.settings.update',
        {
            id: 15,
            fields: {
                businessProcAuthority: ['HEAD', 'DEPUTY_HEAD'],
                reportsAuthority: ['HEAD']
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.settings.update',
        [
            'id' => 15,
            'fields' => [
                'businessProcAuthority' => ['HEAD', 'DEPUTY_HEAD'],
                'reportsAuthority' => ['HEAD']
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.settings.update", b24.Params{
    	"id": 15,
    	"fields": b24.Params{
    		"businessProcAuthority": []string{"HEAD", "DEPUTY_HEAD"},
    		"reportsAuthority":      []string{"HEAD"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.settings.update: %w", err)
    }

    var updated struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &updated); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(updated.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 15,
        "fields": {
            "businessProcAuthority": ["HEAD", "DEPUTY_HEAD"],
            "reportsAuthority": ["HEAD"]
        }
    });
    let result: Value = client.call_json("humanresources.node.settings.update", &params).await?;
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
        "start": 1797329712,
        "finish": 1797329712.296874,
        "duration": 0.29687390327453613,
        "processing": 0.24562106132507324,
        "date_start": "2026-12-15T13:15:12+03:00",
        "date_finish": "2026-12-15T13:15:12+03:00",
        "operating_reset_at": 1797330312,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа.

Содержит объект с ключом `result` и значением `true`, если настройки сохранены ||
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
                "message": "Invalid node setting values.",
                "field": "INVALID_NODE_SETTINGS"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

В части ошибок в ключе `field` объекта `validation` приходит код причины, а не имя параметра.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id`
`fields` | Обязательное поле `#FIELD#` не указано | Добавьте указанное поле в тело запроса ||
|| `id` | В поле `id` требуется тип данных `positive integer` для такого запроса | Передайте идентификатор положительным целым числом ||
|| `fields` | В поле `fields` требуется тип данных `non-empty object` для такого запроса | Передайте в `fields` хотя бы одну настройку ||
|| `businessProcAuthority`
`reportsAuthority` | В поле `#FIELD#` требуется тип данных `array` для такого запроса | Передайте роли массивом, например `["HEAD"]` ||
|| `teamReportExceptions` | В поле `teamReportExceptions` требуется тип данных `array of positive integers` для такого запроса | Передайте идентификаторы пользователей числами, а не строками ||
|| `INVALID_NODE_SETTINGS` | Invalid node setting values. | Роль не подходит для этой настройки отдела или команды. Проверьте роли по разделу [Роли в настройках](#roles) ||
|| `teamReportExceptions` | Report exceptions are only available for teams. | Настройка `teamReportExceptions` есть только у команды. Уберите ее из запроса для отдела ||
|| `teamReportExceptions` | Expected active, direct team members. | Передайте только активных участников этой команды ||
|| `DIRECT_REST_REQUIRED` | Updating node settings requires a direct REST JSON request. | Вызовите метод прямым запросом, а не в пакетном запросе ||
|| `body` | В поле `body` требуется тип данных `object` для такого запроса | Передайте тело запроса объектом JSON ||
|| `-` | Only id and fields are allowed. | Уберите из запроса другие параметры ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права менять полномочия руководителей этого отдела или команды ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope | Проверьте scope `humanresources` ||
|#

#### Ошибки нахождения данных

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `#ID#` не найдена | Отдела или команды с таким `id` нет. Проверьте идентификатор методом [humanresources.node.list](./humanresources-node-list.md) ||
|#

#### Ошибки в параметре `fields`

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Неизвестное поле `#FIELD#` для сущности `NodeSettingsDto` | Передайте в `fields` только `businessProcAuthority`, `reportsAuthority` или `teamReportExceptions` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-settings-get.md)
- [{#T}](./humanresources-node-add.md)
- [{#T}](./index.md)
