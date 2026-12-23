# Обзор методов и событий imbot.v2

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

События сообщают боту, что происходит в чатах: пользователь написал боту, вызвал команду, добавил бота в чат. Бот может забирать события сам — режим `fetch`, или получать их от Битрикс24 на свой URL — режим `webhook`.

> Быстрый переход: [все методы и события](#all-methods)

## Режимы доставки событий {#event-modes}

#|
|| **Режим** | **Описание** | **Когда использовать** ||
|| `fetch` | Бот получает события через [imbot.v2.Event.get](./event-get.md) | Для AI-агентов, серверных ботов и интеграций без постоянного HTTP-сервера ||
|| `webhook` | Битрикс24 отправляет события на URL бота через HTTP POST. Адрес задается обязательным полем `fields.webhookUrl` | Для ботов с постоянным HTTP-сервером ||
|#

Режим задают в поле `fields.eventMode` при регистрации бота методом [imbot.v2.Bot.register](../bots/bot-register.md), меняют — методом [imbot.v2.Bot.update](../bots/bot-update.md). Код для обоих режимов — в разделах [Пример опроса в режиме fetch](#polling) и [Пример обработчика в режиме webhook](#webhook-handler).

Данные событий в двух режимах отличаются:

- `fetch` — в событии приходит полный объект бота, поля `auth` в нем нет
- `webhook` — приходит сокращенный объект бота `{id, code}`. Если бота зарегистрировало приложение, в объекте бота есть поле `auth` с токенами

В режиме `webhook` все скалярные значения, например числа и `true`/`false`, приходят строками, поэтому типы нужно приводить явно. Подробнее — [Формат объекта bot](./events.md#bot-format).

### Пример опроса в режиме fetch {#polling}

Бот в цикле вызывает [imbot.v2.Event.get](./event-get.md) и передает в `offset` значение `nextOffset` из предыдущего ответа. Так он подтверждает обработанные события и получает только новые.

```php
require_once('crest.php');

$offset = 0;        // первый вызов — получить все накопившиеся события
$pollInterval = 10; // интервал в секундах при отсутствии новых событий

while (true) {
    $result = CRest::call('imbot.v2.Event.get', [
        'botId'    => 456,
        'botToken' => 'my_bot_token',
        'offset'   => $offset,
        'limit'    => 100,
    ]);

    if (!empty($result['error'])) {
        // offset не меняем: следующий вызов вернет те же события
        error_log('Event.get error: ' . $result['error']);
        sleep($pollInterval * 2);
        continue;
    }

    foreach ($result['result']['events'] as $event) {
        // замените на обработку событий своего бота
        echo $event['type'] . PHP_EOL;
    }

    // следующий вызов подтвердит обработанные события
    $offset = $result['result']['nextOffset'];

    // если есть еще события — запрашиваем их почти сразу, иначе ждем
    sleep($result['result']['hasMore'] ? 2 : $pollInterval);
}
```

### Пример обработчика в режиме webhook {#webhook-handler}

URL обработчика передают в поле `fields.webhookUrl` при регистрации бота. Запрос приходит в формате `application/x-www-form-urlencoded`, поэтому PHP-обработчик читает данные из `$_POST`.

```php
// webhook_handler.php
require_once('crest.php');

if (empty($_POST['event'])) {
    http_response_code(400);
    exit;
}

$eventData = $_POST['data'] ?? [];
$botId     = (int)($eventData['bot']['id'] ?? 0);
// если нажали кнопку в личном диалоге, данных чата в событии нет — берем ID пользователя
$dialogId  = $eventData['chat']['dialogId'] ?? $eventData['user']['id'] ?? '';

switch ($_POST['event']) {
    case 'ONIMBOTV2MESSAGEADD':
        $text = $eventData['message']['text'] ?? '';
        CRest::call('imbot.v2.Chat.Message.send', [
            'botId'    => $botId,
            'botToken' => 'my_bot_token',
            'dialogId' => $dialogId,
            'fields'   => ['message' => 'Получил: ' . $text],
        ]);
        break;

    case 'ONIMBOTV2COMMANDADD':
        CRest::call('imbot.v2.Command.answer', [
            'botId'     => $botId,
            'botToken'  => 'my_bot_token',
            'commandId' => (int)($eventData['command']['id'] ?? 0),
            'messageId' => (int)($eventData['message']['id'] ?? 0),
            'dialogId'  => $dialogId,
            'fields'    => ['message' => 'Команда выполнена'],
        ]);
        break;

    case 'ONIMBOTV2JOINCHAT':
        // бота добавили в чат — отправьте приветствие
        break;

    case 'ONIMBOTV2DELETE':
        // бота удалили — очистите ресурсы
        break;
}

http_response_code(200);
```

## Подписка на события {#subscription}

Подписками на события `ONIMBOTV2*` управляет сама платформа:

- создает подписку при [imbot.v2.Bot.register](../bots/bot-register.md) с `eventMode: "webhook"`
- создает подписку на новый адрес при [imbot.v2.Bot.update](../bots/bot-update.md), если передан новый `webhookUrl`
- удаляет при [imbot.v2.Bot.unregister](../bots/bot-unregister.md) или переходе бота в режим `fetch`, если у приложения не осталось других ботов: подписки общие для всех ботов приложения

Событие любого бота приходит на `webhookUrl` всех ботов этого приложения. Определяйте бота по полю `data.bot.id`. Если у приложения есть другие боты, прежний адрес получает события и после смены `webhookUrl` или удаления бота.

Перед переводом бота из режима `fetch` в `webhook` заберите накопленные события: при переходе очередь `fetch` удаляется. Передайте `webhookUrl` вместе с `eventMode`. Без него новая подписка не создается. Если у приложения нет других ботов с подпиской, события перестанут приходить.

{% note warning "" %}

Вызывать `event.bind` и `event.unbind` вручную не нужно: подписки могут разойтись с теми, что ведет Битрикс24.

{% endnote %}

## Лимиты {#limits}

#|
|| **Ограничение** | **Значение** ||
|| Событий за один вызов [imbot.v2.Event.get](./event-get.md) | 1–1000, по умолчанию 100 ||
|| Срок хранения событий в `fetch`-режиме | 24 часа. Более старые события Битрикс24 удаляет, даже если бот их не получил ||
|| Рекомендуемый интервал опроса в `fetch`-режиме | 5–30 секунд при отсутствии новых событий ||
|| Доставка в `webhook`-режиме | Платформа ожидает HTTP 200. Повторные попытки при сбое не гарантируются ||
|#

## Доступность серверов для отправки и получения событий

В режиме `webhook` Битрикс24 отправляет события на адрес бота. Как проверить, что запрос пришел от Битрикс24, описано в разделе [Структура webhook-уведомления](./events.md#webhook-payload).

{% include notitle [Доступность серверов для отправки и получения событий](../../../../../_includes/events-index.md) %}

## Связь с другими объектами {#relations}

События связывают бота с чатами: по ним бот узнает о сообщениях и командах, а отвечает методами других групп.

**Бот.** События приходят конкретному боту, поэтому в [imbot.v2.Event.get](./event-get.md) передают его `botId`, а при вызове через входящий вебхук — еще и `botToken`. Подробнее — [Боты](../bots/index.md).

**Сообщения.** Чаще всего бот обрабатывает события о сообщениях `ONIMBOTV2MESSAGE*` и реакциях `ONIMBOTV2REACTIONCHANGE`. Ответить на них можно методами группы [Сообщения](../messages/index.md). Боты типа `supervisor` и `personal` могут прочитать сообщение по его ID методом [imbot.v2.Chat.Message.get](../messages/chat-message-get.md), а соседние сообщения — методом [imbot.v2.Chat.Message.getContext](../messages/chat-message-get-context.md).

**Команды.** Вызов слэш-команды приходит событием `ONIMBOTV2COMMANDADD`. Ответить на команду можно методом [imbot.v2.Command.answer](../commands/command-answer.md). Подробнее — [Команды](../commands/index.md).

**Контекст бота.** Если при открытии чата боту передали произвольные данные, например о задаче, из которой открыт чат, они придут в событии `ONIMBOTV2CONTEXTGET`. Подробнее — [Передача контекста боту](../bot-context.md).

**Пользовательские события.** Если нужно читать поток событий мессенджера от имени пользователя, а не бота, используйте методы [im.v2.Event.*](../../im.v2/events/index.md).

## Обзор методов и событий {#all-methods}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять методы: владелец зарегистрированного бота

### Методы

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Event.get](./event-get.md) | Возвращает события бота в режиме `fetch` ||
|#

### События

Чтобы бот работал, ему достаточно обрабатывать `ONIMBOTV2MESSAGEADD`, `ONIMBOTV2COMMANDADD` и `ONIMBOTV2JOINCHAT`, а в режиме `webhook` — еще `ONIMBOTV2DELETE`. Остальные события обрабатывайте, если они нужны вашему боту. Состав данных каждого события описан на странице [Форматы событий imbot.v2](./events.md).

#|
|| **Событие** | **Вызывается** ||
|| [ONIMBOTV2MESSAGEADD](./events.md#onimbotv2messageadd) | При сообщении боту в личном чате, с упоминанием бота или ответом на его сообщение. Боты типа `personal` и `supervisor` получают все сообщения пользователей в групповых чатах, где состоят, кроме сообщений других ботов ||
|| [ONIMBOTV2MESSAGEUPDATE](./events.md#onimbotv2messageupdate) | При редактировании сообщения. Получателей Битрикс24 выбирает по тем же правилам, что у `ONIMBOTV2MESSAGEADD` ||
|| [ONIMBOTV2MESSAGEDELETE](./events.md#onimbotv2messagedelete) | При удалении сообщения. Вместо объекта `message` приходит только `messageId`: если нужен текст удаленного сообщения, сохраните его при получении. Получателей Битрикс24 выбирает по тем же правилам, что у `ONIMBOTV2MESSAGEADD` ||
|| [ONIMBOTV2REACTIONCHANGE](./events.md#onimbotv2reactionchange) | При добавлении или удалении реакции на сообщение бота, если у бота включены реакции ||
|| [ONIMBOTV2COMMANDADD](./events.md#onimbotv2commandadd) | При вызове пользователем слэш-команды бота ||
|| [ONIMBOTV2JOINCHAT](./events.md#onimbotv2joinchat) | При добавлении бота в чат или приглашении его в чат ||
|| [ONIMBOTV2CONTEXTGET](./events.md#onimbotv2contextget) | При открытии диалога с ботом, если передаются контекстные данные ||
|| [ONIMBOTV2DELETE](./events.md#onimbotv2delete) | При удалении бота из системы. Последнее событие, которое получит бот в режиме `webhook`. В режиме `fetch` не приходит: очередь удаляется вместе с ботом ||
|#

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [События в REST API](../../../../events/index.md)
- [Форматы событий imbot.v2](./events.md)
- [{#T}](../../index.md)
- [{#T}](../../entities.md)
- [{#T}](../../migration.md)
- [Боты imbot.v2](../bots/index.md)
- [Команды imbot.v2](../commands/index.md)
- [{#T}](../bot-context.md)
