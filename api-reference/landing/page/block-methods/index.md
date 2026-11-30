# Работа с блоками страницы: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Группа методов управляет блоками страницы в режиме редактирования. С ее помощью можно добавлять новые блоки, менять их порядок, скрывать, удалять, восстанавливать и сохранять в «Мои блоки».

{% note warning "" %}

Методы изменяют блоки в черновике страницы. Если страница уже опубликована, у блока в опубликованной версии и в версии для редактирования могут быть разные идентификаторы. Для изменения передавайте идентификатор блока из версии для редактирования. Получите его методом [landing.block.getList](../../block/methods/landing-block-get-list.md) с параметром `params.edit_mode = 1`. После изменений опубликуйте страницу методом [landing.landing.publication](../methods/landing-landing-publication.md).

{% endnote %}

> Быстрый переход: [все методы](#all-methods)

## Как работать с блоками

1. Получите идентификатор страницы методом [landing.landing.getList](../methods/landing-landing-get-list.md) или используйте `lid`, который вернули методы [landing.landing.add](../methods/landing-landing-add.md), [landing.landing.addByTemplate](../methods/landing-landing-add-by-template.md) и [landing.landing.copy](../methods/landing-landing-copy.md)
2. Если нужно работать с уже существующим блоком, получите список блоков методом [landing.block.getList](../../block/methods/landing-block-get-list.md) с параметром `params.edit_mode = 1`. Значение `result[].id` из ответа передавайте в параметре `block` методов, которые работают с существующим блоком
3. Выберите нужное действие в зависимости от сценария

   - [landing.landing.addblock](./landing-landing-add-block.md) — добавить новый блок из репозитория. Доступные коды блоков возвращает [landing.block.getrepository](../../block/methods/landing-block-get-repository.md)
   - [landing.landing.copyblock](./landing-landing-copy-block.md) — скопировать блок
   - [landing.landing.cutblock](./landing-landing-cut-block.md) — записать вырезание блока в историю перед переносом
   - [landing.landing.moveblock](./landing-landing-move-block.md), [landing.landing.upblock](./landing-landing-up-block.md), [landing.landing.downblock](./landing-landing-down-block.md) — изменить положение блока
   - [landing.landing.hideblock](./landing-landing-hide-block.md) и [landing.landing.showblock](./landing-landing-show-block.md) — управлять видимостью блока
   - [landing.landing.markdeletedblock](./landing-landing-mark-deleted-block.md), [landing.landing.markundeletedblock](./landing-landing-mark-undeleted-block.md), [landing.landing.deleteblock](./landing-landing-delete-block.md) — удалить блок временно или полностью
   - [landing.landing.favoriteBlock](./landing-landing-favorite-block.md) и [landing.landing.unFavoriteBlock](./landing-landing-unfavorite-block.md) — работать с сохраненными блоками
4. После изменений опубликуйте страницу методом [landing.landing.publication](../methods/landing-landing-publication.md)

## Что нужно учитывать

Параметр `scope` задает внутренний тип сайта или страницы. Он не связан со скоупом доступа `landing`. Для страниц в скоупах `knowledge`, `group` и `mainpage` передавайте корректный `scope`, иначе метод может не найти страницу или блок.

## Как выбрать метод

#|
|| **Если нужно** | **Метод** ||
|| Добавить новый блок из репозитория на страницу | [landing.landing.addblock](./landing-landing-add-block.md) ||
|| Скопировать блок на эту же или другую страницу | [landing.landing.copyblock](./landing-landing-copy-block.md) ||
|| Перенести блок на другую страницу | [landing.landing.moveblock](./landing-landing-move-block.md) ||
|| Изменить порядок блока на странице | [landing.landing.upblock](./landing-landing-up-block.md) или [landing.landing.downblock](./landing-landing-down-block.md) ||
|| Временно скрыть или снова показать блок | [landing.landing.hideblock](./landing-landing-hide-block.md) или [landing.landing.showblock](./landing-landing-show-block.md) ||
|| Пометить блок как удаленный или восстановить его | [landing.landing.markdeletedblock](./landing-landing-mark-deleted-block.md) или [landing.landing.markundeletedblock](./landing-landing-mark-undeleted-block.md) ||
|| Удалить блок со страницы полностью | [landing.landing.deleteblock](./landing-landing-delete-block.md) ||
|| Сохранить блок в «Мои блоки» или удалить его из сохраненных | [landing.landing.favoriteBlock](./landing-landing-favorite-block.md) или [landing.landing.unFavoriteBlock](./landing-landing-unfavorite-block.md) ||
|#

## Связь с другими объектами

**Список блоков страницы.** Метод [landing.block.getList](../../block/methods/landing-block-get-list.md) возвращает состав страницы и текущее состояние ее блоков.

**Репозиторий блоков.** В репозитории хранятся коды стандартных блоков и блоков, зарегистрированных приложением. Для блока приложения используйте код вида `repo_<ID>`.

**Файл превью.** Для [landing.landing.favoriteBlock](./landing-landing-favorite-block.md) идентификатор файла превью возвращает [landing.block.uploadfile](../../block/methods/landing-block-upload-file.md).

## Обзор методов {#all-methods}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом редактировать страницу

### Добавление и копирование

#|
|| **Метод** | **Описание** ||
|| [landing.landing.addblock](./landing-landing-add-block.md) | Добавляет новый блок на страницу ||
|| [landing.landing.copyblock](./landing-landing-copy-block.md) | Копирует блок на страницу ||
|| [landing.landing.cutblock](./landing-landing-cut-block.md) | Записывает вырезание блока в историю перед переносом ||
|| [landing.landing.favoriteBlock](./landing-landing-favorite-block.md) | Сохраняет блок в «Мои блоки» ||
|| [landing.landing.unFavoriteBlock](./landing-landing-unfavorite-block.md) | Удаляет блок из «Моих блоков» ||
|#

### Положение и видимость

#|
|| **Метод** | **Описание** ||
|| [landing.landing.moveblock](./landing-landing-move-block.md) | Перемещает блок на страницу ||
|| [landing.landing.upblock](./landing-landing-up-block.md) | Поднимает блок на одну позицию вверх ||
|| [landing.landing.downblock](./landing-landing-down-block.md) | Опускает блок на одну позицию вниз ||
|| [landing.landing.hideblock](./landing-landing-hide-block.md) | Скрывает блок на странице ||
|| [landing.landing.showblock](./landing-landing-show-block.md) | Показывает блок на странице ||
|#

### Удаление и восстановление

#|
|| **Метод** | **Описание** ||
|| [landing.landing.deleteblock](./landing-landing-delete-block.md) | Удаляет блок со страницы ||
|| [landing.landing.markdeletedblock](./landing-landing-mark-deleted-block.md) | Помечает блок как удаленный без физического удаления ||
|| [landing.landing.markundeletedblock](./landing-landing-mark-undeleted-block.md) | Восстанавливает блок из удаленных ||
|#
