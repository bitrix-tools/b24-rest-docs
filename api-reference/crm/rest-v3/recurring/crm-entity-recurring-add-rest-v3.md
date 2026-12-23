# Создать шаблон регулярного элемента v 3.0 crm.<тип>.recurring.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на добавление элементов этого типа объекта CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.recurring.add` создает шаблон регулярного элемента и возвращает его идентификатор. По расписанию шаблона Битрикс24 сам создает сделки, счета или элементы смарт-процесса. Тип объекта задает сегмент `<тип>` в имени метода.

Шаблон создается активным: расписание начинает работать сразу. Приостановить шаблон можно методом [crm.<тип>.recurring.update](./crm-entity-recurring-update-rest-v3.md) с `isActive: false`.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.recurring.add` ||
|| Счет | `crm.smartinvoice.recurring.add` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.recurring.add`, например `crm.smartprocess185.recurring.add` ||
|#

Методы есть только у смарт-процессов с настройкой `isRecurringEnabled: true`. Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.recurring.add`, а не `crm.smartInvoice.recurring.add`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields***
[`object`](../../../data-types.md) | Поля шаблона. [Описание параметра](#fields) ||
|#

### Параметр fields {#fields}

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **schedule***
[`object`](../../../data-types.md) | Расписание: повторять с интервалом или создать элемент один раз. [Описание объекта](./crm-entity-recurring-get-rest-v3.md#schedule) ||
|| **onCreate**
[`object`](../../../data-types.md) | Настройки новых элементов: воронка, даты начала и завершения, у счета — письмо клиенту. [Описание объекта](./crm-entity-recurring-get-rest-v3.md#on-create) ||
|| **isActive**
[`boolean`](../../../data-types.md) | Работает ли расписание. При создании принимает только `true`: значение `false` вызывает ошибку валидации ||
|| **title**, **opportunity**, **contactsId** и другие
[`mixed`](../../../data-types.md) | Поля элемента: название, сумма, клиент, пользовательские поля и другие. Их получит каждый новый элемент. Список полей возвращает метод `crm.<тип>.recurring.field.list`, описание — страницы [Поля сделки](../items/fields-deal.md), [Поля счета](../items/fields-smart-invoice.md) и [Поля смарт-процесса](../items/fields-smart-process.md) ||
|#

Обязательные поля элемента, в том числе обязательные пользовательские поля, нужно передать при создании шаблона. Иначе метод вернет ошибку валидации со списком полей.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.recurring.add`

{% endnote %}

Примеры создают шаблон сделки «Ежемесячное обслуживание» на 5000 рублей: сделка создается первого числа каждого месяца с 1 января 2027 года, срок завершения — через 14 дней после создания. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Ежемесячное обслуживание","opportunity":5000,"currencyId":"RUB","schedule":{"mode":"repeat","startDate":"2027-01-01","interval":{"unit":"month","value":1},"end":{"mode":"never"}},"onCreate":{"closeDate":{"mode":"offset","unit":"day","value":14}}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Ежемесячное обслуживание","opportunity":5000,"currencyId":"RUB","schedule":{"mode":"repeat","startDate":"2027-01-01","interval":{"unit":"month","value":1},"end":{"mode":"never"}},"onCreate":{"closeDate":{"mode":"offset","unit":"day","value":14}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringAddResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringAddResult>({
        method: 'crm.deal.recurring.add',
        params: {
          fields: {
            title: 'Ежемесячное обслуживание',
            opportunity: 5000,
            currencyId: 'RUB',
            schedule: {
              mode: 'repeat',
              startDate: '2027-01-01',
              interval: {
                unit: 'month',
                value: 1,
              },
              end: {
                mode: 'never',
              },
            },
            onCreate: {
              closeDate: {
                mode: 'offset',
                unit: 'day',
                value: 14,
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Template created:', result.id)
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
      async function addRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.add',
            params: {
              fields: {
                title: 'Ежемесячное обслуживание',
                opportunity: 5000,
                currencyId: 'RUB',
                schedule: {
                  mode: 'repeat',
                  startDate: '2027-01-01',
                  interval: {
                    unit: 'month',
                    value: 1,
                  },
                  end: {
                    mode: 'never',
                  },
                },
                onCreate: {
                  closeDate: {
                    mode: 'offset',
                    unit: 'day',
                    value: 14,
                  },
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Template created:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRecurringTemplate)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "title": "Ежемесячное обслуживание",
                    "opportunity": 5000,
                    "currencyId": "RUB",
                    "schedule": {
                        "mode": "repeat",
                        "startDate": "2027-01-01",
                        "interval": {
                            "unit": "month",
                            "value": 1,
                        },
                        "end": {
                            "mode": "never",
                        },
                    },
                    "onCreate": {
                        "closeDate": {
                            "mode": "offset",
                            "unit": "day",
                            "value": 14,
                        },
                    },
                },
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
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
                'crm.deal.recurring.add',
                [
                    'fields' => [
                        'title' => 'Ежемесячное обслуживание',
                        'opportunity' => 5000,
                        'currencyId' => 'RUB',
                        'schedule' => [
                            'mode' => 'repeat',
                            'startDate' => '2027-01-01',
                            'interval' => [
                                'unit' => 'month',
                                'value' => 1,
                            ],
                            'end' => [
                                'mode' => 'never',
                            ],
                        ],
                        'onCreate' => [
                            'closeDate' => [
                                'mode' => 'offset',
                                'unit' => 'day',
                                'value' => 14,
                            ],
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
        'crm.deal.recurring.add',
        {
            fields: {
                title: 'Ежемесячное обслуживание',
                opportunity: 5000,
                currencyId: 'RUB',
                schedule: {
                    mode: 'repeat',
                    startDate: '2027-01-01',
                    interval: {
                        unit: 'month',
                        value: 1,
                    },
                    end: {
                        mode: 'never',
                    },
                },
                onCreate: {
                    closeDate: {
                        mode: 'offset',
                        unit: 'day',
                        value: 14,
                    },
                },
            },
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
        'crm.deal.recurring.add',
        [
            'fields' => [
                'title' => 'Ежемесячное обслуживание',
                'opportunity' => 5000,
                'currencyId' => 'RUB',
                'schedule' => [
                    'mode' => 'repeat',
                    'startDate' => '2027-01-01',
                    'interval' => [
                        'unit' => 'month',
                        'value' => 1,
                    ],
                    'end' => [
                        'mode' => 'never',
                    ],
                ],
                'onCreate' => [
                    'closeDate' => [
                        'mode' => 'offset',
                        'unit' => 'day',
                        'value' => 14,
                    ],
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.add", b24.Params{
    	"fields": b24.Params{
    		"title":       "Ежемесячное обслуживание",
    		"opportunity": 5000,
    		"currencyId":  "RUB",
    		"schedule": b24.Params{
    			"mode":      "repeat",
    			"startDate": "2027-01-01",
    			"interval": b24.Params{
    				"unit":  "month",
    				"value": 1,
    			},
    			"end": b24.Params{
    				"mode": "never",
    			},
    		},
    		"onCreate": b24.Params{
    			"closeDate": b24.Params{
    				"mode":  "offset",
    				"unit":  "day",
    				"value": 14,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.add: %w", err)
    }

    var result struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "title": "Ежемесячное обслуживание",
            "opportunity": 5000,
            "currencyId": "RUB",
            "schedule": {
                "mode": "repeat",
                "startDate": "2027-01-01",
                "interval": {"unit": "month", "value": 1},
                "end": {"mode": "never"}
            },
            "onCreate": {
                "closeDate": {"mode": "offset", "unit": "day", "value": 14}
            }
        }
    });
    let result: Value = client.call_json("crm.deal.recurring.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "id": 10235
    },
    "time": {
        "start": 1797332705.417961,
        "finish": 1797332705.721227,
        "duration": 0.3032660484313965,
        "processing": 0.2486279010772705,
        "date_start": "2026-12-15T14:05:05+03:00",
        "date_finish": "2026-12-15T14:05:05+03:00",
        "operating_reset_at": 1797333180,
        "operating": 0.7857818603515625
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.id**
[`integer`](../../../data-types.md) | Идентификатор созданного шаблона ||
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
                "message": "A template is created active; pause it with update.",
                "field": "isActive"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса {#validation}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `fields` | Обязательное поле `fields` не указано | Передайте поля шаблона в `fields` ||
|| `isActive` | A template is created active; pause it with update | Не передавайте `isActive: false` при создании. Приостановите шаблон методом [crm.<тип>.recurring.update](./crm-entity-recurring-update-rest-v3.md) ||
|| `schedule` | Schedule fields do not match the selected mode | Передайте в `schedule.mode` значение `repeat` или `once` и поля этого вида расписания ||
|| `schedule.end` | The end field does not match the selected schedule mode | Для `repeat` передайте `end`: `{"mode": "never"}`, `{"mode": "date", ...}` или `{"mode": "count", ...}` ||
|| `schedule.interval.unit` | Unknown recurrence unit | Передайте `day`, `week`, `month` или `year` ||
|| `schedule.interval.value` | The recurrence interval must be positive | Передайте целое число больше нуля ||
|| `onCreate.categoryId` | The instance category is unavailable | Передайте воронку из метода [crm.<тип>.category.list](../categories/crm-entity-category-list-rest-v3.md) ||
|| `onCreate.email` | Email settings are available for Smart Invoice only | Не передавайте `email` в шаблоне сделки или смарт-процесса ||
|| `CRM_FIELD_ERROR_REQUIRED` | Поле "Название" обязательно для заполнения | Передайте значение обязательного поля элемента в `fields` ||
|#

Если нарушений несколько, метод возвращает их все в массиве `validation`.

#### Ошибки валидации объекта

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `schedule` | Не заполнено обязательное поле "schedule" | Передайте расписание в `fields.schedule` ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `RecurringTemplateEntityTypeDealDto` | Проверьте имена полей методом `crm.<тип>.recurring.field.list` ||
|#

#### Недоступно на тарифе

Код ошибки: `FEATURE_NOT_AVAILABLE_ON_CURRENT_PLAN`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Функция недоступна на текущем тарифе | Перейдите на тариф, где есть регулярные элементы ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.recurring.Add` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.recurring.add`. У смарт-процесса проверьте настройку `isRecurringEnabled` методом [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-update-rest-v3.md)
- [{#T}](./crm-entity-recurring-expose-rest-v3.md)
