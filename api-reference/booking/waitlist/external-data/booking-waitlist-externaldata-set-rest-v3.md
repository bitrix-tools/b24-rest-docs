# Задать связанные объекты записи в листе ожидания v 3.0 booking.waitlist.externaldata.set

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `booking.waitlist.externaldata.set` заменяет список объектов, связанных с записью в листе ожидания, например привязывает сделку CRM. Объекты, которых нет в запросе, отвязываются. Если у записи нет клиентов, метод добавит в нее контакты и компании из привязанных сделок.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **waitListId***
[`integer`](../../../data-types.md) | Идентификатор записи в листе ожидания.

Идентификаторы записей можно получить методом [booking.waitlist.list](../booking-waitlist-list-rest-v3.md) ||
|| **externalData***
[`array`](../../../data-types.md) | Связанные объекты. Формат элемента — как у параметра [externalData](../../booking/booking-booking-add-rest-v3.md#external-data) метода [booking.booking.add](../../booking/booking-booking-add-rest-v3.md) ||
|#

Сделка должна существовать и быть доступна пользователю для чтения. Связь с событием календаря `calendar` / `EVENT` передать нельзя.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/booking.waitlist.externaldata.set`

{% endnote %}

Примеры связывают запись `597` со сделкой `10207`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":597,"externalData":[{"moduleId":"crm","entityTypeId":"DEAL","value":"10207"}]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.externaldata.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":597,"externalData":[{"moduleId":"crm","entityTypeId":"DEAL","value":"10207"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.externaldata.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.waitlist.externaldata.set',
        params: {
          waitListId: 597,
          externalData: [
            {
              moduleId: 'crm',
              entityTypeId: 'DEAL',
              value: '10207',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result.result)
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
      async function callWaitlistExternaldataSet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.externaldata.set',
            params: {
              waitListId: 597,
              externalData: [
                {
                  moduleId: 'crm',
                  entityTypeId: 'DEAL',
                  value: '10207',
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callWaitlistExternaldataSet)
    </script>
    ```

- Python

    У метода нет готовой обертки в `b24pysdk`, которая вызывает его в REST 3.0: SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.externaldata.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "waitListId": 597,
                "externalData": [
                    {
                        "moduleId": "crm",
                        "entityTypeId": "DEAL",
                        "value": "10207",
                    },
                ],
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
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
                'booking.waitlist.externaldata.set',
                [
                    'waitListId' => 597,
                    'externalData' => [
                        [
                            'moduleId' => 'crm',
                            'entityTypeId' => 'DEAL',
                            'value' => '10207',
                        ],
                    ],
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
        'booking.waitlist.externaldata.set',
        {
            waitListId: 597,
            externalData: [
                {
                    moduleId: 'crm',
                    entityTypeId: 'DEAL',
                    value: '10207',
                },
            ],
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
        'booking.waitlist.externaldata.set',
        [
            'waitListId' => 597,
            'externalData' => [
                [
                    'moduleId' => 'crm',
                    'entityTypeId' => 'DEAL',
                    'value' => '10207',
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "booking.waitlist.externaldata.set", b24.Params{
    	"waitListId":   597,
    	"externalData": []any{
    		b24.Params{
    			"moduleId":     "crm",
    			"entityTypeId": "DEAL",
    			"value":        "10207",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.waitlist.externaldata.set: %w", err)
    }

    var out struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(out.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "waitListId": 597,
        "externalData": [
            {
                "moduleId": "crm",
                "entityTypeId": "DEAL",
                "value": "10207"
            }
        ]
    });
    let result: Value = client.call_json("booking.waitlist.externaldata.set", &params).await?;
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
        "start": 1797328596.070306,
        "finish": 1797328596.168013,
        "duration": 0.09770703315734863,
        "processing": 0.08088803291320801,
        "date_start": "2026-12-15T12:56:36+03:00",
        "date_finish": "2026-12-15T12:56:36+03:00",
        "operating_reset_at": 1797329160,
        "operating": 0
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
[`boolean`](../../../data-types.md) | `true`, если связанные объекты заменены ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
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
                "message": "Calendar event links are managed by Booking.",
                "field": "externalData"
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
|| `externalData` | Calendar event links are managed by Booking. | Уберите `calendar` / `EVENT` из запроса ||
|| `value` | A nonempty string is required. | Передайте идентификатор строкой, например `"10207"` ||
|#

#### Ошибка доступа {#access-denied}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Сделки с таким идентификатором нет или у пользователя нет права ее читать. Проверьте сделку методом [crm.deal.list](../../../crm/deals/crm-deal-list.md) ||
|#

#### Запись не найдена {#not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Записи с таким `waitListId` нет или она удалена. Проверьте идентификатор методом [booking.waitlist.list](../booking-waitlist-list-rest-v3.md) ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `booking.waitlist.externaldata.Set` не найден | Напишите имя метода в нижнем регистре: `booking.waitlist.externaldata.set` ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./booking-waitlist-externaldata-list-rest-v3.md)
- [{#T}](./booking-waitlist-externaldata-unset-rest-v3.md)
- [{#T}](./index.md)
