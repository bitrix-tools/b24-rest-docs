# Цифровые рабочие места: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Цифровые рабочие места — это отдельный раздел для смарт-процессов, которые не обязаны быть связаны с лидами, сделками, контактами и компаниями. Рабочее место может состоять из одного или нескольких процессов. В каждом есть свои карточки, воронки, стадии канбана, роботы и другие функции.

В Битрикс24 они находятся в разделе *Автоматизация > Цифровые рабочие места > Список цифровых рабочих мест*.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Цифровые рабочие места](https://helpdesk.bitrix24.ru/open/18913896)

## Цифровые рабочие места в REST 3.0

В [REST 3.0](../../rest-v3.md) есть методы создания, изменения и удаления [crm.automatedsolution.add](./crm-automated-solution-add-rest-v3.md), [crm.automatedsolution.update](./crm-automated-solution-update-rest-v3.md) и [crm.automatedsolution.delete](./crm-automated-solution-delete-rest-v3.md), методы чтения [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) и [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) и методы описания полей [crm.automatedsolution.field.list](./crm-automated-solution-field-list-rest-v3.md) и [crm.automatedsolution.field.get](./crm-automated-solution-field-get-rest-v3.md). Методы, которые есть в обеих версиях API, помечены в таблице как `v 3.0`.

Методы REST 3.0 возвращают смарт-процессы идентификаторами типов `entityTypeId` в двух полях: `primarySmartProcessTypeIds` — смарт-процессы, для которых рабочее место основное, `additionalSmartProcessTypeIds` — смарт-процессы, которые дополнительно размещены в нем. В тех же полях привязки передаются в методы `crm.automatedsolution.add` и `crm.automatedsolution.update` REST 3.0. Методы прошлой версии принимают и возвращают `id` типов в поле `typeIds`, а дополнительные смарт-процессы — в поле `additionalTypeIds`. Данные типа по `entityTypeId` возвращает метод [crm.smartprocess.get](../rest-v3/smart-process-types/crm-smart-process-get-rest-v3.md).

Метод `crm.automatedsolution.list` REST 3.0 может вызвать любой пользователь: метод возвращает только рабочие места, к которым у пользователя есть доступ.

## Как начать работу

1. Получите `id` типа смарт-процесса методом [crm.type.list](../universal/user-defined-object-types/crm-type-list.md) или создайте тип методом [crm.type.add](../universal/user-defined-object-types/crm-type-add.md)
2. Создайте рабочее место методом [crm.automatedsolution.add](./crm-automated-solution-add.md) и передайте `id` типов в поле `typeIds`
3. Проверьте результат методом [crm.automatedsolution.get](./crm-automated-solution-get.md) или найдите рабочие места по фильтру методом [crm.automatedsolution.list](./crm-automated-solution-list.md). Методы REST 3.0 [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) и [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) возвращают смарт-процессы рабочего места по `entityTypeId`
4. Измените название или состав смарт-процессов методом [crm.automatedsolution.update](./crm-automated-solution-update.md)
5. Удалите рабочее место методом [crm.automatedsolution.delete](./crm-automated-solution-delete.md). Перед удалением уберите из него смарт-процессы: передайте в `crm.automatedsolution.update` пустой `typeIds`, и смарт-процессы вернутся в CRM

## Связь с другими объектами

**Смарт-процессы.** Привязка смарт-процессов задается на стороне рабочего места — полем `typeIds`. В `typeIds` передают идентификаторы типов смарт-процессов (`id`) из раздела [Смарт-процессы](../universal/user-defined-object-types/index.md), а не `entityTypeId`. Параметры `customSectionId` и `customSections` в методах `crm.type.*` устарели, рабочие места через них не настраивают.

**CRM.** Рабочие места и их смарт-процессы работают на механизмах CRM и управляются методами со scope `crm`, но выводятся в разделе *Автоматизация*. Смарт-процесс может находиться только в одном месте: в CRM или в одном рабочем месте. При привязке к рабочему месту он убирается из прежнего места.

## Ограничения

- Количество цифровых рабочих мест ограничено. При превышении лимита метод `crm.automatedsolution.add` вернет ошибку `LIMIT_EXCEEDED`
- Чтобы перенести в рабочее место смарт-процесс из CRM или вернуть его в CRM, кроме прав на цифровые рабочие места нужно право «Разрешить изменять настройки» CRM

{% note info "" %}

В коробочной версии Битрикс24 цифровые рабочие места доступны с версии CRM [24.300.0](../../../settings/cloud-and-on-premise/on-premise/versions.md).

{% endnote %}

## Обзор методов {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять методы: администратор Битрикс24 или пользователь с правом «Редактирование» или «Разрешить изменять настройки» в разделе «Цифровые рабочие места» прав доступа CRM. Методы REST 3.0 `crm.automatedsolution.list`, `crm.automatedsolution.field.list` и `crm.automatedsolution.field.get` — любой пользователь

#|
|| **Метод** | **Описание** ||
|| [crm.automatedsolution.add](./crm-automated-solution-add.md) | Создает цифровое рабочее место ||
|| [crm.automatedsolution.add](./crm-automated-solution-add-rest-v3.md) | Создает цифровое рабочее место и привязывает к нему смарт-процессы v 3.0 ||
|| [crm.automatedsolution.update](./crm-automated-solution-update.md) | Обновляет цифровое рабочее место ||
|| [crm.automatedsolution.update](./crm-automated-solution-update-rest-v3.md) | Изменяет название, описание и смарт-процессы цифрового рабочего места v 3.0 ||
|| [crm.automatedsolution.get](./crm-automated-solution-get.md) | Возвращает цифровое рабочее место по идентификатору ||
|| [crm.automatedsolution.get](./crm-automated-solution-get-rest-v3.md) | Возвращает цифровое рабочее место и его смарт-процессы по идентификатору v 3.0 ||
|| [crm.automatedsolution.list](./crm-automated-solution-list.md) | Возвращает список цифровых рабочих мест ||
|| [crm.automatedsolution.list](./crm-automated-solution-list-rest-v3.md) | Возвращает список цифровых рабочих мест с фильтром, сортировкой и навигацией v 3.0 ||
|| [crm.automatedsolution.delete](./crm-automated-solution-delete.md) | Удаляет цифровое рабочее место ||
|| [crm.automatedsolution.delete](./crm-automated-solution-delete-rest-v3.md) | Удаляет цифровое рабочее место без основных смарт-процессов v 3.0 ||
|| [crm.automatedsolution.fields](./crm-automated-solution-fields.md) | Возвращает описание полей цифрового рабочего места ||
|| [crm.automatedsolution.field.list](./crm-automated-solution-field-list-rest-v3.md) | Возвращает список полей цифрового рабочего места с признаками фильтра и сортировки v 3.0 ||
|| [crm.automatedsolution.field.get](./crm-automated-solution-field-get-rest-v3.md) | Возвращает описание поля цифрового рабочего места по имени v 3.0 ||
|#
