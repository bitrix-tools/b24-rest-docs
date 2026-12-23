# Обновить данные обработчика кассы sale.cashbox.handler.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`cashbox`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор CRM (право «Разрешить изменять настройки»)

Метод `sale.cashbox.handler.update` обновляет данные REST-обработчика кассы.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **ID***
[`sale_cashbox_handler.ID`](../data-types.md#sale_cashbox_handler) | Идентификатор обработчика.

Получить идентификатор можно методом [sale.cashbox.handler.list](./sale-cashbox-handler-list.md) ||
|| **FIELDS***
[`object`](../../data-types.md) | Поля обработчика, которые нужно изменить [(подробное описание)](#fields) ||
|#

### Параметр FIELDS {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **NAME**
[`string`](../../data-types.md) | Название обработчика. Пустое значение вызывает ошибку ||
|| **SORT**
[`integer`](../../data-types.md) | Сортировка. Нечисловое значение сохраняется как `0` ||
|| **SETTINGS**
[`object`](../../data-types.md) | Настройки обработчика: `PRINT_URL`, `CHECK_URL`, `HTTP_VERSION`, `SUPPORTS_FFD105`, `CONFIG`. Структура описана в параметре [SETTINGS](./sale-cashbox-handler-add.md#settings) метода `sale.cashbox.handler.add`.

Переданные настройки объединяются с сохраненными: непереданные ключи не меняются, новые разделы `CONFIG` добавляются. Удалить раздел или настройку из `CONFIG` этим методом нельзя ||
|#

{% note warning "" %}

Метод меняет и `CODE`, если передать его в `FIELDS`. Не меняйте код обработчика, к которому привязаны кассы: кассы хранят код обработчика и находят его по этому коду.

{% endnote %}

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":1,"FIELDS":{"NAME":"Моя REST-касса с новым именем","SORT":200,"SETTINGS":{"PRINT_URL":"http://setagaya.bx/receipt_print.php","CHECK_URL":"http://setagaya.bx/receipt_check.php","CONFIG":{"AUTH":{"LABEL":"Авторизация","ITEMS":{"LOGIN":{"TYPE":"STRING","REQUIRED":"Y","LABEL":"Логин"},"PASSWORD":{"TYPE":"STRING","REQUIRED":"Y","LABEL":"Пароль"}}},"COMPANY":{"LABEL":"Данные об организации","ITEMS":{"INN":{"TYPE":"STRING","REQUIRED":"Y","LABEL":"ИНН организации"}}},"INTERACTION":{"LABEL":"Настройки взаимодействия с кассой","ITEMS":{"MODE":{"TYPE":"ENUM","LABEL":"Режим работы с кассой","OPTIONS":{"ACTIVE":"боевой","TEST":"тестовый"}}}}},"SUPPORTS_FFD105":"N"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.cashbox.handler.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":1,"FIELDS":{"NAME":"Моя REST-касса с новым именем","SORT":200,"SETTINGS":{"PRINT_URL":"http://setagaya.bx/receipt_print.php","CHECK_URL":"http://setagaya.bx/receipt_check.php","CONFIG":{"AUTH":{"LABEL":"Авторизация","ITEMS":{"LOGIN":{"TYPE":"STRING","REQUIRED":"Y","LABEL":"Логин"},"PASSWORD":{"TYPE":"STRING","REQUIRED":"Y","LABEL":"Пароль"}}},"COMPANY":{"LABEL":"Данные об организации","ITEMS":{"INN":{"TYPE":"STRING","REQUIRED":"Y","LABEL":"ИНН организации"}}},"INTERACTION":{"LABEL":"Настройки взаимодействия с кассой","ITEMS":{"MODE":{"TYPE":"ENUM","LABEL":"Режим работы с кассой","OPTIONS":{"ACTIVE":"боевой","TEST":"тестовый"}}}}},"SUPPORTS_FFD105":"N"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.cashbox.handler.update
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
        method: 'sale.cashbox.handler.update',
        params: {
          ID: 1,
          FIELDS: {
            NAME: 'My REST cashbox with a new name',
            SORT: 200,
            SETTINGS: {
              PRINT_URL: 'http://setagaya.bx/receipt_print.php',
              CHECK_URL: 'http://setagaya.bx/receipt_check.php',
              CONFIG: {
                AUTH: {
                  LABEL: 'Authorization',
                  ITEMS: {
                    LOGIN: {
                      TYPE: 'STRING',
                      REQUIRED: 'Y',
                      LABEL: 'Login',
                    },
                    PASSWORD: {
                      TYPE: 'STRING',
                      REQUIRED: 'Y',
                      LABEL: 'Password',
                    },
                  },
                },
                COMPANY: {
                  LABEL: 'Organization data',
                  ITEMS: {
                    INN: {
                      TYPE: 'STRING',
                      REQUIRED: 'Y',
                      LABEL: 'Organization INN',
                    },
                  },
                },
                INTERACTION: {
                  LABEL: 'Cashbox interaction settings',
                  ITEMS: {
                    MODE: {
                      TYPE: 'ENUM',
                      LABEL: 'Cashbox operating mode',
                      OPTIONS: {
                        ACTIVE: 'production',
                        TEST: 'test',
                      },
                    },
                  },
                },
              },
              SUPPORTS_FFD105: 'N',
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
      async function updateCashboxHandler() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.cashbox.handler.update',
            params: {
              ID: 1,
              FIELDS: {
                NAME: 'My REST cashbox with a new name',
                SORT: 200,
                SETTINGS: {
                  PRINT_URL: 'http://setagaya.bx/receipt_print.php',
                  CHECK_URL: 'http://setagaya.bx/receipt_check.php',
                  CONFIG: {
                    AUTH: {
                      LABEL: 'Authorization',
                      ITEMS: {
                        LOGIN: {
                          TYPE: 'STRING',
                          REQUIRED: 'Y',
                          LABEL: 'Login',
                        },
                        PASSWORD: {
                          TYPE: 'STRING',
                          REQUIRED: 'Y',
                          LABEL: 'Password',
                        },
                      },
                    },
                    COMPANY: {
                      LABEL: 'Organization data',
                      ITEMS: {
                        INN: {
                          TYPE: 'STRING',
                          REQUIRED: 'Y',
                          LABEL: 'Organization INN',
                        },
                      },
                    },
                    INTERACTION: {
                      LABEL: 'Cashbox interaction settings',
                      ITEMS: {
                        MODE: {
                          TYPE: 'ENUM',
                          LABEL: 'Cashbox operating mode',
                          OPTIONS: {
                            ACTIVE: 'production',
                            TEST: 'test',
                          },
                        },
                      },
                    },
                  },
                  SUPPORTS_FFD105: 'N',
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

      document.addEventListener('DOMContentLoaded', updateCashboxHandler)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Моя REST-касса с новым именем",
        "SORT": 200,
        "ACTIVE": "боевой",
    }

    try:
        bitrix_response = client.sale.cashbox.handler.update(
            bitrix_id=1,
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
                'sale.cashbox.handler.update',
                [
                    'ID'     => 1,
                    'FIELDS' => [
                        'NAME'     => 'Моя REST-касса с новым именем',
                        'SORT'     => 200,
                        'SETTINGS' => [
                            'PRINT_URL'      => 'http://setagaya.bx/receipt_print.php',
                            'CHECK_URL'      => 'http://setagaya.bx/receipt_check.php',
                            'CONFIG'         => [
                                'AUTH'        => [
                                    'LABEL' => 'Авторизация',
                                    'ITEMS' => [
                                        'LOGIN'    => [
                                            'TYPE'     => 'STRING',
                                            'REQUIRED' => 'Y',
                                            'LABEL'    => 'Логин',
                                        ],
                                        'PASSWORD' => [
                                            'TYPE'     => 'STRING',
                                            'REQUIRED' => 'Y',
                                            'LABEL'    => 'Пароль',
                                        ],
                                    ],
                                ],
                                'COMPANY'      => [
                                    'LABEL' => 'Данные об организации',
                                    'ITEMS' => [
                                        'INN' => [
                                            'TYPE'     => 'STRING',
                                            'REQUIRED' => 'Y',
                                            'LABEL'    => 'ИНН организации',
                                        ],
                                    ],
                                ],
                                'INTERACTION'  => [
                                    'LABEL' => 'Настройки взаимодействия с кассой',
                                    'ITEMS' => [
                                        'MODE' => [
                                            'TYPE'    => 'ENUM',
                                            'LABEL'   => 'Режим работы с кассой',
                                            'OPTIONS' => [
                                                'ACTIVE' => 'боевой',
                                                'TEST'   => 'тестовый',
                                            ],
                                        ],
                                    ],
                                ],
                            ],
                            'SUPPORTS_FFD105' => 'N',
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // Нужная вам логика обработки данных
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating cashbox handler: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
    "sale.cashbox.handler.update",
    {
        "ID": 1,
        "FIELDS":
        {
            "NAME": "Моя REST-касса с новым именем",
            "SORT": 200,
            "SETTINGS": {
                "PRINT_URL": "http://setagaya.bx/receipt_print.php",
                "CHECK_URL": "http://setagaya.bx/receipt_check.php",
                "CONFIG": {
                    "AUTH": {
                        "LABEL": "Авторизация",
                        "ITEMS": {
                            "LOGIN": {
                                "TYPE": "STRING",
                                "REQUIRED": "Y",
                                "LABEL": "Логин"
                            },
                            "PASSWORD": {
                                "TYPE": "STRING",
                                "REQUIRED": "Y",
                                "LABEL": "Пароль"
                            }
                        }
                    },
                    "COMPANY": {
                        "LABEL": "Данные об организации",
                        "ITEMS": {
                            "INN": {
                                "TYPE": "STRING",
                                "REQUIRED": "Y",
                                "LABEL": "ИНН организации"
                            }
                        }
                    },
                    "INTERACTION": {
                        "LABEL": "Настройки взаимодействия с кассой",
                        "ITEMS": {
                            "MODE": {
                                "TYPE": "ENUM",
                                "LABEL": "Режим работы с кассой",
                                "OPTIONS": {
                                    "ACTIVE": "боевой",
                                    "TEST": "тестовый"
                                }
                            }
                        }
                    }
                },
                "SUPPORTS_FFD105": "N"
            }
        }
    },
        function(result)
    {
        if(result.error())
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
        'sale.cashbox.handler.update',
        [
            'ID' => 1,
            'FIELDS' =>
            [
                'NAME' => 'Моя REST-касса с новым именем',
                'SORT' => 200,
                'SETTINGS' =>
                [
                    'PRINT_URL' => 'http://setagaya.bx/receipt_print.php',
                    'CHECK_URL' => 'http://setagaya.bx/receipt_check.php',
                    'CONFIG' =>
                    [
                        'AUTH' =>
                        [
                            'LABEL' => 'Авторизация',
                            'ITEMS' =>
                            [
                                'LOGIN' =>
                                [
                                    'TYPE' => 'STRING',
                                    'REQUIRED' => 'Y',
                                    'LABEL' => 'Логин'
                                ],
                                'PASSWORD' =>
                                [
                                    'TYPE' => 'STRING',
                                    'REQUIRED' => 'Y',
                                    'LABEL' => 'Пароль'
                                ]
                            ]
                        ],
                        'COMPANY' =>
                        [
                            'LABEL' => 'Данные об организации',
                            'ITEMS' =>
                            [
                                'INN' =>
                                [
                                    'TYPE' => 'STRING',
                                    'REQUIRED' => 'Y',
                                    'LABEL' => 'ИНН организации'
                                ]
                            ]
                        ],
                        'INTERACTION' =>
                        [
                            'LABEL' => 'Настройки взаимодействия с кассой',
                            'ITEMS' =>
                            [
                                'MODE' =>
                                [
                                    'TYPE' => 'ENUM',
                                    'LABEL' => 'Режим работы с кассой',
                                    'OPTIONS' =>
                                    [
                                        'ACTIVE' => 'боевой',
                                        'TEST' => 'тестовый'
                                    ]
                                ]
                            ]
                        ]
                    ],
                    'SUPPORTS_FFD105' => 'N'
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
    res, err := client.Core().Call(ctx, "sale.cashbox.handler.update", b24.Params{
    	"ID": 1,
    	"FIELDS": b24.Params{
    		"NAME": "Моя REST-касса с новым именем",
    		"SORT": 200,
    		"SETTINGS": b24.Params{
    			"PRINT_URL": "http://setagaya.bx/receipt_print.php",
    			"CHECK_URL": "http://setagaya.bx/receipt_check.php",
    			"CONFIG": b24.Params{
    				"AUTH": b24.Params{
    					"LABEL": "Авторизация",
    					"ITEMS": b24.Params{
    						"LOGIN": b24.Params{
    							"TYPE":     "STRING",
    							"REQUIRED": "Y",
    							"LABEL":    "Логин",
    						},
    						"PASSWORD": b24.Params{
    							"TYPE":     "STRING",
    							"REQUIRED": "Y",
    							"LABEL":    "Пароль",
    						},
    					},
    				},
    				"COMPANY": b24.Params{
    					"LABEL": "Данные об организации",
    					"ITEMS": b24.Params{
    						"INN": b24.Params{
    							"TYPE":     "STRING",
    							"REQUIRED": "Y",
    							"LABEL":    "ИНН организации",
    						},
    					},
    				},
    				"INTERACTION": b24.Params{
    					"LABEL": "Настройки взаимодействия с кассой",
    					"ITEMS": b24.Params{
    						"MODE": b24.Params{
    							"TYPE":  "ENUM",
    							"LABEL": "Режим работы с кассой",
    							"OPTIONS": b24.Params{
    								"ACTIVE": "боевой",
    								"TEST":   "тестовый",
    							},
    						},
    					},
    				},
    			},
    			"SUPPORTS_FFD105": "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.cashbox.handler.update: %w", err)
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
        "ID": 1,
        "FIELDS": {
            "NAME": "Моя REST-касса с новым именем",
            "SORT": 200,
            "SETTINGS": {
                "PRINT_URL": "https://app.example/receipt_print.php",
                "CHECK_URL": "https://app.example/receipt_check.php",
                "CONFIG": {
                    "AUTH": {
                        "LABEL": "Авторизация",
                        "ITEMS": {
                            "LOGIN": {
                                "TYPE": "STRING",
                                "REQUIRED": "Y",
                                "LABEL": "Логин"
                            },
                            "PASSWORD": {
                                "TYPE": "STRING",
                                "REQUIRED": "Y",
                                "LABEL": "Пароль"
                            }
                        }
                    },
                    "COMPANY": {
                        "LABEL": "Данные об организации",
                        "ITEMS": {
                            "INN": {
                                "TYPE": "STRING",
                                "REQUIRED": "Y",
                                "LABEL": "ИНН организации"
                            }
                        }
                    },
                    "INTERACTION": {
                        "LABEL": "Настройки взаимодействия с кассой",
                        "ITEMS": {
                            "MODE": {
                                "TYPE": "ENUM",
                                "LABEL": "Режим работы с кассой",
                                "OPTIONS": {
                                    "ACTIVE": "боевой",
                                    "TEST": "тестовый"
                                }
                            }
                        }
                    }
                },
                "SUPPORTS_FFD105": "N"
            }
        }
    });
    let result: Value = client.call_json("sale.cashbox.handler.update", &params).await?;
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
[`boolean`](../../data-types.md) | `true`, если обработчик обновлен ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "ERROR_HANDLER_NOT_FOUND",
    "error_description": "Handler not found"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter ID is not defined | Не передан параметр `ID` ||
|| `400` | `ERROR_CHECK_FAILURE` | Parameter FIELDS is not defined | Не передан параметр `FIELDS` или передан пустой объект ||
|| `400` | `ERROR_CHECK_FAILURE` | The value of SETTINGS[PRINT_URL] is not valid | В `SETTINGS.PRINT_URL` или `SETTINGS.CHECK_URL` передана пустая строка ||
|| `400` | `ERROR_CHECK_FAILURE` | The value of SETTINGS[HTTP_VERSION] is not valid | В `SETTINGS.HTTP_VERSION` передано значение, отличное от `1.0` и `1.1` ||
|| `400` | `ERROR_CHECK_FAILURE` | The config provided in SETTINGS[CONFIG] is not valid | В `SETTINGS.CONFIG` передана настройка с неизвестным типом или неверной структурой ||
|| `400` | `ERROR_HANDLER_NOT_FOUND` | Handler not found | Обработчик с указанным `ID` не найден ||
|| `400` | `ERROR_HANDLER_UPDATE` | Не заполнено обязательное поле "Название" | В `NAME` передана пустая строка. Код возвращается и при других ошибках сохранения, текст — в `error_description` ||
|| `403` | `ACCESS_DENIED` | Access denied! | У пользователя нет прав администратора CRM или обработчик создан другим приложением ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sale-cashbox-handler-add.md)
- [{#T}](./sale-cashbox-handler-list.md)
- [{#T}](./sale-cashbox-handler-delete.md)
- [{#T}](./sale-cashbox-add.md)
- [{#T}](./sale-cashbox-update.md)
- [{#T}](./sale-cashbox-list.md)
- [{#T}](./sale-cashbox-delete.md)
- [{#T}](./sale-cashbox-check-apply.md)
