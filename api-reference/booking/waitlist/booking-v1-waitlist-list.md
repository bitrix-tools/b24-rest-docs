# Получить список записей из листа ожидания booking.v1.waitlist.list

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.waitlist.list` возвращает список записей из листа ожидания.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **filter**
[`object`](../../data-types.md) | Фильтр записей. Поддерживает один ключ `createdWithin` — период создания записи [(подробное описание)](#createdWithin). Другие ключи метод пропускает без ошибки ||
|| **start**
[`integer`](../../data-types.md) | Смещение для постраничной навигации. Метод возвращает до 50 записей за вызов, следующую страницу запрашивайте с `start` = 50, 100 и так далее. По умолчанию `0` ||
|#

### Параметр createdWithin {#createdWithin}

#|
|| **Название**
`тип` | **Описание** ||
|| **from***
[`date`](../../data-types.md) | Начало периода, включительно ||
|| **to***
[`date`](../../data-types.md) | Конец периода, не включительно ||
|#

{% note warning "" %}

Сейчас фильтр `createdWithin` не работает: при любых значениях `from` и `to` метод возвращает ошибку `422` `Invalid date`. Получайте записи без фильтра.

{% endnote %}

Параметры `select` и `order` метод не принимает: в ответе всегда поля `id` и `note`, порядок записей задать нельзя. Удаленные записи в список не попадают.

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.waitlist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.waitlist.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WaitListResult = {
      waitList: {
        id: number
        note: string | null
      }[]
    }

    try {
      // booking.v1.waitlist.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<WaitListResult>({
        method: 'booking.v1.waitlist.list',
        params: {
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Waitlist entries:', result.waitList, 'Count:', result.waitList.length)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchWaitList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // booking.v1.waitlist.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.waitlist.list',
            params: {
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Waitlist entries:', result.waitList, 'Count:', result.waitList.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchWaitList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.waitlist.list(
            start=0,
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.v1.waitlist.list',
                [
                    'start' => 0,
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

    ```js
    BX24.callMethod(
        "booking.v1.waitlist.list",
        {
            start: 0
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.waitlist.list',
        [
            'start' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.waitlist.list", b24.Params{
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.waitlist.list: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "waitList".
    raw, ok := b24.Unwrap(res.Result, "waitList")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа waitList")
    }

    var items []struct {
    	ID   b24.ID `json:"id"`
    	Note string `json:"note"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"start": 0});
    let page = client.call("booking.v1.waitlist.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "waitList": [
            {
                "id": 15,
                "note": "Клиент просит записать на субботу, если освободится время"
            },
            {
                "id": 16,
                "note": null
            }
        ]
    },
    "total": 0,
    "time": {
        "start": 1796296351.214587,
        "finish": 1796296351.392041,
        "duration": 0.17745399475097656,
        "processing": 0.06113290786743164,
        "date_start": "2026-12-03T14:12:31+03:00",
        "date_finish": "2026-12-03T14:12:31+03:00",
        "operating_reset_at": 1796296951,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа. Содержит массив `waitList` — записи в листе ожидания [(подробное описание)](#waitList). Если записей нет, массив пустой ||
|| **total**
[`integer`](../../data-types.md) | Служебное поле, всегда `0`. Чтобы узнать, есть ли следующая страница, проверьте количество записей: если их 50, запросите следующую страницу с `start` ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Элемент waitList {#waitList}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор записи в листе ожидания ||
|| **note**
[`string`](../../data-types.md) | Заметка к записи. Если заметка не заполнена, возвращается `null` ||
|#


## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "422",
    "error_description": "Invalid date"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `422` | Invalid date | В `createdWithin` переданы даты. Сейчас ошибка приходит при любых значениях ||
|| `400` | `0` | Required fields: to | В `createdWithin` не передан `from` или `to`, в тексте перечислены пропущенные поля ||
|| `400` | `0` | Required fields: createdWithin | В `createdWithin` передан не объект ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | Инструмент «Онлайн-запись» отключен администратором ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-v1-waitlist-add.md)
- [{#T}](./booking-v1-waitlist-update.md)
- [{#T}](./booking-v1-waitlist-get.md)
- [{#T}](./booking-v1-waitlist-delete.md)
- [{#T}](./booking-v1-waitlist-createfrombooking.md)
- [{#T}](./client/booking-v1-waitlist-client-list.md)
