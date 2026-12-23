# Получить настройки отдела humanresources.node.settings.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом «Просмотр отделов» или «Просмотр команд»

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../rest-v3.md).

{% endnote %}

Метод `humanresources.node.settings.get` возвращает настройки отдела или команды — полномочия руководителей: кто согласует бизнес-процессы и кто получает отчеты. У команды метод возвращает еще участников, которые не сдают отчеты.

Изменить настройки можно методом [humanresources.node.settings.update](./humanresources-node-settings-update.md).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор отдела или команды, положительное число.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **select**
[`array`](../../data-types.md) | Настройки, которые нужно вернуть.

Возможные значения:

- `businessProcAuthority` — кто согласует бизнес-процессы
- `reportsAuthority` — кто получает отчеты
- `teamReportExceptions` — участники команды, которые не сдают отчеты

Если параметр не передан, метод возвращает все настройки ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.settings.get`

{% endnote %}

Примеры получают настройки отдела `15`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeSettingsGetResult = {
      item: {
        id: number
        businessProcAuthority: string[]
        reportsAuthority: string[]
        teamReportExceptions?: number[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeSettingsGetResult>({
        method: 'humanresources.node.settings.get',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Business processes:', item.businessProcAuthority, 'reports:', item.reportsAuthority)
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
      async function getNodeSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.settings.get',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Business processes:', item.businessProcAuthority, 'reports:', item.reportsAuthority)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNodeSettings)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `call_method` токена клиента с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.settings.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["businessProcAuthority"], item["reportsAuthority"])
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
                'humanresources.node.settings.get',
                [
                    'id' => 15,
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting node settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживает вызовы по адресу `/rest/api/`. Используйте прямой HTTP-запрос, например через cURL или fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.settings.get',
        {
            id: 15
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
        'humanresources.node.settings.get',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.settings.get", b24.Params{
    	"id": 15,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.settings.get: %w", err)
    }

    var settings struct {
    	Item struct {
    		ID                    b24.ID   `json:"id"`
    		BusinessProcAuthority []string `json:"businessProcAuthority"`
    		ReportsAuthority      []string `json:"reportsAuthority"`
    		TeamReportExceptions  []b24.ID `json:"teamReportExceptions"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &settings); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(settings.Item.BusinessProcAuthority, settings.Item.ReportsAuthority)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 15});
    let result: Value = client.call_json("humanresources.node.settings.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 15,
            "businessProcAuthority": ["DEPUTY_HEAD", "HEAD"],
            "reportsAuthority": ["HEAD"]
        }
    },
    "time": {
        "start": 1797329712,
        "finish": 1797329712.196874,
        "duration": 0.19687390327453613,
        "processing": 0.14562106132507324,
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
[`object`](../../data-types.md) | Объект с данными ответа ||
|| **item**
[`object`](../../data-types.md) | Настройки отдела или команды [(подробное описание)](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор отдела или команды ||
|| **businessProcAuthority**
[`array`](../../data-types.md) | Роли, которые согласуют бизнес-процессы отдела или команды. Значения — в разделе [Роли в настройках](./humanresources-node-settings-update.md#roles) ||
|| **reportsAuthority**
[`array`](../../data-types.md) | Роли, которые получают отчеты сотрудников отдела или команды. Значения — в разделе [Роли в настройках](./humanresources-node-settings-update.md#roles) ||
|| **teamReportExceptions**
[`array`](../../data-types.md) | Идентификаторы участников команды, которые не сдают отчеты. Поле есть только у команды ||
|#

Пустой массив означает, что настройка у этого отдела или команды не сохранена. Какие полномочия действуют по умолчанию, метод не возвращает.

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `15` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `id` | Обязательное поле `id` не указано | Добавьте `id` в тело запроса ||
|| `id` | В поле `id` требуется тип данных `positive integer` для такого запроса | Передайте идентификатор положительным целым числом ||
|| `-` | Only id and select are allowed. | Уберите из запроса другие параметры ||
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права просматривать отдел или команду ||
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

#### Ошибки в параметре `select`

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `#FIELD#` для сущности `NodeSettingsDto` | Передайте в `select` только `businessProcAuthority`, `reportsAuthority` или `teamReportExceptions` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-settings-update.md)
- [{#T}](./humanresources-node-get.md)
- [{#T}](./index.md)
