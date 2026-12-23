# Получить шаблон регулярного элемента v 3.0 crm.<тип>.recurring.get

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр элементов этого типа объекта CRM

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.recurring.get` возвращает шаблон регулярного элемента по идентификатору: поля элемента, расписание, настройки новых элементов и состояние расписания. Тип объекта задает сегмент `<тип>` в имени метода.

## Имя метода для типа объекта

#|
|| **Тип объекта** | **Метод** ||
|| Сделка | `crm.deal.recurring.get` ||
|| Счет | `crm.smartinvoice.recurring.get` ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.recurring.get`, например `crm.smartprocess185.recurring.get` ||
|#

Методы есть только у смарт-процессов с настройкой `isRecurringEnabled: true`. Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов `entityTypeId` возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartinvoice.recurring.get`, а не `crm.smartInvoice.recurring.get`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found).

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **id***
[`integer`](../../../data-types.md) | Идентификатор шаблона.

Идентификаторы шаблонов можно получить методом [crm.<тип>.recurring.list](./crm-entity-recurring-list-rest-v3.md) ||
|| **select**
[`array`](../../../data-types.md) | Список полей, которые нужно вернуть, например `["id","schedule","nextExecutionDate"]`. Доступны поля элемента и поля шаблона из раздела [Поля шаблона](#template-fields).

Если параметр не передан, метод возвращает все поля ||
|#

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.recurring.get`

{% endnote %}

Примеры получают сумму, расписание и состояние шаблона регулярной сделки `10235`. Для другого типа объекта замените имя метода по таблице выше.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"select":["id","opportunity","currencyId","isActive","nextExecutionDate","createdCount","schedule","onCreate"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"select":["id","opportunity","currencyId","isActive","nextExecutionDate","createdCount","schedule","onCreate"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringGetResult = {
      item: {
        id: number
        opportunity: number
        currencyId: string
        isActive: boolean
        nextExecutionDate: string | null
        createdCount: number
        schedule: Record<string, unknown>
        onCreate: Record<string, unknown>
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringGetResult>({
        method: 'crm.deal.recurring.get',
        params: {
          id: 10235,
          select: ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.isActive, item.nextExecutionDate, item.schedule)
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
      async function getRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.get',
            params: {
              id: 10235,
              select: ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.isActive, item.nextExecutionDate, item.schedule)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecurringTemplate)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 10235,
                "select": ["id", "opportunity", "currencyId", "isActive", "nextExecutionDate", "createdCount", "schedule", "onCreate"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["isActive"], item["nextExecutionDate"], item["schedule"])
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
                'crm.deal.recurring.get',
                [
                    'id' => 10235,
                    'select' => ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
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
        'crm.deal.recurring.get',
        {
            id: 10235,
            select: ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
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
        'crm.deal.recurring.get',
        [
            'id' => 10235,
            'select' => ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.recurring.get", b24.Params{
    	"id":     10235,
    	"select": []string{"id", "opportunity", "currencyId", "isActive", "nextExecutionDate", "createdCount", "schedule", "onCreate"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID                int             `json:"id"`
    		Opportunity       float64         `json:"opportunity"`
    		CurrencyID        string          `json:"currencyId"`
    		IsActive          bool            `json:"isActive"`
    		NextExecutionDate *string         `json:"nextExecutionDate"`
    		CreatedCount      int             `json:"createdCount"`
    		Schedule          json.RawMessage `json:"schedule"`
    		OnCreate          json.RawMessage `json:"onCreate"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    fmt.Println(result.Item.IsActive, string(result.Item.Schedule))
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 10235,
        "select": [
            "id",
            "opportunity",
            "currencyId",
            "isActive",
            "nextExecutionDate",
            "createdCount",
            "schedule",
            "onCreate"
        ]
    });
    let result: Value = client.call_json("crm.deal.recurring.get", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

```json
{
    "result": {
        "item": {
            "id": 10235,
            "opportunity": 5000,
            "currencyId": "RUB",
            "isActive": true,
            "nextExecutionDate": "2027-01-01",
            "createdCount": 0,
            "schedule": {
                "mode": "repeat",
                "startDate": "2027-01-01",
                "interval": {
                    "unit": "month",
                    "value": 1
                },
                "end": {
                    "mode": "never"
                }
            },
            "onCreate": {
                "categoryId": 0,
                "closeDate": {
                    "mode": "offset",
                    "unit": "day",
                    "value": 14
                }
            }
        }
    },
    "time": {
        "start": 1797332705.980506,
        "finish": 1797332706.130978,
        "duration": 0.15047216415405273,
        "processing": 0.06793594360351562,
        "date_start": "2026-12-15T14:05:05+03:00",
        "date_finish": "2026-12-15T14:05:06+03:00",
        "operating_reset_at": 1797333300,
        "operating": 0
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.item**
[`object`](../../../data-types.md) | Шаблон с полями из `select`. [Описание полей](#template-fields) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Поля шаблона {#template-fields}

Шаблон содержит поля элемента своего типа: название, сумму, клиента, пользовательские поля и другие. Они описаны на страницах [Поля сделки](../items/fields-deal.md), [Поля счета](../items/fields-smart-invoice.md) и [Поля смарт-процесса](../items/fields-smart-process.md). Кроме них, у шаблона есть поля из таблицы.

#|
|| **Поле**
`тип` | **Описание** | **Запись** | **Фильтр и сортировка** ||
|| **id**
[`integer`](../../../data-types.md) | Идентификатор шаблона | Нет | Да ||
|| **schedule**
[`object`](../../../data-types.md) | Расписание. Обязательно при создании. [Описание объекта](#schedule) | Да | Нет ||
|| **onCreate**
[`object`](../../../data-types.md) | Настройки новых элементов. [Описание объекта](#on-create) | Да | Нет ||
|| **isActive**
[`boolean`](../../../data-types.md) | `true` — расписание работает, `false` — шаблон приостановлен | Да | Да ||
|| **nextExecutionDate**
[`date`](../../../data-types.md) | Дата, когда Битрикс24 создаст следующий элемент. `null`, если шаблон приостановлен или расписание закончилось | Нет | Да ||
|| **createdCount**
[`integer`](../../../data-types.md) | Сколько элементов создано по шаблону, в том числе методом [crm.<тип>.recurring.expose](./crm-entity-recurring-expose-rest-v3.md) | Нет | Да ||
|| **startDate**
[`date`](../../../data-types.md) | Дата начала повторов или опорная дата разового создания | Нет | Да ||
|| **limitDate**
[`date`](../../../data-types.md) | Дата окончания повторов или рассчитанная дата разового создания. `null`, если ее нет | Нет | Да ||
|| **repeatLimit**
[`integer`](../../../data-types.md) | Сколько элементов создать, если расписание ограничено количеством. `null`, если нет | Нет | Да ||
|#

#### Объект schedule {#schedule}

Расписание бывает двух видов, вид задает поле `mode`.

**Повторять** — `"mode": "repeat"`:

#|
|| **Поле**
`тип` | **Описание** ||
|| **mode**
[`string`](../../../data-types.md) | `repeat` ||
|| **startDate**
[`date`](../../../data-types.md) | Дата первого создания в формате `YYYY-MM-DD` ||
|| **interval**
[`object`](../../../data-types.md) | Интервал повторов: `unit` — единица, `day`, `week`, `month` или `year`, `value` — количество единиц, целое число больше нуля. Например, `{"unit": "week", "value": 2}` — каждые две недели ||
|| **end**
[`object`](../../../data-types.md) | Когда закончить:

- `{"mode": "never"}` — без окончания
- `{"mode": "date", "date": "YYYY-MM-DD"}` — до даты
- `{"mode": "count", "count": 6}` — после заданного количества элементов ||
|#

**Создать один раз** — `"mode": "once"`:

#|
|| **Поле**
`тип` | **Описание** ||
|| **mode**
[`string`](../../../data-types.md) | `once` ||
|| **referenceDate**
[`date`](../../../data-types.md) | Опорная дата в формате `YYYY-MM-DD`, например дата оплаты ||
|| **offsetBefore**
[`object`](../../../data-types.md) | За сколько до опорной даты создать элемент: `unit` — `day`, `week` или `month`, `value` — количество. Если не передать, элемент создается в опорную дату ||
|#

Расписание заменяется целиком: при изменении передавайте все поля нужного вида.

#### Объект onCreate {#on-create}

#|
|| **Поле**
`тип` | **Описание** ||
|| **categoryId**
[`integer`](../../../data-types.md) | Воронка новых элементов. Идентификаторы воронок возвращает метод [crm.<тип>.category.list](../categories/crm-entity-category-list-rest-v3.md). Если у типа объекта воронки выключены, передайте ту же воронку, что у шаблона ||
|| **beginDate**
[`object`](../../../data-types.md) | Дата начала нового элемента: `{"mode": "creationDate"}` — дата создания, `{"mode": "offset", "unit": "day", "value": 3}` — дата создания плюс заданный срок. Единицы: `day`, `week`, `month`, `year` ||
|| **closeDate**
[`object`](../../../data-types.md) | Дата завершения нового элемента в том же формате, что `beginDate` ||
|| **email**
[`object`](../../../data-types.md) | Отправка письма клиенту с новым счетом. Только для счетов. [Описание объекта](#email) ||
|#

При изменении каждая переданная настройка заменяется целиком, остальные сохраняются.

#### Объект email {#email}

Чтобы выключить отправку, передайте `{"enabled": false}`. Чтобы включить, передайте все поля:

#|
|| **Поле**
`тип` | **Описание** ||
|| **enabled**
[`boolean`](../../../data-types.md) | `true` — отправлять письмо с каждым новым счетом ||
|| **senderId**
[`integer`](../../../data-types.md) | Идентификатор отправителя из метода [mail.mailbox.senders](../../../mail/mailbox/mail-mailbox-senders.md), только для отправителей с типом `sender` или `mailboxSender` ||
|| **recipientEmailIds**
[`integer[]`](../../../data-types.md) | До 10 идентификаторов значений поля `email` контакта или компании счета. Значения возвращают методы [crm.contact.get](../items/crm-entity-get-rest-v3.md) и [crm.company.get](../items/crm-entity-get-rest-v3.md) ||
|| **emailTemplateId**
[`integer`](../../../data-types.md) | Идентификатор почтового шаблона для счетов из метода [crm.emailtemplate.list](../email-templates/crm-email-template-list-rest-v3.md) ||
|| **documentTemplateId**
[`integer`](../../../data-types.md) | Идентификатор шаблона документа из метода [crm.documentgenerator.template.list](../../document-generator/templates/crm-document-generator-template-list.md) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Запись с ID = `99999999` не найдена"
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Шаблон не найден

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Запись с ID = `99999999` не найдена | Проверьте `id`. Шаблона нет, это обычный элемент, а не шаблон, или у вас нет права на его просмотр. Идентификаторы шаблонов возвращает метод [crm.<тип>.recurring.list](./crm-entity-recurring-list-rest-v3.md) ||
|#

#### Ошибка неизвестного поля

Код ошибки: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP-статус **400**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Неизвестное поле `foo` для сущности `RecurringTemplateEntityTypeDealDto` | Проверьте имена полей в `select` методом `crm.<тип>.recurring.field.list` ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.deal.recurring.Get` не найден | Напишите имя метода в нижнем регистре, например `crm.deal.recurring.get`. У смарт-процесса проверьте настройку `isRecurringEnabled` методом [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-list-rest-v3.md)
- [{#T}](./crm-entity-recurring-update-rest-v3.md)
- [{#T}](./crm-entity-recurring-expose-rest-v3.md)
- [{#T}](../items/fields-deal.md)
