# Как настроить службу доставки для CRM

> Scope: [`delivery`](../../api-reference/scopes/permissions.md), [`sale`](../../api-reference/scopes/permissions.md)
>
> Кто может выполнять методы: администратор

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

К Битрикс24 можно подключать внешние сервисы доставки. Это позволяет менеджеру работать со службой доставки в карточках CRM: рассчитывать стоимость и отслеживать статус.

В результате сценария в CRM появится служба доставки с профилями, адресными свойствами отгрузки и дополнительной услугой.

Сценарий состоит из пяти шагов.

1. Зарегистрируем обработчик доставки методом [sale.delivery.handler.add](../../api-reference/sale/delivery/handler/sale-delivery-handler-add.md)
2. Создадим родительскую службу и профили методом [sale.delivery.add](../../api-reference/sale/delivery/delivery/sale-delivery-add.md)
3. Добавим свойства отгрузки для адресов методом [sale.shipmentproperty.add](../../api-reference/sale/shipment-property/sale-shipment-property-add.md)
4. Привяжем свойства к профилям доставки методом [sale.propertyRelation.add](../../api-reference/sale/property-relation/sale-property-relation-add.md)
5. Подключим дополнительную услугу методом [sale.delivery.extra.service.add](../../api-reference/sale/delivery/extra-service/sale-delivery-extra-service-add.md)

## Перед началом

Подготовьте значения, которые понадобятся в примерах.

- Входящий вебхук или OAuth-токен пользователя с правами администратора
- Публичные HTTPS-адреса обработчика: `CALCULATE_URL`, `CREATE_DELIVERY_REQUEST_URL`, `CANCEL_DELIVERY_REQUEST_URL`
- Уникальный код обработчика доставки, например `uber`
- Идентификатор типа плательщика `personTypeId`. Получить список типов можно методом [sale.persontype.list](../../api-reference/sale/person-type/sale-person-type-list.md)
- Идентификатор группы свойств `propsGroupId`. Получить список групп можно методом [sale.propertygroup.list](../../api-reference/sale/property-group/sale-property-group-list.md)

### Безопасность {#security}

- Вебхук администратора дает полный доступ к настройкам магазина. Храните адрес вебхука или OAuth-токены на сервере в переменных окружения или защищенном хранилище. Не размещайте их в клиентском коде, репозитории и логах
- Адреса `CALCULATE_URL`, `CREATE_DELIVERY_REQUEST_URL` и `CANCEL_DELIVERY_REQUEST_URL` должны работать только по HTTPS: в запросах Битрикс24 передает адреса и данные получателя
- Битрикс24 не подписывает запросы к адресам обработчика. Сверяйте идентификаторы службы доставки из запроса — `DELIVERY_SERVICE.ID` или `DELIVERY_ID` — с идентификаторами профилей, которые вы сохранили на шаге 2, и отклоняйте запросы с неизвестными значениями
- Проверяйте типы и обязательные поля входящего JSON до расчета стоимости и создания заказа на доставку. Не записывайте в логи персональные данные получателя целиком

Формат запросов к адресам обработчика описан в статье [{#T}](../../api-reference/sale/delivery/webhooks/index.md).

## 1. Создадим обработчик службы доставки

Зарегистрируем обработчик с помощью [sale.delivery.handler.add](../../api-reference/sale/delivery/handler/sale-delivery-handler-add.md). В метод передадим четыре параметра.

- `CODE` — символьный код обработчика службы доставки. Укажем, например, `uber`.

- `NAME` — название обработчика службы доставки. Передадим `Uber`.

- `SETTINGS` — объект с информацией о настройках обработчика.

    - `CALCULATE_URL` — URL расчета стоимости доставки, например `https://gateway.bx/calculate.php`.

    - `CREATE_DELIVERY_REQUEST_URL` — URL оформления доставки. Укажем `https://gateway.bx/create_delivery_request.php`.

    - `CANCEL_DELIVERY_REQUEST_URL` — URL отмены доставки, например `https://gateway.bx/cancel_delivery_request.php`.

    - `HAS_CALLBACK_TRACKING_SUPPORT` — индикатор, будет ли служба присылать оповещения. Зададим `Y`. Создать оповещения можно с помощью [sale.delivery.request.sendmessage](../../api-reference/sale/delivery/delivery-request/sale-delivery-request-send-message.md).

    - `CONFIG` — список настроек. Укажем `MY_FIRST_SETTING` и `MY_SECOND_SETTING` с типом `STRING`.

- `PROFILES` — массив профилей доставки. Обработчик должен иметь хотя бы один профиль. Зададим `Taxi` и `Cargo`.

Сервис доставки по указанным URL должен принять запрос, обработать его и выдать ответ в формате, который ожидает CRM.

Подробнее о формате запросов и ответов читайте в разделе [Вебхуки при работе с доставками](../../api-reference/sale/delivery/webhooks/index.md).

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- JS

    ```js
    import { B24Hook } from '@bitrix24/b24jssdk'

    const $b24 = B24Hook.fromWebhookUrl(process.env.B24_HOOK)
    // B24_HOOK = 'https://your-domain.bitrix24.ru/rest/USER_ID/TOKEN/'

    const response = await $b24.actions.v2.call.make({
        method: 'sale.delivery.handler.add',
        params: {
            CODE: "uber",
            NAME: "Uber",
            SETTINGS: {
                CALCULATE_URL: "https://gateway.bx/calculate.php",
                CREATE_DELIVERY_REQUEST_URL: "https://gateway.bx/create_delivery_request.php",
                CANCEL_DELIVERY_REQUEST_URL: "https://gateway.bx/cancel_delivery_request.php",
                HAS_CALLBACK_TRACKING_SUPPORT: "Y",
                CONFIG: [
                    {
                        TYPE: "STRING",
                        CODE: "MY_FIRST_SETTING",
                        NAME: "My first setting",
                    },
                    {
                        TYPE: "STRING",
                        CODE: "MY_SECOND_SETTING",
                        NAME: "My second setting",
                    },
                ],
            },
            PROFILES: [
                {
                    NAME: "Taxi",
                    CODE: "TAXI",
                    DESCRIPTION: "Taxi Delivery",
                },
                {
                    NAME: "Cargo",
                    CODE: "CARGO",
                    DESCRIPTION: "Cargo Delivery",
                },
            ],
        },
        requestId: 'delivery-handler-add'
    })

    if (response.isSuccess) {
        console.info(response.getData().result)
    } else {
        console.error(response.getErrorMessages().join('; '))
    }
    ```

- Python

    ```python
    from b24pysdk import BitrixWebhook, Client
    from b24pysdk.errors import BitrixAPIError

    token = BitrixWebhook(
        domain="your-domain.bitrix24.com",
        webhook_token="user_id/webhook_key",
    )
    client = Client(token)

    try:
        response = client.sale.delivery.handler.add(
            code="uber",
            name="Uber",
            settings={
                "CALCULATE_URL": "https://gateway.bx/calculate.php",
                "CREATE_DELIVERY_REQUEST_URL": "https://gateway.bx/create_delivery_request.php",
                "CANCEL_DELIVERY_REQUEST_URL": "https://gateway.bx/cancel_delivery_request.php",
                "HAS_CALLBACK_TRACKING_SUPPORT": "Y",
                "CONFIG": [
                    {
                        "TYPE": "STRING",
                        "CODE": "MY_FIRST_SETTING",
                        "NAME": "My first setting",
                    },
                    {
                        "TYPE": "STRING",
                        "CODE": "MY_SECOND_SETTING",
                        "NAME": "My second setting",
                    },
                ],
            },
            profiles=[
                {
                    "NAME": "Taxi",
                    "CODE": "TAXI",
                    "DESCRIPTION": "Taxi Delivery",
                },
                {
                    "NAME": "Cargo",
                    "CODE": "CARGO",
                    "DESCRIPTION": "Cargo Delivery",
                },
            ],
        ).response
        print(response.result)
    except BitrixAPIError as error:
        print(error)
    ```


- PHP

    ```php
    <?php
    // composer require bitrix24/b24phpsdk:"^3.0"
    require_once 'vendor/autoload.php';

    use Bitrix24\SDK\Services\ServiceBuilderFactory;
    use Symfony\Component\EventDispatcher\EventDispatcher;
    use Monolog\Logger;
    use Monolog\Handler\StreamHandler;

    $log = new Logger('b24');
    $log->pushHandler(new StreamHandler('php://stdout'));

    $sb = (new ServiceBuilderFactory(new EventDispatcher(), $log))
        ->initFromWebhook('https://your-domain.bitrix24.ru/rest/USER_ID/TOKEN/');

    $result = $sb->getSaleScope()->deliveryHandler()->add([
        'CODE' => 'uber',
        'NAME' => 'Uber',
        'SETTINGS' => [
            'CALCULATE_URL' => 'https://gateway.bx/calculate.php',
            'CREATE_DELIVERY_REQUEST_URL' => 'https://gateway.bx/create_delivery_request.php',
            'CANCEL_DELIVERY_REQUEST_URL' => 'https://gateway.bx/cancel_delivery_request.php',
            'HAS_CALLBACK_TRACKING_SUPPORT' => 'Y',
            'CONFIG' => [
                [
                    'TYPE' => 'STRING',
                    'CODE' => 'MY_FIRST_SETTING',
                    'NAME' => 'My first setting',
                ],
                [
                    'TYPE' => 'STRING',
                    'CODE' => 'MY_SECOND_SETTING',
                    'NAME' => 'My second setting',
                ],
            ],
        ],
        'PROFILES' => [
            [
                'NAME' => 'Taxi',
                'CODE' => 'TAXI',
                'DESCRIPTION' => 'Taxi Delivery',
            ],
            [
                'NAME' => 'Cargo',
                'CODE' => 'CARGO',
                'DESCRIPTION' => 'Cargo Delivery',
            ],
        ],
    ]);

    echo '<PRE>';
    print_r($result->getId());
    echo '</PRE>';
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.delivery.handler.add", &json!({
        "CODE": "uber",
        "NAME": "Uber",
        "SETTINGS": {
            "CALCULATE_URL": "https://delivery.example/calculate.php",
            "CREATE_DELIVERY_REQUEST_URL": "https://delivery.example/create_delivery_request.php",
            "CANCEL_DELIVERY_REQUEST_URL": "https://delivery.example/cancel_delivery_request.php",
            "HAS_CALLBACK_TRACKING_SUPPORT": "Y",
            "CONFIG": [
                {
                    "TYPE": "STRING",
                    "CODE": "MY_FIRST_SETTING",
                    "NAME": "My first setting"
                },
                {
                    "TYPE": "STRING",
                    "CODE": "MY_SECOND_SETTING",
                    "NAME": "My second setting"
                }
            ]
        },
        "PROFILES": [
            {"NAME": "Taxi", "CODE": "TAXI", "DESCRIPTION": "Taxi Delivery"},
            {"NAME": "Cargo", "CODE": "CARGO", "DESCRIPTION": "Cargo Delivery"}
        ]
    })).await?;
    ```

{% endlist %}

Если обработчик успешно добавлен, метод вернет его идентификатор.

```json
{
    "result": 23
}
```

## 2. Создадим службу доставки {#second}

Создадим службу доставки с помощью метода [sale.delivery.add](../../api-reference/sale/delivery/delivery/sale-delivery-add.md). В метод передадим следующие параметры:

- `REST_CODE` — символьный код обработчика службы доставки. Укажем `uber`, который задали на первом шаге.

- `NAME` — название службы доставки, например, `Uber Taxi`.

- `CURRENCY` — символьный код валюты. Передадим `RUB`. Получить список валют можно с помощью метода [crm.currency.list](../../api-reference/crm/currency/crm-currency-list.md).

- `ACTIVE` — флаг активности службы доставки. Укажем `Y`.

- `CONFIG` — значения настроек обработчика. Передаем значения для `MY_FIRST_SETTING` и `MY_SECOND_SETTING`, которые задали на первом шаге.

{% list tabs %}

- JS

    ```js
    const response = await $b24.actions.v2.call.make({
        method: 'sale.delivery.add',
        params: {
            REST_CODE: "uber",
            NAME: "Uber Taxi",
            CURRENCY: "RUB",
            ACTIVE: "Y",
            CONFIG: [
                {
                    CODE: "MY_FIRST_SETTING",
                    VALUE: "My first setting value",
                },
                {
                    CODE: "MY_SECOND_SETTING",
                    VALUE: "My second setting value",
                },
            ]
        },
        requestId: 'delivery-add'
    })

    if (response.isSuccess) {
        console.info(response.getData().result)
    } else {
        console.error(response.getErrorMessages().join('; '))
    }
    ```

- Python

    ```python
    try:
        response = client.sale.delivery.add(
            rest_code="uber",
            name="Uber Taxi",
            currency="RUB",
            active=True,
            config=[
                {
                    "CODE": "MY_FIRST_SETTING",
                    "VALUE": "My first setting value",
                },
                {
                    "CODE": "MY_SECOND_SETTING",
                    "VALUE": "My second setting value",
                },
            ],
        ).response
        print(response.result)
    except BitrixAPIError as error:
        print(error)
    ```


- PHP

    ```php
    $result = $sb->getSaleScope()->delivery()->add([
        'REST_CODE' => 'uber',
        'NAME' => 'Uber Taxi',
        'CURRENCY' => 'RUB',
        'ACTIVE' => 'Y',
        'CONFIG' => [
            [
                'CODE' => 'MY_FIRST_SETTING',
                'VALUE' => 'My first setting value',
            ],
            [
                'CODE' => 'MY_SECOND_SETTING',
                'VALUE' => 'My second setting value',
            ],
        ]
    ]);

    echo '<PRE>';
    print_r($result->getParent()->ID);
    echo '</PRE>';
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.delivery.add", &json!({
        "REST_CODE": "uber",
        "NAME": "Uber Taxi",
        "CURRENCY": "RUB",
        "ACTIVE": "Y",
        "CONFIG": [
            {"CODE": "MY_FIRST_SETTING", "VALUE": "My first setting value"},
            {"CODE": "MY_SECOND_SETTING", "VALUE": "My second setting value"}
        ]
    })).await?;
    ```

{% endlist %}

Если служба доставки успешно создана, метод вернет объект родительской службы и массив профилей. Сохраните идентификаторы профилей из массива `profiles`: они понадобятся для привязки свойств отгрузки и дополнительных услуг.

```json
{
    "result": {
        "parent": {
            "NAME": "Uber Taxi",
            "ACTIVE": "Y",
            "CURRENCY": "RUB",
            "ID": 226,
            "PARENT_ID": null
        },
        "profiles": [
            {
                "NAME": "Taxi",
                "ACTIVE": "Y",
                "ID": 227,
                "PARENT_ID": 226
            },
            {
                "NAME": "Cargo",
                "ACTIVE": "Y",
                "ID": 228,
                "PARENT_ID": 226
            }
        ]
    }
}
```

## 3. Создадим свойства отгрузки {#third}

В отгрузке менеджер указывает адрес отправки и адрес доставки. Последовательно создадим два свойства `Address From` и `Address To` с помощью метода [sale.shipmentproperty.add](../../api-reference/sale/shipment-property/sale-shipment-property-add.md).

В примерах используются `personTypeId: 3` и `propsGroupId: 6`. Если в вашем Битрикс24 другие типы плательщиков или группы свойств, подставьте значения, полученные методами [sale.persontype.list](../../api-reference/sale/person-type/sale-person-type-list.md) и [sale.propertygroup.list](../../api-reference/sale/property-group/sale-property-group-list.md).

### Свойство Address From

В метод передадим объект `fields` со значениями полей свойства `Address From`.

- `personTypeId` — идентификатор типа плательщика. Передадим `3`. Список типов можно получить с помощью метода [sale.persontype.list](../../api-reference/sale/person-type/sale-person-type-list.md).

- `propsGroupId` — идентификатор группы свойств. Укажем `6`. Список групп можно получить методом [sale.propertygroup.list](../../api-reference/sale/property-group/sale-property-group-list.md).

- `name` — название свойства отгрузки. Укажем `Address From`.

- `active` — флаг активности. Передадим `Y`.

- `sort` — сортировка.

- `type` — тип свойства отгрузки. Передадим `ADDRESS`. Список возможных значений смотрите в документации метода [sale.shipmentproperty.add](../../api-reference/sale/shipment-property/sale-shipment-property-add.md).

- `required` — флаг, обязательное ли свойство. Укажем `Y`.

- `isAddressFrom` — флаг, используется ли свойство отгрузки как адрес отправителя. Передадим `Y`.

{% list tabs %}

- JS

    ```js
    const response = await $b24.actions.v2.call.make({
        method: 'sale.shipmentproperty.add',
        params: {
            fields: {
                personTypeId: 3,
                propsGroupId: 6,
                name: "Address From",
                active: "Y",
                sort: "100",
                type: "ADDRESS",
                required: "Y",
                isAddressFrom: "Y"
            }
        },
        requestId: 'shipmentproperty-add-from'
    })

    if (response.isSuccess) {
        console.info(response.getData().result)
    } else {
        console.error(response.getErrorMessages().join('; '))
    }
    ```

- Python

    ```python
    try:
        response = client.sale.shipmentproperty.add(
            fields={
                "personTypeId": 3,
                "propsGroupId": 6,
                "name": "Address From",
                "active": "Y",
                "sort": "100",
                "type": "ADDRESS",
                "required": "Y",
                "isAddressFrom": "Y",
            },
        ).response
        print(response.result)
    except BitrixAPIError as error:
        print(error)
    ```


- PHP

    ```php
    $result = $sb->getSaleScope()->shipmentProperty()->add([
        'personTypeId' => 3,
        'propsGroupId' => 6,
        'name' => 'Address From',
        'active' => 'Y',
        'sort' => '100',
        'type' => 'ADDRESS',
        'required' => 'Y',
        'isAddressFrom' => 'Y'
    ]);

    echo '<PRE>';
    print_r($result->getId());
    echo '</PRE>';
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.shipmentproperty.add", &json!({
        "fields": {
            "personTypeId": 3,
            "propsGroupId": 6,
            "name": "Address From",
            "active": "Y",
            "sort": "100",
            "type": "ADDRESS",
            "required": "Y",
            "isAddressFrom": "Y"
        }
    })).await?;
    ```

{% endlist %}

Если свойство успешно добавлено, метод вернет объект `property` с идентификатором свойства. Сохраните значение `property.id`: оно понадобится для привязки свойства к профилям доставки.

```json
{
    "result": {
        "property": {
            "id": 102,
            "name": "Address From",
            "isAddressFrom": "Y",
            "isAddressTo": "N",
            "type": "ADDRESS"
        }
    }
}
```

### Свойство Address To

В объекте `fields` для свойства `Address To` передаем название `Address To`. Остальные параметры — аналогично `Address From`.

{% list tabs %}

- JS

    ```js
    const response = await $b24.actions.v2.call.make({
        method: 'sale.shipmentproperty.add',
        params: {
            fields: {
                personTypeId: 3,
                propsGroupId: 6,
                name: "Address To",
                active: "Y",
                sort: "100",
                type: "ADDRESS",
                required: "Y",
                isAddressTo: "Y"
            }
        },
        requestId: 'shipmentproperty-add-to'
    })

    if (response.isSuccess) {
        console.info(response.getData().result)
    } else {
        console.error(response.getErrorMessages().join('; '))
    }
    ```

- Python

    ```python
    try:
        response = client.sale.shipmentproperty.add(
            fields={
                "personTypeId": 3,
                "propsGroupId": 6,
                "name": "Address To",
                "active": "Y",
                "sort": "100",
                "type": "ADDRESS",
                "required": "Y",
                "isAddressTo": "Y",
            },
        ).response
        print(response.result)
    except BitrixAPIError as error:
        print(error)
    ```


- PHP

    ```php
    $result = $sb->getSaleScope()->shipmentProperty()->add([
        'personTypeId' => 3,
        'propsGroupId' => 6,
        'name' => 'Address To',
        'active' => 'Y',
        'sort' => '100',
        'type' => 'ADDRESS',
        'required' => 'Y',
        'isAddressTo' => 'Y'
    ]);

    echo '<PRE>';
    print_r($result->getId());
    echo '</PRE>';
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.shipmentproperty.add", &json!({
        "fields": {
            "personTypeId": 3,
            "propsGroupId": 6,
            "name": "Address To",
            "active": "Y",
            "sort": "100",
            "type": "ADDRESS",
            "required": "Y",
            "isAddressTo": "Y"
        }
    })).await?;
    ```

{% endlist %}

Если свойство успешно добавлено, метод вернет объект `property` с идентификатором свойства. Сохраните значение `property.id`: оно понадобится для привязки свойства к профилям доставки.

```json
{
    "result": {
        "property": {
            "id": 103,
            "name": "Address To",
            "isAddressFrom": "N",
            "isAddressTo": "Y",
            "type": "ADDRESS"
        }
    }
}
```

## 4. Привяжем свойства отгрузки к службе доставки

Чтобы привязать свойства `Address From` и `Address To` к профилям `Taxi` и `Cargo`, вызовем метод [sale.propertyRelation.add](../../api-reference/sale/property-relation/sale-property-relation-add.md) четыре раза. В метод передадим объект `fields` со значениями полей для привязки свойств.

- `entityId` — идентификатор профиля доставки. Для профиля `Taxi` передадим `227`, для `Cargo` — `228`, которые были получены [на втором шаге](#second).

- `entityType` — тип объекта. Возможные значения: `P` — платежная система, `D` — доставка, `L` — лендинг, `T` — торговая платформа. Укажем значение `D`.

- `propertyId` — идентификатор свойства. Для `Address From` укажем `102`, для `Address To` — `103`, которые были получены [на третьем шаге](#third).

Значения `227`, `228`, `102` и `103` — демонстрационные. В рабочем сценарии подставьте идентификаторы из ответов методов `sale.delivery.add` и `sale.shipmentproperty.add`.

{% list tabs %}

- JS

    ```js
    const response = await $b24.actions.v2.call.make({
        method: 'sale.propertyRelation.add',
        params: {
            fields: {
                entityId: 227,
                entityType: 'D',
                propertyId: 102
            }
        },
        requestId: 'propertyrelation-add'
    })

    if (response.isSuccess) {
        console.info(response.getData().result)
    } else {
        console.error(response.getErrorMessages().join('; '))
    }
    ```

- Python

    ```python
    try:
        response = client.sale.propertyrelation.add(
            fields={
                "entityId": 227,
                "entityType": "D",
                "propertyId": 102,
            },
        ).response
        print(response.result)
    except BitrixAPIError as error:
        print(error)
    ```


- PHP

    ```php
    $result = $sb->getSaleScope()->propertyRelation()->add([
        'entityId' => 227,
        'entityType' => 'D',
        'propertyId' => 102
    ]);
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.propertyRelation.add", &json!({"fields": {"entityId": 227, "entityType": "D", "propertyId": 102}})).await?;
    ```

{% endlist %}

Вызываем метод [sale.propertyRelation.add](../../api-reference/sale/property-relation/sale-property-relation-add.md) по очереди.

1. Служба `Taxi`, свойство `Address From` — передаем `entityId: 227, propertyId: 102`.

2. Служба `Taxi`, свойство `Address To` — передаем `entityId: 227, propertyId: 103`.

3. Служба `Cargo`, свойство `Address From` — передаем `entityId: 228, propertyId: 102`.

4. Служба `Cargo`, свойство `Address To` — передаем `entityId: 228, propertyId: 103`.

Если привязки успешно добавлены, метод вернет объекты с информацией о них.

```json
{
    "result": {
        "propertyRelation": {
            "entityId": 227,
            "entityType": "D",
            "propertyId": 102
        }
    }
}
```

## 5. Добавим услуги в службы доставки

Чтобы добавить дополнительную услугу в службу доставки, вызовем метод [sale.delivery.extra.service.add](../../api-reference/sale/delivery/extra-service/sale-delivery-extra-service-add.md). В него передадим следующие параметры:

- `DELIVERY_ID` — идентификатор службы доставки, к которой будет привязана услуга. Для профиля `Taxi` укажем идентификатор `227`, который получен [на втором шаге](#second). Для других профилей подставьте собственный идентификатор. Получить список идентификаторов служб доставки можно с помощью метода [sale.delivery.getlist](../../api-reference/sale/delivery/delivery/sale-delivery-get-list.md).

- `ACTIVE` — флаг активности услуги. Возможные значения: `Y` — да, `N` — нет. Передадим `Y`.

- `CODE` — символьный код услуги. Укажем `door_delivery`.

- `NAME` — название услуги, например, `Door Delivery`.

- `TYPE` — тип услуги. Возможные значения: `enum` — список, `checkbox` — единичная услуга, `quantity` — количественная услуга. Укажем `checkbox`.

- `PRICE` — стоимость услуги типа в валюте службы доставки. Укажем `1000`.

    {% note info "" %}

    Для услуг типа `enum` стоимость указывается с помощью параметра `ITEMS`. Подробнее читайте в документации к методу [sale.delivery.extra.service.add](../../api-reference/sale/delivery/extra-service/sale-delivery-extra-service-add.md).

    {% endnote %}

{% list tabs %}

- JS

    ```js
    const response = await $b24.actions.v2.call.make({
        method: 'sale.delivery.extra.service.add',
        params: {
            DELIVERY_ID: 227,
            ACTIVE: "Y",
            CODE: "door_delivery",
            NAME: "Door Delivery",
            TYPE: "checkbox",
            PRICE: 1000
        },
        requestId: 'delivery-extra-service-add'
    })

    if (response.isSuccess) {
        console.info(response.getData().result)
    } else {
        console.error(response.getErrorMessages().join('; '))
    }
    ```

- Python

    ```python
    try:
        response = client.sale.delivery.extra.service.add(
            delivery_id=227,
            type="checkbox",
            name="Door Delivery",
            active=True,
            code="door_delivery",
            price=1000.0,
        ).response
        print(response.result)
    except BitrixAPIError as error:
        print(error)
    ```


- PHP

    ```php
    $result = $sb->getSaleScope()->deliveryExtraService()->add([
        'DELIVERY_ID' => 227,
        'ACTIVE' => 'Y',
        'CODE' => 'door_delivery',
        'NAME' => 'Door Delivery',
        'TYPE' => 'checkbox',
        'PRICE' => 1000,
    ]);

    echo '<PRE>';
    print_r($result->getId());
    echo '</PRE>';
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.delivery.extra.service.add", &json!({
        "DELIVERY_ID": 227,
        "ACTIVE": "Y",
        "CODE": "door_delivery",
        "NAME": "Door Delivery",
        "TYPE": "checkbox",
        "PRICE": 1000
    })).await?;
    ```

{% endlist %}

Если услуга добавлена, метод вернет идентификатор в параметре `result`.

```json
{
    "result": 140
}
```

## Проверим результат

Откройте карточку CRM с отгрузкой и проверьте, что в списке доставок доступна служба `Uber Taxi`, ее профили `Taxi` и `Cargo`, адресные свойства `Address From` и `Address To`, а также услуга `Door Delivery`.

Через REST проверьте созданные объекты методами [sale.delivery.getlist](../../api-reference/sale/delivery/delivery/sale-delivery-get-list.md), [sale.shipmentproperty.list](../../api-reference/sale/shipment-property/sale-shipment-property-list.md), [sale.propertyRelation.list](../../api-reference/sale/property-relation/sale-property-relation-list.md) и [sale.delivery.extra.service.get](../../api-reference/sale/delivery/extra-service/sale-delivery-extra-service-get.md).

{% list tabs %}

- JS

    ```js
    const deliveryResponse = await $b24.actions.v2.call.make({
        method: 'sale.delivery.getlist',
        params: {
            SELECT: ['ID', 'NAME', 'PARENT_ID', 'ACTIVE'],
            FILTER: { '=NAME': 'Uber Taxi' },
        },
        requestId: 'delivery-getlist-check',
    })

    const propertyResponse = await $b24.actions.v2.call.make({
        method: 'sale.shipmentproperty.list',
        params: {
            select: ['id', 'name', 'isAddressFrom', 'isAddressTo'],
            filter: { '=name': ['Address From', 'Address To'] },
        },
        requestId: 'shipmentproperty-list-check',
    })

    const relationResponse = await $b24.actions.v2.call.make({
        method: 'sale.propertyRelation.list',
        params: {
            select: ['entityId', 'entityType', 'propertyId'],
            filter: { entityId: 227, entityType: 'D' },
        },
        requestId: 'propertyrelation-list-check',
    })

    const extraServiceResponse = await $b24.actions.v2.call.make({
        method: 'sale.delivery.extra.service.get',
        params: { DELIVERY_ID: 227 },
        requestId: 'delivery-extra-service-get-check',
    })

    console.log(deliveryResponse.getData().result)
    console.log(propertyResponse.getData().result)
    console.log(relationResponse.getData().result)
    console.log(extraServiceResponse.getData().result)
    ```

- Python

    ```python
    deliveries = token.call_method(
        "sale.delivery.getlist",
        {
            "SELECT": ["ID", "NAME", "PARENT_ID", "ACTIVE"],
            "FILTER": {"=NAME": "Uber Taxi"},
        },
    )
    properties = token.call_method(
        "sale.shipmentproperty.list",
        {
            "select": ["id", "name", "isAddressFrom", "isAddressTo"],
            "filter": {"=name": ["Address From", "Address To"]},
        },
    )
    relations = token.call_method(
        "sale.propertyRelation.list",
        {
            "select": ["entityId", "entityType", "propertyId"],
            "filter": {"entityId": 227, "entityType": "D"},
        },
    )
    extra_services = token.call_method(
        "sale.delivery.extra.service.get",
        {"DELIVERY_ID": 227},
    )

    print(deliveries)
    print(properties)
    print(relations)
    print(extra_services)
    ```


- PHP

    ```php
    $deliveryResponse = $sb->core->call('sale.delivery.getlist', [
        'SELECT' => ['ID', 'NAME', 'PARENT_ID', 'ACTIVE'],
        'FILTER' => ['=NAME' => 'Uber Taxi'],
    ]);

    $propertyResponse = $sb->core->call('sale.shipmentproperty.list', [
        'select' => ['id', 'name', 'isAddressFrom', 'isAddressTo'],
        'filter' => ['=name' => ['Address From', 'Address To']],
    ]);

    $relationResponse = $sb->core->call('sale.propertyRelation.list', [
        'select' => ['entityId', 'entityType', 'propertyId'],
        'filter' => ['entityId' => 227, 'entityType' => 'D'],
    ]);

    $extraServiceResponse = $sb->core->call('sale.delivery.extra.service.get', [
        'DELIVERY_ID' => 227,
    ]);

    print_r($deliveryResponse->getResponseData()->getResult());
    print_r($propertyResponse->getResponseData()->getResult());
    print_r($relationResponse->getResponseData()->getResult());
    print_r($extraServiceResponse->getResponseData()->getResult());
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("sale.delivery.getlist", &json!({
        "SELECT": ["ID", "NAME", "PARENT_ID", "ACTIVE"],
        "FILTER": {"=NAME": "Uber Taxi"}
    })).await?;
    let result2: Value = client.call_json("sale.shipmentproperty.list", &json!({
        "select": ["id", "name", "isAddressFrom", "isAddressTo"],
        "filter": {"=name": ["Address From", "Address To"]}
    })).await?;
    let result3: Value = client.call_json("sale.propertyRelation.list", &json!({
        "select": ["entityId", "entityType", "propertyId"],
        "filter": {"entityId": 227, "entityType": "D"}
    })).await?;
    let result4: Value = client.call_json("sale.delivery.extra.service.get", &json!({"DELIVERY_ID": 227})).await?;
    ```

{% endlist %}

Успешное выполнение сценария подтверждают данные из ответов методов:

- `sale.delivery.add` вернул родительскую службу в объекте `parent` и профили в массиве `profiles`
- `sale.shipmentproperty.add` вернул идентификаторы свойств `Address From` и `Address To`
- `sale.propertyRelation.add` вернул привязки свойств к профилям доставки
- `sale.delivery.extra.service.add` вернул идентификатор дополнительной услуги

## Оповещения о статусах доставки

Чтобы отправлять уведомления о ходе доставки, можно использовать методы группы [sale.delivery.request.\*](../../api-reference/sale/delivery/delivery-request/index.md).

#|
|| **Метод** | **Описание** ||
|| [sale.delivery.request.update](../../api-reference/sale/delivery/delivery-request/sale-delivery-request-update.md) | Обновляет объект заказа на доставку: статус и набор его свойств ||
|| [sale.delivery.request.sendmessage](../../api-reference/sale/delivery/delivery-request/sale-delivery-request-send-message.md) | Посылает сообщение менеджеру или грузополучателю о текущем статусе заказа на доставку ||
|| [sale.delivery.request.delete](../../api-reference/sale/delivery/delivery-request/sale-delivery-request-delete.md) | Сообщает об отмене заказа на доставку на стороне внешней системы и пытается отменить заказ на доставку на стороне Битрикс24 ||
|#

## Ошибки и диагностика {#errors}

Если метод вернул ошибку, проверьте данные запроса и значения, которые передаются между шагами.

#|
|| **Код или текст ошибки** | **Причина и действие** ||
|| `ACCESS_DENIED` | Метод вызвал пользователь без прав администратора ||
|| `ERROR_CHECK_FAILURE` | Не передан обязательный параметр или значение не прошло проверку. Проверьте `CODE`, `NAME`, `SETTINGS`, `PROFILES`, `REST_CODE`, `CURRENCY`, `fields` и `DELIVERY_ID` ||
|| `ERROR_HANDLER_ALREADY_EXIST` | Обработчик с таким `CODE` уже есть. Укажите другой код или используйте существующий обработчик ||
|| `ERROR_HANDLER_NOT_FOUND` | Служба доставки создается с `REST_CODE`, для которого нет обработчика. Проверьте, что `REST_CODE` совпадает с `CODE` из первого шага ||
|| `ERROR_DELIVERY_ADD`, `ERROR_HANDLER_ADD`, `ERROR_EXTRA_SERVICE_ADD` | Ошибка при добавлении службы, обработчика или услуги. Подробности смотрите в `error_description` ||
|| `ERROR_DELIVERY_NOT_FOUND` | Служба доставки с указанным `DELIVERY_ID` не найдена. Для услуги передавайте идентификатор профиля доставки ||
|| `Required fields: entityId` | В привязке свойства не передан идентификатор профиля доставки. Возьмите его из массива `profiles` ответа `sale.delivery.add` ||
|| `201650000001` | Такая привязка свойства уже существует. Повторный запуск примера не требует создавать ее заново ||
|| `201650000002` | Свойство не найдено. Проверьте `propertyId` из ответа `sale.shipmentproperty.add` ||
|#

## Что важно учитывать

- Повторный запуск примера с тем же `CODE` может вернуть ошибку, потому что код обработчика должен быть уникальным
- Профили доставки создаются на втором шаге. Их идентификаторы нужно сохранить до настройки свойств и услуг
- Внешний сервис должен принимать запросы по HTTPS-адресам, указанным в настройках обработчика, и проверять их по правилам из раздела [Безопасность](#security)

## Продолжите изучение

- [Вебхуки при работе с доставками](../../api-reference/sale/delivery/webhooks/index.md)
- [Службы доставки](../../api-reference/sale/delivery/delivery/index.md)
- [Свойства отгрузки](../../api-reference/sale/shipment-property/index.md)
- [Дополнительные услуги служб доставки](../../api-reference/sale/delivery/extra-service/index.md)
