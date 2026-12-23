# Получить отдел humanresources.node.get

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

Метод `humanresources.node.get` возвращает отдел или команду по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор отдела или команды.

Идентификатор можно получить методом [humanresources.node.list](./humanresources-node-list.md) ||
|| **select**
[`array`](../../data-types.md) | Список полей отдела или команды. Параметр не сокращает ответ: метод всегда возвращает все поля, а неизвестное имя вызовет ошибку.

Доступные поля:

- `id` — идентификатор отдела или команды
- `name` — название отдела или команды
- `type` — тип элемента структуры
- `structureId` — идентификатор структуры компании
- `parentId` — идентификатор родительского отдела или команды
- `description` — описание отдела или команды
- `accessCode` — код доступа отдела или команды
- `userCount` — количество пользователей в отделе или команде
- `colorName` — цвет команды
- `xmlId` — внешний идентификатор отдела или команды
- `createdAt` — дата и время создания
- `updatedAt` — дата и время последнего обновления
- `members` — список участников отдела или команды ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового api отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/humanresources.node.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1,"select":["id","name","type","structureId","parentId","description","accessCode","userCount","colorName","xmlId","createdAt","updatedAt","members"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1,"select":["id","name","type","structureId","parentId","description","accessCode","userCount","colorName","xmlId","createdAt","updatedAt","members"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeGetResult = {
      item: {
        id: number
        name: string
        type: string
        structureId: number
        parentId: number
        description: string
        accessCode: string
        userCount: number
        colorName: string | null
        xmlId: string | null
        createdAt: ISODate | null
        updatedAt: ISODate | null
        members: Array<{
          userId: number
          name: string
          workPosition: string | null
          role: string
          avatar: string
          url: string
        }>
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeGetResult>({
        method: 'humanresources.node.get',
        params: {
          id: 1,
          select: [
            'id',
            'name',
            'type',
            'structureId',
            'parentId',
            'description',
            'accessCode',
            'userCount',
            'colorName',
            'xmlId',
            'createdAt',
            'updatedAt',
            'members',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.id, result.item.name, result.item.type)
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
      async function getNode() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.get',
            params: {
              id: 1,
              select: [
                'id',
                'name',
                'type',
                'structureId',
                'parentId',
                'description',
                'accessCode',
                'userCount',
                'colorName',
                'xmlId',
                'createdAt',
                'updatedAt',
                'members',
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.item.id, result.item.name, result.item.type)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNode)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "id",
        "name",
        "type",
        "structureId",
        "parentId",
        "description",
        "accessCode",
        "userCount",
        "colorName",
        "xmlId",
        "createdAt",
        "updatedAt",
        "members",
    ]

    try:
        bitrix_response = client.humanresources.node.get(
            bitrix_id=1,
            select=select,
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Ошибка Bitrix API",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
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
                'humanresources.node.get',
                [
                    'id' => 1,
                    'select' => [
                        'id',
                        'name',
                        'type',
                        'structureId',
                        'parentId',
                        'description',
                        'accessCode',
                        'userCount',
                        'colorName',
                        'xmlId',
                        'createdAt',
                        'updatedAt',
                        'members'
                    ]
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```js
    BX24.callMethod(
        'humanresources.node.get',
        {
            id: 1,
            select: [
                'id',
                'name',
                'type',
                'structureId',
                'parentId',
                'description',
                'accessCode',
                'userCount',
                'colorName',
                'xmlId',
                'createdAt',
                'updatedAt',
                'members'
            ]
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDK пока не поддерживают в вызовах адрес /rest/api/. Используйте прямые HTTP-запросы, например, через curl, fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.get',
        [
            'id' => 1,
            'select' => [
                'id',
                'name',
                'type',
                'structureId',
                'parentId',
                'description',
                'accessCode',
                'userCount',
                'colorName',
                'xmlId',
                'createdAt',
                'updatedAt',
                'members'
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
    res, err := client.Core().Call(ctx, "humanresources.node.get", b24.Params{
    	"id":     1,
    	"select": []string{"id", "name", "type", "structureId", "parentId", "description", "accessCode", "userCount", "colorName", "xmlId", "createdAt", "updatedAt", "members"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.get: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "item".
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа item")
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	Description string `json:"description"`
    	AccessCode  string `json:"accessCode"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1,
        "select": [
            "id",
            "name",
            "type",
            "structureId",
            "parentId",
            "description",
            "accessCode",
            "userCount",
            "colorName",
            "xmlId",
            "createdAt",
            "updatedAt",
            "members"
        ]
    });
    let result: Value = client.call_json("humanresources.node.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 1,
            "name": "Отдел продаж",
            "type": "DEPARTMENT",
            "structureId": 1,
            "parentId": 0,
            "description": "Основной отдел продаж",
            "accessCode": "D1",
            "userCount": 1,
            "colorName": null,
            "xmlId": null,
            "createdAt": "2026-05-20T10:15:00+03:00",
            "updatedAt": "2026-06-02T10:30:00+03:00",
            "members": [
                {
                    "userId": 7,
                    "name": "Анна Смирнова",
                    "workPosition": "Руководитель отдела продаж",
                    "role": "MEMBER_HEAD",
                    "avatar": "https://example.bitrix24.ru/upload/main/1/avatar.jpg",
                    "url": "/company/personal/user/7/"
                }
            ]
        }
    },
    "time": {
        "start": 1780403400,
        "finish": 1780403400.213411,
        "duration": 0.2134110927581787,
        "processing": 0.1820049285888672,
        "date_start": "2026-06-02T15:30:00+03:00",
        "date_finish": "2026-06-02T15:30:00+03:00",
        "operating_reset_at": 1780404000,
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
[`object`](../../data-types.md) | Отдел или команда [(подробное описание)](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект item {#item}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор отдела или команды ||
|| **name**
[`string`](../../data-types.md) | Название отдела или команды ||
|| **type**
[`string`](../../data-types.md) | Тип элемента структуры: `DEPARTMENT` — отдел, `TEAM` — команда ||
|| **structureId**
[`integer`](../../data-types.md) | Идентификатор структуры компании ||
|| **parentId**
[`integer`](../../data-types.md) | Идентификатор родительского отдела или команды. У корневого отдела — `0` ||
|| **description**
[`string`](../../data-types.md) | Описание отдела или команды. Если не задано — пустая строка ||
|| **accessCode**
[`string`](../../data-types.md) | Код, которым отдел или команду обозначают при выдаче прав доступа, например `D1` или `SN23` ||
|| **userCount**
[`integer`](../../data-types.md) | Количество пользователей в отделе или команде без учета дочерних ||
|| **colorName**
[`string`](../../data-types.md) | Цвет команды. Если не задан — `null` ||
|| **xmlId**
[`string`](../../data-types.md) | Внешний идентификатор. Если не задан — `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Дата и время создания. Метод может вернуть `null` вместо даты ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Дата и время последнего обновления. Метод может вернуть `null` вместо даты ||
|| **members**
[`array`](../../data-types.md) | Участники отдела или команды без учета дочерних [(подробное описание)](#members). Если участников нет — `[]`.

В массиве не больше 100 участников. Если `userCount` больше 100, получите весь список методом [humanresources.node.member.list](../node-member/humanresources-node-member-list.md) ||
|#

#### Элемент массива members {#members}

#|
|| **Название**
`тип` | **Описание** ||
|| **userId**
[`integer`](../../data-types.md) | Идентификатор пользователя ||
|| **name**
[`string`](../../data-types.md) | Имя и фамилия пользователя ||
|| **workPosition**
[`string`](../../data-types.md) | Должность. Если не заполнена — `null` или пустая строка ||
|| **role**
[`string`](../../data-types.md) | Роль участника.

Роли в отделе:

- `MEMBER_HEAD` — руководитель отдела
- `MEMBER_DEPUTY_HEAD` — заместитель руководителя отдела
- `MEMBER_EMPLOYEE` — сотрудник отдела

Роли в команде:

- `MEMBER_TEAM_HEAD` — руководитель команды
- `MEMBER_TEAM_DEPUTY_HEAD` — заместитель руководителя команды
- `MEMBER_TEAM_EMPLOYEE` — участник команды ||
|| **avatar**
[`string`](../../data-types.md) | Ссылка на фотографию пользователя. Если фотографии нет — пустая строка ||
|| **url**
[`string`](../../data-types.md) | Относительная ссылка на профиль пользователя, например `/company/personal/user/7/` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `1` не найдена"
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
|#

#### Ошибки доступа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус: **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте, что у пользователя есть право просматривать указанный отдел или команду ||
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
|| `-` | Запись с ID = `#ID#` не найдена | Отдела или команды с таким `id` нет. Проверьте идентификатор методом [humanresources.node.list](./humanresources-node-list.md). Если в тексте ошибки ID = `0`, в `id` передан ноль или не число ||
|#

#### Ошибки в параметре `select`

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Неизвестное поле `#FIELD#` для сущности `NodeDto` | Передайте только поля из списка `select` ||
|#

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `select` | Не удается распознать выражение select `#SELECT#` | Передайте `select` как массив строк, например `["id","name"]` ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./humanresources-node-list.md)
- [{#T}](./humanresources-node-field-list.md)
- [{#T}](./index.md)
