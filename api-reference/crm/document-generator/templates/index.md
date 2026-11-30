# Шаблоны документов: обзор методов

Шаблон документа — файл `.docx` с плейсхолдерами, в которые при генерации подставляют данные из CRM. К шаблону обязательно привязывают нумератор и один или несколько типов CRM-объектов.

Шаблон загружают через API один раз. После этого его применяют при каждой генерации документа: в метод создания документа передают идентификатор шаблона и конкретный CRM-объект — сделку, контакт, счет или элемент смарт-процесса.

Например, шаблон коммерческого предложения можно привязать к сделкам в воронке `2_category_0` — при генерации в документ попадут данные сделки и номер из нумератора.

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Быстрый переход: [все методы](#all-methods)

## Как начать работу

1. Подготовьте файл шаблона в формате `.docx` — [Как загружать файлы](../../../files/how-to-upload-files.md)
2. Создайте нумератор или возьмите идентификатор существующего — методами раздела [Нумераторы](../numerator/index.md)
3. Загрузите шаблон методом [crm.documentgenerator.template.add](./crm-document-generator-template-add.md)
4. Проверьте поля шаблона методом [crm.documentgenerator.template.getfields](./crm-document-generator-template-get-fields.md), если нужно убедиться в правильности подстановок для конкретного объекта
5. Создайте документ по шаблону методом [crm.documentgenerator.document.add](../documents/crm-document-generator-document-add.md), передав `templateId`, `entityTypeId` и `entityId` конкретного CRM-объекта

{% note tip "Частые кейсы и сценарии" %}

- [Как добавить шаблон и создать документ на его основе](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)

{% endnote %}

## Что важно учитывать

- Доступ к шаблону задает параметр `users` с кодами доступа, например `["UA"]` — все пользователи. Если параметр не передать, в доступ попадет только текущий пользователь
- При создании документа привязка шаблона к воронке не проверяется
- Методы `crm.documentgenerator.template.*` работают с шаблонами CRM. Шаблонами вне CRM управляют методы раздела [Генератор документов](../../../document-generator/templates/index.md)

{% note tip "Пользовательская документация" %}

- [Шаблоны документов в CRM: как быстро отправлять счета и акты](https://helpdesk.bitrix24.ru/open/18089278/)
- [Как загрузить свой шаблон документа в CRM](https://helpdesk.bitrix24.ru/open/18127800/)
- [Как изменить стандартный шаблон документа в CRM](https://helpdesk.bitrix24.ru/open/18127788/)
- [Как добавить пользовательское поле в шаблон документа](https://helpdesk.bitrix24.ru/open/18167706/)
- [Как настроить табличную часть в шаблонах документов](https://helpdesk.bitrix24.ru/open/28165008/)
- [Как настроить права доступа к документам CRM](https://helpdesk.bitrix24.ru/open/27112424/)

{% endnote %}

## Связь с другими объектами

**Нумераторы.** Шаблон привязывают к нумератору через параметр `numeratorId`. Если создаете новый нумератор, возьмите `id` из ответа [crm.documentgenerator.numerator.add](../numerator/crm-document-generator-numerator-add.md). Если используете существующий, получите `id` методом [crm.documentgenerator.numerator.list](../numerator/crm-document-generator-numerator-list.md).

**Документы.** На основе шаблона создают документ методом [crm.documentgenerator.document.add](../documents/crm-document-generator-document-add.md), идентификатор шаблона передают в параметре `templateId`.

**CRM-объекты.** Шаблон привязывают к одному или нескольким типам объектов через `entityTypeId`. Значения для стандартных объектов приведены в таблице [Тип объекта CRM](../../data-types.md#object_type), а для смарт-процессов `entityTypeId` можно получить методом [crm.type.list](../../universal/user-defined-object-types/crm-type-list.md). Чтобы уточнить воронку, к идентификатору добавляют суффикс, например `2_category_0`.

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов; для методов с конкретным шаблоном также требуется право на изменение этого шаблона

#|
|| **Метод** | **Описание** ||
|| [crm.documentgenerator.template.add](./crm-document-generator-template-add.md) | Добавляет новый шаблон ||
|| [crm.documentgenerator.template.update](./crm-document-generator-template-update.md) | Обновляет существующий шаблон ||
|| [crm.documentgenerator.template.get](./crm-document-generator-template-get.md) | Возвращает информацию о шаблоне по идентификатору ||
|| [crm.documentgenerator.template.list](./crm-document-generator-template-list.md) | Возвращает список шаблонов ||
|| [crm.documentgenerator.template.delete](./crm-document-generator-template-delete.md) | Удаляет шаблон ||
|| [crm.documentgenerator.template.getfields](./crm-document-generator-template-get-fields.md) | Возвращает поля шаблона для указанного CRM-объекта ||
|#
