# Добавить в лист ожидания booking.v1.waitlist.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.waitlist.add` добавляет запись в лист ожидания.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../data-types.md) | Поля новой записи [(подробное описание)](#fields). Можно передать пустой объект `{}` ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **note**
[`string`](../../data-types.md) | Заметка к записи, например пожелания клиента по времени. Если не передать или передать пустую строку, заметка не заполняется и методы чтения возвращают `null` ||
|#

Другие поля в `fields` метод не принимает и пропускает без ошибки. Клиентов привяжите после создания записи методом [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md), сделку — методом [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md).

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"note":"Клиент просит записать на субботу, если освободится время"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.waitlist.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"note":"Клиент просит записать на субботу, если освободится время"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.waitlist.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WaitlistAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<WaitlistAddResult>({
        method: 'booking.v1.waitlist.add',
        params: {
          fields: {
            note: 'Клиент просит записать на субботу, если освободится время',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added to waitlist, id:', result)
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
      async function addToWaitlist() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.waitlist.add',
            params: {
              fields: {
                note: 'Клиент просит записать на субботу, если освободится время',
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
          console.info('Added to waitlist, id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addToWaitlist)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.waitlist.add(
            fields={
                "note": "Клиент просит записать на субботу, если освободится время",
            },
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
                'booking.v1.waitlist.add',
                [
                    'fields' => [
                        'note' => 'Клиент просит записать на субботу, если освободится время',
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

    ```js
    BX24.callMethod(
        "booking.v1.waitlist.add",
        {
            fields: {
                note: "Клиент просит записать на субботу, если освободится время",
            }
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
        'booking.v1.waitlist.add',
        [
            'fields' => [
                'note' => 'Клиент просит записать на субботу, если освободится время'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "booking.v1.waitlist.add", b24.Params{
    	"fields": b24.Params{
    		"note": "Клиент просит записать на субботу, если освободится время",
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.waitlist.add: %w", err)
    }

    var id b24.ID
    if err := json.Unmarshal(res.Result, &id); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(id)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "note": "Клиент просит записать на субботу, если освободится время"
        }
    });
    let result: Value = client.call_json("booking.v1.waitlist.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": 584,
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
[`integer`](../../data-types.md) | Идентификатор созданной записи. Передавайте его в `id` методов [booking.v1.waitlist.get](./booking-v1-waitlist-get.md), [booking.v1.waitlist.update](./booking-v1-waitlist-update.md) и [booking.v1.waitlist.delete](./booking-v1-waitlist-delete.md) и в `waitListId` методов клиентов и связей ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {fields}"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {fields} | Не передан параметр `fields` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | В `fields` передан не объект ||
|| `400` | `0` | Feature is not available | Лист ожидания недоступен на текущем тарифе ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | Инструмент «Онлайн-запись» отключен администратором ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-v1-waitlist-update.md)
- [{#T}](./booking-v1-waitlist-get.md)
- [{#T}](./booking-v1-waitlist-list.md)
- [{#T}](./booking-v1-waitlist-delete.md)
- [{#T}](./booking-v1-waitlist-createfrombooking.md)
- [{#T}](./client/booking-v1-waitlist-client-set.md)
- [{#T}](./external-data/booking-v1-waitlist-externaldata-set.md)
