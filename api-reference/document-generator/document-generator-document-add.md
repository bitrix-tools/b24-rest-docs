# Создать новый документ на основании шаблона documentgenerator.document.add

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`documentgenerator`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр документов и на создание документов по шаблону

Метод `documentgenerator.document.add` создает новый документ на основании шаблона.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **templateId***
[`integer`](../data-types.md) | Идентификатор шаблона.

Получить идентификатор шаблона можно после [создания шаблона](./templates/document-generator-template-add.md) или методом [получения списка шаблонов](./templates/document-generator-template-list.md) ||
|| **providerClassName**
[`string`](../data-types.md) | Класс провайдера данных.

При вызове через REST всегда используется `Bitrix\DocumentGenerator\DataProvider\Rest`: переданное значение игнорируется, поэтому параметр можно не указывать ||
|| **value***
[`string`](../data-types.md) | Внешний идентификатор объекта, для которого формируется документ.

Формат `value` задается интеграцией. Используйте единый формат в рамках вашего приложения, чтобы искать и фильтровать документы.

Рекомендуемый формат: `<ТИП_ОБЪЕКТА>_<ID>`, где:
- `<ТИП_ОБЪЕКТА>` — строковый код типа объекта в верхнем регистре
- `<ID>` — числовой или строковый идентификатор объекта во внешней системе

Примеры значений `value` для CRM-объектов:
- лид — `LEAD_123`
- контакт — `CONTACT_45`
- компания — `COMPANY_78`
- сделка — `DEAL_901`
- коммерческое предложение — `QUOTE_55`
- счет — `INVOICE_12`

Примеры значений `value` для другие объектов:
- заказ — `ORDER_1024`
- договор поставки — `SUPPLY_CONTRACT_2026_015`
- запись внешней системы — `ERP_DOC_A-7741`

||
|| **values**
[`object`](../data-types.md) | Значения полей документа вида `{"КодПоля":"Значение"}` ||
|| **stampsEnabled**
[`integer`](../data-types.md) | Режим печатей и подписей:
- `1` — включить
- `0` — выключить

По умолчанию берется значение из шаблона ||
|| **fields**
[`object`](../data-types.md) | Описание того, как интерпретировать и форматировать значения из `values` [(подробное описание)](#fields).

Ключ объекта `fields` должен совпадать с кодом поля из шаблона.

Если передаете только обычный текст, параметр можно не указывать.

Пример структуры `fields`:

```json
{
    "CurrentDate": {
        "TYPE": "DATE",
        "FORMAT": {
            "format": "d.m.Y"
        },
        "TITLE": "Дата договора"
    }
}
```
||
|#

### Параметр fields {#fields}

#|
|| **Название**
`тип` | **Описание** ||
|| **TYPE**
[`string`](../data-types.md) | Тип поля.

Типы, для которых можно указать форматирование:
- `DATE` — дата или дата-время
- `NAME` — ФИО
||
|| **FORMAT**
[`object`](../data-types.md) | Параметры формата для типа поля.

`FORMAT` не фиксирован одним значением, его нужно выбирать под ваш шаблон и требования к выводу.

Для `DATE` значение `format` задается в формате модификаторов даты генератора документов. Пример: `{"format":"d.m.Y"}`

Для `NAME`:
- `format` задает шаблон вывода частей имени, например `#NAME# #LAST_NAME#`
- `case` задает падеж

{% note tip "Пользовательская документация" %}

- [Что такое модификаторы в шаблонах документов](https://helpdesk.bitrix24.ru/open/18175702/)

{% endnote %}
||
|| **PROVIDER**
[`string`](../data-types.md) | Класс провайдера ||
|| **TITLE**
[`string`](../data-types.md) | Название поля ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"templateId":53,"value":"SUPPLY_CONTRACT_2026_015","values":{"DocumentNumber":"ДГ-2026-001","CurrentDate":"2026-03-18T00:00:00+03:00","ClientName":"ООО Ромашка","ClientPhone":"+7 999 123-45-67","Total":"125000","Comment":"Оплата в течение 5 рабочих дней после подписания","UserName":"Иван Петров"},"fields":{"CurrentDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y"},"TITLE":"Дата договора"}},"stampsEnabled":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"templateId":53,"value":"SUPPLY_CONTRACT_2026_015","values":{"DocumentNumber":"ДГ-2026-001","CurrentDate":"2026-03-18T00:00:00+03:00","ClientName":"ООО Ромашка","ClientPhone":"+7 999 123-45-67","Total":"125000","Comment":"Оплата в течение 5 рабочих дней после подписания","UserName":"Иван Петров"},"fields":{"CurrentDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y"},"TITLE":"Дата договора"}},"stampsEnabled":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
  ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentAddResult = {
      document: {
        id: number
        title: string
        number: string
        templateId: string
        provider: string
        value: string
        values: Record<string, unknown>
        stampsEnabled: boolean
        downloadUrl: string
        downloadUrlMachine: string
        publicUrl: string | null
        isTransformationError: boolean
        pullTag: string
        emailDiskFile: number
        createTime: ISODate
        updateTime: ISODate
        createdBy: number
        updatedBy: number | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentAddResult>({
        method: 'documentgenerator.document.add',
        params: {
          templateId: 53,
          value: 'SUPPLY_CONTRACT_2026_015',
          values: {
            DocumentNumber: 'DG-2026-001',
            CurrentDate: '2026-03-18T00:00:00+03:00',
            ClientName: 'Romashka LLC',
            ClientPhone: '+7 999 123-45-67',
            Total: '125000',
            Comment: 'Payment within 5 business days after signing',
            UserName: 'Ivan Petrov',
          },
          fields: {
            CurrentDate: {
              TYPE: 'DATE',
              FORMAT: {
                format: 'd.m.Y',
              },
              TITLE: 'Contract date',
            },
          },
          stampsEnabled: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created document id:', result.document.id, 'title:', result.document.title)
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
      async function addDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.document.add',
            params: {
              templateId: 53,
              value: 'SUPPLY_CONTRACT_2026_015',
              values: {
                DocumentNumber: 'DG-2026-001',
                CurrentDate: '2026-03-18T00:00:00+03:00',
                ClientName: 'Romashka LLC',
                ClientPhone: '+7 999 123-45-67',
                Total: '125000',
                Comment: 'Payment within 5 business days after signing',
                UserName: 'Ivan Petrov',
              },
              fields: {
                CurrentDate: {
                  TYPE: 'DATE',
                  FORMAT: {
                    format: 'd.m.Y',
                  },
                  TITLE: 'Contract date',
                },
              },
              stampsEnabled: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created document id:', result.document.id, 'title:', result.document.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addDocument)
    </script>
    ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.documentgenerator.document.add(
          template_id=53,
          value="SUPPLY_CONTRACT_2026_015",
          values={
              "DocumentNumber": "ДГ-2026-001",
              "CurrentDate": "2026-03-18T00:00:00+03:00",
              "ClientName": "ООО Ромашка",
              "ClientPhone": "+7 999 123-45-67",
              "Total": "125000",
              "Comment": "Оплата в течение 5 рабочих дней после подписания",
              "UserName": "Иван Петров",
          },
          fields={
              "CurrentDate": {
                  "TYPE": "DATE",
                  "FORMAT": {
                      "format": "d.m.Y",
                  },
                  "TITLE": "Дата договора",
              },
          },
          stamps_enabled=1,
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
          'documentgenerator.document.add',
          [
              'templateId' => 53,
              'value' => 'SUPPLY_CONTRACT_2026_015',
              'values' => [
                  'DocumentNumber' => 'ДГ-2026-001',
                  'CurrentDate' => '2026-03-18T00:00:00+03:00',
                  'ClientName' => 'ООО Ромашка',
                  'ClientPhone' => '+7 999 123-45-67',
                  'Total' => '125000',
                  'Comment' => 'Оплата в течение 5 рабочих дней после подписания',
                  'UserName' => 'Иван Петров',
              ],
              'fields' => [
                  'CurrentDate' => [
                      'TYPE' => 'DATE',
                      'FORMAT' => [
                          'format' => 'd.m.Y',
                      ],
                      'TITLE' => 'Дата договора',
                  ]
              ],
              'stampsEnabled' => 1,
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
      'documentgenerator.document.add',
      {
          templateId: 53,
          value: 'SUPPLY_CONTRACT_2026_015',
          values: {
              DocumentNumber: 'ДГ-2026-001',
              CurrentDate: '2026-03-18T00:00:00+03:00',
              ClientName: 'ООО Ромашка',
              ClientPhone: '+7 999 123-45-67',
              Total: '125000',
              Comment: 'Оплата в течение 5 рабочих дней после подписания',
              UserName: 'Иван Петров'
          },
          fields: {
              CurrentDate: {
                  TYPE: 'DATE',
                  FORMAT: {
                      format: 'd.m.Y'
                  },
                  TITLE: 'Дата договора'
              }
          },
          stampsEnabled: 1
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
      'documentgenerator.document.add',
      [
          'templateId' => 53,
          'value' => 'SUPPLY_CONTRACT_2026_015',
          'values' => [
              'DocumentNumber' => 'ДГ-2026-001',
              'CurrentDate' => '2026-03-18T00:00:00+03:00',
              'ClientName' => 'ООО Ромашка',
              'ClientPhone' => '+7 999 123-45-67',
              'Total' => '125000',
              'Comment' => 'Оплата в течение 5 рабочих дней после подписания',
              'UserName' => 'Иван Петров',
          ],
          'fields' => [
              'CurrentDate' => [
                  'TYPE' => 'DATE',
                  'FORMAT' => [
                      'format' => 'd.m.Y',
                  ],
                  'TITLE' => 'Дата договора',
              ]
          ],
          'stampsEnabled' => 1,
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client и ctx уже созданы — см. раздел «SDK для Go»
    res, err := client.Core().Call(ctx, "documentgenerator.document.add", b24.Params{
    	"templateId": 53,
    	"value":      "SUPPLY_CONTRACT_2026_015",
    	"values": b24.Params{
    		"DocumentNumber": "ДГ-2026-001",
    		"CurrentDate":    "2026-03-18T00:00:00+03:00",
    		"ClientName":     "ООО Ромашка",
    		"ClientPhone":    "+7 999 123-45-67",
    		"Total":          "125000",
    		"Comment":        "Оплата в течение 5 рабочих дней после подписания",
    		"UserName":       "Иван Петров",
    	},
    	"fields": b24.Params{
    		"CurrentDate": b24.Params{
    			"TYPE": "DATE",
    			"FORMAT": b24.Params{
    				"format": "d.m.Y",
    			},
    			"TITLE": "Дата договора",
    		},
    	},
    	"stampsEnabled": 1,
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.document.add: %w", err)
    }

    // Метод заворачивает ответ в объект с ключом "document".
    raw, ok := b24.Unwrap(res.Result, "document")
    if !ok {
    	return fmt.Errorf("в ответе нет ключа document")
    }

    var item struct {
    	DownloadUrl string `json:"downloadUrl"`
    	Title       string `json:"title"`
    	Number      string `json:"number"`
    	ID          b24.ID `json:"id"`
    	CreateTime  string `json:"createTime"`
    	CreatedBy   int    `json:"createdBy"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(item.DownloadUrl, item.Title)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 53,
        "value": "SUPPLY_CONTRACT_2026_015",
        "values": {
            "DocumentNumber": "ДГ-2026-001",
            "CurrentDate": "2026-03-18T00:00:00+03:00",
            "ClientName": "ООО Ромашка",
            "ClientPhone": "+7 999 123-45-67",
            "Total": "125000",
            "Comment": "Оплата в течение 5 рабочих дней после подписания",
            "UserName": "Иван Петров"
        },
        "fields": {
            "CurrentDate": {
                "TYPE": "DATE",
                "FORMAT": {"format": "d.m.Y"},
                "TITLE": "Дата договора"
            }
        },
        "stampsEnabled": 1
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "document": {
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "publicUrl": null,
            "title": "SUPPLY_CONTRACT Template 1773843147554 ДГ-2026-001",
            "number": "ДГ-2026-001",
            "id": 51,
            "createTime": "2026-03-18T17:27:48+03:00",
            "createdBy": 503,
            "updateTime": "2026-03-18T17:27:48+03:00",
            "updatedBy": null,
            "stampsEnabled": true,
            "isTransformationError": false,
            "value": "SUPPLY_CONTRACT_2026_015",
            "values": {
                "productsTableVariant": "",
                "_creationMethod": "rest",
                "stampsEnabled": true,
                "DocumentNumber": "ДГ-2026-001",
                "CurrentDate": "2026-03-18T00:00:00+03:00",
                "ClientName": "ООО Ромашка",
                "ClientPhone": "+7 999 123-45-67",
                "Total": "125000",
                "Comment": "Оплата в течение 5 рабочих дней после подписания",
                "UserName": "Иван Петров"
            },
            "templateId": "53",
            "provider": "Bitrix\\DocumentGenerator\\DataProvider\\Rest",
            "pullTag": "TRANSFORMDOCUMENT51",
            "emailDiskFile": 5569,
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    },
    "time": {
        "start": 1773844068,
        "finish": 1773844068.572038,
        "duration": 0.572037935256958,
        "processing": 0,
        "date_start": "2026-03-18T17:27:48+03:00",
        "date_finish": "2026-03-18T17:27:48+03:00",
        "operating_reset_at": 1773844668,
        "operating": 0.9536302089691162
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../data-types.md) | Корневой элемент ответа [(подробное описание)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Объект result {#result}

#|
|| **Название**
`тип` | **Описание** ||
|| **document**
[`object`](../data-types.md) | Данные созданного документа [(подробное описание)](#document) ||
|#

#### Объект document {#document}

#|
|| **Название**
`тип` | **Описание** ||
|| **id**
[`string`](../data-types.md) | Идентификатор документа. В ответе [documentgenerator.document.add](./document-generator-document-add.md) приходит числом ||
|| **title**
[`string`](../data-types.md) | Название документа ||
|| **number**
[`string`](../data-types.md) | Номер документа ||
|| **templateId**
[`string`](../data-types.md) | Идентификатор шаблона ||
|| **provider**
[`string`](../data-types.md) | Класс провайдера данных ||
|| **value**
[`string`](../data-types.md) | Внешний идентификатор объекта, для которого создан документ ||
|| **values**
[`object`](../data-types.md) | Значения полей документа [(подробное описание)](#document-values) ||
|| **stampsEnabled**
[`boolean`](../data-types.md) | Признак включенных печатей и подписей ||
|| **downloadUrl**
[`string`](../data-types.md) | Ссылка на скачивание DOCX ||
|| **downloadUrlMachine**
[`string`](../data-types.md) | Ссылка на скачивание DOCX для приложения ||
|| **pdfUrl**
[`string`](../data-types.md) | Ссылка на скачивание PDF.

Поле приходит, только когда PDF уже сформирован. Конвертация выполняется асинхронно, поэтому сразу после создания или изменения документа поля обычно нет ||
|| **pdfUrlMachine**
[`string`](../data-types.md) | Ссылка на скачивание PDF для приложения. Приходит вместе с `pdfUrl` ||
|| **printUrl**
[`string`](../data-types.md) | Ссылка на просмотр или печать PDF. Приходит вместе с `pdfUrl` ||
|| **printUrlMachine**
[`string`](../data-types.md) | Ссылка на просмотр или печать PDF для приложения. Приходит вместе с `pdfUrl` ||
|| **imageUrl**
[`string`](../data-types.md) | Ссылка на скачивание изображения документа.

Поле приходит, только когда изображение уже сформировано ||
|| **imageUrlMachine**
[`string`](../data-types.md) | Ссылка на скачивание изображения для приложения. Приходит вместе с `imageUrl` ||
|| **publicUrl**
[`string`](../data-types.md) | Публичная ссылка на документ. Если ссылка не включена — `null`.

Включить ссылку можно методом [documentgenerator.document.enablepublicurl](./document-generator-document-enable-public-url.md) ||
|| **publicUrlView**
[`object`](../data-types.md) | Данные о просмотре публичной ссылки [(подробное описание)](#public-url-view).

Поле приходит, только если публичная ссылка включена ||
|| **isTransformationError**
[`boolean`](../data-types.md) | Признак ошибки конвертации документа в PDF и изображение ||
|| **transformationErrorCode**
[`string`](../data-types.md) | Код ошибки конвертации. Поле приходит, только если `isTransformationError` = `true` ||
|| **transformationErrorMessage**
[`string`](../data-types.md) | Текст ошибки конвертации. Поле приходит, только если `isTransformationError` = `true` ||
|| **transformationCancelReason**
[`string`](../data-types.md) | Причина отмены конвертации. Поле приходит, только если конвертация была отменена ||
|| **pullTag**
[`string`](../data-types.md) | Тег для подписки на обновление статуса конвертации ||
|| **emailDiskFile**
[`integer`](../data-types.md) | Идентификатор файла на Диске для отправки по почте: PDF-файла, если он сформирован, иначе DOCX-файла. Если файл не хранится на Диске — `0` ||
|| **createTime**
[`datetime`](../data-types.md) | Время создания документа ||
|| **createdBy**
[`string`](../data-types.md) | Идентификатор автора документа. В ответе [documentgenerator.document.add](./document-generator-document-add.md) приходит числом.

В ответе [documentgenerator.document.update](./document-generator-document-update.md) приходит `null`, а `createTime` содержит время изменения. Актуальные значения возвращает [documentgenerator.document.get](./document-generator-document-get.md) ||
|| **updateTime**
[`datetime`](../data-types.md) | Время последнего изменения документа ||
|| **updatedBy**
[`string`](../data-types.md) | Идентификатор пользователя, который последним изменил документ. Если документ не изменяли — `null`. В ответе [documentgenerator.document.update](./document-generator-document-update.md) приходит числом ||
|#

#### Объект values {#document-values}

#|
|| **Название**
`тип` | **Описание** ||
|| **_creationMethod**
[`string`](../data-types.md) | Способ создания документа ||
|| **stampsEnabled**
[`boolean`](../data-types.md) | Признак включенных печатей и подписей ||
|| **<код_поля>**
[`string`](../data-types.md) | Значение поля из шаблона по его коду ||
|#

#### Объект publicUrlView {#public-url-view}

#|
|| **Название**
`тип` | **Описание** ||
|| **time**
[`datetime`](../data-types.md) | Время последнего просмотра публичной ссылки. Если ссылку еще не открывали — `null` ||
|#

{% note info "" %}

Конвертация файла в PDF выполняется асинхронно. Поле `pdfUrl` приходит в ответе, только когда PDF уже сформирован, поэтому сразу после создания документа его обычно нет. Чтобы проверить результат конвертации, повторно вызовите [documentgenerator.document.get](./document-generator-document-get.md).

{% endnote %}

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Cannot create document on deleted template"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Не передан обязательный параметр `templateId` ||
|| `400` | `0` | Empty required parameter "value" | Не передан обязательный параметр `value` ||
|| `400` | `0` | Cannot create document on deleted template | Нельзя создать документ по удаленному шаблону ||
|| `400` | `0` | Шаблон не найден | Шаблона с указанным `templateId` не существует ||
|| `400` | `0` | Cannot create document | Не удалось создать документ ||
|| `400` | `0` | You do not have permissions to view documents | Нет права на просмотр документов ||
|| `400` | `0` | You do not have permissions to create document on this template | Нет права на создание документов по шаблону с указанным `templateId` ||
|| `400` | `0` | Maximum count of documents has been reached | Достигнут лимит документов на тарифе ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | Недостаточно прав на создание документа ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./document-generator-document-update.md)
- [{#T}](./document-generator-document-get.md)
- [{#T}](./document-generator-document-list.md)
- [{#T}](./document-generator-document-delete.md)
- [{#T}](./document-generator-document-enable-public-url.md)
- [{#T}](./document-generator-document-get-fields.md)
