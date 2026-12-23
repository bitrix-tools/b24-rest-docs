# Как создать канал поддержки через открытую линию Битрикс24 Network

> Scope: [`imopenlines`](../../api-reference/scopes/permissions.md)
>
> Кто может выполнить методы: любой пользователь

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

С помощью открытой линии Битрикс24 Network можно организовать поддержку пользователей приложения. После выполнения сценария пользователь получит в мессенджере приветственное сообщение от имени открытой линии поддержки.

Сценарий связывает два Битрикс24:

- Битрикс24 поддержки — в нем подключен канал «Битрикс24 Network» и настроена открытая линия. Отсюда берется код коннектора
- Битрикс24 пользователя — в нем установлено приложение, которое вызывает оба метода и отправляет приветствие пользователю

Сценарий состоит из двух шагов.

1. Подключить открытую линию методом [imopenlines.network.join](../../api-reference/imopenlines/openlines/imopenlines-network-join.md)
2. Отправить пользователю приветствие методом [imopenlines.network.message.add](../../api-reference/imopenlines/openlines/imopenlines-network-message-add.md)

Идентификатор network-бота из шага 1 для отправки сообщения не требуется.

## Подготовьте приложение и открытую линию

### Подготовьте приложение

В Битрикс24 пользователя подготовьте локальное приложение без интерфейса.

1. Подготовьте адрес обработчика, доступный из интернета, например `https://example.com/handler`
2. Создайте [локальное приложение с обработчиком установки](../../settings/app-installation/local-apps/installation-callback.md): оставьте пустыми поля «Название пункта меню» и выключенной опцию «Приложение само завершает установку»
3. В поле «Путь для первоначальной установки» укажите адрес обработчика и предоставьте приложению право [`imopenlines`](../../api-reference/scopes/permissions.md)

Обработчик доступен из интернета, поэтому прежде чем использовать токены, проверьте их методом `app.info` по [инструкции для обработчика установки](../../settings/app-installation/local-apps/installation-callback.md). Храните токены только на сервере и не записывайте их в журнал.

Все фрагменты кода ниже — части этого обработчика установки: выполните их по порядку после инициализации SDK.

### Настройте открытую линию

Следующие действия выполните в Битрикс24 поддержки.

1. Откройте раздел «Контакт-центр» и подключите канал коммуникации «Битрикс24 Network»
2. Укажите название и краткое описание, добавьте аватар — по ним пользователи смогут узнать канал поддержки
3. Создайте новую открытую линию поддержки или выберите существующую
4. Сохраните настройки и скопируйте значение поля «Код» на странице коннектора

### Подготовьте значения

- `connectorCode` — код коннектора из поля «Код». Это строка из 32 символов
- `userId` — идентификатор пользователя из `auth[user_id]` в данных установки приложения. Чтобы написать другому сотруднику Битрикс24 пользователя, передайте его идентификатор
- `message` — непустой текст приветствия

Обычно одному пользователю от имени линии можно отправить одно сообщение за 7 дней. Ограничение не действует при NFR-лицензии и в коробочной версии с константой `IMOPENLINES_NETWORK_LIMIT`. Для повторной проверки сценария выберите другого пользователя.

Параметр `CODE` содержит только код коннектора. В примерах ниже OAuth-токен подставляет клиент SDK. При прямом REST-запросе без SDK токен передается отдельным параметром `auth` или `access_token`, а не внутри параметров метода.

### Инициализируйте SDK

Подготовьте функции инициализации по [примеру обработки данных события](./index.md#sdk-init). Событие установки приходит POST-запросом в формате `application/x-www-form-urlencoded`. В обработчике установки получите из него `auth` и создайте клиент SDK. Функция `unflatten` для Python приведена в разделе «Примите событие в обработчике» той же страницы.

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- JS

    ```js
    // Express с app.use(express.urlencoded({ extended: true }))
    const auth = req.body.auth || {}
    const $b24 = makeClient(oauthParamsFromEvent(auth))
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError

    # Flask: unflatten собирает ключи вида auth[user_id] во вложенный словарь
    auth = unflatten(request.form).get("auth", {})
    client, token = make_client(auth)
    ```


- PHP

    ```php
    $auth = (array)($_POST['auth'] ?? []);
    $b24 = makeServiceBuilder($auth);
    ```
{% endlist %}

В примере инициализации PHP-клиента указан scope `imbot,task`. Для сценария поддержки замените его на `imopenlines`.

## 1. Подключите открытую линию

Передайте код коннектора в параметр `CODE` метода [imopenlines.network.join](../../api-reference/imopenlines/openlines/imopenlines-network-join.md). В примерах замените демонстрационное значение `connectorCode` своим кодом. Если линия уже подключена, метод вернет идентификатор существующего network-бота. Если подключение не удалось, остановите обработчик: без network-бота сообщение на шаге 2 не отправится.

{% list tabs %}

- JS

    ```js
    const connectorCode = 'a588e1a88baaf301b9d0b0b33b1eefc2'

    try {
        const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.network.join',
            params: { CODE: connectorCode },
            requestId: 'network-join',
        })

        if (!response.isSuccess) {
            throw new Error(response.getErrorMessages().join('; '))
        }
    } catch (error) {
        // Ошибка API, транспорта или SDK — шаг 2 не выполняем
        console.error(error)
        return
    }
    ```

- Python

    ```python
    connector_code = "a588e1a88baaf301b9d0b0b33b1eefc2"

    try:
        response = client.imopenlines.network.join(
            code=connector_code,
        ).response
    except BitrixAPIError as error:
        print(f"Ошибка подключения открытой линии: {error}")
        return
    ```


- PHP

    ```php
    $connectorCode = 'a588e1a88baaf301b9d0b0b33b1eefc2';

    try {
        $response = $b24->core->call('imopenlines.network.join', [
            'CODE' => $connectorCode,
        ]);
    } catch (Throwable $e) {
        echo $e->getMessage();
        return;
    }
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("imopenlines.network.join", &json!({"CODE": std::env::var("CONNECTOR_CODE")?})).await?;
    ```

{% endlist %}

Успешный ответ:

```json
{
    "result": 123
}
```

Значение `result` — идентификатор network-бота, который представляет открытую линию в чатах Битрикс24.

## 2. Отправьте приветственное сообщение

Передайте тот же код коннектора, ID пользователя и текст в метод [imopenlines.network.message.add](../../api-reference/imopenlines/openlines/imopenlines-network-message-add.md). Метод не работает с сессионной авторизацией: в обработчике приложения используйте OAuth-токен из тела события.

{% list tabs %}

- JS

    ```js
    // connectorCode — из шага 1
    const userId = Number(auth.user_id)
    const message = 'Спасибо за установку! Если будут вопросы — пишите в этот чат. Хорошего дня! :)'

    try {
        const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.network.message.add',
            params: {
                CODE: connectorCode,
                MESSAGE: message,
                USER_ID: userId,
            },
            requestId: 'network-message',
        })

        if (!response.isSuccess) {
            throw new Error(response.getErrorMessages().join('; '))
        }
    } catch (error) {
        // Ошибка API, транспорта или SDK
        console.error(error)
    }
    ```

- Python

    ```python
    # connector_code — из шага 1
    user_id = int(auth["user_id"])
    message = "Спасибо за установку! Если будут вопросы — пишите в этот чат. Хорошего дня! :)"

    try:
        response = client.imopenlines.network.message.add(
            code=connector_code,
            message=message,
            user_id=user_id,
        ).response
    except BitrixAPIError as error:
        print(f"Ошибка отправки сообщения: {error}")
    ```


- PHP

    ```php
    // $connectorCode — из шага 1
    $userId = (int)$auth['user_id'];
    $message = 'Спасибо за установку! Если будут вопросы — пишите в этот чат. Хорошего дня! :)';

    try {
        $response = $b24->core->call('imopenlines.network.message.add', [
            'CODE' => $connectorCode,
            'MESSAGE' => $message,
            'USER_ID' => $userId,
        ]);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```
- Rust

    ```rust
    // OAuth · REST v1
    let result: Value = client.call_json("imopenlines.network.message.add", &json!({"CODE": std::env::var("CONNECTOR_CODE")?, "MESSAGE": "Здравствуйте!", "USER_ID": std::env::var("USER_ID")?.parse::<u64>()?})).await?;
    ```

{% endlist %}

Успешный ответ:

```json
{
    "result": true
}
```

## Проверим результат

Разместите обработчик по адресу из поля «Путь для первоначальной установки» и нажмите в форме приложения *Переустановить* — это может сделать только администратор. Битрикс24 отправит запрос установки, и обработчик выполнит оба шага. Чтобы сверить ответы, на время проверки выводите в журнал значение `result` каждого вызова, но не данные `auth`.

1. В ответе метода [imopenlines.network.join](../../api-reference/imopenlines/openlines/imopenlines-network-join.md) в поле `result` должен быть ID network-бота
2. В ответе метода [imopenlines.network.message.add](../../api-reference/imopenlines/openlines/imopenlines-network-message-add.md) в поле `result` должно быть значение `true`
3. Пользователь, идентификатор которого передали, должен увидеть в мессенджере приветственное сообщение от имени линии

## Ошибки и диагностика

Если открытая линия не подключилась или сообщение не отправилось, определите, какой метод вернул ошибку, и найдите ее код в ответе API или сообщении SDK.

### Ошибки обоих методов

| Код ошибки | Что проверить и исправить |
|---|---|
| `CODE` | Скопируйте значение поля «Код» со страницы коннектора заново |
| `IMBOT_ERROR` | Обратитесь к администратору: модуль `imbot` не установлен |

### Открытая линия не подключается

Проверьте код ошибки метода [imopenlines.network.join](../../api-reference/imopenlines/openlines/imopenlines-network-join.md).

| Код ошибки | Что проверить и исправить |
|---|---|
| `LINE_NOT_FOUND` | В Битрикс24 поддержки убедитесь, что коннектор «Битрикс24 Network» подключен к открытой линии |
| `INACTIVE` | В Битрикс24 поддержки убедитесь, что открытая линия активна |
| `NOT_FOUND` | Код относится к служебным линиям самого Битрикс24 и через REST не подключается. Используйте код своей открытой линии |

После исправления повторно вызовите метод [imopenlines.network.join](../../api-reference/imopenlines/openlines/imopenlines-network-join.md).

### Приветственное сообщение не отправляется

Проверьте код ошибки метода [imopenlines.network.message.add](../../api-reference/imopenlines/openlines/imopenlines-network-message-add.md).

| Код ошибки | Что проверить и исправить |
|---|---|
| `WRONG_AUTH_TYPE` | Используйте OAuth-токен из данных установки приложения, а не сессионную авторизацию |
| `NOT_FOUND` | Network-бот с этим кодом не подключен в Битрикс24 пользователя или код относится к служебной линии Битрикс24. Проверьте, что используете код своей открытой линии, и выполните шаг 1 методом `imopenlines.network.join` |
| `USER_ID_EMPTY` | Передайте в параметре `USER_ID` идентификатор пользователя из `auth[user_id]` |
| `USER_MESSAGE_LIMIT` | За последние 7 дней этому пользователю уже отправили сообщение от имени этой линии. Повторите отправку через 7 дней после предыдущей или проверьте сценарий с другим пользователем |
| `MESSAGE_EMPTY` | Передайте непустой текст в параметре `MESSAGE` |
| `WRONG_REQUEST` | Параметры прошли проверку, но сообщение не добавилось. Проверьте значение `USER_ID` и повторите шаг 2 |

## Продолжите изучение

- [Подключить внешнюю открытую линию imopenlines.network.join](../../api-reference/imopenlines/openlines/imopenlines-network-join.md)
- [Отправить сообщение пользователю от имени открытой линии imopenlines.network.message.add](../../api-reference/imopenlines/openlines/imopenlines-network-message-add.md)
- [Открытые линии: обзор методов и событий](../../api-reference/imopenlines/openlines/index.md)
