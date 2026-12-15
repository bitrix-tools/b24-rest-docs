# Нумераторы шаблонов документов в REST 3.0: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note info "" %}

Методы относятся к REST 3.0. Особенности вызова и формат ответа новой версии API описаны в [обзоре REST 3.0](../../../rest-v3.md).

{% endnote %}

Нумератор задает шаблон номера и настройки счетчика для документов CRM, например счетов, актов и договоров. Нумератор с шаблоном `Д-{NUMBER}` присваивает документам номера вида `Д-1`, `Д-2`. Методы группы создают, изменяют, возвращают, считают и удаляют нумераторы шаблонов документов.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как создать и настроить нумератор документов в CRM](https://helpdesk.bitrix24.ru/open/26643774/)

## Как устроен нумератор

- **Шаблон номера** `template` — строка с метками, например `{PREFIX}-{NUMBER}/{YEAR}`. Метки заменяются значениями при создании документа
- **Настройки** `settings` — параметры меток `{NUMBER}`, `{PREFIX}` и `{RANDOM}`: начало и шаг счетчика, длина номера, период сброса, префикс, длина случайной части

#|
|| **Метка** | **Что подставляется** | **Секция настроек** ||
|| `{NUMBER}` | Порядковый номер | `sequence` ||
|| `{PREFIX}` | Префикс | `prefix` ||
|| `{RANDOM}` | Случайная последовательность символов | `random` ||
|| `{DAY}`, `{MONTH}`, `{YEAR}` | День, месяц, год создания документа | Нет ||
|#

Секция настроек действует, только если в шаблоне есть ее метка. Например, секцию `prefix` можно передать только нумератору, в шаблоне которого есть `{PREFIX}`. Поля секций описаны на странице метода [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md#settings).

## Как начать работу

1. Создайте нумератор методом [crm.document.template.numerator.add](./crm-document-template-numerator-add-rest-v3.md): передайте название `name` и шаблон номера `template`. Если нумератор уже есть, найдите его `id` методом [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md)
2. Привяжите нумератор к шаблону документа: передайте его `id` как `numeratorId` в метод [crm.documentgenerator.template.add](../../document-generator/templates/crm-document-generator-template-add.md) или [crm.documentgenerator.template.update](../../document-generator/templates/crm-document-generator-template-update.md)
3. Создайте документ по шаблону методом [crm.documentgenerator.document.add](../../document-generator/documents/crm-document-generator-document-add.md) — номер подставится автоматически

## Связь с другими объектами

**Шаблоны и документы.** Шаблон документа использует нумератор через параметр `numeratorId`. Несколько шаблонов могут использовать один нумератор — тогда у них общий счетчик. Шаблоны и документы создают методы [генератора документов CRM](../../document-generator/index.md) прошлой версии.

**Нумераторы прошлой версии.** Методы [crm.documentgenerator.numerator.*](../../document-generator/numerator/index.md) по адресу `/rest/` работают с теми же нумераторами. В REST 3.0 поля пишутся в camelCase, а настройки счетчика сгруппированы в объекте `settings` по меткам шаблона.

## Обзор методов {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь с правом на изменение шаблонов генератора документов. Изменить и удалить нумератор может только администратор CRM

#|
|| **Метод** | **Описание** ||
|| [crm.document.template.numerator.add](./crm-document-template-numerator-add-rest-v3.md) | Создает нумератор ||
|| [crm.document.template.numerator.update](./crm-document-template-numerator-update-rest-v3.md) | Изменяет название, шаблон номера и настройки нумератора ||
|| [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md) | Возвращает нумератор по идентификатору ||
|| [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) | Возвращает список нумераторов с фильтром, сортировкой и постраничной навигацией ||
|| [crm.document.template.numerator.aggregate](./crm-document-template-numerator-aggregate-rest-v3.md) | Считает нумераторы по фильтру ||
|| [crm.document.template.numerator.delete](./crm-document-template-numerator-delete-rest-v3.md) | Удаляет нумератор ||
|| `crm.document.template.numerator.field.list` | Возвращает описание полей нумератора ||
|| `crm.document.template.numerator.field.get` | Возвращает описание поля нумератора по имени ||
|#

Методы `field.list` и `field.get` устроены как остальные методы полей REST 3.0: описание каждого поля содержит признаки `filterable`, `sortable` и `editable`. Метод `field.get` принимает имя поля в параметре `name`, например `{"name":"template"}`.
