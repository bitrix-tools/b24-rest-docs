# Бизнес-процессы и роботы: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Бизнес-процессы автоматизируют работу с документами, CRM-объектами, файлами и элементами списков. Методы `bizproc.*` запускают процессы по шаблонам, управляют активными экземплярами, обрабатывают задания пользователей и добавляют в автоматизацию собственные действия или роботов приложения.

Процесс может стартовать автоматически при событии в Битрикс24 или вручную по инициативе пользователя. Через REST API запуск выполняется методом [bizproc.workflow.start](./bizproc-workflow-start.md).

Для новой разработки чаще выбирают роботов приложений. Роботы доступны в CRM-автоматизации, бизнес-процессах и умных сценариях, а действия приложений удобны для поддержки уже работающих интеграций в дизайнере бизнес-процессов.

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация:
> - [Бизнес-процессы: интерфейс и возможности](https://helpdesk.bitrix24.ru/open/3092117/)
> - [Роботы в CRM: как автоматизировать работу с клиентами](https://helpdesk.bitrix24.ru/open/16547618/)

## Как выбрать раздел

#|
|| **Если вам нужно** | **Открывайте раздел** ||
|| Запустить процесс, получить список активных процессов или остановить выполнение | [Основные методы бизнес-процессов](#workflow) ||
|| Добавить, обновить, получить или удалить шаблон бизнес-процесса | [Шаблоны бизнес-процессов](./template/index.md) ||
|| Получить, выполнить или делегировать задание пользователя | [Задания бизнес-процессов](./bizproc-task/index.md) ||
|| Добавить внешний шаг для CRM-автоматизации, бизнес-процессов или умных сценариев | [Роботы приложений](./bizproc-robot/index.md) ||
|| Поддерживать внешний шаг, который уже используется в дизайнере бизнес-процессов | [Действия приложений](./bizproc-activity/index.md) ||
|#

## Как начать работу

1. Подготовьте шаблон бизнес-процесса в интерфейсе Битрикс24 или добавьте его методом [bizproc.workflow.template.add](./template/bizproc-workflow-template-add.md)
2. Определите документ, для которого будет выполняться процесс. Для запуска нужен `DOCUMENT_ID`, например `['crm', 'CCrmDocumentLead', 'LEAD_1']`
3. Запустите процесс методом [bizproc.workflow.start](./bizproc-workflow-start.md), передайте `TEMPLATE_ID`, `DOCUMENT_ID` и входные параметры шаблона
4. Контролируйте активные процессы методом [bizproc.workflow.instances](./bizproc-workflow-instances.md)
5. Обрабатывайте задания пользователей методами группы [bizproc.task.*](./bizproc-task/index.md), если сценарий требует согласования, ознакомления или дополнительной информации

Готовые сценарии с кодом собраны в разделе [Бизнес-процессы и роботы: типовые сценарии](../../tutorials/bizproc/index.md).

## Формат ответа

- [bizproc.workflow.start](./bizproc-workflow-start.md) возвращает строковый идентификатор запущенного процесса
- [bizproc.workflow.instances](./bizproc-workflow-instances.md), [bizproc.workflow.template.list](./template/bizproc-workflow-template-list.md) и [bizproc.task.list](./bizproc-task/bizproc-task-list.md) возвращают массив до 50 объектов на страницу
- [bizproc.workflow.template.add](./template/bizproc-workflow-template-add.md) и [bizproc.workflow.template.update](./template/bizproc-workflow-template-update.md) возвращают идентификатор шаблона
- методы выполнения, остановки и регистрации — `bizproc.task.complete`, `bizproc.workflow.kill`, `bizproc.robot.add`, `bizproc.activity.add` и другие — при успехе возвращают `true`. Исключение — [bizproc.workflow.template.delete](./template/bizproc-workflow-template-delete.md), он возвращает `null`

## Связь с другими объектами

**Документ.** Процесс запускается для конкретного документа: лида, сделки, элемента списка, файла Диска или другого поддерживаемого объекта. Связь передается в параметре `DOCUMENT_ID` метода [bizproc.workflow.start](./bizproc-workflow-start.md). Тип документа должен совпадать с типом, для которого создан шаблон.

**Шаблон бизнес-процесса.** Шаблон задает логику процесса и набор входных параметров. Управлять шаблонами можно методами группы [bizproc.workflow.template.*](./template/index.md). Идентификатор шаблона `TEMPLATE_ID` используется при запуске процесса и фильтрации списка активных процессов.

**Задание бизнес-процесса.** Задание появляется, когда процессу нужно действие пользователя: согласование, ознакомление или ввод дополнительных данных. Получить задания можно методом [bizproc.task.list](./bizproc-task/bizproc-task-list.md), выполнить — методом [bizproc.task.complete](./bizproc-task/bizproc-task-complete.md), делегировать — методом [bizproc.task.delegate](./bizproc-task/bizproc-task-delegate.md).

**Приложение.** Роботы и действия приложений вызывают внешний обработчик `HANDLER`. Если обработчик должен вернуть результат в процесс, при регистрации укажите выходные параметры и режим ожидания ответа, затем передайте значения методом [bizproc.event.send](./bizproc-robot/bizproc-event-send.md).

## Что важно учитывать

- Получать список запущенных процессов, останавливать и удалять их может только администратор. Запустить процесс может администратор или пользователь с правом запускать бизнес-процессы для документа
- Добавлять, обновлять и удалять шаблоны, управлять роботами и действиями может администратор. Изменить или удалить можно только шаблон, созданный этим же приложением
- Список шаблонов доступен любому пользователю, его состав зависит от прав. Пользователь получает свои задания и задания подчиненных, администратор — задания любого сотрудника
- Методы `bizproc.workflow.*`, `bizproc.task.*` и `bizproc.activity.add`, `update`, `delete`, `list` доступны, если тариф включает бизнес-процессы. Методы `bizproc.robot.*`, `bizproc.event.send` и `bizproc.activity.log` работают и на тарифах, где есть только роботы CRM или задач
- Регистрация, изменение, удаление и получение списка роботов и действий работают только в контексте установленного приложения
- Робот или действие с ожиданием результата получает `EVENT_TOKEN` во время выполнения сценария. Этот ключ нужен для метода [bizproc.event.send](./bizproc-robot/bizproc-event-send.md)
- Запущенный процесс использует копию шаблона на момент старта. Изменения в шаблоне не меняют уже активный процесс

## Обзор методов {#all-methods}

> Scope: [`bizproc`](../scopes/permissions.md)
>
> Кто может выполнять метод: зависит от метода

### Основные методы бизнес-процессов {#workflow}

#|
|| **Метод** | **Описание** ||
|| [bizproc.workflow.start](./bizproc-workflow-start.md) | Запускает бизнес-процесс ||
|| [bizproc.workflow.instances](./bizproc-workflow-instances.md) | Получает список запущенных бизнес-процессов ||
|| [bizproc.workflow.kill](./bizproc-workflow-kill.md) | Удаляет запущенный бизнес-процесс вместе с данными ||
|| [bizproc.workflow.terminate](./bizproc-workflow-terminate.md) | Останавливает выполнение бизнес-процесса ||
|#

### Шаблоны бизнес-процессов

#|
|| **Метод** | **Описание** ||
|| [bizproc.workflow.template.add](./template/bizproc-workflow-template-add.md) | Добавляет шаблон бизнес-процесса из файла ||
|| [bizproc.workflow.template.update](./template/bizproc-workflow-template-update.md) | Обновляет шаблон бизнес-процесса ||
|| [bizproc.workflow.template.list](./template/bizproc-workflow-template-list.md) | Получает список шаблонов бизнес-процессов ||
|| [bizproc.workflow.template.delete](./template/bizproc-workflow-template-delete.md) | Удаляет шаблон бизнес-процесса ||
|#

### Задания бизнес-процессов

#|
|| **Метод** | **Описание** ||
|| [bizproc.task.list](./bizproc-task/bizproc-task-list.md) | Получает список заданий бизнес-процессов ||
|| [bizproc.task.complete](./bizproc-task/bizproc-task-complete.md) | Выполняет задание бизнес-процесса ||
|| [bizproc.task.delegate](./bizproc-task/bizproc-task-delegate.md) | Делегирует задание бизнес-процесса ||
|#

### Роботы приложений

#|
|| **Метод** | **Описание** ||
|| [bizproc.robot.add](./bizproc-robot/bizproc-robot-add.md) | Регистрирует робота приложения ||
|| [bizproc.robot.update](./bizproc-robot/bizproc-robot-update.md) | Обновляет робота приложения ||
|| [bizproc.robot.list](./bizproc-robot/bizproc-robot-list.md) | Получает список роботов приложения ||
|| [bizproc.robot.delete](./bizproc-robot/bizproc-robot-delete.md) | Удаляет робота приложения ||
|| [bizproc.event.send](./bizproc-robot/bizproc-event-send.md) | Передает в процесс выходные значения робота или действия ||
|#

### Действия приложений

#|
|| **Метод** | **Описание** ||
|| [bizproc.activity.add](./bizproc-activity/bizproc-activity-add.md) | Добавляет действие приложения ||
|| [bizproc.activity.update](./bizproc-activity/bizproc-activity-update.md) | Обновляет действие приложения ||
|| [bizproc.activity.list](./bizproc-activity/bizproc-activity-list.md) | Получает список действий приложения ||
|| [bizproc.activity.delete](./bizproc-activity/bizproc-activity-delete.md) | Удаляет действие приложения ||
|| [bizproc.activity.log](./bizproc-activity/bizproc-activity-log.md) | Записывает сообщение в журнал бизнес-процесса ||
|#
