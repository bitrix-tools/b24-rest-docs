# Изменить роль documentgenerator.role.update

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Кто может выполнять метод: администратор Битрикс24 или пользователь с правом «Изменение» для настроек генератора документов

Метод `documentgenerator.role.update` обновляет роль по идентификатору.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../data-types.md) | Идентификатор роли.

Получить идентификатор можно после [создания роли](./document-generator-role-add.md) или методом [получения списка ролей](./document-generator-role-list.md) ||
|| **fields***
[`object`](../../data-types.md) | Набор полей для обновления [(подробное описание)](#fields).

Передавайте только поля, которые нужно изменить. Поля, которые не переданы, сохраняют текущие значения ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **name**
[`string`](../../data-types.md) | Новое название роли. Пустая строка не допускается ||
|| **code**
[`string`](../../data-types.md) | Новый символьный код роли ||
|| **permissions**
[`object`](../../data-types.md) | Новый набор прав роли [(подробное описание)](#permissions).

Набор заменяет текущие права целиком: действие, которое не передано внутри `permissions`, получает уровень доступа `""`. Если `permissions` не передать, права роли не меняются ||
|#

{% note warning "" %}

Ключи внутри `permissions` чувствительны к регистру: передавайте `SETTINGS`, `TEMPLATES`, `DOCUMENTS`, `MODIFY` и `VIEW` только в верхнем регистре. Если передать ключи в нижнем регистре, права роли будут сброшены в пустые значения.

Значения уровней доступа метод не проверяет: значение не из списка сохранится как есть.

{% endnote %}

#### Объект permissions {#permissions}

#|
|| **Название**
`тип` | **Описание** ||
|| **SETTINGS**
[`object`](../../data-types.md) | Права на настройки [(подробное описание)](#permissions-settings) ||
|| **TEMPLATES**
[`object`](../../data-types.md) | Права на шаблоны [(подробное описание)](#permissions-templates) ||
|| **DOCUMENTS**
[`object`](../../data-types.md) | Права на документы [(подробное описание)](#permissions-documents) ||
|#

#### Объект settings {#permissions-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **MODIFY**
[`string`](../../data-types.md) | Уровень доступа к настройкам. Возможные значения:
- `""` — нет доступа
- `X` — полный доступ ||
|#

#### Объект templates {#permissions-templates}

#|
|| **Название**
`тип` | **Описание** ||
|| **MODIFY**
[`string`](../../data-types.md) | Уровень доступа к шаблонам. Возможные значения:
- `""` — нет доступа
- `A` — только свои элементы
- `D` — свои и коллег по отделу
- `X` — полный доступ ||
|#

#### Объект documents {#permissions-documents}

#|
|| **Название**
`тип` | **Описание** ||
|| **MODIFY**
[`string`](../../data-types.md) | Уровень доступа на изменение документов. Возможные значения:
- `""` — нет доступа
- `X` — полный доступ ||
|| **VIEW**
[`string`](../../data-types.md) | Уровень доступа на просмотр документов. Возможные значения:
- `""` — нет доступа
- `X` — полный доступ ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "id": 9,
      "fields": {
        "name": "Редакторы своих шаблонов",
        "permissions": {
          "SETTINGS": {
            "MODIFY": ""
          },
          "TEMPLATES": {
            "MODIFY": "A"
          },
          "DOCUMENTS": {
            "MODIFY": "X",
            "VIEW": "X"
          }
        }
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.role.update
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "id": 9,
      "fields": {
        "name": "Редакторы своих шаблонов",
        "permissions": {
          "SETTINGS": {
            "MODIFY": ""
          },
          "TEMPLATES": {
            "MODIFY": "A"
          },
          "DOCUMENTS": {
            "MODIFY": "X",
            "VIEW": "X"
          }
        }
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.role.update
  ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RoleUpdateResult = {
      role: {
        id: number
        name: string
        code: string
        permissions: {
          settings: { modify: string }
          templates: { modify: string }
          documents: { modify: string; view: string }
        }
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<RoleUpdateResult>({
        method: 'documentgenerator.role.update',
        params: {
          id: 9,
          fields: {
            name: 'Редакторы своих шаблонов',
            permissions: {
              SETTINGS: {
                MODIFY: '',
              },
              TEMPLATES: {
                MODIFY: 'A',
              },
              DOCUMENTS: {
                MODIFY: 'X',
                VIEW: 'X',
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
        console.info(result.role.id, result.role.name, result.role.code)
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
      async function updateRole() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.role.update',
            params: {
              id: 9,
              fields: {
                name: 'Редакторы своих шаблонов',
                permissions: {
                  SETTINGS: {
                    MODIFY: '',
                  },
                  TEMPLATES: {
                    MODIFY: 'A',
                  },
                  DOCUMENTS: {
                    MODIFY: 'X',
                    VIEW: 'X',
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
          console.info(result.role.id, result.role.name, result.role.code)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateRole)
    </script>
    ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.documentgenerator.role.update(
          bitrix_id=9,
          fields={
              "name": "Редакторы своих шаблонов",
              "permissions": {
                  "SETTINGS": {
                      "MODIFY": "",
                  },
                  "TEMPLATES": {
                      "MODIFY": "A",
                  },
                  "DOCUMENTS": {
                      "MODIFY": "X",
                      "VIEW": "X",
                  },
              },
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
      $response = $b24Service->core->call(
          'documentgenerator.role.update',
          [
              'id' => 9,
              'fields' => [
                  'name' => 'Редакторы своих шаблонов',
                  'permissions' => [
                      'SETTINGS' => [
                          'MODIFY' => '',
                      ],
                      'TEMPLATES' => [
                          'MODIFY' => 'A',
                      ],
                      'DOCUMENTS' => [
                          'MODIFY' => 'X',
                          'VIEW' => 'X',
                      ],
                  ],
              ],
          ]
      );

      $result = $response->getResponseData()->getResult();
      print_r($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.role.update',
      {
          id: 9,
          fields: {
              name: 'Редакторы своих шаблонов',
              permissions: {
                  SETTINGS: {
                      MODIFY: ''
                  },
                  TEMPLATES: {
                      MODIFY: 'A'
                  },
                  DOCUMENTS: {
                      MODIFY: 'X',
                      VIEW: 'X'
                  }
              }
          }
      },
      function(result)
      {
          if (result.error())
          {
              console.error(result.error());
          }
          else
          {
              console.log(result.data());
          }
      }
  );
  ```

- PHP CRest

  ```php
  require_once('crest.php');

  $result = CRest::call(
      'documentgenerator.role.update',
      [
          'id' => 9,
          'fields' => [
              'name' => 'Редакторы своих шаблонов',
              'permissions' => [
                  'SETTINGS' => [
                      'MODIFY' => '',
                  ],
                  'TEMPLATES' => [
                      'MODIFY' => 'A',
                  ],
                  'DOCUMENTS' => [
                      'MODIFY' => 'X',
                      'VIEW' => 'X',
                  ],
              ],
          ],
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "documentgenerator.role.update", b24.Params{
    	"id": 9,
    	"fields": b24.Params{
    		"name": "Редакторы своих шаблонов",
    		"permissions": b24.Params{
    			"SETTINGS": b24.Params{
    				"MODIFY": "",
    			},
    			"TEMPLATES": b24.Params{
    				"MODIFY": "A",
    			},
    			"DOCUMENTS": b24.Params{
    				"MODIFY": "X",
    				"VIEW":   "X",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.role.update: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "role".
    raw, ok := b24.Unwrap(res.Result, "role")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа role")
    }

    var item struct {
    	ID   b24.ID `json:"id"`
    	Name string `json:"name"`
    	Code string `json:"code"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 9,
        "fields": {
            "name": "Редакторы своих шаблонов",
            "permissions": {
                "SETTINGS": {"MODIFY": ""},
                "TEMPLATES": {"MODIFY": "A"},
                "DOCUMENTS": {"MODIFY": "X", "VIEW": "X"}
            }
        }
    });
    let result: Value = client.call_json("documentgenerator.role.update", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "role": {
            "id": 9,
            "name": "Редакторы своих шаблонов",
            "code": "DOCGEN_TEMPLATE_EDITORS",
            "permissions": {
                "settings": {
                    "modify": ""
                },
                "templates": {
                    "modify": "A"
                },
                "documents": {
                    "modify": "X",
                    "view": "X"
                }
            }
        }
    },
    "time": {
        "start": 1774014410,
        "finish": 1774014410.602927,
        "duration": 0.6029269695281982,
        "processing": 0,
        "date_start": "2026-03-20T16:46:50+03:00",
        "date_finish": "2026-03-20T16:46:50+03:00",
        "operating_reset_at": 1774015010,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **role**
[`object`](../../data-types.md) | Данные обновленной роли [(подробное описание)](#result-role) ||
|#

#### Объект role {#result-role}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`integer`](../../data-types.md) | Идентификатор роли ||
|| **name**
[`string`](../../data-types.md) | Название роли ||
|| **code**
[`string`](../../data-types.md) | Символьный код роли ||
|| **permissions**
[`object`](../../data-types.md) | Права роли [(подробное описание)](#result-role-permissions) ||
|#

#### Объект permissions {#result-role-permissions}

#|
|| **Название**
`тип` | **Описание** ||
|| **settings**
[`object`](../../data-types.md) | Права на настройки [(подробное описание)](#result-role-permissions-settings) ||
|| **templates**
[`object`](../../data-types.md) | Права на шаблоны [(подробное описание)](#result-role-permissions-templates) ||
|| **documents**
[`object`](../../data-types.md) | Права на документы [(подробное описание)](#result-role-permissions-documents) ||
|#

#### Объект settings {#result-role-permissions-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **modify**
[`string`](../../data-types.md) | Уровень доступа к настройкам. Возможные значения:
- `""` — нет доступа
- `X` — полный доступ ||
|#

#### Объект templates {#result-role-permissions-templates}

#|
|| **Название**
`тип` | **Описание** ||
|| **modify**
[`string`](../../data-types.md) | Уровень доступа к шаблонам. Возможные значения:
- `""` — нет доступа
- `A` — только свои элементы
- `D` — свои и коллег по отделу
- `X` — полный доступ ||
|#

#### Объект documents {#result-role-permissions-documents}

#|
|| **Название**
`тип` | **Описание** ||
|| **modify**
[`string`](../../data-types.md) | Уровень доступа на изменение документов. Возможные значения:
- `""` — нет доступа
- `X` — полный доступ ||
|| **view**
[`string`](../../data-types.md) | Уровень доступа на просмотр документов. Возможные значения:
- `""` — нет доступа
- `X` — полный доступ ||
|#

## Обработка ошибок

HTTP-статус: **400**, **403**

```json
{
    "error": "0",
    "error_description": "You do not have permissions to modify settings"
}
```

{% include notitle [обработка ошибок](../../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {id} | Не передан обязательный параметр `id` ||
|| `400` | `100` | Could not construct parameter {role} | Роль с переданным `id` не найдена или `id` не является числом ||
|| `400` | `100` | Could not find value for parameter {fields} | Обязательный параметр `fields` не передан или передан пустым ||
|| `400` | `BX_EMPTY_REQUIRED` | Не заполнено обязательное поле "NAME" | В поле `name` передана пустая строка ||
|| `400` | `0` | You do not have permissions to modify settings | Недостаточно прав на изменение настроек генератора документов ||
|| `403` | `DOCGEN_ACCESS_ERROR` | Your plan does not support this operation | На тарифе недоступна функция разграничения прав для генератора документов ||
|#

{% include [системные ошибки](../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./document-generator-role-add.md)
- [{#T}](./document-generator-role-get.md)
- [{#T}](./document-generator-role-list.md)
- [{#T}](./document-generator-role-delete.md)
- [{#T}](./document-generator-role-fill-accesses.md)
