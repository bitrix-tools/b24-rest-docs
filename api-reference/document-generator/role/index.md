# Роли в генераторе документов: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Роли задают права доступа к настройкам, шаблонам и документам в Генераторе документов.

> Быстрый переход: [все методы](#all-methods)

## Как начать работу

1. Получите список ролей методом [documentgenerator.role.list](./document-generator-role-list.md)
2. Если нужной роли нет, создайте ее методом [documentgenerator.role.add](./document-generator-role-add.md)
3. Получите состав прав роли методом [documentgenerator.role.get](./document-generator-role-get.md)
4. Назначьте роль пользователям, отделам или рабочим группам методом [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) — порядок описан в разделе [Как назначить роль пользователям и группам](#assign-role)
5. При необходимости измените права роли методом [documentgenerator.role.update](./document-generator-role-update.md)
6. Если роль больше не нужна, удалите ее методом [documentgenerator.role.delete](./document-generator-role-delete.md)

{% note info "" %}

Метод [documentgenerator.role.list](./document-generator-role-list.md) возвращает роли без состава прав — объект `permissions` возвращает метод [documentgenerator.role.get](./document-generator-role-get.md).

{% endnote %}

## Какие права задает роль

В параметре `permissions` права роли сгруппированы в три блока:

- `SETTINGS` — для изменения настроек генератора документов
- `TEMPLATES` — для работы с шаблонами
- `DOCUMENTS` — для изменения и просмотра документов

Внутри этих блоков используются ключи действий `MODIFY` и `VIEW`.

В методах [documentgenerator.role.add](./document-generator-role-add.md) и [documentgenerator.role.update](./document-generator-role-update.md) используйте ключи прав в верхнем регистре, например `SETTINGS.MODIFY`.

```js
permissions: {
    SETTINGS: {
        MODIFY: ''
    },
    TEMPLATES: {
        MODIFY: 'D'
    },
    DOCUMENTS: {
        MODIFY: 'X',
        VIEW: 'X'
    }
}
```

В ответе метода [documentgenerator.role.get](./document-generator-role-get.md) эти же права возвращаются в нижнем регистре, например `settings.modify`.

```json
"permissions": {
    "settings": {
        "modify": ""
    },
    "templates": {
        "modify": "D"
    },
    "documents": {
        "modify": "X",
        "view": "X"
    }
}
```

Для прав используются следующие уровни доступа:

- `""` — нет доступа
- `A` — только свои элементы
- `D` — свои и коллег по отделу
- `X` — полный доступ

Уровни `A` и `D` применяются только к `templates.modify`. Для остальных действий используется `""` или `X`.

## Связь с другими объектами

**Шаблоны документов.** Права роли влияют на работу с шаблонами. Если приложение должно создавать, изменять или просматривать шаблоны, настройте подходящую роль. Затем используйте методы [documentgenerator.template.*](../templates/index.md).

**Документы.** Права роли задают доступ к документам и к методам работы с документами [documentgenerator.document.*](../index.md#documents). Права на документы нужны приложению, если оно создает или читает документы. Какое право проверяет каждая группа методов генератора, описано в разделе [Права доступа](../index.md#access).

**Настройки генератора документов.** Право `SETTINGS.MODIFY` относится к административным настройкам модуля Генератор документов. Если пользователю не нужно менять настройки модуля, это право можно не выдавать даже при доступе к шаблонам и документам.

## Как назначить роль пользователям и группам {#assign-role}

Привязка ролей выполняется методом [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md). В массиве `accesses` для каждой привязки передаются:

- `roleId` — идентификатор роли
- `accessCode` — код пользователя, отдела, группы или другой группы доступа

Примеры кодов доступа:

- `U1` — пользователь с идентификатором `1`
- `D1` — отдел с идентификатором `1`
- `AU` — все авторизованные пользователи

Полный список кодов доступа смотрите в описании метода [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md#accesses).

Метод [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) перезаписывает привязки всех ролей, а не только ролей из `accesses`: перед записью он удаляет все существующие привязки. Если вызвать метод без `accesses` или с пустым массивом, привязки будут удалены у всех ролей. Методы ролей не возвращают текущие привязки, поэтому в `accesses` передавайте полный список привязок для всех ролей, которые должны остаться назначенными:

1. Получите идентификаторы всех ролей методом [documentgenerator.role.list](./document-generator-role-list.md)
2. Для каждой роли, которая должна остаться назначенной, составьте список кодов доступа
3. Отправьте все привязки одним вызовом [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md)

## Что учитывать при изменении прав

Изменение самой роли выполняется методом [documentgenerator.role.update](./document-generator-role-update.md). Он обновляет название, код и права роли. Параметр `permissions` заменяет весь набор прав: действие, которое не передано, получает уровень доступа `""`. Назначение роли пользователям и группам меняется методом [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md).

Метод [documentgenerator.role.delete](./document-generator-role-delete.md) удаляет роль вместе с ее правами и привязками к кодам доступа.

Значения уровней доступа в `permissions` методы [documentgenerator.role.add](./document-generator-role-add.md) и [documentgenerator.role.update](./document-generator-role-update.md) не проверяют: значение не из списка сохранится как есть.

Метод [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) не проверяет существование `roleId` и `accessCode` и при неверных значениях возвращает `null`, как при успешном выполнении.

Все методы ролей при отказе возвращают поля `error` и `error_description`. Типовые причины:

- у пользователя нет права на изменение настроек генератора документов — код `0`, текст `You do not have permissions to modify settings`
- разграничение прав недоступно на тарифе — HTTP-статус `403`, код `DOCGEN_ACCESS_ERROR`, текст `Your plan does not support this operation`
- роль с переданным `id` не найдена — код `100`, текст `Could not construct parameter {role}`
- не передан обязательный параметр — код `100`, текст `Could not find value for parameter {id}` или `Could not find value for parameter {fields}`
- не передано или передано пустым название роли — код `BX_EMPTY_REQUIRED`, текст `Не заполнено обязательное поле "NAME"`

Полный перечень ошибок метода — в разделе «Обработка ошибок» на его странице. Общий формат ошибок REST API описан в статье [Коды ошибок](../../../error-codes.md).

## Обзор методов {#all-methods}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Кто может выполнять методы: администратор Битрикс24 или пользователь с правом «Изменение» для настроек генератора документов

#|
|| **Метод** | **Описание** ||
|| [documentgenerator.role.add](./document-generator-role-add.md) | Добавляет роль и возвращает ее данные с правами ||
|| [documentgenerator.role.update](./document-generator-role-update.md) | Обновляет роль и возвращает актуальные данные роли ||
|| [documentgenerator.role.get](./document-generator-role-get.md) | Возвращает роль по идентификатору вместе с правами ||
|| [documentgenerator.role.list](./document-generator-role-list.md) | Возвращает список ролей без детального состава прав ||
|| [documentgenerator.role.delete](./document-generator-role-delete.md) | Удаляет роль по идентификатору ||
|| [documentgenerator.role.fillaccesses](./document-generator-role-fill-accesses.md) | Полностью перезаписывает привязки ролей к кодам доступа ||
|#
