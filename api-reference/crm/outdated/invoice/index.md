# Старые счета: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../../ai-tools/mcp.md) и [правила для AI-агента](../../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

{% note warning "" %}

**DEPRECATED**

Развитие методов `crm.invoice.*` остановлено.
Используйте раздел [Универсальные методы для счетов](../../universal/invoice.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Кто может выполнять метод: любой пользователь

{% note warning "" %}

Если в Битрикс24 включены старые счета, после обновления модуля `crm` до версии `26.2300.0` или новее они автоматически перейдут в режим «только выгрузка». Счета нельзя будет создавать, открывать и изменять, их можно будет только выгрузить в интерфейсе.

Режим включится 31 декабря 2026 года. Если такую версию впервые установили после 1 декабря, режим включится через 30 дней после установки. Следующие обновления срок не сдвигают.

В режиме «только выгрузка» любой метод `crm.invoice.*`, включая `crm.invoice.recurring.*`, [crm.invoice.status.*](../invoice-status-old/index.md) и `crm.invoice.userfield.*`, возвращает ошибку `CRM_OLD_INVOICE_DISABLED` с текстом `Old invoices are no longer available.` и HTTP-статусом **403**.

Заранее переведите интеграцию на [универсальные методы для счетов](../../universal/invoice.md). Они работают только с новыми счетами, получить через них старые счета нельзя.

{% endnote %}

## Методы

#|
|| **Метод** | **Описание** ||
|| [crm.invoice.add](./crm-invoice-add.md) | Создает новый счет ||
|| [crm.invoice.delete](./crm-invoice-delete.md) | Удаляет счет ||
|| [crm.invoice.fields](./crm-invoice-fields.md) | Возвращает описание полей счета и товаров, входящих в него ||
|| [crm.invoice.get](./crm-invoice-get.md) | Возвращает счет по идентификатору ||
|| [crm.invoice.list](./crm-invoice-list.md) | Возвращает список счетов ||
|| [crm.invoice.recurring.add](./crm-invoice-recurring-add.md) | Добавляет новую настройку для регулярного счета ||
|| [crm.invoice.recurring.delete](./crm-invoice-recurring-delete.md) | Удаляет существующую настройку для шаблона регулярного счета ||
|| [crm.invoice.recurring.expose](./crm-invoice-recurring-expose.md) | Создает новый счет из шаблона ||
|| [crm.invoice.recurring.fields](./crm-invoice-recurring-fields.md) | Возвращает список полей настройки шаблона регулярного счета с описанием ||
|| [crm.invoice.recurring.get](./crm-invoice-recurring-get.md) | Возвращает поля настройки шаблона регулярного счета по идентификатору ||
|| [crm.invoice.recurring.list](./crm-invoice-recurring-list.md) | Возвращает список настроек шаблонов регулярных счетов по фильтру ||
|| [crm.invoice.recurring.update](./crm-invoice-recurring-update.md) | Обновляет существующую настройку для шаблона регулярного счета ||
|| [crm.invoice.update](./crm-invoice-update.md) | Обновляет существующий счет ||
|| [crm.invoice.userfield.add](./crm-invoice-user-field-add.md) | Создает новое пользовательское поле для счетов ||
|| [crm.invoice.userfield.delete](./crm-invoice-user-field-delete.md) | Удаляет пользовательское поле счетов ||
|| [crm.invoice.userfield.get](./crm-invoice-user-field-get.md) | Возвращает пользовательское поле счетов по идентификатору ||
|| [crm.invoice.userfield.list](./crm-invoice-user-field-list.md) | Возвращает список пользовательских полей счетов по фильтру ||
|| [crm.invoice.userfield.update](./crm-invoice-user-field-update.md) | Обновляет существующее пользовательское поле счетов ||
|| [crm.paysystem.fields](./crm-pay-system-fields.md) | Возвращает описание полей для способов оплаты ||
|| [crm.paysystem.list](./crm-pay-system-list.md) | Возвращает список способов оплаты ||
|| [crm.persontype.fields](./crm-person-type-fields.md) | Возвращает описание полей для типов плательщиков ||
|| [crm.persontype.list](./crm-person-type-list.md) | Возвращает список типов плательщиков ||
|| [crm.invoice.getexternallink](./crm-invoice-get-external-link.md) | Возвращает ссылку на счет ||
|#

## События

#|
|| **Событие** | **Вызывается** ||
|| [onCrmInvoiceAdd](./events-invoice/on-crm-invoice-add.md) | При создании счета ||
|| [onCrmInvoiceDelete](./events-invoice/on-crm-invoice-delete.md) | При удалении счета ||
|| [onCrmInvoiceSetStatus](./events-invoice/on-crm-invoice-set-status.md) | При изменении статуса счета ||
|| [onCrmInvoiceUpdate](./events-invoice/on-crm-invoice-update.md) | При обновлении счета ||
|| [onCrmInvoiceUserFieldAdd](./events-invoice/on-crm-invoice-user-field-add.md) | При добавлении пользовательского поля ||
|| [onCrmInvoiceUserFieldUpdate](./events-invoice/on-crm-invoice-user-field-update.md) | При изменении пользовательского поля ||
|| [onCrmInvoiceUserFieldDelete](./events-invoice/on-crm-invoice-recurring-delete.md) | При удалении пользовательского поля ||
|| [onCrmInvoiceUserFieldSetEnumValues](./events-invoice/on-crm-invoice-user-field-set-enum-values.md) | При изменении набора значений для пользовательского поля списочного типа ||
|| [onCrmInvoiceRecurringAdd](./events-invoice/on-crm-invoice-recurring-add.md) | При создании нового регулярного счета ||
|| [onCrmInvoiceRecurringUpdate](./events-invoice/on-crm-invoice-recurring-update.md) | При обновлении регулярного счета ||
|| [onCrmInvoiceRecurringDelete](./events-invoice/on-crm-invoice-recurring-delete.md) | При удалении регулярного счета ||
|| [onCrmInvoiceRecurringExpose](./events-invoice/on-crm-invoice-recurring-expose.md) | При выставлении нового счета из регулярного счета ||
|#
