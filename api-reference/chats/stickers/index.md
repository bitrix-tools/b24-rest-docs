# Стикеры в чатах: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Стикеры — картинки и короткие анимации, которые сотрудники отправляют в чатах вместо слов. Для работы со стикерами служат методы [im.v2.Sticker.*](../../chat-bots/chat-bots-v2/im.v2/stickers/index.md): они загружают файлы стикеров, создают пользовательские наборы, добавляют в них стикеры, возвращают и удаляют наборы. Подраздел входит в раздел [Чаты в Битрикс24](../index.md).

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как создать и отправить стикеры](https://helpdesk.bitrix24.ru/open/27335708/)

## Какие методы выбрать

#|
|| **Если вам нужно** | **Что использовать** ||
|| Загрузить файл стикера | [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) ||
|| Создать пользовательский набор | [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) ||
|| Добавить стикеры в набор | [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) ||
|| Получить набор и все его стикеры | [im.v2.Sticker.Pack.get](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md) ||
|| Удалить пользовательский набор | [im.v2.Sticker.Pack.delete](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-delete.md) ||
|#

## Порядок работы со стикерами

1. Загрузите файл каждого стикера методом [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) и сохраните из ответа `token` — токен файла
2. Создайте набор методом [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md): передайте токены файлов в `uuids` и сохраните из ответа `pack.id` — идентификатор набора
3. Чтобы добавить стикеры позже, загрузите новые файлы и передайте их токены в [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) вместе с `packId`
4. Проверьте результат методом [im.v2.Sticker.Pack.get](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md): он вернет набор и все его стикеры

## Идентификаторы и ограничения

- `type` набора принимает значения `custom` — пользовательский и `vendor` — встроенный набор Битрикс24. Через REST создают и изменяют только пользовательские наборы, а получить можно наборы обоих типов
- загрузить файл, создать набор и добавить в него стикеры может только сотрудник компании. Изменить и удалить набор может только его автор, получить набор — любой пользователь, кроме гостя
- в наборе может быть до 50 стикеров, у пользователя — до 50 наборов
- [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) и [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) принимают токены файлов, а не их `uuid`. Токен работает только в том вебхуке или приложении, которое загрузило файл
- [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) принимает запрос только методом POST и не работает в [batch](../../../settings/how-to-call-rest-api/batch.md)
- формат и размер файла зависят от типа стикера — картинка или анимация. Требования описаны в разделе [Требования к файлу стикера](../../chat-bots/chat-bots-v2/im.v2/stickers/index.md#file-requirements)

## Связь с другими объектами

**Файлы чата.** Метод [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) загружает файл только для стикера: его токен принимают методы добавления в набор. Отправить файл в чат можно методом [im.v2.File.upload](../../chat-bots/chat-bots-v2/im.v2/files/file-upload.md) из подраздела [Файлы](../files/index.md).

## Обзор методов {#all-methods}

> Scope: [`im`](../../scopes/permissions.md)
>
> Кто может выполнять методы: загрузить файл и создать набор — сотрудник компании, изменить и удалить набор — его автор, получить набор — любой пользователь, кроме гостя

#|
|| **Метод** | **Описание** ||
|| [im.v2.Sticker.upload](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-upload.md) | Загружает файл стикера и возвращает его токен ||
|| [im.v2.Sticker.Pack.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-add.md) | Создает пользовательский набор стикеров из загруженных файлов ||
|| [im.v2.Sticker.add](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-add.md) | Добавляет стикеры в пользовательский набор ||
|| [im.v2.Sticker.Pack.get](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-get.md) | Возвращает набор стикеров со всеми стикерами ||
|| [im.v2.Sticker.Pack.delete](../../chat-bots/chat-bots-v2/im.v2/stickers/sticker-pack-delete.md) | Удаляет пользовательский набор стикеров ||
|#

## Продолжите изучение

- [{#T}](../../chat-bots/chat-bots-v2/im.v2/index.md)
- [{#T}](../../chat-bots/chat-bots-v2/im.v2/stickers/index.md)
- [{#T}](../files/index.md)
- [{#T}](../index.md)
