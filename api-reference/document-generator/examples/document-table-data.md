# Как сгенерировать документ с табличными данными

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Кто может выполнять методы: чтобы пройти сценарий целиком, нужны права на изменение шаблонов генератора документов, на просмотр документов и на создание документов по шаблону
>
> - [documentgenerator.template.add](../templates/document-generator-template-add.md) и [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) — пользователь с правом на изменение шаблонов генератора документов
> - [documentgenerator.document.add](../document-generator-document-add.md) — пользователь с правом на просмотр документов и на создание документов по шаблону

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Табличные данные для плейсхолдеров шаблона передаются в метод [documentgenerator.document.add](../document-generator-document-add.md) как массив строк в `values`. В `fields` нужно описать провайдер таблицы, чтобы генератор обработал массив как повторяющиеся строки. В результате получится документ `.docx`, в котором строка таблицы с плейсхолдерами повторена для каждого элемента массива.

Сценарий состоит из трех шагов.

1. Загрузить шаблон `.docx` с таблицей методом [documentgenerator.template.add](../templates/document-generator-template-add.md) и получить идентификатор шаблона `template.id`
2. Получить коды полей шаблона методом [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md): ключи объекта `templateFields` станут ключами `values` и `fields` на третьем шаге
3. Создать документ методом [documentgenerator.document.add](../document-generator-document-add.md) со строками таблицы и получить ссылку на файл документа

## Когда использовать

- нужно заполнить одну таблицу строками одинаковой структуры
- каждая строка таблицы содержит один и тот же набор значений, например название, цену и изображение
- нужно вывести номер строки внутри таблицы

## Как подготовить шаблон {#template}

В шаблоне `.docx` создайте таблицу и заполните плейсхолдерами одну строку, например `{TableIndex}`, `{TableItemName}`, `{TableItemPrice}`. При создании документа генератор повторит эту строку для каждого элемента списка. Строки над ней, например заголовок таблицы, выводятся один раз.

Для изображения в строке вставьте в ячейку картинку-заглушку и укажите плейсхолдер `{TableItemImage}` в ее замещающем тексте. Подробнее о картинках-заглушках — в статье [{#T}](./document-images-seals.md).

## Что передавать в запросе {#request}

- обязательные параметры запроса — `templateId` и `value`: идентификатор шаблона и внешний идентификатор объекта, для которого создается документ. Идентификатор шаблона возвращают методы [documentgenerator.template.add](../templates/document-generator-template-add.md) и [documentgenerator.template.list](../templates/document-generator-template-list.md)
- в `fields['Table']['PROVIDER']` укажите `Bitrix\DocumentGenerator\DataProvider\ArrayDataProvider`, чтобы генератор обработал `values['Table']` как список строк таблицы
- в `fields['Table']['OPTIONS']` укажите:
  - `ITEM_NAME` — внутреннее имя элемента массива
  - `ITEM_PROVIDER` — `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`. Имя класса передается полностью, с пространством имен
- в `values['Table']` передайте список строк таблицы
- для плейсхолдеров таблицы, например `TableItemName` и `TableItemPrice`, передайте цепочку доступа к данным: `Table.Item.Name`, `Table.Item.Price`
- для изображений в таблице укажите `TYPE = IMAGE` в `fields`
- для номера строки используйте цепочку `Table.INDEX`, для общего числа строк — `Table.NUMBER`

## Что нужно до начала

- входящий вебхук или приложение со scope `documentgenerator` от пользователя с правами из блока в начале страницы. Вызовы методов в шагах одинаковы для обоих способов, отличается только инициализация SDK
- файл шаблона `.docx` с таблицей, подготовленный по разделу [Как подготовить шаблон](#template). В примерах это файл `specification.docx` с плейсхолдерами `{TableIndex}`, `{TableItemName}`, `{TableItemPrice}` и картинкой-заглушкой `{TableItemImage}`
- идентификатор нумератора, по которому шаблон будет присваивать номера документам. Его возвращает метод [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md). В примерах используется `numeratorId` = `1`
- код региона шаблона из ответа метода [documentgenerator.region.list](../region/document-generator-region-list.md). В примерах используется `ru`
- изображения товаров по публичным URL. В примерах это `https://myrestapp.example/upload/product-1.png` и `https://myrestapp.example/upload/product-2.png` — замените их своими адресами

В примерах cURL используется `templateId` = `203` — замените его идентификатором из ответа [шага 1](#template-add). В примерах SDK идентификатор передается между шагами в переменной.

Храните адрес вебхука и секретный ключ приложения в переменных окружения на сервере и не размещайте их в коде, который выполняется в браузере: по адресу вебхука любой может вызывать методы от имени пользователя.

{% include [Сноска о примерах](../../../_includes/examples.md) %}

### Инициализация SDK

Объекты `$b24`, `client` и `$b24Service` из этого раздела используются во всех шагах. Для входящего вебхука инициализируйте SDK так:

{% list tabs %}

- JS (TS)

    ```ts
    import { B24Hook } from '@bitrix24/b24jssdk'

    // B24_WEBHOOK_URL = 'https://your-domain.bitrix24.ru/rest/USER_ID/TOKEN/'
    const $b24 = B24Hook.fromWebhookUrl(process.env.B24_WEBHOOK_URL as string)
    ```

- Python

    ```python
    import os

    from b24pysdk import BitrixWebhook, Client

    token = BitrixWebhook(
        domain="your-domain.bitrix24.ru",
        # B24_WEBHOOK_TOKEN = 'USER_ID/TOKEN'
        webhook_token=os.environ["B24_WEBHOOK_TOKEN"],
    )
    client = Client(token)
    ```

- PHP

    ```php
    // composer require bitrix24/b24phpsdk:"^3.0"
    require_once 'vendor/autoload.php';

    use Bitrix24\SDK\Services\ServiceBuilderFactory;
    use Symfony\Component\EventDispatcher\EventDispatcher;
    use Psr\Log\NullLogger;

    // B24_WEBHOOK_URL = 'https://your-domain.bitrix24.ru/rest/USER_ID/TOKEN/'
    $b24Service = (new ServiceBuilderFactory(new EventDispatcher(), new NullLogger()))
        ->initFromWebhook(getenv('B24_WEBHOOK_URL'));
    ```

{% endlist %}

Если код работает в приложении, инициализируйте SDK по токену приложения: на странице приложения в iframe Битрикс24 — через `initializeB24Frame()`, на сервере — по токену из запроса Битрикс24, например из обработчика события [ONAPPINSTALL](../../common/events/on-app-install.md).

{% list tabs %}

- JS (TS)

    ```ts
    // страница приложения в iframe Битрикс24
    import { initializeB24Frame } from '@bitrix24/b24jssdk'

    const $b24 = await initializeB24Frame()
    ```

- Python

    ```python
    # pip install b24pysdk flask
    import os

    from flask import request
    from b24pysdk import BitrixApp, BitrixToken, Client

    APP = BitrixApp(
        client_id=os.environ["B24_CLIENT_ID"],
        client_secret=os.environ["B24_CLIENT_SECRET"],
    )

    # внутри обработчика Flask: Битрикс24 передает токен полями формы auth[domain], auth[access_token] и другими
    auth = {k[5:-1]: v for k, v in request.form.items() if k.startswith("auth[")}
    token = BitrixToken(
        domain=auth["domain"],
        auth_token=auth["access_token"],
        refresh_token=auth.get("refresh_token", ""),
        bitrix_app=APP,
    )
    client = Client(token)
    ```

- PHP

    ```php
    // composer require bitrix24/b24phpsdk:"^3.0"
    require_once 'vendor/autoload.php';

    use Bitrix24\SDK\Core\Credentials\ApplicationProfile;
    use Bitrix24\SDK\Core\Credentials\AuthToken;
    use Bitrix24\SDK\Core\Credentials\DefaultOAuthServerUrl;
    use Bitrix24\SDK\Services\ServiceBuilderFactory;
    use Psr\Log\NullLogger;
    use Symfony\Component\EventDispatcher\EventDispatcher;
    use Symfony\Component\HttpFoundation\Request;

    // обработчик запроса Битрикс24: токен приходит полями auth[domain], auth[access_token] и другими
    $request = Request::createFromGlobals();
    $appProfile = ApplicationProfile::initFromArray([
        'BITRIX24_PHP_SDK_APPLICATION_CLIENT_ID' => getenv('B24_CLIENT_ID'),
        'BITRIX24_PHP_SDK_APPLICATION_CLIENT_SECRET' => getenv('B24_CLIENT_SECRET'),
        'BITRIX24_PHP_SDK_APPLICATION_SCOPE' => 'documentgenerator',
    ]);
    $authToken = AuthToken::initFromEventRequest($request);
    $domain = (string)$request->request->all('auth')['domain'];

    $b24Service = (new ServiceBuilderFactory(new EventDispatcher(), new NullLogger()))
        ->init($appProfile, $authToken, $domain, DefaultOAuthServerUrl::default());
    ```

{% endlist %}

## 1. Загрузим шаблон {#template-add}

Используем метод [documentgenerator.template.add](../templates/document-generator-template-add.md). В `fields` передайте:

- `name` — название шаблона, в примере `Спецификация товаров`
- `file` — массив из имени файла и содержимого файла `.docx` в Base64. Другие способы передать файл описаны на странице метода
- `numeratorId` — идентификатор нумератора, в примере `1`
- `region` — код региона шаблона, в примере `ru`

Шаг выполняется один раз для шаблона: повторный вызов создаст еще один шаблон. Если шаблон уже загружен, пропустите шаг и возьмите его `id` из ответа метода [documentgenerator.template.list](../templates/document-generator-template-list.md).

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Спецификация товаров","file":["specification.docx","base64_encoded_content_here"],"numeratorId":1,"region":"ru"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Спецификация товаров","file":["specification.docx","base64_encoded_content_here"],"numeratorId":1,"region":"ru"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.template.add
    ```

- JS (TS)

    ```ts
    // Фрагменты всех шагов — один ES-модуль: top-level await работает с type="module" или в сборщике
    // $b24 — экземпляр SDK из раздела «Инициализация SDK»
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, B24Hook } from '@bitrix24/b24jssdk'

    declare const $b24: B24Hook | B24Frame

    type TemplateAddResult = {
      template: {
        id: string
        name: string
      }
    }

    // содержимое файла .docx в Base64: в Node.js — readFileSync('specification.docx').toString('base64'),
    // в браузере — из выбранного пользователем файла через FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Спецификация товаров',
          file: ['specification.docx', fileContent],
          numeratorId: 1,
          region: 'ru',
        },
      },
      requestId: Text.getUuidRfc4122()
    })

    if (!templateResponse.isSuccess) {
      throw new Error(templateResponse.getErrorMessages().join('; '))
    }

    // метод возвращает идентификатор строкой
    const templateId = Number(templateResponse.getData()!.result.template.id)
    ```

- Python

    ```python
    import base64
    from pathlib import Path

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client — экземпляр SDK из раздела «Инициализация SDK»
    file_content = base64.b64encode(Path("specification.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Спецификация товаров",
                "file": ["specification.docx", file_content],
                "numeratorId": 1,
                "region": "ru",
            },
        ).response.result["template"]
    except BitrixAPIError as error:
        # без шаблона следующие шаги не выполнить, поэтому прерываем сценарий
        raise SystemExit(f"Ошибка Bitrix API: {error.error_description}")
    except BitrixSDKException as error:
        raise SystemExit(f"Ошибка Bitrix SDK: {error.message}")

    # метод возвращает идентификатор строкой
    template_id = int(template["id"])
    ```

- PHP

    ```php
    // $b24Service — экземпляр SDK из раздела «Инициализация SDK»
    $templateResponse = $b24Service->core->call(
        'documentgenerator.template.add',
        [
            'fields' => [
                'name' => 'Спецификация товаров',
                'file' => ['specification.docx', base64_encode(file_get_contents('specification.docx'))],
                'numeratorId' => 1,
                'region' => 'ru',
            ],
        ]
    );

    // метод возвращает идентификатор строкой
    $templateId = (int)$templateResponse->getResponseData()->getResult()['template']['id'];
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Спецификация товаров",
            "file": ["specification.docx", std::env::var("B24_FILE_BASE64")?],
            "numeratorId": 1,
            "region": "ru"
        }
    });
    let result: Value = client.call_json("documentgenerator.template.add", &params).await?;
    ```

{% endlist %}

Из ответа сохраните `template.id` — это `templateId` для шагов 2 и 3. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.template.add](../templates/document-generator-template-add.md).

HTTP-статус: **200**

```json
{
    "result": {
        "template": {
            "id": "203",
            "name": "Спецификация товаров",
            "region": "ru",
            "active": "Y",
            "moduleId": "rest",
            "numeratorId": "1",
            "withStamps": "N",
            "isDeleted": "N"
        }
    }
}
```

## 2. Получим поля шаблона {#template-fields}

Используем метод [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) с параметром:

- `id` — идентификатор шаблона из ответа [шага 1](#template-add)

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":203}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.getfields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":203,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.template.getfields
    ```

- JS (TS)

    ```ts
    // продолжение модуля из шага 1: $b24, Text и templateId уже объявлены
    type TemplateFieldsResult = {
      templateFields: Record<string, { value: string, default: string, title?: string }>
    }

    const fieldsResponse = await $b24.actions.v2.call.make<TemplateFieldsResult>({
      method: 'documentgenerator.template.getfields',
      params: { id: templateId },
      requestId: Text.getUuidRfc4122()
    })

    if (!fieldsResponse.isSuccess) {
      throw new Error(fieldsResponse.getErrorMessages().join('; '))
    }

    // ключи templateFields — коды плейсхолдеров шаблона
    console.info('Коды полей:', Object.keys(fieldsResponse.getData()!.result.templateFields))
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # template_id — идентификатор шаблона из шага 1
    try:
        template_fields = client.documentgenerator.template.getfields(
            bitrix_id=template_id,
        ).response.result["templateFields"]
    except BitrixAPIError as error:
        # без кодов полей нельзя собрать values для шага 3, поэтому прерываем сценарий
        raise SystemExit(f"Ошибка Bitrix API: {error.error_description}")
    except BitrixSDKException as error:
        raise SystemExit(f"Ошибка Bitrix SDK: {error.message}")

    # ключи templateFields — коды плейсхолдеров шаблона
    print("Коды полей:", list(template_fields))
    ```

- PHP

    ```php
    // $templateId — идентификатор шаблона из шага 1
    $fieldsResponse = $b24Service->core->call(
        'documentgenerator.template.getfields',
        ['id' => $templateId]
    );

    // ключи templateFields — коды плейсхолдеров шаблона
    $templateFields = $fieldsResponse->getResponseData()->getResult()['templateFields'];
    print_r(array_keys($templateFields));
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 203});
    let result: Value = client.call_json("documentgenerator.template.getfields", &params).await?;
    ```

{% endlist %}

Метод возвращает коды всех плейсхолдеров из файла шаблона, в том числе из замещающего текста картинок-заглушек, и служебное поле `DocumentTitle` с названием будущего документа. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md).

HTTP-статус: **200**

```json
{
    "result": {
        "templateFields": {
            "TableItemImage": {
                "value": "",
                "default": ""
            },
            "TableIndex": {
                "value": "",
                "default": ""
            },
            "TableItemName": {
                "value": "",
                "default": ""
            },
            "TableItemPrice": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Название документа",
                "value": "Спецификация товаров А017//12/2026",
                "required": "Y",
                "default": "Спецификация товаров А017//12/2026"
            }
        }
    }
}
```

Что взять из ответа:

- `TableIndex`, `TableItemName`, `TableItemPrice` и `TableItemImage` — коды полей строки таблицы. Передайте их ключами в `values` с цепочками доступа, а для `TableItemImage` укажите в `fields` тип `IMAGE`
- `DocumentTitle` — название документа: название шаблона и номер. Передавать его в `values` не нужно

Поля `Table` в ответе нет: это контейнер списка строк, плейсхолдера для него в шаблоне нет. Код `Table` вы задаете сами на шаге 3 — в `values` и `fields`, и он должен совпадать с первой частью цепочек `Table.Item.Name`.

## 3. Создадим документ

Используем метод [documentgenerator.document.add](../document-generator-document-add.md). В `templateId` передайте идентификатор шаблона из [шага 1](#template-add), в `values` — строки таблицы и цепочки доступа для кодов полей из [шага 2](#template-fields). Остальные параметры описаны в разделе [Что передавать в запросе](#request).

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"Table":[{"Name":"Кофемашина","Price":"24 990 ₽","Image":"https://myrestapp.example/upload/product-1.png"},{"Name":"Кофемолка","Price":"6 490 ₽","Image":"https://myrestapp.example/upload/product-2.png"}],"TableItemName":"Table.Item.Name","TableItemImage":"Table.Item.Image","TableItemPrice":"Table.Item.Price","TableIndex":"Table.INDEX"},"fields":{"Table":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Item","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"TableItemImage":{"TYPE":"IMAGE"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"Table":[{"Name":"Кофемашина","Price":"24 990 ₽","Image":"https://myrestapp.example/upload/product-1.png"},{"Name":"Кофемолка","Price":"6 490 ₽","Image":"https://myrestapp.example/upload/product-2.png"}],"TableItemName":"Table.Item.Name","TableItemImage":"Table.Item.Image","TableItemPrice":"Table.Item.Price","TableIndex":"Table.INDEX"},"fields":{"Table":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Item","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"TableItemImage":{"TYPE":"IMAGE"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
    ```

- JS (TS)

    ```ts
    // продолжение модуля из шагов 1 и 2: $b24, Text и templateId уже объявлены
    type DocumentAddResult = {
      document: {
        id: number
        downloadUrl: string
      }
    }

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'ORDER_1024',
        values: {
          // строки таблицы: по одному объекту на строку
          Table: [
            {
              Name: 'Кофемашина',
              Price: '24 990 ₽',
              Image: 'https://myrestapp.example/upload/product-1.png',
            },
            {
              Name: 'Кофемолка',
              Price: '6 490 ₽',
              Image: 'https://myrestapp.example/upload/product-2.png',
            },
          ],
          TableItemName: 'Table.Item.Name',
          TableItemImage: 'Table.Item.Image',
          TableItemPrice: 'Table.Item.Price',
          TableIndex: 'Table.INDEX',
        },
        fields: {
          Table: {
            PROVIDER: 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider',
            OPTIONS: {
              ITEM_NAME: 'Item',
              ITEM_PROVIDER: 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider',
            },
          },
          TableItemImage: { TYPE: 'IMAGE' },
        },
      },
      requestId: Text.getUuidRfc4122()
    })

    if (!response.isSuccess) {
      console.error(response.getErrorMessages().join('; '))
    } else {
      console.info('Создан документ:', response.getData()!.result.document.id)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client — экземпляр SDK из раздела «Инициализация SDK», template_id — из шага 1
    try:
        bitrix_response = client.documentgenerator.document.add(
            template_id=template_id,
            value="ORDER_1024",
            values={
                # строки таблицы: по одному словарю на строку
                "Table": [
                    {
                        "Name": "Кофемашина",
                        "Price": "24 990 ₽",
                        "Image": "https://myrestapp.example/upload/product-1.png",
                    },
                    {
                        "Name": "Кофемолка",
                        "Price": "6 490 ₽",
                        "Image": "https://myrestapp.example/upload/product-2.png",
                    },
                ],
                "TableItemName": "Table.Item.Name",
                "TableItemImage": "Table.Item.Image",
                "TableItemPrice": "Table.Item.Price",
                "TableIndex": "Table.INDEX",
            },
            fields={
                "Table": {
                    "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                    "OPTIONS": {
                        "ITEM_NAME": "Item",
                        "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider",
                    },
                },
                "TableItemImage": {"TYPE": "IMAGE"},
            },
        ).response
        print(bitrix_response.result)
    except BitrixAPIError as error:
        print(f"Ошибка Bitrix API: {error.error_description}")
    except BitrixSDKException as error:
        print(f"Ошибка Bitrix SDK: {error.message}")
    ```

- PHP

    ```php
    // $b24Service — экземпляр SDK из раздела «Инициализация SDK», $templateId — из шага 1
    try {
        $response = $b24Service->core->call(
            'documentgenerator.document.add',
            [
                'templateId' => $templateId,
                'value' => 'ORDER_1024',
                'values' => [
                    // строки таблицы: по одному массиву на строку
                    'Table' => [
                        [
                            'Name' => 'Кофемашина',
                            'Price' => '24 990 ₽',
                            'Image' => 'https://myrestapp.example/upload/product-1.png',
                        ],
                        [
                            'Name' => 'Кофемолка',
                            'Price' => '6 490 ₽',
                            'Image' => 'https://myrestapp.example/upload/product-2.png',
                        ],
                    ],
                    'TableItemName' => 'Table.Item.Name',
                    'TableItemImage' => 'Table.Item.Image',
                    'TableItemPrice' => 'Table.Item.Price',
                    'TableIndex' => 'Table.INDEX',
                ],
                'fields' => [
                    'Table' => [
                        'PROVIDER' => 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider',
                        'OPTIONS' => [
                            'ITEM_NAME' => 'Item',
                            'ITEM_PROVIDER' => 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider',
                        ],
                    ],
                    'TableItemImage' => ['TYPE' => 'IMAGE'],
                ],
            ]
        );

        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 203,
        "value": "ORDER_1024",
        "values": {
            "Table": [
                {
                    "Name": "Кофемашина",
                    "Price": "24 990 ₽",
                    "Image": "https://myrestapp.example/upload/product-1.png"
                },
                {
                    "Name": "Кофемолка",
                    "Price": "6 490 ₽",
                    "Image": "https://myrestapp.example/upload/product-2.png"
                }
            ],
            "TableItemName": "Table.Item.Name",
            "TableItemImage": "Table.Item.Image",
            "TableItemPrice": "Table.Item.Price",
            "TableIndex": "Table.INDEX"
        },
        "fields": {
            "Table": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Item",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "TableItemImage": {"TYPE": "IMAGE"}
        }
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

### Как это работает

В примере используется шаблон из [шага 1](#template-add): таблица с полями `{TableIndex}`, `{TableItemName}`, `{TableItemPrice}` и картинкой-заглушкой `{TableItemImage}`.

1. Поле `Table` — контейнер списка строк, плейсхолдера для него в шаблоне нет. Код `Table` задается в `values` и `fields`, чтобы передать массив значений для таблицы
2. По `ITEM_NAME = Item` провайдер читает каждый элемент строки как объект `Item`
3. По `ITEM_PROVIDER = HashDataProvider` элементы читаются как плоский ассоциативный массив
4. Поля вида `TableItem...` ссылаются на значения через цепочку `Table.Item.<Ключ>`, где `<Ключ>` — ключ внутреннего ассоциативного массива, например `Name`, `Price` или `Image`

`Table.INDEX` возвращает номер текущей строки, начиная с `1`. `Table.NUMBER` возвращает количество элементов в `values['Table']`: для примера выше — `2`.

Если указать в качестве значения поля обычную строку, то она вставится в таблицу как есть во все строки.

### Что вернется

Метод возвращает данные созданного документа. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.document.add](../document-generator-document-add.md).

HTTP-статус: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Спецификация товаров А017//12/2026",
            "templateId": "203",
            "value": "ORDER_1024",
            "isTransformationError": false,
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    }
}
```

Ответ не содержит развернутых строк таблицы: он подтверждает только создание документа. Результат подстановки проверяйте в самом файле.

Что взять из ответа:

- `id` — идентификатор документа для дальнейших вызовов
- `downloadUrl` — ссылка на скачивание DOCX для пользователя, `downloadUrlMachine` — та же ссылка для приложения

## Проверим результат

1. Скачайте файл по ссылке из ответа: из вебхука или серверного кода — по `downloadUrlMachine`, в браузере пользователя Битрикс24 — по `downloadUrl`
2. Убедитесь, что таблица содержит столько строк, сколько элементов передано в `values['Table']`
3. Проверьте нумерацию строк, если в шаблоне используется плейсхолдер с `Table.INDEX`

## Если метод вернул ошибку

HTTP-статус: **400**

```json
{
    "error": "100",
    "error_description": "The value of an argument 'itemProvider' has an invalid type"
}
```

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Не передан обязательный параметр `templateId` ||
|| `400` | `0` | Empty required parameter "value" | Не передан обязательный параметр `value` ||
|| `400` | `0` | Шаблон не найден | Шаблона с указанным `templateId` не существует ||
|| `400` | `0` | Cannot create document on deleted template | Шаблон помечен как удаленный, создайте документ по другому шаблону ||
|| `400` | `100` | The value of an argument 'itemProvider' has an invalid type | В `ITEM_PROVIDER` передано неверное имя класса, например без пространства имен. Укажите `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`. Документ при этой ошибке не создается ||
|| `400` | `0` | You do not have permissions to modify templates | Шаги 1 и 2: у пользователя нет права на изменение шаблонов генератора документов ||
|| `400` | `0` | You do not have permissions to view documents | Шаг 3: у пользователя нет права на просмотр документов ||
|| `400` | `0` | You do not have permissions to create document on this template | Шаг 3: у пользователя нет права на создание документов по этому шаблону ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | Не найден активный вебхук с указанными идентификатором пользователя и кодом. Проверьте адрес вебхука ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | У вебхука или приложения нет scope `documentgenerator`. Добавьте его в настройках вебхука или приложения ||
|| `401` | `invalid_token` | Unable to get application by token | Передан неверный токен приложения в параметре `auth` ||
|| `401` | `expired_token` | The access token provided has expired | Истек срок действия токена приложения. Обновите токен и повторите вызов ||
|#

Ошибки со статусом `401` может вернуть любой шаг. После исправления повторите шаг, на котором возникла ошибка: при ошибке шаблон и документ не создаются. Если шаблон уже загружен на шаге 1, не загружайте его повторно — продолжайте со шага 2 с тем же `templateId`.

В таблице одна строка вместо нескольких — в `fields['Table']['PROVIDER']` не указан `ArrayDataProvider`, поэтому массив обработан как обычное значение.

В ячейках выводятся строки вида `Table.Item.Name` — цепочка доступа не совпала с `ITEM_NAME` или коды полей не совпали с плейсхолдерами шаблона.

Полный список ошибок — в разделе «Обработка ошибок» на странице метода [documentgenerator.document.add](../document-generator-document-add.md).

## Продолжите изучение

- [{#T}](./document-text-data.md)
- [{#T}](./document-date-name.md)
- [{#T}](./document-table-complex.md)
- [{#T}](./document-images-seals.md)
- [{#T}](./index.md)
