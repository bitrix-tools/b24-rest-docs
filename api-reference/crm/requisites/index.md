# Реквизиты в CRM: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Реквизиты — отдельные объекты CRM с юридическими данными контакта или компании: ИНН, КПП, ОГРН, банковские реквизиты, адреса. Из реквизитов генератор документов заполняет счета, акты и договоры.

Поле `Реквизиты` доступно:
- в контактах и компаниях — в них хранятся данные покупателей
- в ваших компаниях — в них хранятся данные вашей компании как продавца. Ваши компании находятся в отдельном разделе настроек CRM

{% note warning "" %}

Для новой разработки используйте методы реквизитов в [REST 3.0](../rest-v3/requisites/index.md) — таблица замен в разделе [Актуальная версия API](#actual-version). Методы этого раздела оставляйте в существующих интеграциях и там, где аналога в REST 3.0 нет.

{% endnote %}

> Быстрый переход: [все методы и события](#all-methods)
>
> Пользовательская документация: [реквизиты вашей компании в Битрикс24](https://helpdesk.bitrix24.ru/open/15989720), [автоматическое заполнение реквизитов по ИНН](https://helpdesk.bitrix24.ru/open/1930547/)

## Актуальная версия API {#actual-version}

Методы реквизитов в [REST 3.0](../rest-v3/requisites/index.md) содержат в имени тип владельца, например `crm.company.requisite.add` или `crm.contact.requisite.add`, и вызываются по адресу `/rest/api/`. Аналоги всех методов CRM собраны на странице [Переход на новые методы CRM](../migration.md).

#|
|| **Метод предыдущей версии** | **Аналог в REST 3.0** ||
|| `crm.requisite.*` | [crm.<тип>.requisite.*](../rest-v3/requisites/index.md). Реквизиты всех контактов и компаний сразу возвращает [crm.requisite.list](../rest-v3/requisites/crm-requisite-list-rest-v3.md) ||
|| `crm.requisite.bankdetail.*` | [crm.<тип>.requisite.bankrequisite.*](../rest-v3/requisites/crm-entity-requisite-bank-requisite-add-rest-v3.md) ||
|| `crm.address.*` | Адреса реквизитов — [crm.<тип>.requisite.address.*](../rest-v3/requisites/crm-entity-requisite-address-add-rest-v3.md), адреса контактов, компаний и лидов — [crm.<тип>.address.*](../rest-v3/addresses/index.md) ||
|| `crm.requisite.link.*` | Реквизиты клиента — [crm.<тип>.clientrequisite.*](../rest-v3/requisites/crm-entity-client-requisite-get-rest-v3.md), реквизиты моей компании в сделке и счете — [crm.<тип>.mycompanyrequisite.*](../rest-v3/requisites/crm-entity-my-company-requisite-get-rest-v3.md). Реквизит моей компании в предложении и смарт-процессе выбирают только методы `crm.requisite.link.*` ||
|| `crm.requisite.preset.list`, `crm.requisite.preset.get` | [crm.<тип>.requisite.preset.list](../rest-v3/requisites/crm-entity-requisite-preset-list-rest-v3.md), [crm.<тип>.requisite.preset.get](../rest-v3/requisites/crm-entity-requisite-preset-get-rest-v3.md) ||
|| Остальные `crm.requisite.preset.*`, `crm.requisite.preset.field.*`, `crm.requisite.userfield.*` | Аналога нет, используйте методы предыдущей версии ||
|#

## Как выбрать раздел

Методы реквизитов разделены на подразделы по объектам, с которыми они работают.

#|
|| **Если вам нужно** | **Открывайте раздел** ||
|| Создать реквизит контакта или компании, получить или изменить его данные | [Универсальные реквизиты](./universal/index.md) ||
|| Добавить реквизиту юридический, фактический или другой адрес | [Адреса](./addresses/index.md) ||
|| Хранить расчетный счет, БИК и другие платежные данные | [Банковские реквизиты](./bank-detail/index.md) ||
|| Указать, какие реквизиты подставлять в счет, предложение или сделку | [Связи реквизитов с объектами CRM](./links/index.md) ||
|| Управлять набором полей реквизита для страны или типа контрагента | [Шаблоны реквизитов](./presets/index.md) и [Настраиваемые поля шаблона](./presets/fields/index.md) ||
|| Добавить в реквизит собственное поле | [Пользовательские поля реквизитов](./user-fields/index.md) ||
|| Получать уведомления об изменениях реквизитов | [События](./events/index.md) ||
|#

## Как начать работу

Порядок для методов предыдущей версии. Для новой разработки используйте аналоги из раздела [Актуальная версия API](#actual-version).

1. Выберите шаблон реквизитов — он определяет набор полей. Список шаблонов возвращает метод [crm.requisite.preset.list](./presets/crm-requisite-preset-list.md)
2. Создайте реквизит методом [crm.requisite.add](./universal/crm-requisite-add.md). В нем передайте идентификатор шаблона, а также тип и идентификатор владельца — контакта или компании
3. Дополните реквизит [адресами](./addresses/index.md) и [банковскими реквизитами](./bank-detail/index.md), если они нужны в документах
4. Свяжите реквизит со сделкой, счетом или предложением методами раздела [Связи реквизитов с объектами CRM](./links/index.md), чтобы он подставлялся в печатные формы

## Связь реквизитов с другими объектами CRM

**Контакт.** Реквизит привязывается к контакту полями `ENTITY_TYPE_ID = 3` и `ENTITY_ID` — идентификатор контакта. Шаблон реквизитов по умолчанию — Физлицо.

**Компания.** Реквизит привязывается к компании полями `ENTITY_TYPE_ID = 4` и `ENTITY_ID` — идентификатор компании. Шаблон реквизитов по умолчанию — Организация.

**Моя компания.** Реквизиты компании, выбранной как основной продавец, автоматически подставляются во все документы.

**Адрес.** Отдельный объект, доступный через стандартное поле `Адрес`. Адреса могут быть привязаны только к реквизитам или лидам. Для работы с адресами используйте группу методов [crm.address.*](./addresses/index.md), идентификатор реквизита передается в параметре `ENTITY_ID`.

**Документы.** Любые печатные формы: счета, акты, договоры и другие, которые формируются через генератор документов. Какие именно реквизиты попадут в документ, определяет связь — ее регистрируют методы [crm.requisite.link.*](./links/index.md).

**Шаблон реквизитов.** Каждый реквизит создается по шаблону, который задает набор его полей для страны и типа контрагента. Как устроены шаблоны и их поля, описано в разделе [Шаблоны реквизитов](./presets/index.md).

{% note tip "Пользовательская документация" %}

- [Изменения в работе с адресами и реквизитами в CRM](https://helpdesk.bitrix24.ru/open/11706682/)
- [Документы в CRM: как создать и отправить за пару минут](https://helpdesk.bitrix24.ru/open/19098306/)
- [Шаблоны реквизитов](https://helpdesk.bitrix24.ru/open/7385595/)

{% endnote %}

## Обзор методов и событий {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Кто может выполнять методы: в зависимости от метода — права проверяются по объекту, которому принадлежит реквизит

### Основные

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [crm.requisite.add](./universal/crm-requisite-add.md) | Создает новый реквизит ||
    || [crm.requisite.update](./universal/crm-requisite-update.md) | Обновляет существующий реквизит ||
    || [crm.requisite.get](./universal/crm-requisite-get.md) | Возвращает реквизит по идентификатору ||
    || [crm.requisite.list](./universal/crm-requisite-list.md) | Возвращает список реквизитов по фильтру ||
    || [crm.requisite.delete](./universal/crm-requisite-delete.md) | Удаляет реквизит и все связанные с ним объекты ||
    || [crm.requisite.fields](./universal/crm-requisite-fields.md) | Возвращает описание полей реквизита ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [onCrmRequisiteAdd](./events/on-crm-requisite-add.md) | При добавлении реквизита ||
    || [onCrmRequisiteUpdate](./events/on-crm-requisite-update.md) | При изменении реквизита ||
    || [onCrmRequisiteDelete](./events/on-crm-requisite-delete.md) | При удалении реквизита ||
    |#

{% endlist %}

### Адреса

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [crm.address.add](./addresses/crm-address-add.md) | Добавляет новый адрес для реквизита или лида ||
    || [crm.address.update](./addresses/crm-address-update.md) | Изменяет адрес для реквизита или лида ||
    || [crm.address.list](./addresses/crm-address-list.md) | Возвращает список адресов по фильтру ||
    || [crm.address.delete](./addresses/crm-address-delete.md) | Удаляет адрес ||
    || [crm.address.fields](./addresses/crm-address-fields.md) | Возвращает формальное описание полей адреса ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [onCrmAddressRegister](./events/on-crm-address-register.md) | При регистрации адреса ||
    || [onCrmAddressUnregister](./events/on-crm-address-unregister.md) | При удалении адреса ||
    |#

{% endlist %}

### Банковские реквизиты

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [crm.requisite.bankdetail.add](./bank-detail/crm-requisite-bank-detail-add.md) | Создает новый банковский реквизит ||
    || [crm.requisite.bankdetail.update](./bank-detail/crm-requisite-bank-detail-update.md) | Изменяет существующий банковский реквизит ||
    || [crm.requisite.bankdetail.get](./bank-detail/crm-requisite-bank-detail-get.md) | Возвращает банковский реквизит по идентификатору ||
    || [crm.requisite.bankdetail.list](./bank-detail/crm-requisite-bank-detail-list.md) | Возвращает список банковских реквизитов по фильтру ||
    || [crm.requisite.bankdetail.delete](./bank-detail/crm-requisite-bank-detail-delete.md) | Удаляет банковский реквизит ||
    || [crm.requisite.bankdetail.fields](./bank-detail/crm-requisite-bank-detail-fields.md) | Возвращает формальное описание полей банковских реквизитов ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [onCrmBankDetailAdd](./events/on-crm-bank-detail-add.md) | При добавлении банковского реквизита ||
    || [onCrmBankDetailUpdate](./events/on-crm-bank-detail-update.md) | При изменении банковского реквизита ||
    || [onCrmBankDetailDelete](./events/on-crm-bank-detail-delete.md) | При удалении банковского реквизита ||
    |#

{% endlist %}

### Пользовательские поля реквизитов

{% list tabs %}

- Методы

    #|
    || **Метод** | **Описание** ||
    || [crm.requisite.userfield.add](./user-fields/crm-requisite-userfield-add.md) | Создает новое пользовательское поле для реквизита ||
    || [crm.requisite.userfield.update](./user-fields/crm-requisite-userfield-update.md) | Изменяет существующее пользовательское поле реквизита ||
    || [crm.requisite.userfield.get](./user-fields/crm-requisite-userfield-get.md) | Возвращает пользовательское поле реквизита по идентификатору ||
    || [crm.requisite.userfield.list](./user-fields/crm-requisite-userfield-list.md) | Возвращает список пользовательских полей реквизита по фильтру ||
    || [crm.requisite.userfield.delete](./user-fields/crm-requisite-userfield-delete.md) | Удаляет пользовательское поле реквизита ||
    |#

- События

    #|
    || **Событие** | **Вызывается** ||
    || [onCrmRequisiteUserFieldAdd](./events/on-crm-requisite-user-field-add.md) | При добавлении пользовательского поля ||
    || [onCrmRequisiteUserFieldUpdate](./events/on-crm-requisite-user-field-update.md) | При изменении пользовательского поля ||
    || [onCrmRequisiteUserFieldDelete](./events/on-crm-requisite-user-field-delete.md) | При удалении пользовательского поля ||
    || [onCrmRequisiteUserFieldSetEnumValues](./events/on-crm-requisite-user-field-set-enum-values.md) | При изменении набора значений пользовательского поля списочного типа ||
    |#

{% endlist %}

### Связи реквизитов с объектами CRM

#|
|| **Метод** | **Описание** ||
|| [crm.requisite.link.register](./links/crm-requisite-link-register.md) | Регистрирует связь реквизитов с объектом ||
|| [crm.requisite.link.get](./links/crm-requisite-link-get.md) | Возвращает связь реквизитов с объектом ||
|| [crm.requisite.link.list](./links/crm-requisite-link-list.md) | Возвращает список связей реквизитов по фильтру ||
|| [crm.requisite.link.unregister](./links/crm-requisite-link-unregister.md) | Удаляет связь реквизитов с объектом ||
|| [crm.requisite.link.fields](./links/crm-requisite-link-fields.md) | Возвращает формальное описание полей связи реквизитов ||
|#

### Шаблоны реквизитов

#|
|| **Метод** | **Описание** ||
|| [crm.requisite.preset.add](./presets/crm-requisite-preset-add.md) | Создает новый шаблон реквизитов ||
|| [crm.requisite.preset.update](./presets/crm-requisite-preset-update.md) | Изменяет шаблон реквизитов ||
|| [crm.requisite.preset.get](./presets/crm-requisite-preset-get.md) | Возвращает шаблон реквизитов по идентификатору ||
|| [crm.requisite.preset.list](./presets/crm-requisite-preset-list.md) | Возвращает список шаблонов реквизитов по фильтру ||
|| [crm.requisite.preset.delete](./presets/crm-requisite-preset-delete.md) | Удаляет шаблон реквизитов ||
|| [crm.requisite.preset.countries](./presets/crm-requisite-preset-countries.md) | Возвращает список стран, доступных для шаблонов реквизитов ||
|| [crm.requisite.preset.fields](./presets/crm-requisite-preset-fields.md) | Возвращает формальное описание полей шаблона реквизитов ||
|#

### Настраиваемые поля шаблона реквизитов

#|
|| **Метод** | **Описание** ||
|| [crm.requisite.preset.field.add](./presets/fields/crm-requisite-preset-field-add.md) | Добавляет настраиваемое поле в шаблон реквизитов ||
|| [crm.requisite.preset.field.update](./presets/fields/crm-requisite-preset-field-update.md) | Изменяет настраиваемое поле в шаблоне реквизитов ||
|| [crm.requisite.preset.field.get](./presets/fields/crm-requisite-preset-field-get.md) | Возвращает описание настраиваемого поля шаблона реквизитов по идентификатору ||
|| [crm.requisite.preset.field.list](./presets/fields/crm-requisite-preset-field-list.md) | Возвращает список всех настраиваемых полей для определенного шаблона реквизитов ||
|| [crm.requisite.preset.field.delete](./presets/fields/crm-requisite-preset-field-delete.md) | Удаляет настраиваемое поле из шаблона реквизитов ||
|| [crm.requisite.preset.field.availabletoadd](./presets/fields/crm-requisite-preset-field-available-to-add.md) | Возвращает поля, доступные для добавления в указанный шаблон реквизитов ||
|| [crm.requisite.preset.field.fields](./presets/fields/crm-requisite-preset-field-fields.md) | Возвращает формальное описание настраиваемого поля шаблона реквизитов ||
|#
