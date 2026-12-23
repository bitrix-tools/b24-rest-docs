# Чат-боты 2.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

В чат-ботах 2.0 два набора методов:

- методы `imbot.v2` работают от имени бота: регистрируют его, отправляют сообщения, отвечают на команды, управляют файлами и чатами
- методы [im.v2](./im.v2/index.md) работают с мессенджером без регистрации бота: получают события, загружают и скачивают файлы, управляют стикерами. Накопленные события приложение периодически запрашивает само — это режим polling, публичный URL для него не нужен

> Быстрый переход: [все методы](#all-methods)

## Как начать работу {#how-to-start}

Типичный порядок работы с новым API:

1. Зарегистрируйте бота через [imbot.v2.Bot.register](./imbot.v2/bots/bot-register.md).
2. Получайте события бота методом [imbot.v2.Event.get](./imbot.v2/events/event-get.md) или на свой URL — [Режимы доставки событий](#event-modes). Если нужны события мессенджера от имени пользователя, подпишитесь на них методом [im.v2.Event.subscribe](./im.v2/events/event-subscribe.md).
3. Отправьте сообщение методом [imbot.v2.Chat.Message.send](./imbot.v2/messages/chat-message-send.md).
4. Если нужно прочитать другое сообщение чата, получите его по ID методом [imbot.v2.Chat.Message.get](./imbot.v2/messages/chat-message-get.md). Метод доступен только ботам типа `supervisor` и `personal`. Когда пользователь отвечает на чье-то сообщение, исходное приходит в событии в поле `additionalMessages`.
5. Если для ответа нужен контекст диалога, получите соседние сообщения методом [imbot.v2.Chat.Message.getContext](./imbot.v2/messages/chat-message-get-context.md). Он тоже доступен только ботам типа `supervisor` и `personal`.
6. Загружайте файлы через [imbot.v2.File.upload](./imbot.v2/files/file-upload.md) и скачивайте через [imbot.v2.File.download](./imbot.v2/files/file-download.md).

Подробный пошаговый сценарий с cURL-примерами: [Быстрый старт](./quick-start.md).

## Навигация по разделу {#navigation}

#|
|| **Если вам нужно** | **Открывайте подраздел** ||
|| Зарегистрировать бота и управлять его свойствами | [Боты](./imbot.v2/bots/index.md) ||
|| Создать групповой чат, управлять участниками и менеджерами | [Чаты](./imbot.v2/chats/index.md) ||
|| Отправлять, изменять и удалять сообщения, работать с реакциями | [Сообщения](./imbot.v2/messages/index.md) ||
|| Оформить текст BB-кодами, добавить к сообщению вложение или кнопки | [Дополнительные возможности сообщений](./imbot.v2/messages/index.md#extras) ||
|| Зарегистрировать слэш-команды и отвечать на их вызовы | [Команды](./imbot.v2/commands/index.md) ||
|| Показать индикатор действия бота или управлять полем ввода | [Интерфейс чата](./imbot.v2/ui/index.md) ||
|| Получать события бота — сообщения, команды, добавление в чат | [События imbot.v2](./imbot.v2/events/index.md) ||
|| Загружать файлы в чат от имени бота и скачивать их | [Файлы imbot.v2](./imbot.v2/files/index.md) ||
|| Передать боту данные при открытии чата, например ID задачи, чтобы он сразу начал нужный сценарий | [Контекст бота](./imbot.v2/bot-context.md) ||
|| Читать события мессенджера от имени пользователя, без регистрации бота | [Работа с чатом im.v2](./im.v2/index.md) ||
|| Понять структуру объектов Bot, Chat, Message, User, File и Command | [Объекты и поля](./entities.md) ||
|| Перенести существующего бота с `imbot.*` на `imbot.v2` | [Миграция с imbot на imbot.v2](./migration.md) ||
|#

## Авторизация {#auth}

Чат-боты 2.0 поддерживают два способа авторизации.

### Webhook

URL содержит токен авторизации. Такой вариант подходит для локальных интеграций, AI-агентов и тестирования.

```text
POST https://{portal}/rest/{user_id}/{webhook_token}/{method_name}
Content-Type: application/json
```

При webhook-авторизации параметр `botToken` обязателен для методов `imbot.v2`, кроме [imbot.v2.Revision.get](./imbot.v2/revision-get.md). Это произвольная строка, которую вы задаете при регистрации бота и затем используете во всех вызовах от имени этого бота. Сменить токен можно методом [imbot.v2.Bot.update](./imbot.v2/bots/bot-update.md).

Как создать вебхук, описано в разделе [Создание входящего вебхука](./quick-start.md#webhook-create). Для методов `imbot.v2` выберите право `imbot`, для `im.v2` — `im`.

### OAuth

Токен передается параметром `auth`. Такой вариант подходит для приложений из Маркета и внутренних приложений.

```text
POST https://{portal}/rest/{method_name}?auth={access_token}
Content-Type: application/json
```

При OAuth-авторизации параметр `botToken` для `imbot.v2` не нужен, потому что бот привязан к приложению через `client_id`.

## Типы ботов {#bot-types}

Параметр `fields.type` при регистрации бота определяет его поведение в чатах.

#|
|| **Тип** | **Описание** | **Видимость событий в групповых чатах** ||
|| `bot` | Обычный бот. Отвечает, когда к нему обратились в групповом чате или написали лично | Получает сообщения с упоминанием `@bot` и ответы на свои сообщения ||
|| `supervisor` | Системный наблюдатель. Видит все сообщения в чатах, где состоит | Получает сообщения пользователей без упоминания. Сообщения других ботов не приходят ||
|| `personal` | Персональный ассистент. Видит все сообщения в чатах, где состоит | Получает события так же, как `supervisor`. Поиск такого бота среди чатов ограничен для определенных групп пользователей ||
|| `openline` | Бот для Открытых линий | Поведение аналогично `bot` ||
|#

Тип по умолчанию `bot` подходит для большинства сценариев.

Тип `personal` рекомендуется для AI-ассистентов, которым нужен полный контекст группового диалога. Боты с этим типом в будущем будут скрыты из поиска для пользователей, у которых к нему нет доступа.

{% note warning "" %}

Боты типов `personal` и `supervisor` получают поток всех сообщений в чатах, где состоят. Фильтрацию нерелевантных сообщений бот выполняет самостоятельно.

{% endnote %}

## Формат ответа

Все методы возвращают JSON-ответ в единой обертке:

```json
{
    "result": {},
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T09:00:00+03:00",
        "date_finish": "2024-10-11T09:00:00+03:00"
    }
}
```

- `result` — данные ответа метода
- `time` — метаинформация о времени выполнения

При ошибке вместо `result` возвращается:

```json
{
    "error": "ERROR_CODE",
    "error_description": "Human-readable description"
}
```

Поле `error` стабильно и подходит для программной обработки (switch/case). Поле `error_description` предназначено для логирования — его текст может меняться.

### Пример обработки ошибок

```php
$result = CRest::call('imbot.v2.Chat.Message.send', [
    'botId'    => $botId,
    'botToken' => $botToken,
    'dialogId' => $dialogId,
    'fields'   => ['message' => 'Hello'],
]);

if (isset($result['error'])) {
    switch ($result['error']) {
        case 'BOT_NOT_FOUND':
            // Бот удален — перерегистрировать
            break;
        case 'ACCESS_DENIED':
            // Бот не в чате — пропустить
            break;
        default:
            error_log('API error: ' . $result['error'] . ' — ' . ($result['error_description'] ?? ''));
    }
}
```

Коды ошибок каждого метода перечислены в разделе «Возможные коды ошибок» на странице метода.

## Boolean-параметры

Boolean-параметры принимают `true` / `false`. Если ваш клиент не поддерживает отправку JSON boolean, можно передать строки `"Y"` / `"N"` — API принимает оба варианта.

## Формат dialogId {#dialog-id}

Параметр `dialogId` — универсальный идентификатор диалога. Он используется в методах работы с чатами, сообщениями и файлами.

#|
|| **Тип чата** | **Формат** | **Пример** | **Описание** ||
|| Личный (P2P) | `"{userId}"` | `"5"` | ID пользователя строкой: на число метод вернет ошибку `100`. Диалог с ботом создается автоматически ||
|| Групповой | `"chat{chatId}"` | `"chat142"` | Строка с префиксом `chat` и ID чата ||
|#

В личных чатах `dialogId` всегда содержит ID **собеседника**. Если пользователь с ID `1` пишет боту с ID `5`, бот получит в событии `dialogId = "1"`, а пользователь — `dialogId = "5"`. Для ответа используйте `chat.dialogId` из события — он уже указывает на нужный диалог. Если пользователь нажал кнопку в личном диалоге, объект `chat` пустой: передайте `user.id` строкой.

## Режимы доставки событий {#event-modes}

Режим задают в поле `fields.eventMode` при регистрации бота методом [imbot.v2.Bot.register](./imbot.v2/bots/bot-register.md).

#|
|| **Режим** | **Описание** | **Когда использовать** ||
|| `fetch` | Бот самостоятельно получает события через [imbot.v2.Event.get](./imbot.v2/events/event-get.md) | Для AI-агентов, серверных ботов и интеграций без постоянного HTTP-сервера ||
|| `webhook` | Битрикс24 отправляет события на URL бота через HTTP POST | Для ботов с выделенным HTTP-сервером ||
|#

### Опрос событий в режиме fetch {#polling}

Бот периодически запрашивает события методом [imbot.v2.Event.get](./imbot.v2/events/event-get.md). Передавайте в `offset` значение `nextOffset` из предыдущего ответа: так бот подтвердит обработанные события и получит только новые. Если `hasMore = true`, запросите следующие события через две секунды. Если новых событий нет, повторите запрос через 5–30 секунд. Код цикла на PHP — [Пример опроса в режиме fetch](./imbot.v2/events/index.md#polling).

### Обработчик событий в режиме webhook {#webhook-handler}

Битрикс24 отправляет событие POST-запросом на URL из `fields.webhookUrl` и ожидает в ответ HTTP 200. Данные приходят в формате `application/x-www-form-urlencoded`, а не JSON. При сбое доставки повторные попытки не гарантируются — для надежности используйте режим `fetch`. Код на PHP — [Пример обработчика в режиме webhook](./imbot.v2/events/index.md#webhook-handler).

## Лимиты {#limits}

#|
|| **Ограничение** | **Значение** ||
|| Интенсивность запросов | Зависит от тарифа — [Лимиты REST API](../../../limits.md). При превышении метод вернет HTTP 503 и код `QUERY_LIMIT_EXCEEDED`: повторите запрос позже ||
|| Количество ботов на приложение | 100 ||
|| Размер файла в [imbot.v2.File.upload](./imbot.v2/files/file-upload.md) | 100 МБ ||
|| Длина сообщения | 20 000 символов ||
|| Событий за один вызов [imbot.v2.Event.get](./imbot.v2/events/event-get.md) | 1–1000, по умолчанию 100 ||
|| Срок хранения событий в режиме `fetch` | 24 часа ||
|#

## Актуальность методов и совместимость {#lifecycle}

Все методы этого раздела актуальны и рекомендованы для новой разработки. Устаревших методов внутри `imbot.v2` и `im.v2` нет.

Если у вас есть бот на предыдущем поколении бот-платформы, перенесите его на `imbot.v2`. Порядок перехода и таблица соответствия методов — [Миграция с imbot на imbot.v2](./migration.md).

{% note info "" %}

Методы `imbot` и `imbot.v2` работают параллельно: бот, зарегистрированный в одной версии, виден и в другой. Формат событий у версий разный. Бот получает события только в формате той версии, через которую его зарегистрировали.

{% endnote %}

Ревизия — номер версии API: по ней видно, какие методы и поля доступны в конкретном Битрикс24. В облаке и в коробке ревизии могут отличаться. Узнать ревизию можно методом [imbot.v2.Revision.get](./imbot.v2/revision-get.md).

Новые возможности, исправления и изменения с потерей обратной совместимости собраны на странице [Журнал изменений API imbot.v2](./change-log.md). Если меняется формат вызова или ответа метода, прежний формат поддерживается еще шесть месяцев после публикации изменения.

## Обзор методов {#all-methods}

### Чат-боты `imbot.v2`

> Scope: [`imbot`](../../scopes/permissions.md)
>
> Кто может выполнять методы: регистрация бота, получение данных и списка ботов — авторизованный пользователь; получение ревизии API — любой пользователь; остальные методы — владелец зарегистрированного бота

**[Боты](./imbot.v2/bots/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Bot.register](./imbot.v2/bots/bot-register.md) | Регистрирует нового бота ||
|| [imbot.v2.Bot.update](./imbot.v2/bots/bot-update.md) | Обновляет свойства бота ||
|| [imbot.v2.Bot.get](./imbot.v2/bots/bot-get.md) | Возвращает информацию о боте ||
|| [imbot.v2.Bot.list](./imbot.v2/bots/bot-list.md) | Возвращает список ботов приложения ||
|| [imbot.v2.Bot.unregister](./imbot.v2/bots/bot-unregister.md) | Удаляет бота ||
|#

**[Чаты](./imbot.v2/chats/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Chat.add](./imbot.v2/chats/chat-add.md) | Создает групповой чат ||
|| [imbot.v2.Chat.update](./imbot.v2/chats/chat-update.md) | Обновляет свойства чата ||
|| [imbot.v2.Chat.get](./imbot.v2/chats/chat-get.md) | Возвращает информацию о чате ||
|| [imbot.v2.Chat.setOwner](./imbot.v2/chats/chat-set-owner.md) | Назначает нового владельца чата ||
|| [imbot.v2.Chat.leave](./imbot.v2/chats/chat-leave.md) | Выводит бота из чата ||
|| [imbot.v2.Chat.User.add](./imbot.v2/chats/chat-user-add.md) | Добавляет участников в чат ||
|| [imbot.v2.Chat.User.list](./imbot.v2/chats/chat-user-list.md) | Возвращает список участников чата ||
|| [imbot.v2.Chat.User.delete](./imbot.v2/chats/chat-user-delete.md) | Удаляет участника из чата ||
|| [imbot.v2.Chat.Manager.add](./imbot.v2/chats/chat-manager-add.md) | Добавляет менеджеров чата ||
|| [imbot.v2.Chat.Manager.delete](./imbot.v2/chats/chat-manager-delete.md) | Удаляет менеджеров чата ||
|#

**[Сообщения](./imbot.v2/messages/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Chat.Message.send](./imbot.v2/messages/chat-message-send.md) | Отправляет сообщение в чат ||
|| [imbot.v2.Chat.Message.update](./imbot.v2/messages/chat-message-update.md) | Обновляет сообщение бота ||
|| [imbot.v2.Chat.Message.delete](./imbot.v2/messages/chat-message-delete.md) | Удаляет сообщение ||
|| [imbot.v2.Chat.Message.read](./imbot.v2/messages/chat-message-read.md) | Отмечает сообщения как прочитанные ||
|| [imbot.v2.Chat.Message.get](./imbot.v2/messages/chat-message-get.md) | Возвращает сообщение по ID. Только для `supervisor` и `personal` ||
|| [imbot.v2.Chat.Message.getContext](./imbot.v2/messages/chat-message-get-context.md) | Возвращает указанное сообщение и соседние. Только для `supervisor` и `personal` ||
|| [imbot.v2.Chat.Message.Reaction.add](./imbot.v2/messages/chat-message-reaction-add.md) | Добавляет реакцию на сообщение ||
|| [imbot.v2.Chat.Message.Reaction.delete](./imbot.v2/messages/chat-message-reaction-delete.md) | Удаляет реакцию с сообщения ||
|#

**[Команды](./imbot.v2/commands/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Command.register](./imbot.v2/commands/command-register.md) | Регистрирует слэш-команду ||
|| [imbot.v2.Command.update](./imbot.v2/commands/command-update.md) | Обновляет команду ||
|| [imbot.v2.Command.list](./imbot.v2/commands/command-list.md) | Возвращает список команд бота ||
|| [imbot.v2.Command.unregister](./imbot.v2/commands/command-unregister.md) | Удаляет команду ||
|| [imbot.v2.Command.answer](./imbot.v2/commands/command-answer.md) | Отвечает на вызов команды ||
|#

**[Интерфейс чата](./imbot.v2/ui/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Chat.InputAction.notify](./imbot.v2/ui/chat-input-action-notify.md) | Показывает индикатор действия бота ||
|| [imbot.v2.Chat.TextField.enabled](./imbot.v2/ui/chat-text-field-enabled.md) | Включает или отключает поле ввода текста ||
|#

**[События](./imbot.v2/events/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Event.get](./imbot.v2/events/event-get.md) | Возвращает события бота в режиме `fetch` ||
|#

Состав данных каждого события — [Форматы событий imbot.v2](./imbot.v2/events/events.md).

**[Файлы](./imbot.v2/files/index.md)**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.File.upload](./imbot.v2/files/file-upload.md) | Загружает файл в чат ||
|| [imbot.v2.File.download](./imbot.v2/files/file-download.md) | Возвращает ссылку для скачивания файла ||
|#

**Ревизии API**

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Revision.get](./imbot.v2/revision-get.md) | Возвращает номера ревизий API и клиентских протоколов ||
|#

### Работа с чатом `im.v2`

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять методы: пользователь или приложение с доступом к мессенджеру

**[События](./im.v2/events/index.md)**

#|
|| **Метод** | **Описание** ||
|| [im.v2.Event.subscribe](./im.v2/events/event-subscribe.md) | Подписывает на запись событий ||
|| [im.v2.Event.unsubscribe](./im.v2/events/event-unsubscribe.md) | Отписывает от записи событий ||
|| [im.v2.Event.get](./im.v2/events/event-get.md) | Возвращает события в режиме polling ||
|#

Состав данных каждого события — [Форматы событий im.v2](./im.v2/events/events.md).

**[Файлы](./im.v2/files/index.md)**

#|
|| **Метод** | **Описание** ||
|| [im.v2.File.upload](./im.v2/files/file-upload.md) | Загружает файл в чат ||
|| [im.v2.File.download](./im.v2/files/file-download.md) | Возвращает ссылку для скачивания файла ||
|#

**[Стикеры](./im.v2/stickers/index.md)**

#|
|| **Метод** | **Описание** ||
|| [im.v2.Sticker.upload](./im.v2/stickers/sticker-upload.md) | Загружает файл стикера и возвращает его токен ||
|| [im.v2.Sticker.Pack.add](./im.v2/stickers/sticker-pack-add.md) | Создает пользовательский набор стикеров из загруженных файлов ||
|| [im.v2.Sticker.add](./im.v2/stickers/sticker-add.md) | Добавляет стикеры в пользовательский набор ||
|| [im.v2.Sticker.Pack.get](./im.v2/stickers/sticker-pack-get.md) | Возвращает набор стикеров со всеми стикерами ||
|| [im.v2.Sticker.Pack.delete](./im.v2/stickers/sticker-pack-delete.md) | Удаляет пользовательский набор стикеров ||
|#

## Продолжите изучение

- [Журнал изменений API imbot.v2](./change-log.md)
- [{#T}](./quick-start.md)
- [{#T}](./entities.md)
- [{#T}](./migration.md)
- [{#T}](./imbot.v2/events/events.md)
- [{#T}](./im.v2/index.md)
