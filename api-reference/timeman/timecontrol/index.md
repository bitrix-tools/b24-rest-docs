# Контроль времени: обзор методов

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../../ai-tools/mcp.md) и [правила для AI-агента](../../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

Контроль времени фиксирует, когда сотрудник в рабочее время был офлайн или в статусе «Отошел». Руководитель смотрит отчет об отсутствиях за месяц, а сотрудник может указать причину каждого отсутствия.

Методы раздела можно использовать, чтобы:

- включить контроль времени и выбрать, какие статусы регистрировать
- выбрать, у кого запрашивать причину отсутствия и кому открыть отчеты
- получить отчет об отсутствиях сотрудника за месяц
- отправить причину отсутствия

> Быстрый переход: [все методы](#all-methods)
>
> Пользовательская документация: [Как контролировать рабочее время сотрудников](https://helpdesk.bitrix24.ru/open/17921146/)

## Как начать работу

1. Проверьте текущие настройки контроля времени методом [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md)
2. Если контроль времени выключен или настроен не под нужный сценарий, обновите настройки методом [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md)
3. Проверьте методом [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md), какие отчеты и по каким подразделениям доступны текущему пользователю
4. Получите сотрудников подразделения методом [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md)
5. Получите отчет об отсутствиях методом [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md). Метод принимает одного сотрудника, поэтому для отчета по подразделению вызовите его по каждому сотруднику
6. Если сотрудник объясняет отсутствие, отправьте причину отсутствия методом [timeman.timecontrol.report.add](./timeman-timecontrol-report-add.md)

## Ограничения раздела

- Битрикс24 регистрирует отсутствия, только если контроль времени включен, и только по статусам, выбранным в настройках: уход офлайн, «Отошел», отключение десктоп-приложения. За время до включения отсутствий в отчете не будет
- В массив `days` метода [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) попадают дни с отсутствиями и событиями рабочего дня, например с началом или завершением дня. Если `days` пустой, за месяц таких дней не было. Включен ли контроль времени, любой пользователь проверит по полю `active` метода [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md). Администратору доступен и метод [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md)
- Списки `REPORT_REQUEST_USERS`, `REPORT_SIMPLE_USERS` и `REPORT_FULL_USERS` метода [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) действуют, только если у парного параметра `REPORT_*_TYPE` значение `user`. При значении `all` настройка действует для всех сотрудников

## Связь с другими объектами

Контроль времени связан с сотрудниками, подразделениями и офисной сетью.

**Пользователь.** Чтобы получить отчет сотрудника, передайте его идентификатор в параметре `USER_ID` метода [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md). Идентификатор вернет метод [user.get](../../user/user-get.md). У кого запрашивать причину отсутствия и кому открыть отчеты, задает метод [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md).

**Подразделение.** Подразделения, доступные текущему пользователю, возвращает метод [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) в поле `departments`. Сотрудников подразделения возвращает метод [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md) по параметру `DEPARTMENT_ID`. Если `departments` пустой, идентификаторы сотрудников вернет метод [user.get](../../user/user-get.md).

**Офисная сеть.** В отчете руководитель видит по IP-адресам, был ли сотрудник в офисной сети в начале и в конце каждой записи отчета — отсутствия или события рабочего дня. Диапазоны офисной сети задают методы раздела [Офисные сети](../networkrange/index.md).

## Обзор методов {#all-methods}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Кто может выполнять методы: зависит от метода, подробнее — в разделе [Права доступа](../index.md#access)

#|
|| **Метод** | **Описание** ||
|| [timeman.timecontrol.report.add](./timeman-timecontrol-report-add.md) | Отправляет причину выявленного отсутствия ||
|| [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) | Получает отчет о выявленных отсутствиях ||
|| [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md) | Получает настройки инструмента контроля времени ||
|| [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) | Устанавливает настройки инструмента контроля времени ||
|| [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) | Получает настройки отчетов контроля времени для текущего пользователя ||
|| [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md) | Получает список пользователей указанного подразделения ||
|#

## Продолжите изучение

- [{#T}](../networkrange/index.md)
- [{#T}](../index.md)
