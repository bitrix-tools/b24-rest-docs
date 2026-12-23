# Отправить документ на подписание sign.b2e.document.send

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`sign.b2e`](../scopes/permissions.md), [`crm`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом создавать документы КЭДО

Метод `sign.b2e.document.send` отправляет документ на подписание со стороны компании.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **fields*** 
[`object`](../data-types.md) | Параметры отправки документа на подписание [(подробное описание)](#fields) ||
|| **language**
[`string`](../data-types.md) | Язык названий статусов в ответе. Код языка интерфейса Битрикс24, например `ru` или `en`.

Если язык не поддерживается, названия возвращаются на английском. По умолчанию `en` ||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **company*** 
[`object`](../data-types.md) | Компания, от имени которой отправляется документ [(подробное описание)](#company) ||
|| **members*** 
[`array`](../data-types.md) | Список участников подписания. Должен содержать минимум одного участника с ролью `signer` и одного с ролью `assignee` [(подробное описание)](#members) ||
|| **responsible*** 
[`object`](../data-types.md) | Ответственный за документ [(подробное описание)](#responsible) ||
|| **companyProviderUid*** 
[`string`](../data-types.md) | Идентификатор провайдера подписи. Получить список доступных провайдеров подписи можно методом [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) ||
|| **files*** 
[`array`](../data-types.md) | Файл подписываемого документа [(подробное описание)](#files) ||
|| **regionDocumentType*** 
[`string`](../data-types.md) | Тип документа для региона [(подробное описание)](#region-document-type) ||
|| **externalSettings*** 
[`object`](../data-types.md) | Внешние параметры документа [(подробное описание)](#external-settings) ||
|| **language**
[`string`](../data-types.md) | Язык документа. Метод принимает параметр, но сейчас он не влияет на документ.

Язык названий статусов в ответе задает параметр `language` верхнего уровня, а не этот ||
|| **message**
[`string`](../data-types.md) | Текст сообщения для сотрудника. Сотрудник увидит сообщение в чате вместе с приглашением подписать документ.

Максимальная длина — 2000 символов ||
|#

### Параметр company {#company}

#|
|| **Название**
`тип` | **Описание** ||
|| **uuid*** 
[`string`](../data-types.md) | UUID компании в HCM Link.

Требует дополнительный scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **crmId*** 
[`integer`](../data-types.md) | Идентификатор компании в CRM, подключенный в интеграции как «моя компания» ||
|#

Передайте один из параметров `uuid` или `crmId`.

### Элемент массива members {#members}

#|
|| **Название**
`тип` | **Описание** ||
|| **employeeCode***
[`string`](../data-types.md) | Код сотрудника в HCM Link.

Требует дополнительный scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **employeeId***
[`integer`](../data-types.md) | Идентификатор сотрудника в HCM Link.

Требует дополнительный scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **userId***
[`integer`](../data-types.md) | Идентификатор пользователя в Битрикс24 ||
|| **role*** 
[`string`](../data-types.md) | Роль участника. Возможные значения: 
- `signer` — подписант, 
- `assignee` — представитель компании, 
- `reviewer` — согласующий, 
- `editor` — редактор ||
|#

Передайте один из параметров `employeeId`, `employeeCode` или `userId`.

Поля `employeeCode` и `employeeId` доступны только для компании, связанной с HCM Link. Для компании, переданной через `company.crmId` без связи с HCM Link, используйте `userId`.

### Параметр responsible {#responsible}

#|
|| **Название**
`тип` | **Описание** ||
|| **employeeCode***
[`string`](../data-types.md) | Код сотрудника в HCM Link.

Требует дополнительный scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **employeeId***
[`integer`](../data-types.md) | Идентификатор сотрудника в HCM Link.

Требует дополнительный scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **userId***
[`integer`](../data-types.md) | Идентификатор пользователя в Битрикс24 ||
|| **role**
[`string`](../data-types.md) | Роль участника. Возможные значения:
- `signer` — подписант, 
- `assignee` — представитель компании, значение по умолчанию
- `reviewer` — согласующий, 
- `editor` — редактор ||
|#

Передайте один из параметров `employeeId`, `employeeCode` или `userId`.

Поля `employeeCode` и `employeeId` доступны только для компании, связанной с HCM Link. Для компании, переданной через `company.crmId` без связи с HCM Link, используйте `userId`.

### Элемент массива files {#files}

#|
|| **Название**
`тип` | **Описание** ||
|| **fileName*** 
[`string`](../data-types.md) | Имя файла с расширением. Метод принимает расширения `pdf`, `docx`, `doc`, `rtf`, `odt`, `jpg`, `jpeg`, `png` в любом регистре ||
|| **fileType*** 
[`string`](../data-types.md) | MIME-тип файла. Должен соответствовать расширению в `fileName`:
- `pdf` — `application/pdf`
- `docx` — `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- `doc` — `application/msword`
- `rtf` — `application/rtf` или `text/rtf`
- `odt` — `application/vnd.oasis.opendocument.text`
- `jpg`, `jpeg` — `image/jpeg`
- `png` — `image/png` ||
|| **fileContent*** 
[`string`](../data-types.md) | Содержимое файла, закодированное в Base64 ||
|#

### Параметр regionDocumentType {#region-document-type}

Код типа документа зависит от региона лицензии. Список доступных кодов формируется на стороне Битрикс24, валидация выполняется по региону лицензии.

Если вы не знаете код, используйте значение `12.999` как безопасное значение по умолчанию. Это значение проходит проверку по умолчанию, когда список кодов для региона пустой или неизвестен.

### Параметр externalSettings {#external-settings}

#|
|| **Название**
`тип` | **Описание** ||
|| **externalId*** 
[`string`](../data-types.md) | Внешний идентификатор. Максимальная длина — 255 символов ||
|| **externalDateCreate*** 
[`string`](../data-types.md) | Дата создания внешнего документа в формате ISO 8601 ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"company":{"crmId":12},"members":[{"userId":25,"role":"signer"},{"userId":42,"role":"assignee"}],"responsible":{"userId":7},"companyProviderUid":"d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b","files":[{"fileName":"contract.pdf","fileType":"application/pdf","fileContent":"JVBERi0xLjQKJ..."}],"regionDocumentType":"12.999","externalSettings":{"externalId":"EXT-123","externalDateCreate":"2025-02-18T09:19:34+03:00"},"message":"Пожалуйста, подпишите документ"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sign.b2e.document.send
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"company":{"crmId":12},"members":[{"userId":25,"role":"signer"},{"userId":42,"role":"assignee"}],"responsible":{"userId":7},"companyProviderUid":"d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b","files":[{"fileName":"contract.pdf","fileType":"application/pdf","fileContent":"JVBERi0xLjQKJ..."}],"regionDocumentType":"12.999","externalSettings":{"externalId":"EXT-123","externalDateCreate":"2025-02-18T09:19:34+03:00"},"message":"Пожалуйста, подпишите документ"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sign.b2e.document.send
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SendDocumentResult = {
      uid: string
      state: {
        code: string
        name: string
      }
      members: {
        uid: string
        role: string
        party: number
        user: {
          employeeCode: string
          employeeId: number
          userId: number
        }
        state: {
          code: string
          name: string
        }
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<SendDocumentResult>({
        method: 'sign.b2e.document.send',
        params: {
          fields: {
            company: { crmId: 12 },
            members: [
              { userId: 25, role: 'signer' },
              { userId: 42, role: 'assignee' },
            ],
            responsible: { userId: 7 },
            companyProviderUid: 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
            files: [
              {
                fileName: 'contract.pdf',
                fileType: 'application/pdf',
                fileContent: 'JVBERi0xLjQKJ...',
              },
            ],
            regionDocumentType: '12.999',
            externalSettings: {
              externalId: 'EXT-123',
              externalDateCreate: '2025-02-18T09:19:34+03:00',
            },
            message: 'Пожалуйста, подпишите документ',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document uid:', result.uid, 'state:', result.state.code, 'members:', result.members.length)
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
      async function sendDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sign.b2e.document.send',
            params: {
              fields: {
                company: { crmId: 12 },
                members: [
                  { userId: 25, role: 'signer' },
                  { userId: 42, role: 'assignee' },
                ],
                responsible: { userId: 7 },
                companyProviderUid: 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                files: [
                  {
                    fileName: 'contract.pdf',
                    fileType: 'application/pdf',
                    fileContent: 'JVBERi0xLjQKJ...',
                  },
                ],
                regionDocumentType: '12.999',
                externalSettings: {
                  externalId: 'EXT-123',
                  externalDateCreate: '2025-02-18T09:19:34+03:00',
                },
                message: 'Пожалуйста, подпишите документ',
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
          console.info('Document uid:', result.uid, 'state:', result.state.code, 'members:', result.members.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendDocument)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "company": {
            "crmId": 12,
        },
        "members": [
            {
                "userId": 25,
                "role": "signer",
            },
            {
                "userId": 42,
                "role": "assignee",
            },
        ],
        "responsible": {
            "userId": 7,
        },
        "companyProviderUid": "d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b",
        "files": [
            {
                "fileName": "contract.pdf",
                "fileType": "application/pdf",
                "fileContent": "JVBERi0xLjQKJ...",
            },
        ],
        "regionDocumentType": "12.999",
        "externalSettings": {
            "externalId": "EXT-123",
            "externalDateCreate": "2025-02-18T09:19:34+03:00",
        },
        "message": "Пожалуйста, подпишите документ",
    }

    try:
        bitrix_response = client.sign.b2e.document.send(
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
                'sign.b2e.document.send',
                [
                    'fields' => [
                        'company' => [
                            'crmId' => 12
                        ],
                        'members' => [
                            [ 'userId' => 25, 'role' => 'signer' ],
                            [ 'userId' => 42, 'role' => 'assignee' ]
                        ],
                        'responsible' => [ 'userId' => 7 ],
                        'companyProviderUid' => 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                        'files' => [
                            [
                                'fileName' => 'contract.pdf',
                                'fileType' => 'application/pdf',
                                'fileContent' => 'JVBERi0xLjQKJ...'
                            ]
                        ],
                        'regionDocumentType' => '12.999',
                        'externalSettings' => [
                            'externalId' => 'EXT-123',
                            'externalDateCreate' => '2025-02-18T09:19:34+03:00'
                        ],
                        'message' => 'Пожалуйста, подпишите документ'
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'sign.b2e.document.send',
        {
            fields: {
                company: { crmId: 12 },
                members: [
                    { userId: 25, role: 'signer' },
                    { userId: 42, role: 'assignee' }
                ],
                responsible: { userId: 7 },
                companyProviderUid: 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                files: [
                    {
                        fileName: 'contract.pdf',
                        fileType: 'application/pdf',
                        fileContent: 'JVBERi0xLjQKJ...'
                    }
                ],
                regionDocumentType: '12.999',
                externalSettings: {
                    externalId: 'EXT-123',
                    externalDateCreate: '2025-02-18T09:19:34+03:00'
                },
                message: 'Пожалуйста, подпишите документ'
            }
        },
        result => {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sign.b2e.document.send',
        [
            'fields' => [
                'company' => [ 'crmId' => 12 ],
                'members' => [
                    [ 'userId' => 25, 'role' => 'signer' ],
                    [ 'userId' => 42, 'role' => 'assignee' ]
                ],
                'responsible' => [ 'userId' => 7 ],
                'companyProviderUid' => 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                'files' => [
                    [
                        'fileName' => 'contract.pdf',
                        'fileType' => 'application/pdf',
                        'fileContent' => 'JVBERi0xLjQKJ...'
                    ]
                ],
                'regionDocumentType' => '12.999',
                'externalSettings' => [
                    'externalId' => 'EXT-123',
                    'externalDateCreate' => '2025-02-18T09:19:34+03:00'
                ],
                'message' => 'Пожалуйста, подпишите документ'
            ]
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
    res, err := client.Core().Call(ctx, "sign.b2e.document.send", b24.Params{
    	"fields": b24.Params{
    		"company": b24.Params{
    			"crmId": 12,
    		},
    		"members": []b24.Params{
    			{
    				"userId": 25,
    				"role":   "signer",
    			},
    			{
    				"userId": 42,
    				"role":   "assignee",
    			},
    		},
    		"responsible": b24.Params{
    			"userId": 7,
    		},
    		"companyProviderUid": "d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b",
    		"files": []b24.Params{
    			{
    				"fileName":    "contract.pdf",
    				"fileType":    "application/pdf",
    				"fileContent": "JVBERi0xLjQKJ...",
    			},
    		},
    		"regionDocumentType": "12.999",
    		"externalSettings": b24.Params{
    			"externalId":         "EXT-123",
    			"externalDateCreate": "2025-02-18T09:19:34+03:00",
    		},
		"message": "Пожалуйста, подпишите документ",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sign.b2e.document.send: %w", err)
    }

    var item struct {
    	Uid string `json:"uid"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.Uid)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "company": {"crmId": 12},
            "members": [
                {"userId": 25, "role": "signer"},
                {"userId": 42, "role": "assignee"}
            ],
            "responsible": {"userId": 7},
            "companyProviderUid": "d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b",
            "files": [
                {
                    "fileName": "contract.pdf",
                    "fileType": "application/pdf",
                    "fileContent": std::env::var("B24_FILE_BASE64")?
                }
            ],
            "regionDocumentType": "12.999",
            "externalSettings": {
                "externalId": "EXT-123",
                "externalDateCreate": "2025-02-18T09:19:34+03:00"
            },
            "message": "Пожалуйста, подпишите документ"
        }
    });
    let result: Value = client.call_json("sign.b2e.document.send", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
        "state": {
            "code": "sent",
            "name": "Отправлен"
        },
        "members": [
            {
                "uid": "f1c2d3e4",
                "role": "signer",
                "party": 0,
                "user": {
                    "employeeCode": "EMP-001",
                    "employeeId": 123,
                    "userId": 25
                },
                "state": {
                    "code": "waiting",
                    "name": "Ожидает"
                }
            }
        ]
    },
    "time": {
        "start": 1739860000.123,
        "finish": 1739860000.456,
        "duration": 0.333,
        "processing": 0.111,
        "date_start": "2025-02-18T09:19:34+03:00",
        "date_finish": "2025-02-18T09:19:34+03:00",
        "operating_reset_at": 1739860600,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Информация о документе и участниках подписания ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля объекта result

#|
|| **Название**
`тип` | **Описание** ||
|| **uid**
[`string`](../data-types.md) | Уникальный идентификатор документа ||
|| **state**
[`object`](../data-types.md) | Текущий статус документа ||
|| **members**
[`array`](../data-types.md) | Участники подписания ||
|#

#### Поля объекта result.state

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../data-types.md) | Код статуса ||
|| **name**
[`string`](../data-types.md) | Название статуса ||
|#

#### Элемент массива result.members

#|
|| **Название**
`тип` | **Описание** ||
|| **uid**
[`string`](../data-types.md) | Уникальный идентификатор участника ||
|| **role**
[`string`](../data-types.md) | Роль участника ||
|| **party**
[`integer`](../data-types.md) | Сторона подписания ||
|| **user**
[`object`](../data-types.md) | Данные пользователя ||
|| **state**
[`object`](../data-types.md) | Статус участника ||
|#

#### Поля объекта result.members.user

#|
|| **Название**
`тип` | **Описание** ||
|| **employeeCode**
[`string`](../data-types.md) | Код сотрудника в HCM Link.

Возвращается только для компании, связанной с HCM Link ||
|| **employeeId**
[`integer`](../data-types.md) | Идентификатор сотрудника в HCM Link.

Возвращается только для компании, связанной с HCM Link ||
|| **userId**
[`integer`](../data-types.md) | Идентификатор пользователя в Битрикс24 ||
|#

#### Поля объекта result.members.state

#|
|| **Название**
`тип` | **Описание** ||
|| **code**
[`string`](../data-types.md) | Код статуса участника ||
|| **name**
[`string`](../data-types.md) | Название статуса участника ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "BAD_REQUEST",
    "error_description": "[companyProviderUid] field is required"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `403` | `ACCESS_DENIED` | Access denied! User authorization required | Запрос выполнен без авторизации пользователя ||
|| `403` | `ACCESS_DENIED` | Access denied! | КЭДО недоступен на Битрикс24, у приложения нет scope `sign.b2e` или `crm`, либо у пользователя нет права создавать документы КЭДО. Также возникает, если переданы данные HCM Link, а scope `humanresources.hcmlink` не подключен ||
|| `400` | `BAD_REQUEST` | [fields] Empty request fields. | Не передан объект `fields` ||
|| `400` | `BAD_REQUEST` | [companyProviderUid] field is required | Не передан `companyProviderUid`, в том числе если `fields` пустой ||
|| `400` | `BAD_REQUEST` | The responsible field is required | Не передан `responsible` ||
|| `400` | `BAD_REQUEST` | At least one signing party with role signer is required | В `members` нет участника с ролью `signer` ||
|| `400` | `BAD_REQUEST` | At least one signing party with role assignee is required | В `members` нет участника с ролью `assignee` ||
|| `400` | `BAD_REQUEST` | Invalid role ... | Передана роль вне допустимых значений ||
|| `400` | `BAD_REQUEST` | Employee ID is required | Не передан `employeeId`/`employeeCode` и не передан `userId` ||
|| `400` | `BAD_REQUEST` | Employee with code ... was not found | Сотрудник с указанным `employeeCode` не найден ||
|| `400` | `BAD_REQUEST` | Employee with ID ... was not found | Сотрудник с указанным `employeeId` не найден ||
|| `400` | `BAD_REQUEST` | Could not find employee for specified User ID | Пользователь по `userId` не найден ||
|| `400` | `BAD_REQUEST` | Could not find user for specified employee | Для сотрудника не найден пользователь ||
|| `400` | `BAD_REQUEST` | At least one file is required to sign the document | Не передан массив `files` ||
|| `400` | `BAD_REQUEST` | Signing multiple files is currently not supported | В `files` передано более одного файла ||
|| `400` | `BAD_REQUEST` | The specified file type is not supported | Указан неподдерживаемый `fileType` ||
|| `400` | `BAD_REQUEST` | Invalid file name | Некорректное имя файла ||
|| `400` | `BAD_REQUEST` | Invalid file name. File extension is not specified | Не указано расширение файла ||
|| `400` | `BAD_REQUEST` | The specified file extension is not supported | Расширение файла не поддерживается ||
|| `400` | `BAD_REQUEST` | The specified file type does not match the file extension | `fileType` не соответствует расширению в `fileName`, например файл `contract.docx` передан с типом `application/pdf` ||
|| `400` | `BAD_REQUEST` | Region document type is required. Use value '12.999' as a default value | Не передан `regionDocumentType` при наличии списка кодов ||
|| `400` | `BAD_REQUEST` | Region document type is not valid. Use value '12.999' as a default value | Передан неподдерживаемый `regionDocumentType` ||
|| `400` | `BAD_REQUEST` | Signing provider is not available | Провайдер недоступен для компании ||
|| `400` | `BAD_REQUEST` | Signing provider has expired | Истек срок действия провайдера ||
|| `400` | `BAD_REQUEST` | External date create field is required | Не передан `externalSettings.externalDateCreate` ||
|| `400` | `BAD_REQUEST` | External ID field is required | Не передан `externalSettings.externalId` ||
|| `400` | `BAD_REQUEST` | External date create invalid field value | Неверный формат даты в `externalSettings.externalDateCreate` ||
|| `400` | `BAD_REQUEST` | External ID maximum length of 255 is exceeded | Превышена длина `externalSettings.externalId` ||
|| `400` | `INTERNAL_ERROR` | Internal error | Ошибка при отправке документа или формировании ответа ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./sign-b2e-document-get.md)
- [{#T}](./sign-b2e-hcmlink-document-get.md)
- [{#T}](./sign-b2e-company-provider-list.md)
- [{#T}](./events/on-sign-hcm-link-b2e-document-signed.md)
- [{#T}](./index.md)
