# Как сгенерировать документ с модификаторами даты и имени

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

Модификаторы в шаблонах документов — это правила форматирования, которые управляют тем, как выводятся значения полей, например дата или ФИО.

Входные данные можно заранее отформатировать в приложении, а можно передать форматирование через REST. В результате получится документ `.docx`, в котором дата выведена в заданном формате, а имя — по заданному шаблону и в нужном падеже.

Сценарий состоит из трех шагов.

1. Загрузить шаблон `.docx` с плейсхолдерами даты и имени методом [documentgenerator.template.add](../templates/document-generator-template-add.md) и получить идентификатор шаблона `template.id`
2. Получить коды полей шаблона методом [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md): ключи объекта `templateFields` станут ключами `values` и `fields` на третьем шаге
3. Создать документ методом [documentgenerator.document.add](../document-generator-document-add.md) с типами и форматами полей и получить ссылку на файл документа

## Когда использовать

- нужно отформатировать дату средствами генератора документов
- нужно вывести ФИО в заданном формате
- нужно вывести русское имя в нужном падеже

## Что передавать в запросе {#request}

Модификаторы даты и имени применяются к значениям плейсхолдеров шаблона через параметры `values` и `fields` метода [documentgenerator.document.add](../document-generator-document-add.md). Кроме них в запросе обязательны `templateId` — идентификатор шаблона и `value` — внешний идентификатор объекта. Идентификатор шаблона возвращают методы [documentgenerator.template.add](../templates/document-generator-template-add.md) и [documentgenerator.template.list](../templates/document-generator-template-list.md).

В шаблоне дата и имя — обычные текстовые плейсхолдеры, например `{SomeDate}` и `{SomeName}`. Ключи в `values` и `fields` должны совпадать с их кодами.

{% note tip "Пользовательская документация" %}

- [Что такое модификаторы в шаблонах документов](https://helpdesk.bitrix24.ru/open/18175702/)

{% endnote %}

### Для даты

- в `values` передайте дату в формате Atom, например `2026-03-18T10:24:18+03:00`, или в формате даты сайта, например `18.03.2026 10:24:18` для русского языка. Если генератор не распознает дату, поле в документе останется пустым
- в `fields` укажите тип поля: `TYPE` = `DATE`. Без типа `DATE` значение выводится в документ как передано, без форматирования
- при необходимости задайте формат вывода по умолчанию через `FORMAT['format']`:

    - `d` — день месяца с ведущим нулем
    - `j` — день месяца без ведущего нуля
    - `m` — номер месяца с ведущим нулем
    - `n` — номер месяца без ведущего нуля
    - `F` — название месяца в родительном падеже, например `марта`
    - `f` — название месяца в именительном падеже с заглавной буквы, например `Март`
    - `y` — год двумя цифрами
    - `Y` — год четырьмя цифрами
    - `H` — часы в 24-часовом формате с ведущим нулем
    - `i` — минуты с ведущим нулем
    - `s` — секунды с ведущим нулем

Символы форматирования даты и времени можно комбинировать:

- `d.m.y` — `18.03.26`
- `j F Y` — `18 марта 2026`
- `H:i:s` — `10:24:18`
- `Y-m-d H:i:s` — `2026-03-18 10:24:18`

Примеры выше показывают вывод для даты `2026-03-18T10:24:18+03:00`. Название месяца выводится на языке региона, который задан в шаблоне.

### Для имени

- в `values` передайте имя объектом с частями ФИО, например `{"NAME": "Иван", "LAST_NAME": "Петров", "GENDER": "M"}`. Ключи объекта:

    - `NAME` — имя
    - `LAST_NAME` — фамилия
    - `SECOND_NAME` — отчество
    - `TITLE` — обращение
    - `GENDER` — пол: `M` — мужской, `F` — женский

- в `fields` укажите тип поля: `TYPE` = `NAME`
- в `FORMAT['format']` можно передать шаблон вывода:

    - `#TITLE#` — обращение
    - `#NAME#` — имя
    - `#LAST_NAME#` — фамилия
    - `#SECOND_NAME#` — отчество
    - `#NAME_SHORT#` — первая буква имени с точкой
    - `#LAST_NAME_SHORT#` — первая буква фамилии с точкой
    - `#SECOND_NAME_SHORT#` — первая буква отчества с точкой

- в `FORMAT['case']` можно передать падеж по умолчанию:

    - `-1` — именительный
    - `0` — родительный
    - `1` — дательный
    - `2` — винительный
    - `3` — творительный
    - `4` — предложный

Если `GENDER` не указан, модуль попытается определить пол по отчеству. Если `GENDER` и отчество не указаны, пол не будет определен и склонение не будет работать. Склоняются только значения, записанные кириллицей.

Если `FORMAT['format']` не передан, имя выводится по шаблону имени из настроек [региона](../region/index.md) шаблона. Если `FORMAT['case']` не передан, имя выводится в том виде, в котором передано.

Значения в `FORMAT` действуют по умолчанию для всех вхождений плейсхолдера. Модификатор в самом шаблоне, например `{SomeName~case=1}`, имеет приоритет: в этом месте документа имя выведется в дательном падеже, даже если в `FORMAT['case']` передан другой падеж.

## Что нужно до начала

- входящий вебхук или приложение со scope `documentgenerator` от пользователя с правами из блока в начале страницы. Вызовы методов в шагах одинаковы для обоих способов, отличается только инициализация SDK
- файл шаблона `.docx` с плейсхолдерами `{SomeDate}` и `{SomeName}` в тексте. В примерах это файл `attorney.docx`
- идентификатор нумератора, по которому шаблон будет присваивать номера документам. Его возвращает метод [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md). В примерах используется `numeratorId` = `1`
- код региона шаблона из ответа метода [documentgenerator.region.list](../region/document-generator-region-list.md). В примерах используется `ru`: от региона зависят язык названий месяцев и формат имени по умолчанию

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

- `name` — название шаблона, в примере `Доверенность`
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
      -d '{"fields":{"name":"Доверенность","file":["attorney.docx","base64_encoded_content_here"],"numeratorId":1,"region":"ru"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Доверенность","file":["attorney.docx","base64_encoded_content_here"],"numeratorId":1,"region":"ru"},"auth":"**put_access_token_here**"}' \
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

    // содержимое файла .docx в Base64: в Node.js — readFileSync('attorney.docx').toString('base64'),
    // в браузере — из выбранного пользователем файла через FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Доверенность',
          file: ['attorney.docx', fileContent],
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
    file_content = base64.b64encode(Path("attorney.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Доверенность",
                "file": ["attorney.docx", file_content],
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
                'name' => 'Доверенность',
                'file' => ['attorney.docx', base64_encode(file_get_contents('attorney.docx'))],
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
            "name": "Доверенность",
            "file": ["attorney.docx", std::env::var("B24_FILE_BASE64")?],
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
            "name": "Доверенность",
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

Метод возвращает коды всех плейсхолдеров из файла шаблона и служебное поле `DocumentTitle` с названием будущего документа. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md).

HTTP-статус: **200**

```json
{
    "result": {
        "templateFields": {
            "SomeDate": {
                "value": "",
                "default": ""
            },
            "SomeName": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Название документа",
                "value": "Доверенность А017//12/2026",
                "required": "Y",
                "default": "Доверенность А017//12/2026"
            }
        }
    }
}
```

Что взять из ответа:

- `SomeDate` и `SomeName` — коды полей даты и имени. Передайте их ключами и в `values`, и в `fields` на шаге 3. Метод не возвращает тип этих полей: тип `DATE` или `NAME` задается в `fields` при создании документа
- `DocumentTitle` — название документа: название шаблона и номер. Передавать его в `values` не нужно

Если в шаблоне есть модификатор, например `{SomeName~case=1}`, в ответе будет код поля без модификатора — `SomeName`.

## 3. Создадим документ

Используем метод [documentgenerator.document.add](../document-generator-document-add.md). В `templateId` передайте идентификатор шаблона из [шага 1](#template-add), в `values` и `fields` — коды полей из [шага 2](#template-fields). Значения и форматы описаны в разделе [Что передавать в запросе](#request).

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"SomeDate":"2026-03-18T10:24:18+03:00","SomeName":{"NAME":"Иван","LAST_NAME":"Петров","GENDER":"M"}},"fields":{"SomeDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y H:i"}},"SomeName":{"TYPE":"NAME","FORMAT":{"case":0,"format":"#NAME# #LAST_NAME#"}}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"SomeDate":"2026-03-18T10:24:18+03:00","SomeName":{"NAME":"Иван","LAST_NAME":"Петров","GENDER":"M"}},"fields":{"SomeDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y H:i"}},"SomeName":{"TYPE":"NAME","FORMAT":{"case":0,"format":"#NAME# #LAST_NAME#"}}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
    ```

- JS (TS)

    ```ts
    // продолжение модуля из шагов 1 и 2: $b24, Text и templateId уже объявлены
    type DocumentAddResult = {
      document: {
        id: number
        title: string
        downloadUrl: string
      }
    }

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'ORDER_1024',
        values: {
          // дата передана в формате Atom
          SomeDate: '2026-03-18T10:24:18+03:00',
          // имя передано объектом с частями ФИО
          SomeName: {
            NAME: 'Иван',
            LAST_NAME: 'Петров',
            GENDER: 'M',
          },
        },
        fields: {
          SomeDate: {
            TYPE: 'DATE',
            FORMAT: {
              format: 'd.m.Y H:i',
            },
          },
          SomeName: {
            TYPE: 'NAME',
            FORMAT: {
              case: 0,
              format: '#NAME# #LAST_NAME#',
            },
          },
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
                # дата передана в формате Atom
                "SomeDate": "2026-03-18T10:24:18+03:00",
                # имя передано словарем с частями ФИО
                "SomeName": {
                    "NAME": "Иван",
                    "LAST_NAME": "Петров",
                    "GENDER": "M",
                },
            },
            fields={
                "SomeDate": {
                    "TYPE": "DATE",
                    "FORMAT": {"format": "d.m.Y H:i"},
                },
                "SomeName": {
                    "TYPE": "NAME",
                    "FORMAT": {"case": 0, "format": "#NAME# #LAST_NAME#"},
                },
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
                    // дата передана в формате Atom
                    'SomeDate' => '2026-03-18T10:24:18+03:00',
                    // имя передано массивом с частями ФИО
                    'SomeName' => [
                        'NAME' => 'Иван',
                        'LAST_NAME' => 'Петров',
                        'GENDER' => 'M',
                    ],
                ],
                'fields' => [
                    // тип поля — дата
                    'SomeDate' => [
                        'TYPE' => 'DATE',
                        'FORMAT' => [
                            'format' => 'd.m.Y H:i',
                        ],
                    ],
                    // тип поля — имя
                    'SomeName' => [
                        'TYPE' => 'NAME',
                        'FORMAT' => [
                            'case' => 0,
                            'format' => '#NAME# #LAST_NAME#',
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

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 203,
        "value": "ORDER_1024",
        "values": {
            "SomeDate": "2026-03-18T10:24:18+03:00",
            "SomeName": {"NAME": "Иван", "LAST_NAME": "Петров", "GENDER": "M"}
        },
        "fields": {
            "SomeDate": {"TYPE": "DATE", "FORMAT": {"format": "d.m.Y H:i"}},
            "SomeName": {
                "TYPE": "NAME",
                "FORMAT": {"case": 0, "format": "#NAME# #LAST_NAME#"}
            }
        }
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

В документе плейсхолдер `{SomeDate}` заменится на `18.03.2026 10:24`, а `{SomeName}` — на `Ивана Петрова`: `case` = `0` задает родительный падеж. Время в документе может сдвинуться, если часовой пояс портала или пользователя отличается от смещения `+03:00` в переданной дате.

### Что вернется

Метод возвращает данные созданного документа. В поле `values` возвращаются исходные значения, которые вы передали, а отформатированные значения подставляются в файл документа. Пример ответа сокращен, полное описание полей — на странице метода [documentgenerator.document.add](../document-generator-document-add.md).

HTTP-статус: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Доверенность А017//12/2026",
            "templateId": "203",
            "value": "ORDER_1024",
            "values": {
                "_creationMethod": "rest",
                "stampsEnabled": false,
                "SomeDate": "2026-03-18T10:24:18+03:00",
                "SomeName": {
                    "NAME": "Иван",
                    "LAST_NAME": "Петров",
                    "GENDER": "M"
                }
            },
            "isTransformationError": false,
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    }
}
```

Что взять из ответа:

- `id` — идентификатор документа для дальнейших вызовов
- `downloadUrl` — ссылка на скачивание DOCX для пользователя, `downloadUrlMachine` — та же ссылка для приложения

## Проверим результат

1. Получите документ методом [documentgenerator.document.get](../document-generator-document-get.md) по `id` из ответа. В поле `values` метод возвращает переданные значения без форматирования, поэтому результат форматирования проверяйте в файле
2. Скачайте файл: из вебхука или серверного кода — по `downloadUrlMachine`, в браузере пользователя Битрикс24 — по `downloadUrl`
3. Проверьте, что дата выведена в формате из `FORMAT['format']`, а имя — по шаблону вывода и в нужном падеже
4. Если формат не применился, сверьте коды полей в `values` и `fields`: они должны совпадать между собой и с плейсхолдерами шаблона

## Если метод вернул ошибку

HTTP-статус: **400**

```json
{
    "error": "0",
    "error_description": "Шаблон не найден"
}
```

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Не передан обязательный параметр `templateId` ||
|| `400` | `0` | Empty required parameter "value" | Не передан обязательный параметр `value` ||
|| `400` | `0` | Шаблон не найден | Шаблона с указанным `templateId` не существует ||
|| `400` | `0` | Cannot create document on deleted template | Шаблон помечен как удаленный, создайте документ по другому шаблону ||
|| `400` | `0` | You do not have permissions to modify templates | Шаги 1 и 2: у пользователя нет права на изменение шаблонов генератора документов ||
|| `400` | `0` | You do not have permissions to view documents | Шаг 3: у пользователя нет права на просмотр документов ||
|| `400` | `0` | You do not have permissions to create document on this template | Шаг 3: у пользователя нет права на создание документов по этому шаблону ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | Не найден активный вебхук с указанными идентификатором пользователя и кодом. Проверьте адрес вебхука ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | У вебхука или приложения нет scope `documentgenerator`. Добавьте его в настройках вебхука или приложения ||
|| `401` | `invalid_token` | Unable to get application by token | Передан неверный токен приложения в параметре `auth` ||
|| `401` | `expired_token` | The access token provided has expired | Истек срок действия токена приложения. Обновите токен и повторите вызов ||
|#

Ошибки со статусом `401` может вернуть любой шаг. После исправления повторите шаг, на котором возникла ошибка: при ошибке шаблон и документ не создаются. Если шаблон уже загружен на шаге 1, не загружайте его повторно — продолжайте со шага 2 с тем же `templateId`.

Дата выведена как есть, без форматирования — проверьте, что в `fields` для этого поля указан `TYPE` = `DATE`.

Поле даты в документе пустое — генератор не распознал дату. Передайте ее в формате Atom, например `2026-03-18T10:24:18+03:00`, или в формате даты сайта.

Имя не склоняется — передайте `GENDER` явно или добавьте отчество в `SECOND_NAME`. Проверьте, что части имени записаны кириллицей: латиница не склоняется.

Полный список ошибок — в разделе «Обработка ошибок» на странице метода [documentgenerator.document.add](../document-generator-document-add.md).

## Продолжите изучение

- [{#T}](./document-text-data.md)
- [{#T}](./document-table-data.md)
- [{#T}](./document-table-complex.md)
- [{#T}](./document-images-seals.md)
- [{#T}](./index.md)
