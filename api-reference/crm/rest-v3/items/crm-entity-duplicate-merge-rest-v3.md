# Объединить дубликаты элементов CRM v 3.0 crm.<тип>.duplicate.merge

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на просмотр всех объединяемых элементов, на изменение основного элемента и на удаление остальных

{% note info "" %}

Метод относится к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Метод `crm.<тип>.duplicate.merge` объединяет несколько элементов CRM одного типа в один. Основной элемент вы выбираете сами: он остается в CRM и получает данные остальных элементов, а остальные метод удаляет. Тип объекта задает сегмент `<тип>` в имени метода.

## Имя метода для типа объекта {#method-names}

#|
|| **Тип объекта** | **Метод** | **Поля** ||
|| Сделка | `crm.deal.duplicate.merge` | [Поля сделки](./fields-deal.md) ||
|| Лид | `crm.lead.duplicate.merge` | [Поля лида](./fields-lead.md) ||
|| Контакт | `crm.contact.duplicate.merge` | [Поля контакта](./fields-contact.md) ||
|| Компания | `crm.company.duplicate.merge` | [Поля компании](./fields-company.md) ||
|| Предложение | `crm.quote.duplicate.merge` | [Поля предложения](./fields-quote.md) ||
|| Счет | `crm.smartinvoice.duplicate.merge` | [Поля счета](./fields-smart-invoice.md) ||
|| Смарт-процесс | `crm.smartprocess<entityTypeId>.duplicate.merge`, например `crm.smartprocess1038.duplicate.merge` | [Поля смарт-процесса](./fields-smart-process.md) ||
|#

Для смарт-процесса в имя метода подставляется идентификатор его типа `entityTypeId`. Идентификаторы типов смарт-процессов возвращает метод [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md).

Имя метода пишется в нижнем регистре: `crm.smartprocess1038.duplicate.merge`, а не `crm.smartProcess1038.duplicate.merge`. На имя в другом регистре метод отвечает ошибкой [«Метод не найден»](#method-not-found). Для моих компаний, контактов и компаний поставщиков, контактов для подписи и документов CRM метода объединения нет.

## Параметры метода

{% include [Сноска об обязательных параметрах](../../../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **primaryId***
[`integer`](../../../data-types.md) | Идентификатор основного элемента. В него переходят данные дубликатов, он остается в CRM ||
|| **sourceIds***
[`integer[]`](../../../data-types.md) | Идентификаторы дубликатов — от 1 до 49 элементов. Идентификаторы не должны повторяться и совпадать с `primaryId`.

После объединения дубликаты удаляются. Пустое поле основного элемента метод заполнит первым заполненным значением по порядку `sourceIds` ||
|| **fieldSources**
[`object`](../../../data-types.md) | Из какого элемента взять значение поля, в формате `{"поле": идентификатор}`. Идентификатор — `primaryId` или один из `sourceIds`. Имена полей — как в ответе [crm.<тип>.get](./crm-entity-get-rest-v3.md), например `{"title": 4527, "opportunity": 4521}`.

Для такого поля метод не сравнивает значения, а берет значение указанного элемента: [как метод объединяет поля](#how-it-works) ||
|| **conflictPolicy**
[`string`](../../../data-types.md) | Как поступить с полями, в которых у элементов разные значения.

Возможные значения:

- `preferPrimary` — оставить значение основного элемента

Если параметр не передан и значения расходятся, метод возвращает статус `CONFLICT` и не объединяет элементы ||
|#

### Как объединяются поля {#how-it-works}

Метод сравнивает значения каждого поля у основного элемента и дубликатов:

- **Значение есть только у одного элемента** — оно переходит в основной. Например, у основной сделки пустой комментарий, а у дубликата заполнен — комментарий перейдет из дубликата
- **Значения совпадают** — поле не меняется
- **Множественное поле**, например телефоны, адреса электронной почты или множественное пользовательское поле, — значения всех элементов складываются
- **Значения разные** — это расхождение:
  - без `conflictPolicy` метод вернет статус `CONFLICT` со списком расхождений и ничего не изменит
  - с `conflictPolicy: "preferPrimary"` останется значение основного элемента. Если у основного поле пустое, основной элемент получит первое заполненное значение по порядку `sourceIds`

Для поля из `fieldSources` метод берет значение указанного элемента, правила выше на него не действуют. Так можно взять название из дубликата, а остальные расхождения решить через `conflictPolicy`. Выбирайте элемент, у которого поле заполнено: на пустое поле метод вернет [ошибку](#validation) `Invalid merge request.` Очистить поле так можно только у некоторых полей, например у привязок к контактам и компании и у строковых пользовательских полей.

Все элементы должны быть в одной воронке. Сделки из разных воронок метод не объединит: вернет [ошибку доступа](#access-denied).

Дубликаты удаляются после объединения и попадают в [корзину CRM](../recyclebin/index.md), если она включена.

### Как объединить дубликаты

1. Найдите дубликаты. Для лидов, контактов и компаний подойдет поиск по телефону и адресу электронной почты методом [crm.duplicate.findbycomm](../../duplicates/crm-duplicate-find-by-comm.md). Элементы других типов найдите методом [crm.<тип>.list](./crm-entity-list-rest-v3.md), например по названию
2. Вызовите метод без `conflictPolicy` и `fieldSources`. Если значения не расходятся, элементы объединятся сразу
3. Если пришел статус `CONFLICT`, посмотрите в `conflicts`, какие поля расходятся и какое значение у каждого элемента. Повторите вызов: в `fieldSources` укажите для поля из `field` идентификатор `id` того элемента из `options`, чье значение оставить. Чтобы в остальных полях осталось значение основного элемента, передайте `conflictPolicy: "preferPrimary"`
4. Проверьте основной элемент методом [crm.<тип>.get](./crm-entity-get-rest-v3.md)

Метод REST 3.0 объединяет элементы в основной элемент, который вы указали, и возвращает список расхождений, чтобы вы решили их в следующем вызове. Метод прошлой версии [crm.entity.mergeBatch](../../duplicates/crm-entity-merge-batch.md) делает основным первый найденный элемент, а расхождения полей предлагает решить в интерфейсе.

## Примеры кода

{% include [Сноска о примерах](../../../../_includes/examples.md) %}

{% note info "" %}

Вызов нового API отличается добавлением параметра `/api/` в запросе:

`https://{адрес_установки}/rest/api/{id_пользователя}/{токен_вебхука}/crm.deal.duplicate.merge`

{% endnote %}

Примеры объединяют две сделки. Название берется из дубликата `4527`, остальные расхождения решаются в пользу основной сделки `4521`. Для другого типа объекта замените имя метода по [таблице выше](#method-names).

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"primaryId":4521,"sourceIds":[4527],"fieldSources":{"title":4527},"conflictPolicy":"preferPrimary"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.duplicate.merge
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"primaryId":4521,"sourceIds":[4527],"fieldSources":{"title":4527},"conflictPolicy":"preferPrimary","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.duplicate.merge
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type MergeResult = {
      status: 'MERGED' | 'CONFLICT'
      primaryId?: number
      mergedIds?: number[]
      conflicts?: Array<{
        field: string
        options: Array<{ id: number, value: unknown }>
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<MergeResult>({
        method: 'crm.deal.duplicate.merge',
        params: {
          primaryId: 4521,
          sourceIds: [4527],
          fieldSources: {
            title: 4527,
          },
          conflictPolicy: 'preferPrimary',
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result.status === 'MERGED') {
          console.info('Merged into', result.primaryId, 'deleted:', result.mergedIds)
        } else {
          result.conflicts?.forEach((conflict) => console.warn('Conflict in', conflict.field))
        }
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
      async function mergeDeals() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.duplicate.merge',
            params: {
              primaryId: 4521,
              sourceIds: [4527],
              fieldSources: {
                title: 4527,
              },
              conflictPolicy: 'preferPrimary',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result.status === 'MERGED') {
            console.info('Merged into', result.primaryId, 'deleted:', result.mergedIds)
          } else {
            result.conflicts.forEach((conflict) => console.warn('Conflict in', conflict.field))
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', mergeDeals)
    </script>
    ```

- Python

    У методов CRM нет готовых оберток в `b24pysdk`, и SDK отправляет в REST 3.0 только методы из списка `Config().api_v3_methods`. Добавьте метод в этот список и вызовите его через `bitrix_token.call_method` с `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.duplicate.merge"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "primaryId": 4521,
                "sourceIds": [4527],
                "fieldSources": {
                    "title": 4527,
                },
                "conflictPolicy": "preferPrimary",
            },
            prefer_version=3,
        )
        result = response["result"]
        if result["status"] == "MERGED":
            print("Merged into", result["primaryId"], "deleted:", result["mergedIds"])
        else:
            for conflict in result["conflicts"]:
                print("Conflict in", conflict["field"])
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
                'crm.deal.duplicate.merge',
                [
                    'primaryId' => 4521,
                    'sourceIds' => [4527],
                    'fieldSources' => [
                        'title' => 4527,
                    ],
                    'conflictPolicy' => 'preferPrimary',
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
        'crm.deal.duplicate.merge',
        {
            primaryId: 4521,
            sourceIds: [4527],
            fieldSources: {
                title: 4527,
            },
            conflictPolicy: 'preferPrimary',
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
        'crm.deal.duplicate.merge',
        [
            'primaryId' => 4521,
            'sourceIds' => [4527],
            'fieldSources' => [
                'title' => 4527,
            ],
            'conflictPolicy' => 'preferPrimary',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client и ctx уже созданы, базовый адрес клиента содержит /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.duplicate.merge", b24.Params{
    	"primaryId": 4521,
    	"sourceIds": []int{4527},
    	"fieldSources": b24.Params{
    		"title": 4527,
    	},
    	"conflictPolicy": "preferPrimary",
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.duplicate.merge: %w", err)
    }

    var out struct {
    	Status    string `json:"status"`
    	PrimaryID int    `json:"primaryId"`
    	MergedIDs []int  `json:"mergedIds"`
    	Conflicts []struct {
    		Field string `json:"field"`
    	} `json:"conflicts"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("разбор ответа: %w", err)
    }
    if out.Status == "MERGED" {
    	fmt.Println("Merged into", out.PrimaryID, "deleted:", out.MergedIDs)
    } else {
    	for _, c := range out.Conflicts {
    		fmt.Println("Conflict in", c.Field)
    	}
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "primaryId": 4521,
        "sourceIds": [4527],
        "fieldSources": {"title": 4527},
        "conflictPolicy": "preferPrimary"
    });
    let result: Value = client.call_json("crm.deal.duplicate.merge", &params).await?;
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Элементы объединены:

```json
{
    "result": {
        "status": "MERGED",
        "primaryId": 4521,
        "mergedIds": [
            4527
        ]
    },
    "time": {
        "start": 1797507286.515844,
        "finish": 1797507287.65799,
        "duration": 1.1421458721160889,
        "processing": 1.0985429286956787,
        "date_start": "2026-12-17T14:34:46+03:00",
        "date_finish": "2026-12-17T14:34:47+03:00",
        "operating_reset_at": 1797507840,
        "operating": 1.2387149333953857
    }
}
```

Найдены расхождения — тот же вызов без `fieldSources` и `conflictPolicy`. Статус тоже **200**, элементы не изменились:

```json
{
    "result": {
        "status": "CONFLICT",
        "conflicts": [
            {
                "field": "title",
                "options": [
                    {
                        "id": 4521,
                        "value": "Поставка оборудования"
                    },
                    {
                        "id": 4527,
                        "value": "Поставка оборудования для склада"
                    }
                ]
            },
            {
                "field": "opportunity",
                "options": [
                    {
                        "id": 4521,
                        "value": 150000
                    },
                    {
                        "id": 4527,
                        "value": 175000
                    }
                ]
            }
        ]
    },
    "time": {
        "start": 1797507276.00058,
        "finish": 1797507276.18698,
        "duration": 0.1863999366760254,
        "processing": 0.14078903198242188,
        "date_start": "2026-12-17T14:34:36+03:00",
        "date_finish": "2026-12-17T14:34:36+03:00",
        "operating_reset_at": 1797507840,
        "operating": 0.14048004150390625
    }
}
```

### Возвращаемые данные

#|
|| **Название**
`тип` | **Описание** ||
|| **result**
[`object`](../../../data-types.md) | Объект с данными ответа ||
|| **result.status**
[`string`](../../../data-types.md) | Итог вызова:

- `MERGED` — элементы объединены, дубликаты удалены
- `CONFLICT` — у элементов разные значения полей, ничего не изменилось ||
|| **result.primaryId**
[`integer`](../../../data-types.md) | Идентификатор основного элемента. Только при `MERGED` ||
|| **result.mergedIds**
[`integer[]`](../../../data-types.md) | Идентификаторы удаленных дубликатов. Только при `MERGED` ||
|| **result.conflicts**
[`object[]`](../../../data-types.md) | Поля с разными значениями. Только при `CONFLICT`. [Описание расхождения](#conflict) ||
|| **time**
[`time`](../../../data-types.md#time) | Информация о времени выполнения запроса ||
|#

#### Расхождение {#conflict}

#|
|| **Название**
`тип` | **Описание** ||
|| **field**
[`string`](../../../data-types.md) | Имя поля, как в ответе [crm.<тип>.get](./crm-entity-get-rest-v3.md). Его можно передать в `fieldSources` ||
|| **options**
[`object[]`](../../../data-types.md) | Значения поля у элементов: `id` — идентификатор элемента, `value` — значение поля в том же формате, что в ответе [crm.<тип>.get](./crm-entity-get-rest-v3.md) ||
|#

## Обработка ошибок

HTTP-статус: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Ошибка при валидации объекта запроса",
        "validation": [
            {
                "message": "Expected distinct positive donor IDs excluding the primary ID.",
                "field": "sourceIds"
            }
        ]
    }
}
```

{% include notitle [обработка ошибок](../../../../_includes/error-info-v3.md) %}

### Возможные коды ошибок

#### Ошибки валидации запроса {#validation}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

В ошибках `INVALID_ARGUMENT`, `STALE_PLAN` и `MERGE_FAILED` в поле `field` приходит код ошибки, а не имя поля.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `primaryId` | Обязательное поле `primaryId` не указано | Передайте идентификатор основного элемента ||
|| `primaryId` | В поле `primaryId` требуется тип данных `positive integer` для такого запроса | Передайте идентификатор основного элемента положительным числом, а не строкой ||
|| `sourceIds` | Обязательное поле `sourceIds` не указано | Передайте массив идентификаторов дубликатов ||
|| `sourceIds` | Expected a list of 1 to 49 distinct donor IDs. | Передайте от 1 до 49 идентификаторов. Больше дубликатов объединяйте за несколько вызовов ||
|| `sourceIds` | Expected distinct positive donor IDs excluding the primary ID. | Уберите из `sourceIds` повторы и `primaryId`. Передайте идентификаторы положительными числами, а не строками ||
|| `fieldSources` | В поле `fieldSources` требуется тип данных `array` для такого запроса | Передайте `fieldSources` объектом `{"поле": идентификатор}` ||
|| `fieldSources` | Expected field names mapped to participant IDs. | В значениях `fieldSources` передайте `primaryId` или идентификатор из `sourceIds` ||
|| `fieldSources` | Field selection is not supported. | Поля нет у этого типа объекта или его нельзя выбрать. Проверьте имя по ответу [crm.<тип>.get](./crm-entity-get-rest-v3.md) ||
|| `conflictPolicy` | Unsupported conflict policy. | Передайте `preferPrimary` или не передавайте параметр ||
|| `foo` | Unexpected request field. | Уберите лишний ключ, в `field` — его имя ||
|| `INVALID_ARGUMENT` | Invalid merge request. | Значение поля из `fieldSources` нельзя перенести в основной элемент. Например, у выбранного элемента поле пустое или это файл, который не переносится, как `photo`. Выберите другой элемент или уберите поле из `fieldSources` ||
|| `STALE_PLAN` | Merge data changed. Retry with current values. | Элементы изменились во время объединения. Повторите вызов ||
|| `MERGE_FAILED` | Merge failed. | Объединение не выполнено из-за внутренней ошибки. Проверьте элементы методом [crm.<тип>.get](./crm-entity-get-rest-v3.md) и повторите вызов ||
|#

#### Объединение не выполнено {#merge-rejected}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP-статус **400**

CRM может отклонить объединение уже после проверки запроса. Элементы при этом не меняются. В `field` приходит числовой код, в `message` — текст с причиной.

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| Числовой код | Текст на языке Битрикс24 с причиной, например сделка регулярная или лид повторный | Исправьте причину из текста ошибки и повторите вызов ||
|#

#### Ошибка доступа {#access-denied}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP-статус **403**

Метод возвращает эту ошибку, если:

- одного из элементов нет или он уже удален
- элементы в разных воронках
- у пользователя нет права на просмотр одного из элементов, на изменение основного или на удаление дубликатов
- в элементах есть поля, скрытые от пользователя, или ссылки на элементы, которые он не может просматривать
- сделки созданы CRM-формой, а тариф Битрикс24 ограничивает доступ к результатам форм
- для `crm.lead.duplicate.merge`: лиды выключены в CRM

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Доступ запрещен | Проверьте идентификаторы и воронки элементов методом [crm.<тип>.list](./crm-entity-list-rest-v3.md). Если элементы на месте, выполните метод от имени пользователя с правами на все объединяемые элементы ||
|#

#### Недостаточно прав скоупа

Код ошибки: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP-статус **403**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Недостаточно прав доступа: отсутствует необходимый scope. | Доступ приложения к CRM ограничен отдельными полями, а объединение меняет все поля элемента. Вызовите метод с полным доступом к скоупу `crm` ||
|#

#### Метод не найден {#method-not-found}

Код ошибки: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP-статус **404**

#|
|| **Поле** | **Описание ошибки** | **Как исправить** ||
|| `-` | Метод `crm.smartProcess1038.duplicate.merge` не найден | Напишите имя метода в нижнем регистре. Для смарт-процесса проверьте `entityTypeId` методом [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) ||
|#

{% include [системные ошибки](../../../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](../../duplicates/index.md)
- [{#T}](../../duplicates/crm-entity-merge-batch.md)
- [{#T}](../recyclebin/index.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-list-rest-v3.md)
- [{#T}](./crm-entity-delete-rest-v3.md)
