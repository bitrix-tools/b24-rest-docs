# Добавить в стоп-лист CRM телефоны и адреса элемента v 3.0 crm.blacklist.excludeEntity

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элемента и правом на изменение стоп-листа. Для лида и сделки — еще право на удаление элемента. Права описаны в [обзоре методов](./index.md#permissions)

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.blacklist.excludeEntity` добавляет в стоп-лист CRM телефоны и адреса электронной почты лида, сделки, контакта, компании или предложения.

{% note warning "" %}

Лид и сделку метод удаляет из CRM, когда добавит их телефоны и адреса в стоп-лист. Вместе со сделкой он может удалить ее контакт и компанию: [что удаляется вместе со сделкой](#what-is-deleted).

{% endnote %}

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **entityTypeId***
[`integer`](../../../data-types.md) | Идентификатор [типа объекта CRM](../../data-types.md#object_type).

Возможные значения:

- `1` — лид
- `2` — сделка
- `3` — контакт
- `4` — компания
- `7` — предложение

Счета и смарт-процессы в стоп-лист не добавляются ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор элемента.

Идентификатор можно получить методом [crm.<тип>.list](../items/crm-entity-list-rest-v3.md) ||
|#

Имя метода пишется с заглавной E: `crm.blacklist.excludeEntity`. На `crm.blacklist.excludeentity` метод отвечает ошибкой [«Метод не найден»](#method-not-found).

### Что попадает в стоп-лист и что удаляется {#what-is-deleted}

В стоп-лист попадают все телефоны и адреса электронной почты элемента, которые видит пользователь. У сделки, предложения и повторного лида — телефоны и адреса их основного контакта и компании. Повторный лид — лид, привязанный к контакту или компании, которые уже есть в CRM. Комментарий у новых записей пустой. Значения, которые уже есть в стоп-листе, не дублируются.

Что происходит с элементом:

- **Контакт, компания, предложение** остаются в CRM
- **Лид** удаляется
- **Сделка** удаляется вместе с частью связанных элементов:
  - контакт сделки — если у него нет других сделок и других компаний
  - компания сделки — если у нее нет других сделок и других контактов

Контакт и компанию сделки метод удаляет, только если у пользователя есть право на их удаление.

Удаленные элементы попадают в [корзину CRM](../recyclebin/index.md), если она включена.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.blacklist.excludeEntity`

{% endnote %}

Примеры добавляют в стоп-лист телефоны и адреса сделки с идентификатором `4521`. Сделка удаляется, вместе с ней могут удалиться ее контакт и компания.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"id":4521}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.excludeEntity
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"entityTypeId":2,"id":4521,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.excludeEntity
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ExcludeEntityResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<ExcludeEntityResult>({
        method: 'crm.blacklist.excludeEntity',
        params: {
          entityTypeId: 2,
          id: 4521,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Excluded:', result.result)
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
      async function excludeEntity() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.excludeEntity',
            params: {
              entityTypeId: 2,
              id: 4521,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Excluded:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', excludeEntity)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.excludeEntity"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "entityTypeId": 2,
                "id": 4521,
            },
            prefer_version=3,
        )
        result = response["result"]
        print("Excluded:", result["result"])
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

    SDK пока не поддерживает этот метод: он приводит название метода к нижнему регистру, `crm.blacklist.excludeentity`, и Битрикс24 возвращает ошибку [«Метод не найден»](#method-not-found). Используйте прямой HTTP-запрос, например через cURL.

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.blacklist.excludeEntity',
                [
                    'entityTypeId' => 2,
                    'id' => 4521,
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
        'crm.blacklist.excludeEntity',
        {
            entityTypeId: 2,
            id: 4521,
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
        'crm.blacklist.excludeEntity',
        [
            'entityTypeId' => 2,
            'id' => 4521,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.blacklist.excludeEntity", b24.Params{
    	"entityTypeId": 2,
    	"id": 4521,
    })
    if err != nil {
    	return fmt.Errorf("crm.blacklist.excludeEntity: %w", err)
    }

    var out struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("Excluded:", out.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"entityTypeId": 2, "id": 4521});
    let result: Value = client.call_json("crm.blacklist.excludeEntity", &params).await?;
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
        "start": 1797507346.017346,
        "finish": 1797507346.675325,
        "duration": 0.6579790115356445,
        "processing": 0.6330878734588623,
        "date_start": "2026-12-17T14:35:46+03:00",
        "date_finish": "2026-12-17T14:35:46+03:00",
        "operating_reset_at": 1797507900,
        "operating": 0.6327328681945801
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.result**
[`boolean`](../../../data-types.md) | `true` — телефоны и адреса добавлены в стоп-лист. Для лида и сделки — еще и элемент удален ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

Какие значения попали в стоп-лист, можно проверить методом [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) с фильтром по `createdTime`.

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "The entity has no available phone or e-mail addresses to exclude.",
                "field": "id"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `entityTypeId` | Обязательное поле `entityTypeId` не указано | Передайте `entityTypeId` ||
|| `id` | Обязательное поле `id` не указано | Передайте `id` элемента ||
|| `id` | В поле `id` требуется тип данных `int` для такого запроса | Передайте `id` числом, а не строкой. Если строкой передан `entityTypeId`, ошибка та же, с его именем ||
|| `entityTypeId`, `id` | Значение поля должно быть не меньше, чем 1 | Передайте положительные значения ||
|| `entityTypeId` | This entity type cannot be excluded. | Передайте тип объекта из списка: `1`, `2`, `3`, `4` или `7` ||
|| `id` | The entity has no available phone or e-mail addresses to exclude. | У элемента нет телефонов и адресов или пользователь их не видит. Добавьте элементу телефон или адрес либо выполните метод от имени пользователя, который их видит. Элемент не удален ||
|#

Перед тем как добавить телефоны и адреса лида, метод проверяет, можно ли удалить лид. Если нельзя, метод вернет ошибку с полем `id` и текстом причины. Лид останется в CRM, а его телефоны и адреса в стоп-лист не попадут.

#### Элемент не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `4521` не найдена | Элемента нет или у пользователя нет права на его просмотр. Проверьте `id` методом [crm.<тип>.list](../items/crm-entity-list-rest-v3.md) ||
|#

#### Ошибка доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | У пользователя нет права на изменение стоп-листа или, для лида и сделки, на удаление элемента. Выполните метод от имени пользователя с этими правами ||
|#

#### Элемент не удален {#delete-failed}

Код ошибки: `CRM_BLACKLIST_ENTITY_DELETE_FAILED`, HTTP-статус **500**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | The phones and e-mails of the item may already be in the stop list, but deleting the item or its linked contact or company failed. | Телефоны и адреса могли уже попасть в стоп-лист, но удалить элемент, его контакт или компанию не удалось. Проверьте стоп-лист методом [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) и удалите элемент методом [crm.<тип>.delete](../items/crm-entity-delete-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.blacklist.excludeentity` не найден | Напишите имя метода с заглавной E: `crm.blacklist.excludeEntity` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-list-rest-v3.md)
- [{#T}](./crm-blacklist-add-rest-v3.md)
- [{#T}](../recyclebin/crm-recyclebin-restore-rest-v3.md)
- [{#T}](./crm-blacklist-field-list-rest-v3.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
