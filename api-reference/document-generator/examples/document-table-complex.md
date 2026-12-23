# Как сгенерировать документ со сложными таблицами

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

В REST генератора документов можно заполнять плейсхолдеры шаблона вложенными списками: внешний список задает повторяющийся блок, а внутренние списки передаются в `values` отдельными полями, и каждый элемент внешнего списка ссылается на свой внутренний список через плейсхолдеры. Для создания документа используется метод [documentgenerator.document.add](../document-generator-document-add.md). В результате получится документ `.docx`, в котором повторяющийся блок `Events` выведен для каждого мероприятия, а внутри каждого блока — своя таблица спикеров.

Сценарий состоит из трех шагов.

1. Загрузить шаблон `.docx` с повторяющимся блоком и таблицей внутри него методом [documentgenerator.template.add](../templates/document-generator-template-add.md) и получить идентификатор шаблона `template.id`
2. Получить коды полей шаблона методом [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md): ключи объекта `templateFields` — коды плейсхолдеров из файла шаблона. Плейсхолдеров внутренних списков в файле нет, их коды задаются в запросе на третьем шаге
3. Создать документ методом [documentgenerator.document.add](../document-generator-document-add.md) с внешним и внутренними списками и получить ссылку на файл документа

## Когда использовать

- нужно вставить несколько таблиц одинаковой структуры, но с разным числом строк
- нужно построить таблицу внутри повторяющегося блока

В таких сценариях внешний список задает структуру, а внутренние списки передаются отдельными полями и связываются через цепочки вида `Events.Event.Title` и `Event1Speakers.Speaker.Name`.

## Как подготовить шаблон {#template}

Повторяющийся блок в шаблоне `.docx` ограничивается маркерами `{Events.BLOCK_START}` и `{Events.BLOCK_END}`, где `Events` — код внешнего списка. Каждый маркер записывается отдельным абзацем, между маркерами может быть не больше 20 абзацев и таблиц. Генератор повторит все абзацы и таблицы между маркерами для каждого элемента внешнего списка.

Пример содержимого шаблона:

```text
{Title}
{Description}

{Events.BLOCK_START}
{EventsEventTitle}
{EventsEventDescription}
| {EventsEventSpeakerName} | {EventsEventSpeakerCompany} | {EventsEventSpeakerPosition} |
{Events.BLOCK_END}
```

Строка `| ... |` — строка таблицы спикеров внутри блока. Для каждого мероприятия генератор подставит в нее плейсхолдеры внутреннего списка, например `{Event1SpeakersSpeakerName}`, а затем повторит строку для каждого спикера.

## Что передавать в запросе {#request}

- обязательные параметры запроса — `templateId` и `value`: идентификатор шаблона и внешний идентификатор объекта, для которого создается документ. Идентификатор шаблона возвращают методы [documentgenerator.template.add](../templates/document-generator-template-add.md) и [documentgenerator.template.list](../templates/document-generator-template-list.md)
- в `values` передайте внешний список, например `Events`
- в элементах внешнего списка передайте плейсхолдеры для связанных внутренних списков, например `{Event1SpeakersSpeakerName}`
- для полей внешнего списка передайте цепочки доступа вида `Events.Event.Title`
- для каждого внутреннего списка передайте отдельный массив в `values`, например `Event1Speakers`
- для полей внутренних списков передайте цепочки доступа вида `Event1Speakers.Speaker.Name`
- в `fields` опишите внешний и внутренние списки через `ArrayDataProvider`
- в `OPTIONS` каждого списка укажите `ITEM_NAME` и `ITEM_PROVIDER` = `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`
- в `fields` объявите плейсхолдеры полей внутренних списков, например `Event1SpeakersSpeakerName`. Их нет в файле шаблона, поэтому без объявления генератор не подставит значения. Достаточно передать для каждого поля объект с названием `TITLE`

## Что нужно до начала

- входящий вебхук или приложение со scope `documentgenerator` от пользователя с правами из блока в начале страницы. Вызовы методов в шагах одинаковы для обоих способов, отличается только инициализация SDK
- файл шаблона `.docx` с повторяющимся блоком `Events`, подготовленный по разделу [Как подготовить шаблон](#template). В примерах это файл `program.docx`
- идентификатор нумератора, по которому шаблон будет присваивать номера документам. Его возвращает метод [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md). В примерах используется `numeratorId` = `1`
- код региона шаблона из ответа метода [documentgenerator.region.list](../region/document-generator-region-list.md). В примерах используется `ru`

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

- `name` — название шаблона, в примере `Программа конференции`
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
      -d '{"fields":{"name":"Программа конференции","file":["program.docx","base64_encoded_content_here"],"numeratorId":1,"region":"ru"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Программа конференции","file":["program.docx","base64_encoded_content_here"],"numeratorId":1,"region":"ru"},"auth":"**put_access_token_here**"}' \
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

    // содержимое файла .docx в Base64: в Node.js — readFileSync('program.docx').toString('base64'),
    // в браузере — из выбранного пользователем файла через FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Программа конференции',
          file: ['program.docx', fileContent],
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
    file_content = base64.b64encode(Path("program.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Программа конференции",
                "file": ["program.docx", file_content],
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
                'name' => 'Программа конференции',
                'file' => ['program.docx', base64_encode(file_get_contents('program.docx'))],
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
            "name": "Программа конференции",
            "file": ["program.docx", std::env::var("B24_FILE_BASE64")?],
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
            "name": "Программа конференции",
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

Метод возвращает коды всех плейсхолдеров из файла шаблона, в том числе из повторяющегося блока и таблицы внутри него, и служебное поле `DocumentTitle` с названием будущего документа. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md).

HTTP-статус: **200**

```json
{
    "result": {
        "templateFields": {
            "Title": {
                "value": "",
                "default": ""
            },
            "Description": {
                "value": "",
                "default": ""
            },
            "EventsEventTitle": {
                "value": "",
                "default": ""
            },
            "EventsEventDescription": {
                "value": "",
                "default": ""
            },
            "EventsEventSpeakerName": {
                "value": "",
                "default": ""
            },
            "EventsEventSpeakerCompany": {
                "value": "",
                "default": ""
            },
            "EventsEventSpeakerPosition": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Название документа",
                "value": "Программа конференции А017//12/2026",
                "required": "Y",
                "default": "Программа конференции А017//12/2026"
            }
        }
    }
}
```

Что взять из ответа:

- `Title` и `Description` — коды полей вне блока. Передайте их ключами в `values` с текстовыми значениями
- `EventsEventTitle`, `EventsEventDescription`, `EventsEventSpeakerName`, `EventsEventSpeakerCompany` и `EventsEventSpeakerPosition` — коды полей внутри блока `Events`. Передайте их ключами в `values` с цепочками доступа вида `Events.Event.Title`
- `DocumentTitle` — название документа: название шаблона и номер. Передавать его в `values` не нужно

В ответе нет полей `Events`, `Event1Speakers`, `Event2Speakers` и плейсхолдеров вида `Event1SpeakersSpeakerName`: маркеры блока не считаются полями, а списки и плейсхолдеры внутренних таблиц вы задаете сами на шаге 3 — в `values` и `fields`.

## 3. Создадим документ

Используем метод [documentgenerator.document.add](../document-generator-document-add.md). В `templateId` передайте идентификатор шаблона из [шага 1](#template-add), в `values` — списки и цепочки доступа для кодов полей из [шага 2](#template-fields). Остальные параметры описаны в разделе [Что передавать в запросе](#request).

В примере создается документ с блоком мероприятий, внутри каждого мероприятия — своя таблица спикеров.

Коды для каждого мероприятия строятся по его порядковому номеру `N`, начиная с `1`:

- в элементе `Events` — плейсхолдеры `{EventNSpeakersSpeakerName}`, `{EventNSpeakersSpeakerCompany}`, `{EventNSpeakersSpeakerPosition}`
- в `values` — список спикеров `EventNSpeakers` и цепочки доступа `EventNSpeakersSpeakerName` = `EventNSpeakers.Speaker.Name` и так же для `Company` и `Position`
- в `fields` — описание списка `EventNSpeakers` и объявления `EventNSpeakersSpeakerName`, `EventNSpeakersSpeakerCompany`, `EventNSpeakersSpeakerPosition`

Например, для второго мероприятия `N` = `2`: список `Event2Speakers`, плейсхолдер `{Event2SpeakersSpeakerName}`. В примерах на JS, Python и PHP `values` и `fields` собираются циклом из массива мероприятий, поэтому число мероприятий и спикеров может быть любым. Примеры cURL показывают итоговый запрос для двух мероприятий.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"EVENTS_2026","values":{"Title":"Программа конференции Цифровой офис","Description":"<b>Расписание докладов и спикеров</b>","Events":[{"Title":"Автоматизация продаж","Description":"Как настроить роботов и триггеры в воронке","SpeakerName":"{Event1SpeakersSpeakerName}","SpeakerCompany":"{Event1SpeakersSpeakerCompany}","SpeakerPosition":"{Event1SpeakersSpeakerPosition}"},{"Title":"Работа с документами","Description":"Как создавать договоры и счета по шаблонам","SpeakerName":"{Event2SpeakersSpeakerName}","SpeakerCompany":"{Event2SpeakersSpeakerCompany}","SpeakerPosition":"{Event2SpeakersSpeakerPosition}"}],"EventsEventTitle":"Events.Event.Title","EventsEventDescription":"Events.Event.Description","EventsEventSpeakerName":"Events.Event.SpeakerName","EventsEventSpeakerCompany":"Events.Event.SpeakerCompany","EventsEventSpeakerPosition":"Events.Event.SpeakerPosition","Event1Speakers":[{"Name":"Иван Петров","Company":"ООО Альфа-Софт","Position":"Ведущий разработчик"},{"Name":"Анна Смирнова","Company":"ООО Альфа-Софт","Position":"Менеджер продукта"}],"Event1SpeakersSpeakerName":"Event1Speakers.Speaker.Name","Event1SpeakersSpeakerCompany":"Event1Speakers.Speaker.Company","Event1SpeakersSpeakerPosition":"Event1Speakers.Speaker.Position","Event2Speakers":[{"Name":"Сергей Иванов","Company":"АО Вектор","Position":"Руководитель отдела"}],"Event2SpeakersSpeakerName":"Event2Speakers.Speaker.Name","Event2SpeakersSpeakerCompany":"Event2Speakers.Speaker.Company","Event2SpeakersSpeakerPosition":"Event2Speakers.Speaker.Position"},"fields":{"Events":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Event","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event2Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1SpeakersSpeakerName":{"TITLE":"Имя спикера"},"Event1SpeakersSpeakerCompany":{"TITLE":"Компания спикера"},"Event1SpeakersSpeakerPosition":{"TITLE":"Должность спикера"},"Event2SpeakersSpeakerName":{"TITLE":"Имя спикера"},"Event2SpeakersSpeakerCompany":{"TITLE":"Компания спикера"},"Event2SpeakersSpeakerPosition":{"TITLE":"Должность спикера"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"EVENTS_2026","values":{"Title":"Программа конференции Цифровой офис","Description":"<b>Расписание докладов и спикеров</b>","Events":[{"Title":"Автоматизация продаж","Description":"Как настроить роботов и триггеры в воронке","SpeakerName":"{Event1SpeakersSpeakerName}","SpeakerCompany":"{Event1SpeakersSpeakerCompany}","SpeakerPosition":"{Event1SpeakersSpeakerPosition}"},{"Title":"Работа с документами","Description":"Как создавать договоры и счета по шаблонам","SpeakerName":"{Event2SpeakersSpeakerName}","SpeakerCompany":"{Event2SpeakersSpeakerCompany}","SpeakerPosition":"{Event2SpeakersSpeakerPosition}"}],"EventsEventTitle":"Events.Event.Title","EventsEventDescription":"Events.Event.Description","EventsEventSpeakerName":"Events.Event.SpeakerName","EventsEventSpeakerCompany":"Events.Event.SpeakerCompany","EventsEventSpeakerPosition":"Events.Event.SpeakerPosition","Event1Speakers":[{"Name":"Иван Петров","Company":"ООО Альфа-Софт","Position":"Ведущий разработчик"},{"Name":"Анна Смирнова","Company":"ООО Альфа-Софт","Position":"Менеджер продукта"}],"Event1SpeakersSpeakerName":"Event1Speakers.Speaker.Name","Event1SpeakersSpeakerCompany":"Event1Speakers.Speaker.Company","Event1SpeakersSpeakerPosition":"Event1Speakers.Speaker.Position","Event2Speakers":[{"Name":"Сергей Иванов","Company":"АО Вектор","Position":"Руководитель отдела"}],"Event2SpeakersSpeakerName":"Event2Speakers.Speaker.Name","Event2SpeakersSpeakerCompany":"Event2Speakers.Speaker.Company","Event2SpeakersSpeakerPosition":"Event2Speakers.Speaker.Position"},"fields":{"Events":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Event","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event2Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1SpeakersSpeakerName":{"TITLE":"Имя спикера"},"Event1SpeakersSpeakerCompany":{"TITLE":"Компания спикера"},"Event1SpeakersSpeakerPosition":{"TITLE":"Должность спикера"},"Event2SpeakersSpeakerName":{"TITLE":"Имя спикера"},"Event2SpeakersSpeakerCompany":{"TITLE":"Компания спикера"},"Event2SpeakersSpeakerPosition":{"TITLE":"Должность спикера"}},"auth":"**put_access_token_here**"}' \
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

    const arrayProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider'
    const hashProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider'

    type Speaker = { Name: string, Company: string, Position: string }

    // исходные данные: мероприятия и их спикеры, количество может быть любым
    const events: { Title: string, Description: string, speakers: Speaker[] }[] = [
      {
        Title: 'Автоматизация продаж',
        Description: 'Как настроить роботов и триггеры в воронке',
        speakers: [
          { Name: 'Иван Петров', Company: 'ООО Альфа-Софт', Position: 'Ведущий разработчик' },
          { Name: 'Анна Смирнова', Company: 'ООО Альфа-Софт', Position: 'Менеджер продукта' },
        ],
      },
      {
        Title: 'Работа с документами',
        Description: 'Как создавать договоры и счета по шаблонам',
        speakers: [
          { Name: 'Сергей Иванов', Company: 'АО Вектор', Position: 'Руководитель отдела' },
        ],
      },
    ]

    const speakerFields = { Name: 'Имя спикера', Company: 'Компания спикера', Position: 'Должность спикера' }

    // внешний список: каждый элемент несет плейсхолдеры своей таблицы спикеров
    const eventItems: Record<string, string>[] = []

    const values: Record<string, unknown> = {
      Title: 'Программа конференции Цифровой офис',
      Description: '<b>Расписание докладов и спикеров</b>',
      Events: eventItems,
      EventsEventTitle: 'Events.Event.Title',
      EventsEventDescription: 'Events.Event.Description',
      EventsEventSpeakerName: 'Events.Event.SpeakerName',
      EventsEventSpeakerCompany: 'Events.Event.SpeakerCompany',
      EventsEventSpeakerPosition: 'Events.Event.SpeakerPosition',
    }
    // внешний список должен идти в fields раньше внутренних списков
    const fields: Record<string, unknown> = {
      Events: {
        PROVIDER: arrayProvider,
        OPTIONS: { ITEM_NAME: 'Event', ITEM_PROVIDER: hashProvider },
      },
    }

    events.forEach((event, index) => {
      // коды внутреннего списка строятся по номеру мероприятия: Event1Speakers, Event2Speakers...
      const list = `Event${index + 1}Speakers`

      // внутренний список передается отдельным полем в values
      values[list] = event.speakers
      fields[list] = {
        PROVIDER: arrayProvider,
        OPTIONS: { ITEM_NAME: 'Speaker', ITEM_PROVIDER: hashProvider },
      }

      const item: Record<string, string> = { Title: event.Title, Description: event.Description }
      for (const [field, title] of Object.entries(speakerFields)) {
        values[`${list}Speaker${field}`] = `${list}.Speaker.${field}`
        // плейсхолдеров внутренних списков нет в шаблоне, поэтому их объявляют в fields
        fields[`${list}Speaker${field}`] = { TITLE: title }
        item[`Speaker${field}`] = `{${list}Speaker${field}}`
      }

      eventItems.push(item)
    })

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'EVENTS_2026',
        values,
        fields,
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
    array_provider = "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider"
    hash_provider = "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"

    # исходные данные: мероприятия и их спикеры, количество может быть любым
    events = [
        {
            "Title": "Автоматизация продаж",
            "Description": "Как настроить роботов и триггеры в воронке",
            "speakers": [
                {"Name": "Иван Петров", "Company": "ООО Альфа-Софт", "Position": "Ведущий разработчик"},
                {"Name": "Анна Смирнова", "Company": "ООО Альфа-Софт", "Position": "Менеджер продукта"},
            ],
        },
        {
            "Title": "Работа с документами",
            "Description": "Как создавать договоры и счета по шаблонам",
            "speakers": [
                {"Name": "Сергей Иванов", "Company": "АО Вектор", "Position": "Руководитель отдела"},
            ],
        },
    ]

    speaker_fields = {"Name": "Имя спикера", "Company": "Компания спикера", "Position": "Должность спикера"}

    # внешний список: каждый элемент несет плейсхолдеры своей таблицы спикеров
    event_items = []
    values = {
        "Title": "Программа конференции Цифровой офис",
        "Description": "<b>Расписание докладов и спикеров</b>",
        "Events": event_items,
        "EventsEventTitle": "Events.Event.Title",
        "EventsEventDescription": "Events.Event.Description",
        "EventsEventSpeakerName": "Events.Event.SpeakerName",
        "EventsEventSpeakerCompany": "Events.Event.SpeakerCompany",
        "EventsEventSpeakerPosition": "Events.Event.SpeakerPosition",
    }
    # внешний список должен идти в fields раньше внутренних списков
    fields = {
        "Events": {
            "PROVIDER": array_provider,
            "OPTIONS": {"ITEM_NAME": "Event", "ITEM_PROVIDER": hash_provider},
        },
    }

    for number, event in enumerate(events, start=1):
        # коды внутреннего списка строятся по номеру мероприятия: Event1Speakers, Event2Speakers...
        list_code = f"Event{number}Speakers"

        # внутренний список передается отдельным полем в values
        values[list_code] = event["speakers"]
        fields[list_code] = {
            "PROVIDER": array_provider,
            "OPTIONS": {"ITEM_NAME": "Speaker", "ITEM_PROVIDER": hash_provider},
        }

        item = {"Title": event["Title"], "Description": event["Description"]}
        for field, title in speaker_fields.items():
            values[f"{list_code}Speaker{field}"] = f"{list_code}.Speaker.{field}"
            # плейсхолдеров внутренних списков нет в шаблоне, поэтому их объявляют в fields
            fields[f"{list_code}Speaker{field}"] = {"TITLE": title}
            item[f"Speaker{field}"] = f"{{{list_code}Speaker{field}}}"

        event_items.append(item)

    try:
        bitrix_response = client.documentgenerator.document.add(
            template_id=template_id,
            value="EVENTS_2026",
            values=values,
            fields=fields,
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
        $arrayProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider';
        $hashProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider';

        // исходные данные: мероприятия и их спикеры, количество может быть любым
        $events = [
            [
                'Title' => 'Автоматизация продаж',
                'Description' => 'Как настроить роботов и триггеры в воронке',
                'speakers' => [
                    ['Name' => 'Иван Петров', 'Company' => 'ООО Альфа-Софт', 'Position' => 'Ведущий разработчик'],
                    ['Name' => 'Анна Смирнова', 'Company' => 'ООО Альфа-Софт', 'Position' => 'Менеджер продукта'],
                ],
            ],
            [
                'Title' => 'Работа с документами',
                'Description' => 'Как создавать договоры и счета по шаблонам',
                'speakers' => [
                    ['Name' => 'Сергей Иванов', 'Company' => 'АО Вектор', 'Position' => 'Руководитель отдела'],
                ],
            ],
        ];

        $speakerFields = ['Name' => 'Имя спикера', 'Company' => 'Компания спикера', 'Position' => 'Должность спикера'];

        $values = [
            'Title' => 'Программа конференции Цифровой офис',
            'Description' => '<b>Расписание докладов и спикеров</b>',
            // внешний список: каждый элемент несет плейсхолдеры своей таблицы спикеров
            'Events' => [],
            'EventsEventTitle' => 'Events.Event.Title',
            'EventsEventDescription' => 'Events.Event.Description',
            'EventsEventSpeakerName' => 'Events.Event.SpeakerName',
            'EventsEventSpeakerCompany' => 'Events.Event.SpeakerCompany',
            'EventsEventSpeakerPosition' => 'Events.Event.SpeakerPosition',
        ];
        // внешний список должен идти в fields раньше внутренних списков
        $fields = [
            'Events' => [
                'PROVIDER' => $arrayProvider,
                'OPTIONS' => ['ITEM_NAME' => 'Event', 'ITEM_PROVIDER' => $hashProvider],
            ],
        ];

        foreach ($events as $index => $event) {
            // коды внутреннего списка строятся по номеру мероприятия: Event1Speakers, Event2Speakers...
            $list = 'Event' . ($index + 1) . 'Speakers';

            // внутренний список передается отдельным полем в values
            $values[$list] = $event['speakers'];
            $fields[$list] = [
                'PROVIDER' => $arrayProvider,
                'OPTIONS' => ['ITEM_NAME' => 'Speaker', 'ITEM_PROVIDER' => $hashProvider],
            ];

            $item = ['Title' => $event['Title'], 'Description' => $event['Description']];
            foreach ($speakerFields as $field => $title) {
                $values[$list . 'Speaker' . $field] = $list . '.Speaker.' . $field;
                // плейсхолдеров внутренних списков нет в шаблоне, поэтому их объявляют в fields
                $fields[$list . 'Speaker' . $field] = ['TITLE' => $title];
                $item['Speaker' . $field] = '{' . $list . 'Speaker' . $field . '}';
            }

            $values['Events'][] = $item;
        }

        $response = $b24Service->core->call(
            'documentgenerator.document.add',
            [
                'templateId' => $templateId,
                'value' => 'EVENTS_2026',
                'values' => $values,
                'fields' => $fields,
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
        "value": "EVENTS_2026",
        "values": {
            "Title": "Программа конференции Цифровой офис",
            "Description": "<b>Расписание докладов и спикеров</b>",
            "Events": [
                {
                    "Title": "Автоматизация продаж",
                    "Description": "Как настроить роботов и триггеры в воронке",
                    "SpeakerName": "{Event1SpeakersSpeakerName}",
                    "SpeakerCompany": "{Event1SpeakersSpeakerCompany}",
                    "SpeakerPosition": "{Event1SpeakersSpeakerPosition}"
                },
                {
                    "Title": "Работа с документами",
                    "Description": "Как создавать договоры и счета по шаблонам",
                    "SpeakerName": "{Event2SpeakersSpeakerName}",
                    "SpeakerCompany": "{Event2SpeakersSpeakerCompany}",
                    "SpeakerPosition": "{Event2SpeakersSpeakerPosition}"
                }
            ],
            "EventsEventTitle": "Events.Event.Title",
            "EventsEventDescription": "Events.Event.Description",
            "EventsEventSpeakerName": "Events.Event.SpeakerName",
            "EventsEventSpeakerCompany": "Events.Event.SpeakerCompany",
            "EventsEventSpeakerPosition": "Events.Event.SpeakerPosition",
            "Event1Speakers": [
                {
                    "Name": "Иван Петров",
                    "Company": "ООО Альфа-Софт",
                    "Position": "Ведущий разработчик"
                },
                {
                    "Name": "Анна Смирнова",
                    "Company": "ООО Альфа-Софт",
                    "Position": "Менеджер продукта"
                }
            ],
            "Event1SpeakersSpeakerName": "Event1Speakers.Speaker.Name",
            "Event1SpeakersSpeakerCompany": "Event1Speakers.Speaker.Company",
            "Event1SpeakersSpeakerPosition": "Event1Speakers.Speaker.Position",
            "Event2Speakers": [
                {
                    "Name": "Сергей Иванов",
                    "Company": "АО Вектор",
                    "Position": "Руководитель отдела"
                }
            ],
            "Event2SpeakersSpeakerName": "Event2Speakers.Speaker.Name",
            "Event2SpeakersSpeakerCompany": "Event2Speakers.Speaker.Company",
            "Event2SpeakersSpeakerPosition": "Event2Speakers.Speaker.Position"
        },
        "fields": {
            "Events": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Event",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "Event1Speakers": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Speaker",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "Event2Speakers": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Speaker",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "Event1SpeakersSpeakerName": {"TITLE": "Имя спикера"},
            "Event1SpeakersSpeakerCompany": {"TITLE": "Компания спикера"},
            "Event1SpeakersSpeakerPosition": {"TITLE": "Должность спикера"},
            "Event2SpeakersSpeakerName": {"TITLE": "Имя спикера"},
            "Event2SpeakersSpeakerCompany": {"TITLE": "Компания спикера"},
            "Event2SpeakersSpeakerPosition": {"TITLE": "Должность спикера"}
        }
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

### Что вернется

Метод возвращает данные созданного документа. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.document.add](../document-generator-document-add.md).

HTTP-статус: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Программа конференции А017//12/2026",
            "templateId": "203",
            "value": "EVENTS_2026",
            "isTransformationError": false,
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    }
}
```

Ответ подтверждает только создание документа. Развернутые вложенные списки в нем не возвращаются, поэтому результат подстановки проверяйте в самом файле.

Что взять из ответа:

- `id` — идентификатор документа для дальнейших вызовов
- `downloadUrl` — ссылка на скачивание DOCX для пользователя, `downloadUrlMachine` — та же ссылка для приложения

## Проверим результат

1. Скачайте файл по ссылке из ответа: из вебхука или серверного кода — по `downloadUrlMachine`, в браузере пользователя Битрикс24 — по `downloadUrl`
2. Убедитесь, что повторяющийся блок построен по числу элементов внешнего списка `Events`
3. Проверьте, что внутри каждого блока таблица спикеров содержит строки своего внутреннего списка, а не общий набор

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
|| `400` | `100` | The value of an argument 'itemProvider' has an invalid type | В `ITEM_PROVIDER` одного из списков передано неверное имя класса, например без пространства имен. Укажите `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`. Документ при этой ошибке не создается ||
|| `400` | `0` | You do not have permissions to modify templates | Шаги 1 и 2: у пользователя нет права на изменение шаблонов генератора документов ||
|| `400` | `0` | You do not have permissions to view documents | Шаг 3: у пользователя нет права на просмотр документов ||
|| `400` | `0` | You do not have permissions to create document on this template | Шаг 3: у пользователя нет права на создание документов по этому шаблону ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | Не найден активный вебхук с указанными идентификатором пользователя и кодом. Проверьте адрес вебхука ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | У вебхука или приложения нет scope `documentgenerator`. Добавьте его в настройках вебхука или приложения ||
|| `401` | `invalid_token` | Unable to get application by token | Передан неверный токен приложения в параметре `auth` ||
|| `401` | `expired_token` | The access token provided has expired | Истек срок действия токена приложения. Обновите токен и повторите вызов ||
|#

Ошибки со статусом `401` может вернуть любой шаг. После исправления повторите шаг, на котором возникла ошибка: при ошибке шаблон и документ не создаются. Если шаблон уже загружен на шаге 1, не загружайте его повторно — продолжайте со шага 2 с тем же `templateId`.

Ошибки в связях списков метод не возвращает: документ создается, но таблицы заполняются неверно. Ниже — признаки таких проблем в готовом документе.

Во всех блоках выводится один и тот же список спикеров — коды внутренних списков не совпали с плейсхолдерами, которые переданы в элементах внешнего списка.

Внутренние таблицы остались пустыми — проверьте `fields`:

- плейсхолдеры полей внутренних списков, например `Event1SpeakersSpeakerName`, объявлены в `fields`
- внешний список описан раньше внутренних
- для каждого внутреннего списка указан `ArrayDataProvider`

Блок не повторяется — проверьте, что маркеры `{Events.BLOCK_START}` и `{Events.BLOCK_END}` записаны в шаблоне отдельными абзацами и код в них совпадает с кодом внешнего списка в `values` и `fields`.

Полный список ошибок — в разделе «Обработка ошибок» на странице метода [documentgenerator.document.add](../document-generator-document-add.md).

## Что важно учитывать

- в `fields` внешний список должен идти раньше связанных внутренних списков. Если поменять порядок, внутренние таблицы останутся пустыми
- коды внутренних списков должны совпадать с плейсхолдерами, которые передаются во внешнем списке
- значения могут содержать HTML-разметку, например `<b>Расписание докладов и спикеров</b>`: генератор преобразует ее в форматирование документа
- генератор считает HTML-разметкой любое строковое значение с парными тегами или тегом `<br>`, и сами теги в документ текстом не попадают. Если значения приходят от пользователей, экранируйте символы `<`, `>` и `&`, например функцией `htmlspecialchars` в PHP или `html.escape` в Python: экранированный текст генератор выведет как есть, без форматирования

## Продолжите изучение

- [{#T}](./document-text-data.md)
- [{#T}](./document-date-name.md)
- [{#T}](./document-table-data.md)
- [{#T}](./document-images-seals.md)
- [{#T}](./index.md)
