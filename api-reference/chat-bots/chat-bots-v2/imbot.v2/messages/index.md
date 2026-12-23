# Сообщения: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Чат-бот переписывается с пользователями в чатах Битрикс24, например отвечает на вопросы сотрудников. С помощью методов группы он отправляет, изменяет, удаляет и читает сообщения, ставит и убирает реакции.

Методы второй версии заменяют устаревшие [imbot.message.add](../../../outdated/messages/imbot-message-add.md), [imbot.message.update](../../../outdated/messages/imbot-message-update.md), [imbot.message.delete](../../../outdated/messages/imbot-message-delete.md) и [imbot.message.like](../../../outdated/messages/imbot-message-like.md). Если бот уже работает на старых методах, сопоставьте параметры по [таблице миграции](../../migration.md).

> Быстрый переход: [все методы](#all-methods)

## Порядок работы с сообщениями {#how-to-start}

1. Получите входящее сообщение из события [ONIMBOTV2MESSAGEADD](../events/events.md#onimbotv2messageadd). В событии приходят `chat.dialogId`, `message.id` и текст сообщения `message.text`. Бот забирает события сам или получает их на свой адрес — [Режимы доставки событий](../../index.md#event-modes).
2. Отправьте ответ методом [imbot.v2.Chat.Message.send](./chat-message-send.md), передав `dialogId` из события. Чтобы ответить на конкретное сообщение, укажите его ID в `fields.replyId`.
3. При необходимости измените отправленное сообщение через [imbot.v2.Chat.Message.update](./chat-message-update.md) или удалите его через [imbot.v2.Chat.Message.delete](./chat-message-delete.md).
4. Отметьте обработанные сообщения прочитанными: передайте в метод [imbot.v2.Chat.Message.read](./chat-message-read.md) `dialogId` и `messageId` последнего из них. Метод вернет, сколько сообщений этого чата бот еще не прочитал.

Прочитать сообщение по ID могут только боты [типов](../../index.md#bot-types) `supervisor` и `personal`: [imbot.v2.Chat.Message.get](./chat-message-get.md) возвращает одно сообщение, [imbot.v2.Chat.Message.getContext](./chat-message-get-context.md) — это сообщение и соседние, до и после него.

Описание полей объекта Message — [Объекты и поля](../../entities.md#message).

## Дополнительные возможности сообщений {#extras}

При отправке сообщений через [imbot.v2.Chat.Message.send](./chat-message-send.md) доступны:

- [Форматирование текста (BB-коды)](./message-formatting.md) — жирный, курсив, ссылки, цитаты и код в тексте сообщения
- [Вложения (Attach)](./attachments/index.md) — структурированные блоки: текст, ссылки, изображения, файлы, таблицы
- [Клавиатуры (Keyboard)](./message-keyboards.md) — интерактивные кнопки под сообщением

## Ограничения {#limits}

#|
|| **Ограничение** | **Значение** ||
|| Длина текста сообщения | 20 000 символов. При превышении текст обрезается ||
|| Сообщений за одну пересылку `fields.forwardIds` | 100. Пересылать можно только сообщения из открытых чатов и из тех, где бот участник ||
|| Изменение сообщений | Бот может изменить только свои сообщения, кроме пересланных ||
|| Удаление сообщений | Бот может удалить свои сообщения, а чужие и системные — только если он [владелец или менеджер чата](../chats/index.md#roles) ||
|| Системные сообщения `fields.system: true` | Не принадлежат боту, в них `authorId = 0`. Изменить их нельзя ||
|#

Если вызов не прошел, метод вернет код ошибки в поле `error`. Типичные ошибки:

- `EMPTY_MESSAGE` — в новом сообщении нет ни текста, ни вложения, ни сообщений для пересылки
- `MESSAGE_NOT_FOUND` — сообщения с переданным ID нет
- `MESSAGE_ACCESS_DENIED` — бот не может обновить чужое, пересланное или системное сообщение
- `ACCESS_DENIED` — у бота нет доступа к чату или права писать в него

Структура ответа при ошибке описана в разделе [Формат ответа](../../index.md#format-otveta), полный список кодов — на страницах методов.

## Связь с другими объектами {#relations}

**Бот.** Сообщения отправляются от имени зарегистрированного бота: в каждом вызове передается `botId`, а при авторизации через вебхук — еще и `botToken` — [Боты](../bots/index.md).

**Чаты.** Адресат сообщения задается параметром `dialogId`: для групповых чатов это `chat{chatId}`, для личных — ID собеседника строкой, например `"27"`. Подробнее — [Формат dialogId](../../index.md#dialog-id) и [Чаты](../chats/index.md).

**События.** Входящий поток сообщений, их правки, удаления и реакции приходят боту событиями `ONIMBOTV2MESSAGE*` и `ONIMBOTV2REACTIONCHANGE` — [События](../events/index.md).

**Команды.** На слэш-команду бот отвечает не методом [imbot.v2.Chat.Message.send](./chat-message-send.md), а методом [imbot.v2.Command.answer](../commands/command-answer.md). Только этот метод может ответить в чат, где бот не состоит, — [Команды](../commands/index.md).

**Файлы.** Метод [imbot.v2.File.upload](../files/file-upload.md) сам создает сообщение с файлом, поэтому отдельная отправка сообщения не нужна — [Файлы](../files/index.md).

## Обзор методов {#all-methods}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Кто может выполнять методы: владелец зарегистрированного бота

#|
|| **Метод** | **Описание** ||
|| [imbot.v2.Chat.Message.send](./chat-message-send.md) | Отправляет сообщение в чат ||
|| [imbot.v2.Chat.Message.update](./chat-message-update.md) | Обновляет сообщение бота ||
|| [imbot.v2.Chat.Message.delete](./chat-message-delete.md) | Удаляет сообщение ||
|| [imbot.v2.Chat.Message.read](./chat-message-read.md) | Отмечает сообщения как прочитанные ||
|| [imbot.v2.Chat.Message.get](./chat-message-get.md) | Возвращает сообщение по ID. Только для `supervisor` и `personal` ||
|| [imbot.v2.Chat.Message.getContext](./chat-message-get-context.md) | Возвращает указанное сообщение и соседние. Только для `supervisor` и `personal` ||
|| [imbot.v2.Chat.Message.Reaction.add](./chat-message-reaction-add.md) | Добавляет реакцию на сообщение ||
|| [imbot.v2.Chat.Message.Reaction.delete](./chat-message-reaction-delete.md) | Удаляет реакцию с сообщения ||
|#

## Продолжите изучение

- [Журнал изменений API imbot.v2](../../change-log.md)
- [{#T}](../../index.md)
- [{#T}](../../entities.md)
- [{#T}](../../migration.md)
- [Файлы imbot.v2](../files/index.md)
- [События imbot.v2](../events/index.md)
- [{#T}](./message-formatting.md)
- [{#T}](./attachments/index.md)
- [{#T}](./message-keyboards.md)
