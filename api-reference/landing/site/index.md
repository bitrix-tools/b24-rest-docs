# Сайты: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Сайт в Битрикс24 — контейнер для страниц. Он хранит адрес и домен, тему оформления, счетчики аналитики, папки и служебные страницы. Методы `landing.site.*` используют, когда интеграции нужно создать сайт или магазин, найти сайты по фильтру, изменить их настройки, опубликовать, перенести в корзину или экспортировать. Страницы сайта и права доступа к нему управляются методами других разделов, ссылки на них — ниже.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как создать и настроить сайт в Битрикс24](https://helpdesk.bitrix24.ru/open/25309314/)

## Типы сайтов

Тип сайта хранится в поле `TYPE`: сайт, интернет-магазин, главная страница Битрикс24 или база знаний. От типа зависит внутренний параметр `scope` в методах. Значения типов и правила передачи `scope` описаны в статье [Работа с типами сайтов и скоупами](../types.md).

## Как начать работу с сайтом

1. Создайте сайт методом [landing.site.add](./landing-site-add.md) или получите существующий сайт методом [landing.site.getList](./landing-site-get-list.md)
2. Добавьте страницы методами [landing.landing.*](../page/methods/index.md)
3. При необходимости сгруппируйте страницы в папки, подробнее — в разделе [Страницы и папки сайта](#pages-folders)
4. Опубликуйте сайт, подробнее — в разделе [Публикация сайта](#publication). Публичный адрес сайта возвращает метод [landing.site.getPublicUrl](./landing-site-get-public-url.md)
5. Настройте права доступа методами раздела [Права в сайтах и магазинах](../rights/index.md)

## Поля сайта {#fields}

Поля сайта делятся на две группы:

- основные поля — название, адрес, тип, домен, статус публикации, признак корзины и служебные страницы. Их передают в параметре `fields` методов [landing.site.add](./landing-site-add.md) и [landing.site.update](./landing-site-update.md) и получают методом [landing.site.getList](./landing-site-get-list.md). Описание — в статье [Поля сайта](./base-fields.md)
- дополнительные поля — тема, шрифты, фон, счетчики аналитики, пользовательский код. Их передают в объекте `fields.ADDITIONAL_FIELDS` тех же методов и получают методом [landing.site.getadditionalfields](./landing-site-get-additional-fields.md). Описание — в статье [Дополнительные поля сайта](./additional-fields.md)

## Страницы и папки сайта {#pages-folders}

**Страницы.** Хранят контент сайта и привязаны к нему полем `SITE_ID`. Управляются методами [landing.landing.*](../page/methods/index.md).

**Папки.** Необязательны. Группируют страницы сайта и формируют вложенные адреса:

- создать новую папку — метод [landing.site.addFolder](./landing-site-add-folder.md)
- изменить параметры папки — метод [landing.site.updateFolder](./landing-site-update-folder.md)
- получить список папок — метод [landing.site.getFolders](./landing-site-get-folders.md)

{% note tip "Пользовательская документация" %}

- [Как создать многостраничный сайт](https://helpdesk.bitrix24.ru/open/25285646/)
- [Настройки сайтов и страниц](https://helpdesk.bitrix24.ru/open/6527585/)

{% endnote %}

## Связь сайтов с другими объектами

Сайт связан с пользователями, страницами, шаблонами представления и типовыми решениями.

**Пользователь.** Автор и последний редактор сайта хранятся в полях `CREATED_BY_ID` и `MODIFIED_BY_ID`. Битрикс24 заполняет их сам, данные пользователя по идентификатору возвращает метод [user.get](../../user/user-get.md).

**Страницы.** Главную страницу и страницы ошибок `404` и `503` задают полями `LANDING_ID_INDEX`, `LANDING_ID_404` и `LANDING_ID_503` в методе [landing.site.update](./landing-site-update.md). Идентификаторы страниц возвращает метод [landing.landing.getList](../page/methods/landing-landing-get-list.md).

**Шаблон представления.** Поле `TPL_ID` хранит идентификатор шаблона сайта. Список шаблонов возвращает метод [landing.template.getList](../template/landing-template-get-list.md).

**Типовое решение.** Метод [landing.site.fullExport](./landing-site-full-export.md) выгружает сайт со страницами в массив, который можно зарегистрировать как типовое решение методом [landing.demos.register](../demos/landing-demos-register.md).

## Как изменить сайт

Все изменения настроек сайта выполняет метод [landing.site.update](./landing-site-update.md): в `fields` передают только поля, которые нужно изменить. Какие поля есть у сайта, описано в разделе [Поля сайта](#fields).

#|
|| **Задача** | **Что передать в landing.site.update** ||
|| Переименовать сайт или сменить адрес | `TITLE`, `CODE`, `DOMAIN_ID` ||
|| Назначить главную страницу и страницы ошибок | `LANDING_ID_INDEX`, `LANDING_ID_404`, `LANDING_ID_503` ||
|| Изменить тему, счетчики аналитики или пользовательский код | Коды дополнительных полей в `ADDITIONAL_FIELDS` ||
|| Сменить тип сайта | `TYPE`. Ограничения при смене типа описаны в статье [Работа с типами сайтов и скоупами](../types.md) ||
|#

Статус публикации через `landing.site.update` не меняется, для этого есть методы из раздела [Публикация сайта](#publication).

## Публикация сайта {#publication}

Публиковать и снимать с публикации можно весь сайт, отдельную папку или страницу:

- сайт — методы [landing.site.publication](./landing-site-publication.md) и [landing.site.unpublic](./landing-site-unpublic.md)
- папку вместе с родительскими папками — методы [landing.site.publicationFolder](./landing-site-publication-folder.md) и [landing.site.unPublicFolder](./landing-site-unpublic-folder.md)
- страницу — методы [landing.landing.publication](../page/methods/landing-landing-publication.md) и [landing.landing.unpublic](../page/methods/landing-landing-unpublic.md)

Что именно публикует каждый метод, описано на его странице.

## Корзина и удаление сайта

Сайт и отдельную папку можно перенести в корзину и восстановить:

- сайт — методы [landing.site.markDelete](./landing-site-mark-delete.md) и [landing.site.markUnDelete](./landing-site-mark-undelete.md)
- папку вместе с ее страницами — методы [landing.site.markFolderDelete](./landing-site-mark-folder-delete.md) и [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md)

Срок хранения в корзине и состояние объектов после восстановления описаны на страницах методов.

Чтобы удалить сайт без возможности восстановления, используйте метод [landing.site.delete](./landing-site-delete.md). Условия удаления описаны на странице метода.

{% note tip "Пользовательская документация" %}

- [Отключение и удаление сайтов](https://helpdesk.bitrix24.ru/open/8233899/)

{% endnote %}

## Права на сайты

Права доступа позволяют контролировать, кто может просматривать и изменять контент сайта. Права выдает только администратор Битрикс24. Поддерживаются две модели прав:

- ролевая — права настраиваются методом [landing.role.setRights](../rights/role-model/landing-role-set-rights.md)
- расширенная — права настраиваются методом [landing.site.setRights](../rights/extended-model/landing-site-set-rights.md)

Определить модель можно методом [landing.role.isEnabled](../rights/landing-role-is-enabled.md).

{% note tip "Пользовательская документация" %}

- [Как настроить права доступа к сайтам и интернет-магазинам](https://helpdesk.bitrix24.ru/open/28073940/)

{% endnote %}

## Обзор методов {#all-methods}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Кто может выполнять методы: в зависимости от метода

### Сайты

#|
|| **Метод** | **Описание** ||
|| [landing.site.add](./landing-site-add.md) | Добавляет сайт ||
|| [landing.site.update](./landing-site-update.md) | Обновляет параметры сайта ||
|| [landing.site.getList](./landing-site-get-list.md) | Получает список сайтов ||
|| [landing.site.delete](./landing-site-delete.md) | Удаляет сайт без возможности восстановления ||
|| [landing.site.markDelete](./landing-site-mark-delete.md) | Переносит сайт в корзину ||
|| [landing.site.markUnDelete](./landing-site-mark-undelete.md) | Восстанавливает сайт из корзины ||
|| [landing.site.publication](./landing-site-publication.md) | Публикует сайт, его страницы и папки, кроме объектов в корзине ||
|| [landing.site.unpublic](./landing-site-unpublic.md) | Снимает с публикации сайт и все его страницы ||
|| [landing.site.getPublicUrl](./landing-site-get-public-url.md) | Возвращает публичный URL сайта ||
|| [landing.site.getPreview](./landing-site-get-preview.md) | Возвращает URL изображения-превью сайта ||
|| [landing.site.getadditionalfields](./landing-site-get-additional-fields.md) | Получает дополнительные поля сайта ||
|| [landing.site.fullExport](./landing-site-full-export.md) | Экспортирует сайт и все его страницы в массив ||
|#

### Папки

#|
|| **Метод** | **Описание** ||
|| [landing.site.addFolder](./landing-site-add-folder.md) | Добавляет папку в сайт ||
|| [landing.site.updateFolder](./landing-site-update-folder.md) | Обновляет параметры папки ||
|| [landing.site.getFolders](./landing-site-get-folders.md) | Получает папки сайта ||
|| [landing.site.markFolderDelete](./landing-site-mark-folder-delete.md) | Переносит папку и ее страницы в корзину ||
|| [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md) | Восстанавливает папку из корзины ||
|| [landing.site.publicationFolder](./landing-site-publication-folder.md) | Публикует папку и ее родительские папки ||
|| [landing.site.unPublicFolder](./landing-site-unpublic-folder.md) | Снимает с публикации папку и ее родительские папки ||
|#
