# Как выполнить пакет запросов batch 3.0

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`базовый`](../../api-reference/scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../api-reference/rest-v3.md).

{% endnote %}

Метод `batch` в REST 3.0 выполняет несколько запросов за одно обращение к API. Результат предыдущего подзапроса можно передать в параметры следующего.

Адрес метода:

```http
POST https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/batch
```

Приложение вызывает метод по адресу без данных вебхука:

```http
POST https://{адрес_установки}/rest/api/batch
Authorization: Bearer {access_token}
```

Тело запроса передавайте в формате JSON — массивом объектов подзапросов. Поле `auth` в такой массив не добавить, поэтому приложение передает токен в заголовке `Authorization` или в параметре `auth` строки запроса: `/rest/api/batch?auth={access_token}`. Подробнее — в разделе [Авторизация приложения](../../api-reference/rest-v3.md#oauth).

## Когда использовать batch

Метод подходит для двух сценариев:

- выполнить несколько независимых методов одним обращением к серверу
- передать результат одного подзапроса в параметры следующего

## Параметры метода

Метод принимает в теле запроса JSON-массив подзапросов. Каждый элемент массива — объект с описанием одного вызова.

### Элемент массива подзапросов

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **method***
[`string`](../../api-reference/data-types.md) | Имя вызываемого метода ||
|| **query***
[`object`](../../api-reference/data-types.md) | Параметры вызываемого метода. Если у метода нет параметров, передайте пустой объект `{}` ||
|| **as**
[`string`](../../api-reference/data-types.md) | Уникальное имя результата подзапроса. По этому имени к результату можно обратиться в следующих подзапросах.

Если `as` не указан, к результату обращаются по индексу подзапроса. Индексация начинается с нуля.

Если двум подзапросам назначить одинаковое имя, batch вернет ошибку `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION` ||
|#

### Передача одного значения

Чтобы передать значение из результата предыдущего подзапроса, используйте объект с ключом `$ref`:

```json
{"$ref": "first_task.id"}
```

Путь состоит из идентификатора подзапроса и пути к полю через точку. Идентификатором может быть значение `as` или индекс подзапроса, например `1.id`.

### Передача массива значений

Чтобы собрать значения одного поля из всех элементов результата, используйте `$refArray`:

```json
{"$refArray": "tasks_list.id"}
```

В примере API берет результат подзапроса `tasks_list`, извлекает поле `id` из каждого элемента и передает полученный массив в следующий запрос.

### Приведение типов

Значение из `$ref` или `$refArray` приводится к типу поля, в которое его подставляют. Это работает в `fields`, во вложенных объектах и в `filter`, включая условие `in`. Если значение привести нельзя, batch вернет ошибку `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` с HTTP-статусом 400. Например, так будет, если подставить строковые названия задач в фильтр по `id`.

Значения, которые переданы в запросе явно, не приводятся. Строка `"289"` в фильтре по `id` вызовет ошибку `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`.

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/batch`

{% endnote %}

Вызвать batch 3.0 можно прямым HTTP-запросом или через B24JsSDK.

Примеры `JS (TS)` и `JS (UMD)` рассчитаны на B24JsSDK версии 2.0 и новее.

Опция `isHaltOnError` B24JsSDK в batch 3.0 на выполнение не влияет: SDK передает ее в подзапросы полем `parallel`, а Битрикс24 это поле не обрабатывает. Пакет в любом случае останавливается на первой ошибке, подробнее — в разделе [Обработка ошибок](#errors).

### Независимые вызовы

Если результаты подзапросов не связаны, передайте их в одном массиве без ссылок `$ref` и `$refArray`:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '[
        {"method":"tasks.task.get","query":{"id":101,"select":["id","title"]}},
        {"method":"tasks.task.get","query":{"id":102,"select":["id","title"]}}
    ]' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/batch
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '[
        {"method":"tasks.task.get","query":{"id":101,"select":["id","title"]}},
        {"method":"tasks.task.get","query":{"id":102,"select":["id","title"]}}
    ]' \
    https://**put_your_bitrix24_address**/rest/api/batch
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TaskGetResult = {
      item: {
        id: number
        title: string
      }
    }

    try {
      const response = await $b24.actions.v3.batch.make<TaskGetResult>({
        calls: [
          {
            method: 'tasks.task.get',
            params: {
              id: 101,
              select: ['id', 'title'],
            },
          },
          {
            method: 'tasks.task.get',
            params: {
              id: 102,
              select: ['id', 'title'],
            },
          },
        ],
        options: {
          returnAjaxResult: true,
          requestId: Text.getUuidRfc4122(),
        },
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const results = response.getData()!
        console.info(results.map((item) => item.getData()!.result.item))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@2/dist/umd/index.min.js"></script>
    <script>
      async function getTasks() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.batch.make({
            calls: [
              {
                method: 'tasks.task.get',
                params: {
                  id: 101,
                  select: ['id', 'title'],
                },
              },
              {
                method: 'tasks.task.get',
                params: {
                  id: 102,
                  select: ['id', 'title'],
                },
              },
            ],
            options: {
              returnAjaxResult: true,
              requestId: B24Js.Text.getUuidRfc4122(),
            },
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const results = response.getData()
          console.info(results.map((item) => item.getData().result.item))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTasks)
    </script>
    ```

{% endlist %}

Каждый результат в ответе соответствует подзапросу с тем же индексом.

### Последовательное выполнение

Подзапросы выполняются в следующем порядке:

1. [tasks.task.get](../../api-reference/tasks/tasks-task-get-rest-v3.md) получает задачу и сохраняет результат под именем `first_task`
2. Второй вызов `tasks.task.get` получает другую задачу. У подзапроса нет имени, поэтому к его результату обращаются по индексу `1`
3. [tasks.task.update](../../api-reference/tasks/tasks-task-update-rest-v3.md) получает идентификатор задачи из `first_task` через `$ref` и изменяет ее название
4. [tasks.task.list](../../api-reference/tasks/tasks-task-list-rest-v3.md) получает задачи по идентификаторам и сохраняет список под именем `tasks_list`
5. Второй вызов `tasks.task.list` получает через `$refArray` все идентификаторы из `tasks_list`

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '[
        {"method":"tasks.task.get","query":{"id":101,"select":["id","title"]},"as":"first_task"},
        {"method":"tasks.task.get","query":{"id":102,"select":["id","title"]}},
        {"method":"tasks.task.update","query":{"id":{"$ref":"first_task.id"},"fields":{"title":"Обновленная задача"}}},
        {"method":"tasks.task.list","query":{"select":["id","title"],"filter":[["id","in",[101,{"$ref":"first_task.id"},{"$ref":"1.id"}]]]},"as":"tasks_list"},
        {"method":"tasks.task.list","query":{"select":["id","title"],"filter":[["id","in",{"$refArray":"tasks_list.id"}]]}}
    ]' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/batch
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '[
        {"method":"tasks.task.get","query":{"id":101,"select":["id","title"]},"as":"first_task"},
        {"method":"tasks.task.get","query":{"id":102,"select":["id","title"]}},
        {"method":"tasks.task.update","query":{"id":{"$ref":"first_task.id"},"fields":{"title":"Обновленная задача"}}},
        {"method":"tasks.task.list","query":{"select":["id","title"],"filter":[["id","in",[101,{"$ref":"first_task.id"},{"$ref":"1.id"}]]]},"as":"tasks_list"},
        {"method":"tasks.task.list","query":{"select":["id","title"],"filter":[["id","in",{"$refArray":"tasks_list.id"}]]}}
    ]' \
    https://**put_your_bitrix24_address**/rest/api/batch
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { BatchRefV3, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TaskGetResult = {
      item: {
        id: number
        title: string
      }
    }

    type TaskUpdateResult = {
      result: boolean
    }

    type TaskListResult = {
      items: Array<{
        id: number
        title: string
      }>
    }

    try {
      const response = await $b24.actions.v3.batch.make<
        TaskGetResult | TaskUpdateResult | TaskListResult
      >({
        calls: [
          {
            method: 'tasks.task.get',
            params: {
              id: 101,
              select: ['id', 'title'],
            },
            as: 'first_task',
          },
          {
            method: 'tasks.task.get',
            params: {
              id: 102,
              select: ['id', 'title'],
            },
          },
          {
            method: 'tasks.task.update',
            params: {
              id: BatchRefV3.ref('first_task.id'),
              fields: {
                title: 'Обновленная задача',
              },
            },
          },
          {
            method: 'tasks.task.list',
            params: {
              select: ['id', 'title'],
              filter: [
                ['id', 'in', [
                  101,
                  BatchRefV3.ref('first_task.id'),
                  BatchRefV3.ref('1.id'),
                ]],
              ],
            },
            as: 'tasks_list',
          },
          {
            method: 'tasks.task.list',
            params: {
              select: ['id', 'title'],
              filter: [
                ['id', 'in', BatchRefV3.refArray('tasks_list.id')],
              ],
            },
          },
        ],
        options: {
          returnAjaxResult: true,
          requestId: Text.getUuidRfc4122(),
        },
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const results = response.getData()!
        console.info(results.map((item) => item.getData()!.result))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@2/dist/umd/index.min.js"></script>
    <script>
      async function runTaskBatch() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.batch.make({
            calls: [
              {
                method: 'tasks.task.get',
                params: {
                  id: 101,
                  select: ['id', 'title'],
                },
                as: 'first_task',
              },
              {
                method: 'tasks.task.get',
                params: {
                  id: 102,
                  select: ['id', 'title'],
                },
              },
              {
                method: 'tasks.task.update',
                params: {
                  id: B24Js.BatchRefV3.ref('first_task.id'),
                  fields: {
                    title: 'Обновленная задача',
                  },
                },
              },
              {
                method: 'tasks.task.list',
                params: {
                  select: ['id', 'title'],
                  filter: [
                    ['id', 'in', [
                      101,
                      B24Js.BatchRefV3.ref('first_task.id'),
                      B24Js.BatchRefV3.ref('1.id'),
                    ]],
                  ],
                },
                as: 'tasks_list',
              },
              {
                method: 'tasks.task.list',
                params: {
                  select: ['id', 'title'],
                  filter: [
                    ['id', 'in', B24Js.BatchRefV3.refArray('tasks_list.id')],
                  ],
                },
              },
            ],
            options: {
              returnAjaxResult: true,
              requestId: B24Js.Text.getUuidRfc4122(),
            },
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const results = response.getData()
          console.info(results.map((item) => item.getData().result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', runTaskBatch)
    </script>
    ```

{% endlist %}

{% note warning "" %}

Формат с объектом `cmd` и строками вида `method?param=value` не поддерживается в REST 3.0. Передавайте подзапросы в виде JSON-массива объектов.

{% endnote %}

## Обработка ответа

HTTP-статус успешного ответа — **200**.

```json
{
    "result": [
        {
            "item": {
                "id": 101,
                "title": "Первая задача"
            }
        },
        {
            "item": {
                "id": 102,
                "title": "Вторая задача"
            }
        },
        {
            "result": true
        },
        {
            "items": [
                {
                    "id": 101,
                    "title": "Обновленная задача"
                },
                {
                    "id": 102,
                    "title": "Вторая задача"
                }
            ]
        },
        {
            "items": [
                {
                    "id": 101,
                    "title": "Обновленная задача"
                },
                {
                    "id": 102,
                    "title": "Вторая задача"
                }
            ]
        }
    ],
    "time": {
        "start": 1750096028,
        "finish": 1750096028.292702,
        "duration": 0.29270195960998535,
        "processing": 0,
        "date_start": "2025-06-16T17:47:08+00:00",
        "date_finish": "2025-06-16T17:47:08+00:00"
    }
}
```

## Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`array`](../../api-reference/data-types.md) | Массив результатов подзапросов в порядке их выполнения ||
|| **result[n]**
[`object`](../../api-reference/data-types.md) | Результат подзапроса с индексом `n`. Индексация начинается с нуля.

Данные метода находятся в `item`, `items` или `result` — в зависимости от вызываемого метода ||
|| **result[].item**
[`object`](../../api-reference/data-types.md) | Результат метода, который возвращает один объект ||
|| **result[].items**
[`array`](../../api-reference/data-types.md) | Результат метода, который возвращает список объектов ||
|| **result[].result**
[`boolean`](../../api-reference/data-types.md) | Результат операции, если метод возвращает признак успешного выполнения ||
|| **time**
[`time`](../../api-reference/data-types.md#time) | Информация о времени выполнения пакета ||
|#

## Обработка ошибок {#errors}

Подзапросы выполняются по порядку. Если подзапрос завершился ошибкой, например не нашел объект по идентификатору, batch прекращает выполнение и возвращает только объект `error` на верхнем уровне:

- результаты подзапросов, выполненных до ошибки, в ответ не попадают
- изменения, которые внесли эти подзапросы, сохраняются. Например, если первый подзапрос создал задачу, а второй завершился ошибкой, задача останется
- подзапросы после ошибки не выполняются
- в ответе нет номера или имени подзапроса, который вызвал ошибку

Параметра, который продолжает выполнение после ошибки, как `halt` в [batch прежней версии](./batch.md), в batch 3.0 нет.

Ошибка в самом пакете, например неверный формат элемента или ссылка `$ref` на несуществующий путь, тоже возвращается объектом `error` на верхнем уровне. Проверяйте HTTP-статус и код ошибки. Общий формат ошибок описан в [обзоре REST 3.0](../../api-reference/rest-v3.md#response).

Пример ошибки при обращении к несуществующему пути в `$ref`:

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION",
        "message": "Не удается распознать выражение select `Path 'first_task.item.id' not found in context`"
    }
}
```

{% include notitle [обработка ошибок](../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#|
|| **Код** | **HTTP-статус** | **Причина** | **Что проверить** ||
|| `BITRIX_REST_V3_EXCEPTION_INVALIDJSONEXCEPTION` | 400 | Тело запроса не является корректным JSON | Проверьте скобки, кавычки и Content-Type `application/json` ||
|| `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` | 400 | Параметры вложенного метода не прошли валидацию или значение из `$ref` либо `$refArray` нельзя привести к типу поля | Проверьте `query`, требования страницы вложенного метода и тип подставляемых значений ||
|| `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION` | 400 | Не удалось разобрать ссылку `$ref`, выражение `select` или в `as` повторяется имя другого подзапроса | Проверьте имя подзапроса, путь к полю и уникальность `as` ||
|| `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION` | 400 | Вложенный метод не нашел объект с переданным идентификатором | Проверьте идентификатор объекта ||
|| `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` | 401 | Запрос не прошел авторизацию | Проверьте срок действия токена и данные вебхука. Если в коробочной версии запрос с токеном в заголовке `Authorization` возвращает 401, а с параметром `auth` проходит, проверьте настройку веб-сервера по разделу [Ошибка 401 при токене в заголовке](../../api-reference/rest-v3.md#bearer-401) ||
|| `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` | 403 | У пользователя нет доступа к объекту | Проверьте права пользователя ||
|| `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION` | 403 | У вебхука или приложения нет нужного скоупа | Добавьте скоуп вложенного метода ||
|| `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION` | 400 | В пакете указан метод, которого нет в API | Проверьте имя вложенного метода и его версию ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Ограничения

- Подзапросы выполняются только последовательно
- Вложенный вызов `batch` не поддерживается

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./batch.md)
- [{#T}](../../api-reference/rest-v3.md)
- [{#T}](../../api-reference/tasks/tasks-task-get-rest-v3.md)
- [{#T}](../../api-reference/tasks/tasks-task-update-rest-v3.md)
- [{#T}](../../api-reference/tasks/tasks-task-list-rest-v3.md)
