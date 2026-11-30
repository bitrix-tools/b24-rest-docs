# Как добавить данные в CRM: обзор кейсов и сценариев

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Раздел помогает выбрать сценарий для интеграции с CRM. Материалы описывают создание объектов и добавление связанных данных: файлов, реквизитов, дел, документов и настроек смарт-процессов.

По таблицам можно подобрать сценарий по объекту CRM, результату интеграции и основным REST-методам.

> Быстрый переход: [все сценарии](#choose-tutorial)

## Выберите тип объекта {#choose-tutorial}

Начните с выбора базового объекта. Выбор зависит от того, на каком этапе взаимодействия находится клиент и откуда пришли данные.

**Лид**. Подходит для первичных обращений: заявок с сайта, сообщений из чатов или холодных контактов. Если в портале используется классический режим CRM и обращение еще не квалифицировано, начинайте с лида.

**Контакт и компания**. Используйте эти объекты, когда клиент уже идентифицирован. Контакт описывает человека, компания — организацию. Их часто создают в паре.

**Сделка**. Необходима для запуска коммерческого процесса. Сделку обычно создают вместе с компанией и реквизитами, если цель обращения — продажа.

## Как выбрать сценарий

1. Определите основной объект CRM: лид, контакт, компанию, сделку или смарт-процесс
2. Решите, какие данные нужно добавить вместе с карточкой: реквизиты, адрес, файл, товарные позиции, дело или документ
3. Откройте подходящий сценарий в таблице и выполняйте методы в указанном порядке
4. Используйте идентификатор, который возвращает один метод, в следующем вызове сценария

Для доступа к методам передайте входящий вебхук с нужными правами или используйте OAuth 2.0. Конкретные права указаны на страницах методов и зависят от выбранного объекта и связанных данных.

Результатом сценария обычно становятся идентификаторы созданных объектов и связанных элементов. Проверяйте ответ каждого вызова перед переходом к следующему шагу.

### Сценарии по основным объектам

#|
|| **Сценарий** | **Основные методы** | **Результат** ||
|| [Добавить лид через веб-форму](./how-to-add-lead.md) | [crm.item.add](../../../api-reference/crm/universal/crm-item-add.md) с `entityTypeId = 1` | ID нового лида ||
|| [Добавить повторный лид](./how-to-add-repeat-lead.md) | [crm.duplicate.findbycomm](../../../api-reference/crm/duplicates/crm-duplicate-find-by-comm.md), [crm.lead.list](../../../api-reference/crm/leads/crm-lead-list.md), [crm.lead.add](../../../api-reference/crm/leads/crm-lead-add.md) | ID нового повторного лида после проверки дублей ||
|| [Добавить контакт через веб-форму](./how-to-add-contact.md) | [crm.item.add](../../../api-reference/crm/universal/crm-item-add.md) с `entityTypeId = 3` | ID нового контакта ||
|| [Добавить компанию через веб-форму](./how-to-add-company.md) | [crm.item.add](../../../api-reference/crm/universal/crm-item-add.md) с `entityTypeId = 4` | ID новой компании ||
|| [Добавить сделку и компанию с реквизитами](./how-to-add-deal-with-choice-of-requisite.md) | [crm.company.add](../../../api-reference/crm/companies/crm-company-add.md), [crm.requisite.add](../../../api-reference/crm/requisites/universal/crm-requisite-add.md), [crm.deal.add](../../../api-reference/crm/deals/crm-deal-add.md) | ID компании, реквизита и сделки ||
|#

## Работайте со связанными данными

Реквизиты, адреса, файлы и поставщики хранятся отдельно от основной карточки CRM. Их создают независимо, а затем привязывают к лиду, контакту, компании или сделке.

**Реквизиты и адреса**. Банковские реквизиты и юридические адреса хранятся отдельно от контактов и компаний. Сначала получите шаблоны реквизитов, затем создайте сам объект и привяжите к нему адрес.

**Файлы**. Файлы прикрепляются через пользовательские поля. Перед созданием объекта определите, в какое поле будет загружен файл.

**Поставщики**. Поставщик — отдельный тип объекта для закупок и складских документов. Для добавления поставщика используйте универсальные методы CRM и каталога.

### Сценарии по связанным данным

#|
|| **Сценарий** | **Основные методы** | **Результат** ||
|| [Добавить лид с файлами через веб-форму](./how-to-add-lead-with-files.md) | [crm.lead.add](../../../api-reference/crm/leads/crm-lead-add.md), [crm.lead.userfield.add](../../../api-reference/crm/leads/userfield/crm-lead-userfield-add.md) | ID лида с заполненными файловыми полями ||
|| [Добавить контакт с реквизитами через веб-форму](./how-to-add-contact-with-requisite.md) | [crm.contact.add](../../../api-reference/crm/contacts/crm-contact-add.md), [crm.requisite.add](../../../api-reference/crm/requisites/universal/crm-requisite-add.md), [crm.address.add](../../../api-reference/crm/requisites/addresses/crm-address-add.md) | ID контакта, реквизита и адреса ||
|| [Добавить компанию с реквизитами через веб-форму](./how-to-add-company-with-requisite.md) | [crm.company.add](../../../api-reference/crm/companies/crm-company-add.md), [crm.requisite.add](../../../api-reference/crm/requisites/universal/crm-requisite-add.md), [crm.address.add](../../../api-reference/crm/requisites/addresses/crm-address-add.md) | ID компании, реквизита и адреса ||
|| [Как создать поставщика в CRM](./how-to-add-contractor.md) | [crm.category.list](../../../api-reference/crm/universal/category/crm-category-list.md), [crm.item.add](../../../api-reference/crm/universal/crm-item-add.md), [catalog.documentcontractor.add](../../../api-reference/catalog/documentcontractor/catalog-documentcontractor-add.md) | ID поставщика для складских документов ||
|| [Создать объект CRM с товарами, скидками и налогами](./how-to-product-binding.md) | [catalog.product.list](../../../api-reference/catalog/product/catalog-product-list.md), [catalog.price.list](../../../api-reference/catalog/price/catalog-price-list.md), [crm.item.add](../../../api-reference/crm/universal/crm-item-add.md), [crm.item.productrow.set](../../../api-reference/crm/universal/product-rows/crm-item-productrow-set.md) | ID объекта CRM с товарными позициями ||
|#

## Добавляйте активности и документы

Фиксируйте действия, которые должны остаться в карточке клиента: встречи, письма, задачи и документы.

**Дела (активности)**. Календарные события, письма и задачи сохраняются в CRM как дела. При создании указывайте тип владельца и ID объекта CRM.

**Учет режима CRM**. Режим CRM определяет, куда попадет новое обращение: в лид или сразу в сделку. Если интеграция должна работать в разных порталах, проверяйте режим CRM перед созданием дела.

**Документы**. Генерация документов происходит по шаблонам. Сначала настройте нумератор и загрузите шаблон, затем создавайте документ, привязанный к объекту CRM.

### Сценарии по делам и документам

#|
|| **Сценарий** | **Основные методы** | **Результат** ||
|| [Добавить дело в новый лид или сделку в зависимости от режима CRM](./how-to-add-objects-with-crm-mode.md) | [crm.settings.mode.get](../../../api-reference/crm/crm-settings-mode-get.md), [crm.deal.list](../../../api-reference/crm/deals/crm-deal-list.md), [crm.activity.todo.add](../../../api-reference/crm/timeline/activities/todo/crm-activity-todo-add.md) | ID дела, связанного с лидом или сделкой ||
|| [Добавить событие календаря для работы с клиентами](./how-to-add-activity-to-contact.md) | [crm.contact.get](../../../api-reference/crm/contacts/crm-contact-get.md), [crm.activity.add](../../../api-reference/crm/timeline/activities/activity-base/crm-activity-add.md) | ID дела типа «Событие» ||
|| [Как отправить письмо клиенту от имени сотрудника](./how-to-send-email.md) | [crm.contact.get](../../../api-reference/crm/contacts/crm-contact-get.md), [crm.activity.add](../../../api-reference/crm/timeline/activities/activity-base/crm-activity-add.md) | ID дела типа «Письмо» ||
|| [Как добавить шаблон и создать документ на его основе](./how-to-generate-documents.md) | [crm.documentgenerator.numerator.add](../../../api-reference/crm/document-generator/numerator/crm-document-generator-numerator-add.md), [crm.documentgenerator.template.add](../../../api-reference/crm/document-generator/templates/crm-document-generator-template-add.md), [crm.documentgenerator.document.add](../../../api-reference/crm/document-generator/documents/crm-document-generator-document-add.md) | ID документа и ссылка на файл ||
|#

## Настраивайте смарт-процессы

Если стандартных объектов CRM недостаточно, используйте смарт-процессы. Это пользовательские типы CRM с собственными полями, воронками и стадиями.

**Тип объекта (entityTypeId)**. Ключевой параметр для работы со смарт-процессами. Получите его перед вызовом методов API, настройкой полей или комментариев.

**Воронки и стадии**. Настройте процесс прохождения этапов. Создайте воронку и добавьте в нее необходимые статусы.

**Пользовательские поля**. Расширяйте карточку смарт-процесса своими полями. Как создать поле, выбрать его тип и записать значение — в разделе [{#T}](../../field-types/index.md).

### Сценарии по смарт-процессам

#|
|| **Сценарий** | **Основные методы** | **Результат** ||
|| [Как добавить комментарий в таймлайн смарт-процесса](./how-to-add-comment-to-spa.md) | [crm.type.list](../../../api-reference/crm/universal/user-defined-object-types/crm-type-list.md), [crm.item.list](../../../api-reference/crm/universal/crm-item-list.md), [crm.timeline.comment.add](../../../api-reference/crm/timeline/comments/crm-timeline-comment-add.md) | ID записи таймлайна ||
|| [Как создать новую воронку со стадиями в смарт-процессе](./how-to-add-category-to-spa.md) | [crm.type.list](../../../api-reference/crm/universal/user-defined-object-types/crm-type-list.md), [crm.category.add](../../../api-reference/crm/universal/category/crm-category-add.md), [crm.status.add](../../../api-reference/crm/status/crm-status-add.md) | ID воронки и созданных стадий ||
|#
