# Установить связи для записи в лист ожидания booking.v1.waitlist.externalData.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

Метод `booking.v1.waitlist.externalData.set` заменяет весь набор связей указанной записи в листе ожидания. Если у записи нет клиентов, метод добавит в нее контакты и компании из привязанных сделок.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **waitListId***
[`integer`](../../../data-types.md) | Идентификатор записи в листе ожидания.
Можно получить методами [booking.v1.waitlist.add](../booking-v1-waitlist-add.md) и [booking.v1.waitlist.list](../booking-v1-waitlist-list.md) ||
|| **externalData***
[`array`](../../../data-types.md) | Полный набор связей записи [(подробное описание)](#externalData). Новое значение заменяет все существующие связи. Пустой массив удаляет все связи ||
|#

### Параметр externalData {#externalData}

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../../../data-types.md) | Идентификатор модуля. Для сделки — `crm` ||
|| **entityTypeId***
[`string`](../../../data-types.md) | Тип объекта. Для сделки — `DEAL` ||
|| **value***
[`string`](../../../data-types.md) | Идентификатор сделки, например `1`.
Можно получить методами [crm.deal.add](../../../crm/deals/crm-deal-add.md) и [crm.deal.list](../../../crm/deals/crm-deal-list.md) ||
|#

Сейчас запись можно связать только со [сделками](../../../crm/deals/index.md) CRM. Метод не проверяет тип объекта и существование сделки: с другим типом или несуществующей сделкой он тоже сохранит связь и вернет `true`. Проверить сделку до вызова можно методом [crm.deal.get](../../../crm/deals/crm-deal-get.md).

Чтобы добавить связь и сохранить прежние, получите их методом [booking.v1.waitlist.externalData.list](./booking-v1-waitlist-externaldata-list.md) и передайте вместе с новой.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":14,"externalData":[{"moduleId":"crm","entityTypeId":"DEAL","value":"1"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.waitlist.externalData.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":14,"externalData":[{"moduleId":"crm","entityTypeId":"DEAL","value":"1"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.waitlist.externalData.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'booking.v1.waitlist.externalData.set',
        params: {
          waitListId: 14,
          externalData: [
            {
              moduleId: 'crm',
              entityTypeId: 'DEAL',
              value: '1',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('External data set:', result)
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
      async function setExternalData() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.waitlist.externalData.set',
            params: {
              waitListId: 14,
              externalData: [
                {
                  moduleId: 'crm',
                  entityTypeId: 'DEAL',
                  value: '1',
                },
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
          console.info('External data set:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setExternalData)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.waitlist.external_data.set(
            wait_list_id=14,
            external_data=[
                {
                    "moduleId": "crm",
                    "entityTypeId": "DEAL",
                    "value": "1",
                },
            ],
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
                'booking.v1.waitlist.externalData.set',
                [
                    'waitListId'   => 14,
                    'externalData' => [
                        [
                            'moduleId'     => 'crm',
                            'entityTypeId' => 'DEAL',
                            'value'        => '1',
                        ],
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
        "booking.v1.waitlist.externalData.set",
        {
            waitListId: 14,
            externalData: [
                {
                    moduleId: "crm",
                    entityTypeId: "DEAL",
                    value: "1"
                }
            ]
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
        'booking.v1.waitlist.externalData.set',
        [
            'waitListId' => 14,
            'externalData' => [
                [
                    'moduleId' => 'crm',
                    'entityTypeId' => 'DEAL',
                    'value' => '1'
                ]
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
    res, err := client.Core().Call(ctx, "booking.v1.waitlist.externalData.set", b24.Params{
    	"waitListId": 14,
    	"externalData": []b24.Params{
    		{
    			"moduleId":     "crm",
    			"entityTypeId": "DEAL",
    			"value":        "1",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.waitlist.externalData.set: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println("выполнено:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "waitListId": 14,
        "externalData": [{"moduleId": "crm", "entityTypeId": "DEAL", "value": "1"}]
    });
    let result: Value = client.call_json("booking.v1.waitlist.externalData.set", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1798019600.773563,
        "finish": 1798019600.893085,
        "duration": 0.1195220947265625,
        "processing": 0.08533096313476562,
        "date_start": "2026-12-23T12:53:20+03:00",
        "date_finish": "2026-12-23T12:53:20+03:00",
        "operating_reset_at": 1798019700,
        "operating": 0.4275989532470703
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../../../data-types.md) | Корневой элемент ответа, содержит `true` в случае успеха ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "1040",
    "error_description": "Wait list not found"
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `1040` | Wait list not found | Запись с указанным `waitListId` не найдена. Проверьте идентификатор методом [booking.v1.waitlist.list](../booking-v1-waitlist-list.md) ||
|| `400` | `100` | Could not find value for parameter {waitListId} | Не передан параметр `waitListId` ||
|| `400` | `100` | Could not find value for parameter {externalData} | Не передан параметр `externalData` ||
|| `400` | `100` | Invalid value {abc} to match with parameter {waitListId}. Should be value of type int. | В `waitListId` передано не число ||
|| `400` | `100` | Invalid value {crm} to match with parameter {externalData}. Should be value of type array. | В `externalData` передан не массив ||
|| `400` | `422` | Array's element must be array, string given | В `externalData` передан один объект вместо массива объектов ||
|| `400` | `0` | Required fields: value | В объекте связи нет обязательного параметра. Его имя указано в тексте ошибки ||
|| `400` | `1035` | Не заполнено обязательное поле "VALUE" | В `value` передана пустая строка ||
|| `400` | `0` | Feature is not available | Лист ожидания недоступен на текущем тарифе ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | Инструмент «Онлайн-запись» отключен администратором ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./booking-v1-waitlist-externaldata-unset.md)
- [{#T}](./booking-v1-waitlist-externaldata-list.md)
