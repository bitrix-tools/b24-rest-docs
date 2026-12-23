# Получить конфигурируемое дело crm.activity.configurable.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с доступом на чтение элемента CRM, к которому привязано дело

Метод `crm.activity.configurable.get` возвращает конфигурируемое дело по идентификатору: его поля и структуру `layout`, которая задает внешний вид записи в таймлайне.

В отличие от [crm.activity.configurable.add](./crm-activity-configurable-add.md) и [crm.activity.configurable.update](./crm-activity-configurable-update.md), метод не требует контекста приложения — его можно вызвать и через входящий вебхук.

Метод возвращает только конфигурируемые дела — для дел других типов он вернет `NOT_FOUND`.

Идентификатор дела приходит в ответе метода [crm.activity.configurable.add](./crm-activity-configurable-add.md). Найти дела, созданные приложением, можно методом [crm.activity.list](../activity-base/crm-activity-list.md) с фильтром `PROVIDER_ID = CONFIGURABLE_REST_APP`.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../../data-types.md) | Целочисленный идентификатор дела, например `999` ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":999}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.activity.configurable.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":999,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.activity.configurable.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ConfigurableActivityGetResult = {
      activity: {
        id: number
        ownerTypeId: number
        ownerId: number
        fields: {
          typeId: string
          completed: boolean
          deadline: ISODate | null
          pingOffsets: number[]
          isIncomingChannel: boolean
          responsibleId: number
          badgeCode: string
          originatorId: string | null
          originId: string | null
        }
        layout: Record<string, unknown>
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ConfigurableActivityGetResult>({
        method: 'crm.activity.configurable.get',
        params: {
          id: 999,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.activity.id, result.activity.fields.typeId, result.activity.layout)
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
      async function getConfigurableActivity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.activity.configurable.get',
            params: {
              id: 999,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.activity.id, result.activity.fields.typeId, result.activity.layout)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getConfigurableActivity)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.activity.configurable.get(
            bitrix_id=999,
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
                'crm.activity.configurable.get',
                [
                    'id' => 999,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Data: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting configurable activity: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.activity.configurable.get",
        {
            id: 999,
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
        'crm.activity.configurable.get',
        [
            'id' => 999
        ]
    );

    if (isset($result['error'])) {
        echo 'Ошибка: ' . $result['error_description'];
    } else {
        echo '<PRE>';
        print_r($result['result']);
        echo '</PRE>';
    }
    ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "crm.activity.configurable.get", b24.Params{
    	"id": 999,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.activity.configurable.get: %w", err)
    }

    // Ответ приходит как json.RawMessage — разберите его
    // в структуру под форму ответа, показанную ниже на этой странице.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 999});
    let result: Value = client.call_json("crm.activity.configurable.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "activity": {
            "id": 8903,
            "ownerTypeId": 1,
            "ownerId": 2975,
            "fields": {
                "typeId": "CONFIGURABLE",
                "completed": false,
                "deadline": "2025-02-01T01:00:00+03:00",
                "pingOffsets": [],
                "isIncomingChannel": false,
                "responsibleId": 1,
                "badgeCode": "",
                "originatorId": null,
                "originId": null
            },
            "layout": {
                "icon": {
                    "code": "call-completed"
                },
                "header": {
                    "title": "Входящий звонок",
                    "tags": {
                        "status2": {
                            "title": "не расшифрован",
                            "type": "warning"
                        }
                    }
                },
                "body": {
                    "logo": {
                        "code": "call-incoming",
                        "action": {
                            "type": "redirect",
                            "uri": "/crm/deal/details/123/"
                        }
                    },
                    "blocks": {
                        "client": {
                            "type": "withTitle",
                            "properties": {
                                "title": "Клиент",
                                "inline": true,
                                "block": {
                                    "type": "text",
                                    "properties": {
                                        "value": "ООО Рога и Копыта"
                                    }
                                }
                            }
                        },
                        "responsible": {
                            "type": "lineOfBlocks",
                            "properties": {
                                "blocks": {
                                    "client": {
                                        "type": "link",
                                        "properties": {
                                            "text": "Сергей Востриков",
                                            "bold": true,
                                            "action": {
                                                "type": "redirect",
                                                "uri": "/crm/lead/details/789/"
                                            }
                                        }
                                    },
                                    "phone": {
                                        "type": "text",
                                        "properties": {
                                            "value": "+7 999 888 7777"
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                "footer": {
                    "buttons": {
                        "startCall": {
                            "title": "О клиенте",
                            "type": "primary",
                            "action": {
                                "type": "openRestApp",
                                "actionParams": {
                                    "clientId": "456"
                                }
                            }
                        }
                    },
                    "menu": {
                        "showPostponeItem": false,
                        "items": {
                            "confirm": {
                                "title": "Подтвердить заявку",
                                "action": {
                                    "type": "restEvent",
                                    "id": "confirm",
                                    "animationType": "loader"
                                }
                            },
                            "decline": {
                                "title": "Отклонить заявку",
                                "action": {
                                    "type": "restEvent",
                                    "id": "decline",
                                    "animationType": "loader"
                                }
                            }
                        }
                    }
                }
            }
        }
    },
    "time": {
        "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../../data-types.md) | Корневой элемент ответа с единственным ключом **activity** [(подробное описание)](#activity) ||
|| **time**
[`time`](../../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект activity {#activity}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../../../data-types.md) | Идентификатор дела ||
|| **ownerTypeId**
[`integer`](../../../../data-types.md) | Идентификатор [типа объекта CRM](../../../data-types.md#object_type), к которому привязано дело ||
|| **ownerId**
[`integer`](../../../../data-types.md) | Идентификатор элемента CRM, к которому привязано дело ||
|| **fields**
[`object`](../../../../data-types.md) | Поля дела [(подробное описание)](#fields) ||
|| **layout**
[`LayoutDto`](./structure/layout.md) | Структура, которая задает внешний вид записи в таймлайне. Ее же передают в параметре `layout` методов [crm.activity.configurable.add](./crm-activity-configurable-add.md) и [crm.activity.configurable.update](./crm-activity-configurable-update.md). Значения `actionParams` внутри структуры возвращаются строками, даже если при создании их передавали числами: в примере выше `clientId` пришел как `"456"` ||
|#

#### Объект fields {#fields}

Типы в ответе отличаются от типов на входе. Флаги приходят как `boolean`, даже если при создании их передавали как `Y/N` или `1/0`. Незаполненные значения приходят как `null` или пустая строка.

#|
|| **Название**
`тип` | **Описание** ||
|| **typeId**
[`string`](../../../../data-types.md) | Тип конфигурируемого дела, например `CONFIGURABLE` ||
|| **completed**
[`boolean`](../../../../data-types.md) | Закрыто ли дело ||
|| **deadline**
[`datetime`](../../../../data-types.md) | Крайний срок в формате ISO 8601 или `null`, если срока нет ||
|| **pingOffsets**
[`array`](../../../../data-types.md) | Смещения в минутах относительно крайнего срока. Пустой массив, если пинги не заданы ||
|| **isIncomingChannel**
[`boolean`](../../../../data-types.md) | Создано ли дело из входящего канала ||
|| **responsibleId**
[`integer`](../../../../data-types.md) | Идентификатор ответственного ||
|| **badgeCode**
[`string`](../../../../data-types.md) | Код [бейджа](./badges/index.md) или пустая строка, если бейдж не задан ||
|| **originatorId**
[`string`](../../../../data-types.md) | Идентификатор источника данных или `null` ||
|| **originId**
[`string`](../../../../data-types.md) | Идентификатор элемента в источнике данных или `null` ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "NOT_FOUND",
    "error_description": "Элемент не найден"
}
```

{% include notitle [обработка ошибок](../../../../../_includes/error-info.md) %}

### Возможные коды ошибок {#errors}

#|
|| **Код** | **Описание** ||
|| `100` | Не передан обязательный параметр `id` ||
|| `NOT_FOUND` | Дело не найдено: такого идентификатора нет, дело не является конфигурируемым или у пользователя нет доступа к элементу CRM ||
|#

{% include [системные ошибки](../../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./crm-activity-configurable-add.md)
- [{#T}](./crm-activity-configurable-update.md)
- [{#T}](./structure/layout.md)
- [{#T}](./structure/examples.md)
- [{#T}](./badges/index.md)
- [{#T}](../activity-base/crm-activity-list.md)
- [{#T}](../activity-base/crm-activity-delete.md)
- [{#T}](./index.md)
