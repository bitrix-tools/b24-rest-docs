# Обновить REST-обработчик платежной системы sale.paysystem.handler.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.paysystem.handler.update` обновляет REST-обработчик платежной системы.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_paysystem_handler.ID`](../sale/data-types.md#sale_paysystem_handler) | Идентификатор REST-обработчика. Идентификатор возвращает метод [sale.paysystem.handler.add](./sale-pay-system-handler-add.md), список обработчиков — метод [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) ||
|| **FIELDS***
[`object`](../data-types.md) | Набор значений для обновления (подробное описание приведено [ниже](#parametr-fields)). Обновляются только переданные поля ||
|#

### Параметр FIELDS

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME**
[`string`](../data-types.md) | Название обработчика, от 1 до 255 символов ||
|| **CODE**
[`string`](../data-types.md) | Код обработчика, до 50 символов. Должен быть уникальным среди всех обработчиков Битрикс24. Ограничения на символы такие же, как в [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) ||
|| **SETTINGS**
[`object`](../data-types.md) | Настройки обработчика. Формат аналогичен параметру `SETTINGS` в [sale.paysystem.handler.add](./sale-pay-system-handler-add.md#parametr-settings).

Объект заменяет сохраненные настройки целиком: передавайте `CODES`, режим работы `FORM_DATA`, `CHECKOUT_DATA` или `IFRAME_DATA` и остальные ключи, даже если они не меняются. Текущие настройки возвращает метод [sale.paysystem.handler.list](./sale-pay-system-handler-list.md): возьмите из него `SETTINGS`, измените нужные ключи и передайте объект целиком ||
|| **SORT**
[`integer`](../data-types.md) | Сортировка. Если не передать, текущее значение не меняется ||
|#

{% note warning "" %}

При обновлении метод проверяет в `SETTINGS` только `CLIENT_TYPE` и описание полей `FIELDS` в режимах работы. Наличие `CODES` и `ACTION_URI` не проверяется: если их не передать, они будут удалены из настроек.

Если изменить `CODE`, платежные системы, созданные с этим обработчиком, сохранят старый код и потеряют связь с обработчиком. Меняйте код, только если платежных систем с обработчиком нет. Проверить это можно методом [sale.paysystem.list](./sale-pay-system-list.md) с фильтром по `ACTION_FILE`.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":3,"FIELDS":{"CODE":"newresthandlercode","NAME":"Новое название обработчика","SORT":200,"SETTINGS":{"CURRENCY":["RUB","BYN"],"FORM_DATA":{"ACTION_URI":"http://example.com/payment_form.php","METHOD":"POST","FIELDS":{"serviceid":{"CODE":"REST_SERVICE_ID_2"},"invoiceNumber":{"CODE":"PAYMENT_ID_2","VISIBLE":"Y"},"Sum":{"CODE":"PAYMENT_SHOULD_PAY_2"},"customer":{"CODE":"PAYMENT_BUYER_ID_2"}}},"CODES":{"REST_SERVICE_ID_2":{"NAME":"Номер магазина","DESCRIPTION":"Номер магазина","SORT":"100"},"REST_SERVICE_KEY_2":{"NAME":"Секретный ключ","DESCRIPTION":"Секретный ключ","SORT":"300"},"PAYMENT_ID_2":{"NAME":"Номер оплаты","SORT":"400","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"ACCOUNT_NUMBER"}},"PAYMENT_SHOULD_PAY_2":{"NAME":"Сумма оплаты","SORT":"600","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"SUM"}},"PS_CHANGE_STATUS_PAY_2":{"NAME":"Автоматическая смена статуса оплаты","SORT":"700","INPUT":{"TYPE":"Y/N"}},"PAYMENT_BUYER_ID_2":{"NAME":"Код покупателя","SORT":"1000","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"ORDER","PROVIDER_VALUE":"USER_ID"}}}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.handler.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":3,"FIELDS":{"CODE":"newresthandlercode","NAME":"Новое название обработчика","SORT":200,"SETTINGS":{"CURRENCY":["RUB","BYN"],"FORM_DATA":{"ACTION_URI":"http://example.com/payment_form.php","METHOD":"POST","FIELDS":{"serviceid":{"CODE":"REST_SERVICE_ID_2"},"invoiceNumber":{"CODE":"PAYMENT_ID_2","VISIBLE":"Y"},"Sum":{"CODE":"PAYMENT_SHOULD_PAY_2"},"customer":{"CODE":"PAYMENT_BUYER_ID_2"}}},"CODES":{"REST_SERVICE_ID_2":{"NAME":"Номер магазина","DESCRIPTION":"Номер магазина","SORT":"100"},"REST_SERVICE_KEY_2":{"NAME":"Секретный ключ","DESCRIPTION":"Секретный ключ","SORT":"300"},"PAYMENT_ID_2":{"NAME":"Номер оплаты","SORT":"400","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"ACCOUNT_NUMBER"}},"PAYMENT_SHOULD_PAY_2":{"NAME":"Сумма оплаты","SORT":"600","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"PAYMENT","PROVIDER_VALUE":"SUM"}},"PS_CHANGE_STATUS_PAY_2":{"NAME":"Автоматическая смена статуса оплаты","SORT":"700","INPUT":{"TYPE":"Y/N"}},"PAYMENT_BUYER_ID_2":{"NAME":"Код покупателя","SORT":"1000","GROUP":"PAYMENT","DEFAULT":{"PROVIDER_KEY":"ORDER","PROVIDER_VALUE":"USER_ID"}}}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.handler.update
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
        method: 'sale.paysystem.handler.update',
        params: {
          ID: 3,
          FIELDS: {
            CODE: 'newresthandlercode',
            NAME: 'New handler name',
            SORT: 200,
            SETTINGS: {
              CURRENCY: ['RUB', 'BYN'],
              FORM_DATA: {
                ACTION_URI: 'http://example.com/payment_form.php',
                METHOD: 'POST',
                FIELDS: {
                  serviceid: { CODE: 'REST_SERVICE_ID_2' },
                  invoiceNumber: { CODE: 'PAYMENT_ID_2', VISIBLE: 'Y' },
                  Sum: { CODE: 'PAYMENT_SHOULD_PAY_2' },
                  customer: { CODE: 'PAYMENT_BUYER_ID_2' },
                },
              },
              CODES: {
                REST_SERVICE_ID_2: {
                  NAME: 'Store number',
                  DESCRIPTION: 'Store number',
                  SORT: '100',
                },
                REST_SERVICE_KEY_2: {
                  NAME: 'Secret key',
                  DESCRIPTION: 'Secret key',
                  SORT: '300',
                },
                PAYMENT_ID_2: {
                  NAME: 'Payment number',
                  SORT: '400',
                  GROUP: 'PAYMENT',
                  DEFAULT: {
                    PROVIDER_KEY: 'PAYMENT',
                    PROVIDER_VALUE: 'ACCOUNT_NUMBER',
                  },
                },
                PAYMENT_SHOULD_PAY_2: {
                  NAME: 'Payment amount',
                  SORT: '600',
                  GROUP: 'PAYMENT',
                  DEFAULT: {
                    PROVIDER_KEY: 'PAYMENT',
                    PROVIDER_VALUE: 'SUM',
                  },
                },
                PS_CHANGE_STATUS_PAY_2: {
                  NAME: 'Automatic payment status change',
                  SORT: '700',
                  INPUT: {
                    TYPE: 'Y/N',
                  },
                },
                PAYMENT_BUYER_ID_2: {
                  NAME: 'Customer code',
                  SORT: '1000',
                  GROUP: 'PAYMENT',
                  DEFAULT: {
                    PROVIDER_KEY: 'ORDER',
                    PROVIDER_VALUE: 'USER_ID',
                  },
                },
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Handler updated:', result)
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
      async function updatePaySystemHandler() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.handler.update',
            params: {
              ID: 3,
              FIELDS: {
                CODE: 'newresthandlercode',
                NAME: 'New handler name',
                SORT: 200,
                SETTINGS: {
                  CURRENCY: ['RUB', 'BYN'],
                  FORM_DATA: {
                    ACTION_URI: 'http://example.com/payment_form.php',
                    METHOD: 'POST',
                    FIELDS: {
                      serviceid: { CODE: 'REST_SERVICE_ID_2' },
                      invoiceNumber: { CODE: 'PAYMENT_ID_2', VISIBLE: 'Y' },
                      Sum: { CODE: 'PAYMENT_SHOULD_PAY_2' },
                      customer: { CODE: 'PAYMENT_BUYER_ID_2' },
                    },
                  },
                  CODES: {
                    REST_SERVICE_ID_2: {
                      NAME: 'Store number',
                      DESCRIPTION: 'Store number',
                      SORT: '100',
                    },
                    REST_SERVICE_KEY_2: {
                      NAME: 'Secret key',
                      DESCRIPTION: 'Secret key',
                      SORT: '300',
                    },
                    PAYMENT_ID_2: {
                      NAME: 'Payment number',
                      SORT: '400',
                      GROUP: 'PAYMENT',
                      DEFAULT: {
                        PROVIDER_KEY: 'PAYMENT',
                        PROVIDER_VALUE: 'ACCOUNT_NUMBER',
                      },
                    },
                    PAYMENT_SHOULD_PAY_2: {
                      NAME: 'Payment amount',
                      SORT: '600',
                      GROUP: 'PAYMENT',
                      DEFAULT: {
                        PROVIDER_KEY: 'PAYMENT',
                        PROVIDER_VALUE: 'SUM',
                      },
                    },
                    PS_CHANGE_STATUS_PAY_2: {
                      NAME: 'Automatic payment status change',
                      SORT: '700',
                      INPUT: {
                        TYPE: 'Y/N',
                      },
                    },
                    PAYMENT_BUYER_ID_2: {
                      NAME: 'Customer code',
                      SORT: '1000',
                      GROUP: 'PAYMENT',
                      DEFAULT: {
                        PROVIDER_KEY: 'ORDER',
                        PROVIDER_VALUE: 'USER_ID',
                      },
                    },
                  },
                },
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
          console.info('Handler updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePaySystemHandler)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "CODE": "newresthandlercode",
        "NAME": "New handler name",
        "SORT": 200,
        "SETTINGS": {
            "CURRENCY": [
                "RUB",
                "BYN",
            ],
            "FORM_DATA": {
                "ACTION_URI": "http://example.com/payment_form.php",
                "METHOD": "POST",
                "FIELDS": {
                    "serviceid": {"CODE": "REST_SERVICE_ID_2"},
                    "invoiceNumber": {"CODE": "PAYMENT_ID_2", "VISIBLE": "Y"},
                    "Sum": {"CODE": "PAYMENT_SHOULD_PAY_2"},
                    "customer": {"CODE": "PAYMENT_BUYER_ID_2"},
                },
            },
            "CODES": {
                "REST_SERVICE_ID_2": {
                    "NAME": "Store number",
                    "DESCRIPTION": "Store number",
                    "SORT": "100",
                },
                "REST_SERVICE_KEY_2": {
                    "NAME": "Secret key",
                    "DESCRIPTION": "Secret key",
                    "SORT": "300",
                },
                "PAYMENT_ID_2": {
                    "NAME": "Payment number",
                    "SORT": "400",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "PAYMENT",
                        "PROVIDER_VALUE": "ACCOUNT_NUMBER",
                    },
                },
                "PAYMENT_SHOULD_PAY_2": {
                    "NAME": "Payment amount",
                    "SORT": "600",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "PAYMENT",
                        "PROVIDER_VALUE": "SUM",
                    },
                },
                "PS_CHANGE_STATUS_PAY_2": {
                    "NAME": "Automatic payment status change",
                    "SORT": "700",
                    "INPUT": {
                        "TYPE": "Y/N",
                    },
                },
                "PAYMENT_BUYER_ID_2": {
                    "NAME": "Customer code",
                    "SORT": "1000",
                    "GROUP": "PAYMENT",
                    "DEFAULT": {
                        "PROVIDER_KEY": "ORDER",
                        "PROVIDER_VALUE": "USER_ID",
                    },
                },
            },
        },
    }

    try:
        bitrix_response = client.sale.paysystem.handler.update(
            bitrix_id=3,
            fields=fields,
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
                'sale.paysystem.handler.update',
                [
                    'ID'     => 3,
                    'FIELDS' => [
                        'CODE'     => 'newresthandlercode',
                        'NAME'     => 'Новое название обработчика',
                        'SORT'     => 200,
                        'SETTINGS' => [
                            'CURRENCY'  => ['RUB', 'BYN'],
                            'FORM_DATA' => [
                                'ACTION_URI' => 'http://example.com/payment_form.php',
                                'METHOD'     => 'POST',
                                'FIELDS'     => [
                                    'serviceid'     => ['CODE' => 'REST_SERVICE_ID_2'],
                                    'invoiceNumber' => ['CODE' => 'PAYMENT_ID_2', 'VISIBLE' => 'Y'],
                                    'Sum'           => ['CODE' => 'PAYMENT_SHOULD_PAY_2'],
                                    'customer'      => ['CODE' => 'PAYMENT_BUYER_ID_2'],
                                ],
                            ],
                            'CODES'    => [
                                'REST_SERVICE_ID_2' => [
                                    'NAME'        => 'Номер магазина',
                                    'DESCRIPTION' => 'Номер магазина',
                                    'SORT'        => '100',
                                ],
                                'REST_SERVICE_KEY_2' => [
                                    'NAME'        => 'Секретный ключ',
                                    'DESCRIPTION' => 'Секретный ключ',
                                    'SORT'        => '300',
                                ],
                                'PAYMENT_ID_2' => [
                                    'NAME'   => 'Номер оплаты',
                                    'SORT'   => '400',
                                    'GROUP'  => 'PAYMENT',
                                    'DEFAULT' => [
                                        'PROVIDER_KEY'  => 'PAYMENT',
                                        'PROVIDER_VALUE' => 'ACCOUNT_NUMBER',
                                    ],
                                ],
                                'PAYMENT_SHOULD_PAY_2' => [
                                    'NAME'   => 'Сумма оплаты',
                                    'SORT'   => '600',
                                    'GROUP'  => 'PAYMENT',
                                    'DEFAULT' => [
                                        'PROVIDER_KEY'  => 'PAYMENT',
                                        'PROVIDER_VALUE' => 'SUM',
                                    ],
                                ],
                                'PS_CHANGE_STATUS_PAY_2' => [
                                    'NAME'  => 'Автоматическая смена статуса оплаты',
                                    'SORT'  => '700',
                                    'INPUT' => [
                                        'TYPE' => 'Y/N',
                                    ],
                                ],
                                'PAYMENT_BUYER_ID_2' => [
                                    'NAME'   => 'Код покупателя',
                                    'SORT'   => '1000',
                                    'GROUP'  => 'PAYMENT',
                                    'DEFAULT' => [
                                        'PROVIDER_KEY'  => 'ORDER',
                                        'PROVIDER_VALUE' => 'USER_ID',
                                    ],
                                ],
                            ],
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating payment system handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.paysystem.handler.update",
        {
            'ID': 3,
            'FIELDS': {
                'CODE': 'newresthandlercode',
                'NAME': 'Новое название обработчика',
                'SORT': 200,
                'SETTINGS': {
                    "CURRENCY": [
                        "RUB", "BYN"
                    ],
                    "FORM_DATA": {
                        "ACTION_URI": "http://example.com/payment_form.php",
                        "METHOD": "POST",
                        "FIELDS": {
                            "serviceid": {"CODE": "REST_SERVICE_ID_2"},
                            "invoiceNumber": {"CODE": "PAYMENT_ID_2", "VISIBLE": "Y"},
                            "Sum": {"CODE": "PAYMENT_SHOULD_PAY_2"},
                            "customer": {"CODE": "PAYMENT_BUYER_ID_2"}
                        }
                    },
                    "CODES": {
                        "REST_SERVICE_ID_2": {
                            "NAME": "Номер магазина",
                            "DESCRIPTION": "Номер магазина",
                            "SORT": "100"
                        },
                        "REST_SERVICE_KEY_2": {
                            "NAME": "Секретный ключ",
                            "DESCRIPTION": "Секретный ключ",
                            "SORT": "300"
                        },
                        "PAYMENT_ID_2": {
                            "NAME": "Номер оплаты",
                            "SORT": "400",
                            "GROUP": "PAYMENT",
                            "DEFAULT": {
                                "PROVIDER_KEY": "PAYMENT",
                                "PROVIDER_VALUE": "ACCOUNT_NUMBER"
                            }
                        },
                        "PAYMENT_SHOULD_PAY_2": {
                            "NAME": "Сумма оплаты",
                            "SORT": "600",
                            "GROUP": "PAYMENT",
                            "DEFAULT": {
                                "PROVIDER_KEY": "PAYMENT",
                                "PROVIDER_VALUE": "SUM"
                            }
                        },
                        "PS_CHANGE_STATUS_PAY_2": {
                            "NAME": "Автоматическая смена статуса оплаты",
                            "SORT": "700",
                            "INPUT": {
                                "TYPE": "Y/N"
                            }
                        },
                        "PAYMENT_BUYER_ID_2": {
                            "NAME": "Код покупателя",
                            "SORT": "1000",
                            "GROUP": "PAYMENT",
                            "DEFAULT": {
                                "PROVIDER_KEY": "ORDER",
                                "PROVIDER_VALUE": "USER_ID"
                            }
                        }
                    }
                }
            }
        }
        ,
        function (result) {
            if (result.error()) {
                console.error(result.error());
            }
            else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.handler.update',
        [
            'ID' => 3,
            'FIELDS' => [
                'CODE' => 'newresthandlercode',
                'NAME' => 'Новое название обработчика',
                'SORT' => 200,
                'SETTINGS' => [
                    'CURRENCY' => ['RUB', 'BYN'],
                    'FORM_DATA' => [
                        'ACTION_URI' => 'http://example.com/payment_form.php',
                        'METHOD' => 'POST',
                        'FIELDS' => [
                            'serviceid' => ['CODE' => 'REST_SERVICE_ID_2'],
                            'invoiceNumber' => ['CODE' => 'PAYMENT_ID_2', 'VISIBLE' => 'Y'],
                            'Sum' => ['CODE' => 'PAYMENT_SHOULD_PAY_2'],
                            'customer' => ['CODE' => 'PAYMENT_BUYER_ID_2']
                        ]
                    ],
                    'CODES' => [
                        'REST_SERVICE_ID_2' => [
                            'NAME' => 'Номер магазина',
                            'DESCRIPTION' => 'Номер магазина',
                            'SORT' => '100'
                        ],
                        'REST_SERVICE_KEY_2' => [
                            'NAME' => 'Секретный ключ',
                            'DESCRIPTION' => 'Секретный ключ',
                            'SORT' => '300'
                        ],
                        'PAYMENT_ID_2' => [
                            'NAME' => 'Номер оплаты',
                            'SORT' => '400',
                            'GROUP' => 'PAYMENT',
                            'DEFAULT' => [
                                'PROVIDER_KEY' => 'PAYMENT',
                                'PROVIDER_VALUE' => 'ACCOUNT_NUMBER'
                            ]
                        ],
                        'PAYMENT_SHOULD_PAY_2' => [
                            'NAME' => 'Сумма оплаты',
                            'SORT' => '600',
                            'GROUP' => 'PAYMENT',
                            'DEFAULT' => [
                                'PROVIDER_KEY' => 'PAYMENT',
                                'PROVIDER_VALUE' => 'SUM'
                            ]
                        ],
                        'PS_CHANGE_STATUS_PAY_2' => [
                            'NAME' => 'Автоматическая смена статуса оплаты',
                            'SORT' => '700',
                            'INPUT' => [
                                'TYPE' => 'Y/N'
                            ]
                        ],
                        'PAYMENT_BUYER_ID_2' => [
                            'NAME' => 'Код покупателя',
                            'SORT' => '1000',
                            'GROUP' => 'PAYMENT',
                            'DEFAULT' => [
                                'PROVIDER_KEY' => 'ORDER',
                                'PROVIDER_VALUE' => 'USER_ID'
                            ]
                        ]
                    ]
                ]
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "ID": 3,
        "FIELDS": {
            "CODE": "newresthandlercode",
            "NAME": "Новое название обработчика",
            "SORT": 200,
            "SETTINGS": {
                "CURRENCY": ["RUB", "BYN"],
                "FORM_DATA": {
                    "ACTION_URI": "http://example.com/payment_form.php",
                    "METHOD": "POST",
                    "FIELDS": {
                        "serviceid": {"CODE": "REST_SERVICE_ID_2"},
                        "invoiceNumber": {"CODE": "PAYMENT_ID_2", "VISIBLE": "Y"},
                        "Sum": {"CODE": "PAYMENT_SHOULD_PAY_2"},
                        "customer": {"CODE": "PAYMENT_BUYER_ID_2"}
                    }
                },
                "CODES": {
                    "REST_SERVICE_ID_2": {
                        "NAME": "Номер магазина",
                        "DESCRIPTION": "Номер магазина",
                        "SORT": "100"
                    },
                    "REST_SERVICE_KEY_2": {
                        "NAME": "Секретный ключ",
                        "DESCRIPTION": "Секретный ключ",
                        "SORT": "300"
                    },
                    "PAYMENT_ID_2": {
                        "NAME": "Номер оплаты",
                        "SORT": "400",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "PAYMENT",
                            "PROVIDER_VALUE": "ACCOUNT_NUMBER"
                        }
                    },
                    "PAYMENT_SHOULD_PAY_2": {
                        "NAME": "Сумма оплаты",
                        "SORT": "600",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "PAYMENT",
                            "PROVIDER_VALUE": "SUM"
                        }
                    },
                    "PS_CHANGE_STATUS_PAY_2": {
                        "NAME": "Автоматическая смена статуса оплаты",
                        "SORT": "700",
                        "INPUT": {"TYPE": "Y/N"}
                    },
                    "PAYMENT_BUYER_ID_2": {
                        "NAME": "Код покупателя",
                        "SORT": "1000",
                        "GROUP": "PAYMENT",
                        "DEFAULT": {
                            "PROVIDER_KEY": "ORDER",
                            "PROVIDER_VALUE": "USER_ID"
                        }
                    }
                }
            }
        }
    });
    let result: Value = client.call_json("sale.paysystem.handler.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": true,
    "time": {
        "start": 1712135335.026931,
        "finish": 1712135335.407762,
        "duration": 0.3808310031890869,
        "processing": 0.0336611270904541,
        "date_start": "2024-04-03T11:08:55+02:00",
        "date_finish": "2024-04-03T11:08:55+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`boolean`](../data-types.md) | `true`, если обработчик обновлен. Метод возвращает `true` и при пустом объекте `FIELDS`. Проверить сохраненные значения можно методом [sale.paysystem.handler.list](./sale-pay-system-handler-list.md) ||
|| **time**
[`time`](../data-types.md) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_HANDLER_NOT_FOUND",
    "error_description": "Handler not found"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM или приложение изменяет обработчик, добавленный другим приложением ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter FIELDS is not defined | Не передан параметр `FIELDS` или он передан не объектом ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter FIELDS[SETTINGS] is invalid | `FIELDS.SETTINGS` передан не объектом ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter value FIELDS[SETTINGS][CLIENT_TYPE] is invalid | В `CLIENT_TYPE` передано значение, отличное от `b2c` и `b2b` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][FIELDS] is invalid | `FIELDS` в режиме работы передан не объектом. Для `CHECKOUT_DATA` и `IFRAME_DATA` в тексте ошибки указан соответствующий ключ ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter SETTINGS[FORM_DATA][FIELDS] contains invalid field | Описание поля в `FIELDS` не объект, в нем нет ключа `CODE` или `CODE` — пустая строка. Для `CHECKOUT_DATA` и `IFRAME_DATA` в тексте ошибки указан соответствующий ключ ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter CODE contains invalid characters | В `FIELDS.CODE` передана пустая строка или недопустимые символы ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | Не передан `ID` или обработчик с таким `ID` не найден ||
|| `400` | `ERROR_HANDLER_ALREADY_EXIST` | Handler already exists! | Другой обработчик с кодом из `FIELDS.CODE` уже существует ||
|| `400` | `ERROR_HANDLER_UPDATE` | Значение поля "NAME" недостаточно длинное. Минимальная длина: 1. | В `FIELDS.NAME` передана пустая строка. Если `FIELDS.CODE` длиннее 50 символов, метод возвращает этот код с текстом `Для значения поля "CODE" превышена максимальная длина: 50.` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
