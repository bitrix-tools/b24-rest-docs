'use strict';

// Тесты симулятора: node simulator/test.js
// Датасет и схемы должны быть сгенерированы (npm-скриптов в репозитории нет,
// см. simulator/README.md).

const fs = require('fs');
const path = require('path');

const B24Sim = require('./lib/core.js');

const ROOT = path.resolve(__dirname, '..');
const SPEC_DIR = path.join(ROOT, '_assets', 'simulator', 'spec', 'methods');
const DATASET_FILE = path.join(ROOT, '_assets', 'simulator', 'fixtures', 'dataset.json');

const dataset = JSON.parse(fs.readFileSync(DATASET_FILE, 'utf8'));

function spec(method) {
    return JSON.parse(fs.readFileSync(path.join(SPEC_DIR, method + '.json'), 'utf8'));
}

let passed = 0;
const failures = [];

function test(name, fn) {
    try {
        fn();
        passed++;
    } catch (error) {
        failures.push({ name, message: error.message });
    }
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

function assertEqual(actual, expected, message) {
    if (actual !== expected) {
        throw new Error((message || 'значения не совпали') + ': ожидалось ' + JSON.stringify(expected) + ', получено ' + JSON.stringify(actual));
    }
}

function errorClasses(response) {
    return ((response.simulator && response.simulator.validation && response.simulator.validation.errors) || []).map((e) => e.class);
}

function warningClasses(response) {
    return ((response.simulator && response.simulator.warnings) || []).map((w) => w.class);
}

// --------------------------------------------------------- приёмка сценария П2б

test('П2б: crm.deal.list фильтрует по периоду DATE_CREATE', () => {
    const dealList = spec('crm.deal.list');

    const all = B24Sim.call(dealList, {}, dataset);
    assert(Array.isArray(all.result), 'result должен быть массивом');
    assertEqual(all.total, dataset.entities.deals.length, 'total без фильтра');

    const from = dataset.generatedAt.slice(0, 4) + '-01-01T00:00:00+03:00';
    const filtered = B24Sim.call(dealList, { filter: { '>=DATE_CREATE': from } }, dataset);

    assert(filtered.total <= all.total, 'фильтр не должен увеличивать выборку');
    assert(
        filtered.result.every((deal) => Date.parse(deal.DATE_CREATE) >= Date.parse(from)),
        'в выборку попали сделки раньше границы фильтра'
    );

    const expected = dataset.entities.deals.filter((deal) => Date.parse(deal.DATE_CREATE) >= Date.parse(from)).length;
    assertEqual(filtered.total, expected, 'total отфильтрованной выборки');
});

test('П2б: select, order и пагинация работают вместе', () => {
    const dealList = spec('crm.deal.list');

    const page1 = B24Sim.call(dealList, { select: ['ID', 'TITLE', 'OPPORTUNITY'], order: { ID: 'ASC' } }, dataset);
    assertEqual(Object.keys(page1.result[0]).sort().join(','), 'ID,OPPORTUNITY,TITLE', 'select должен ограничить поля');
    assertEqual(page1.result.length, B24Sim.PAGE_SIZE, 'страница — 50 записей');
    assertEqual(page1.next, B24Sim.PAGE_SIZE, 'next указывает на следующую страницу');

    const page2 = B24Sim.call(dealList, { order: { ID: 'ASC' }, start: 50 }, dataset);
    assertEqual(page2.result.length, dataset.entities.deals.length - B24Sim.PAGE_SIZE, 'вторая страница');
    assert(page2.next === undefined, 'на последней странице next не передаётся');

    const desc = B24Sim.call(dealList, { order: { ID: 'DESC' } }, dataset);
    assert(Number(desc.result[0].ID) > Number(page1.result[0].ID), 'DESC должен перевернуть порядок');
});

test('П2б: связность данных — ID из сделки резолвятся другими методами', () => {
    const deal = B24Sim.call(spec('crm.deal.list'), { order: { ID: 'ASC' } }, dataset).result[0];

    const company = B24Sim.call(spec('crm.company.get'), { id: deal.COMPANY_ID }, dataset);
    assert(company.result && company.result.ID === deal.COMPANY_ID, 'crm.company.get не нашёл компанию сделки');

    const contact = B24Sim.call(spec('crm.contact.get'), { id: deal.CONTACT_ID }, dataset);
    assert(contact.result && contact.result.ID === deal.CONTACT_ID, 'crm.contact.get не нашёл контакт сделки');

    const users = B24Sim.call(spec('user.get'), { filter: { ID: deal.ASSIGNED_BY_ID } }, dataset);
    assert(Array.isArray(users.result), 'user.get не вернул список: ' + JSON.stringify(users.error));
    assertEqual(users.result.length, 1, 'фильтр по ID должен вернуть одного пользователя');
    assertEqual(users.result[0].ID, deal.ASSIGNED_BY_ID, 'не найден ответственный сделки');

    const stages = B24Sim.call(spec('crm.status.list'), { filter: { ENTITY_ID: 'DEAL_STAGE' } }, dataset);
    assert(
        stages.result.some((status) => status.STATUS_ID === deal.STAGE_ID),
        'стадия сделки отсутствует в справочнике crm.status.list'
    );

    const categories = B24Sim.call(spec('crm.category.list'), { entityTypeId: 2 }, dataset);
    assert(
        categories.result.categories.some((category) => String(category.id) === deal.CATEGORY_ID),
        'воронка сделки отсутствует в crm.category.list'
    );
});

// ------------------------------------------------------------------ валидация

test('неизвестный параметр даёт подсказку', () => {
    const response = B24Sim.call(spec('crm.deal.list'), { fitler: {} }, dataset);
    assertEqual(response.error, 'SIMULATOR_VALIDATION', 'ожидалась ошибка валидации');
    assert(errorClasses(response).includes('unknown_param'), 'ожидался класс unknown_param');
    const detail = response.simulator.validation.errors[0];
    assert(/filter/.test(detail.hint), 'подсказка должна указывать на filter, получено: ' + detail.hint);
});

test('неверный тип параметра отлавливается', () => {
    const response = B24Sim.call(spec('crm.deal.list'), { filter: 'ID=1' }, dataset);
    assert(errorClasses(response).includes('wrong_type'), 'ожидался класс wrong_type');
});

test('отсутствие обязательного параметра отлавливается', () => {
    const response = B24Sim.call(spec('crm.category.list'), {}, dataset);
    assert(errorClasses(response).includes('missing_required'), 'entityTypeId обязателен');
});

test('неразмеченная обязательность даёт предупреждение, а не молчание', () => {
    const dealAdd = spec('crm.deal.add');
    assertEqual(dealAdd.requiredConvention, false, 'на странице crm.deal.add звёздочки не расставлены');

    const response = B24Sim.call(dealAdd, {}, dataset);
    assert(!response.error, 'вызов без fields проходит валидацию — обязательность неизвестна');
    assert(warningClasses(response).includes('required_unknown'), 'ожидалось предупреждение required_unknown');
});

test('неизвестное поле внутри fields отлавливается, UF_* — нет', () => {
    const response = B24Sim.call(spec('crm.deal.add'), { fields: { TITLLE: 'Тест', UF_CRM_123: 'x' } }, dataset);
    const errors = response.simulator.validation.errors;
    assert(
        errors.some((e) => e.param === 'fields.TITLLE' && /TITLE/.test(e.hint)),
        'ожидалась подсказка TITLE для fields.TITLLE'
    );
    assert(!errors.some((e) => e.param === 'fields.UF_CRM_123'), 'пользовательское поле не должно быть ошибкой');
});

test('deprecated-метод помечается предупреждением', () => {
    const response = B24Sim.call(spec('crm.deal.list'), {}, dataset);
    assert(warningClasses(response).includes('deprecated_method'), 'crm.deal.list помечен DEPRECATED в документации');
});

test('опечатка в имени поля filter/order/select даёт подсказку', () => {
    const dealList = spec('crm.deal.list');
    assert(dealList.entityFields && dealList.entityFields.length > 20, 'у списочного метода должен быть состав полей');

    const response = B24Sim.call(
        dealList,
        { filter: { '>=DATE_CREAT': '2026-01-01T00:00:00+03:00' }, order: { TITL: 'ASC' }, select: ['ID', 'OPPORTUNTY'] },
        dataset
    );

    assert(!response.error, 'опечатка в поле не должна ломать вызов — это предупреждение');

    const fields = (response.simulator.warnings || []).filter((w) => w.class === 'unknown_field');
    assertEqual(fields.length, 3, 'ожидалось три предупреждения о полях');
    assert(/DATE_CREATE/.test(fields[0].message), 'подсказка по filter');
    assert(/TITLE/.test(fields[1].message), 'подсказка по order');
    assert(/OPPORTUNITY/.test(fields[2].message), 'подсказка по select');
});

test('корректные поля и UF_* предупреждений не дают', () => {
    const response = B24Sim.call(
        spec('crm.deal.list'),
        { filter: { '>=DATE_CREATE': '2026-01-01T00:00:00+03:00', '@STAGE_ID': ['NEW'] }, order: { ID: 'DESC' }, select: ['*', 'UF_*', 'UF_CRM_123'] },
        dataset
    );
    assertEqual((response.simulator.warnings || []).filter((w) => w.class === 'unknown_field').length, 0, 'ложных предупреждений быть не должно');
});

test('в задачах UPPER_CASE фильтр сверяется с camelCase полями', () => {
    const taskList = spec('tasks.task.list');
    const ok = B24Sim.call(taskList, { filter: { RESPONSIBLE_ID: '1' } }, dataset);
    assertEqual((ok.simulator.warnings || []).filter((w) => w.class === 'unknown_field').length, 0, 'RESPONSIBLE_ID — валидное поле задачи');

    const typo = B24Sim.call(taskList, { filter: { RESPONSIBLE_IDD: '1' } }, dataset);
    assert(
        (typo.simulator.warnings || []).some((w) => w.class === 'unknown_field'),
        'опечатка в поле задачи должна отлавливаться'
    );
});

// ----------------------------------------------------------------- безопасность

test('вебхук в параметрах отклоняется', () => {
    const response = B24Sim.call(spec('crm.deal.list'), { filter: { COMMENTS: 'https://b24.example/rest/1/abcd1234efgh/crm.deal.list' } }, dataset);
    assertEqual(response.error, 'SECURITY_REJECTED', 'вебхук должен быть отклонён');
});

test('токен доступа в параметрах отклоняется', () => {
    const response = B24Sim.call(spec('crm.deal.list'), { auth: 'abcdef123456' }, dataset);
    assertEqual(response.error, 'SECURITY_REJECTED', 'параметр auth должен быть отклонён');
});

// ------------------------------------------------------------------- задачи

test('tasks.task.list: фильтр в UPPER_CASE, ответ в camelCase', () => {
    const taskList = spec('tasks.task.list');
    const responsibleId = dataset.entities.tasks[0].responsibleId;

    const response = B24Sim.call(taskList, { filter: { RESPONSIBLE_ID: responsibleId }, order: { ID: 'ASC' } }, dataset);

    assert(response.result && Array.isArray(response.result.tasks), 'ответ должен лежать в result.tasks');
    assert(response.result.tasks.length > 0, 'выборка не должна быть пустой');
    assert(
        response.result.tasks.every((task) => task.responsibleId === responsibleId),
        'фильтр по RESPONSIBLE_ID не сработал'
    );
    assert('createdDate' in response.result.tasks[0], 'поля задачи возвращаются в camelCase');
});

test('tasks.task.get отдаёт задачу в result.task', () => {
    const id = dataset.entities.tasks[3].id;
    const response = B24Sim.call(spec('tasks.task.get'), { taskId: id }, dataset);
    assert(response.result && response.result.task, 'ожидался result.task');
    assertEqual(response.result.task.id, id, 'вернулась не та задача');
});

// ------------------------------------------------------- write и синтетические id

test('write-метод не сохраняет объект и честно об этом пишет', () => {
    const response = B24Sim.call(spec('crm.deal.add'), { fields: { TITLE: 'Тестовая сделка' } }, dataset);
    assertEqual(response.simulator.persisted, false, 'persisted должен быть false');
    assert(response.result >= B24Sim.SYNTHETIC_ID_BASE, 'идентификатор должен быть синтетическим');
});

test('запрос синтетического id объясняет, почему объекта нет', () => {
    const created = B24Sim.call(spec('crm.deal.add'), { fields: { TITLE: 'Тест' } }, dataset).result;
    const response = B24Sim.call(spec('crm.deal.get'), { id: created }, dataset);
    assertEqual(response.error, 'SIMULATOR_NOT_PERSISTED', 'ожидалось объяснение про persisted: false');
});

test('несуществующий id датасета даёт понятную ошибку', () => {
    const response = B24Sim.call(spec('crm.deal.get'), { id: 99999 }, dataset);
    assertEqual(response.error, 'NOT_FOUND', 'ожидался NOT_FOUND');
});

// ------------------------------------------------------------------- детерминизм

test('датасет детерминирован при одной дате сборки', () => {
    assert(/^dataset@v1\+\d{4}-\d{2}-\d{2}$/.test(dataset.version), 'версия датасета должна включать дату сборки');
});

// ---------------------------------------------------------------------- итог

test('экранированная звёздочка в UF_* не делает фильтр обязательным', () => {
    const users = spec('user.get');
    const uf = users.defs.filterFields.fields.find((field) => field.name === 'UF_*');
    assert(uf && uf.required !== true, 'маска UF_* разобрана как обязательное поле');
    assert(!B24Sim.call(users, { filter: {} }, dataset).error, 'пустой объект filter отклонён');
    assert(spec('tasks.task.get').entityFields.includes('UF_*'), 'маска потеряна в справочнике полей');
});

test('якорь в заголовке параметров не скрывает метод и его обязательные поля', () => {
    const file = spec('note.file.add');
    assertEqual(file.params.filter((p) => p.required === true).map((p) => p.name).join(','),
        'documentId,fileName,fileContent', 'обязательные параметры загрузки файла');
    const bind = spec('placement.bind');
    assertEqual(bind.params[0].name, 'PLACEMENT', 'выбрана неверная таблица параметров');
});

test('имена-ссылки ведут к своим подтаблицам, а не становятся ключами запроса', () => {
    const preset = spec('crm.requisite.preset.field.add');
    assertEqual(preset.params.map((p) => p.name).join(','), 'preset,fields');
    assert(preset.params.every((p) => p.ref && p.required === true), 'потеряны обязательность или подтаблицы');
    assert(!B24Sim.call(preset, { preset: { ID: 27 }, fields: { FIELD_NAME: 'UF_TEST' } }, null).error);
});

test('подтаблица вложенной настройки или ответа не заменяет параметры запроса', () => {
    const settings = spec('sale.cashbox.handler.add').defs.SETTINGSFields.fields;
    assert(settings.some((p) => p.name === 'SUPPORTS_FFD105'), 'выбрана таблица вложенной настройки');
    const values = spec('crm.documentgenerator.template.getfields').params.find((p) => p.name === 'values');
    assert(!values.ref && values.dynamic.allowed, 'для динамического объекта взята таблица ответа');
});

test('метод без параметров не получает поля из ответа', () => {
    const current = spec('user.current');
    assertEqual(current.params.length, 0, 'для user.current предложены параметры ответа');
    assert(current.returns.some((field) => field.name === 'result'), 'пропала таблица ответа');
    const md = [
        '# Метод example.get', '## Параметры метода', 'Без параметров.',
        '### Общие необязательные параметры', '## Обработка ответа', '### Возвращаемые данные',
        '#|', '|| **Название** | **Описание** ||', '|| **result** | Результат ||', '|#',
    ].join('\n');
    const { buildSpec } = require('./lib/build-spec');
    assertEqual(buildSpec(md, 'example.md').spec.params.length, 0);
    assertEqual(buildSpec(md.replace('Без параметров.', ''), 'example.md').spec, null,
        'пустой раздел не должен заимствовать таблицу из следующего раздела');
});

test('до параметров может быть справочник, а после — общая таблица для вариантов вызова', () => {
    const epic = spec('tasks.api.scrum.epic.list');
    assertEqual(epic.params.map((p) => p.name).join(','), 'order,filter,select,start');
    const vote = spec('vote.AttachedVote.getWithVoted');
    assert(vote.params.some((p) => p.name === 'pageSize' && p.required !== true), 'общий pageSize потерян');
    assert(!vote.params.some((p) => p.name === 'signedAttachId'), 'смешаны разные варианты вызова');
});

test('user.get фильтрует поля пользователя с операторами и замечает опечатку', () => {
    const users = spec('user.get');
    const first = dataset.entities.users[0];
    for (const [key, value, keep] of [
        ['NAME', first.NAME, (u) => u.NAME === first.NAME],
        ['!%LAST_NAME', first.LAST_NAME, (u) => !u.LAST_NAME.toLowerCase().includes(first.LAST_NAME.toLowerCase())],
        ['@PERSONAL_CITY', [first.PERSONAL_CITY], (u) => u.PERSONAL_CITY === first.PERSONAL_CITY],
        ['@ID', [first.ID], (u) => u.ID === first.ID],
        ['ID', [first.ID], (u) => u.ID === first.ID],
        ['UF_DEPARTMENT', [1, 3], (u) => u.UF_DEPARTMENT.some((d) => d === 1 || d === 3)],
    ]) {
        const res = B24Sim.call(users, { filter: { [key]: value } }, dataset);
        assert(!res.error, key + ' ошибочно отвергнут');
        const list = dataset.entities.users.filter(keep).map((u) => u.ID).sort().join(',');
        assertEqual(res.result.map((u) => u.ID).sort().join(','), list, key);
    }
    for (const filter of [{ '@ID': 1 }, { '!@ID': 1 }, { '@PERSONAL_CITY': [null] }]) {
        assert(!B24Sim.validate(users, { filter }).ok, 'неверный фильтр');
    }
    const pattern = first.NAME.slice(0, 2) + '%';
    const names = (key) => B24Sim.call(users, { filter: { [key]: pattern } }, dataset).result;
    assert(names('NAME').length > 0);
    assertEqual(JSON.stringify(names('NAME')), JSON.stringify(names('=%NAME')));
    assert(!B24Sim.validate(users, { filter: { '@PERSONAL_CIT': ['Город'] } }).ok, 'опечатка не обнаружена');
    assert(!B24Sim.validate(users, { filter: { '@ID': ['abc'] } }).ok, 'тип элемента фильтра не проверен');
});

test('операторы фильтра не маскируют опечатки и обязательные поля', () => {
    const folders = spec('landing.site.getFolders');
    assert(B24Sim.validate(folders, { siteId: 1, filter: { '=DELETED': 'N' } }).ok);
    assert(!B24Sim.validate(folders, { siteId: 1, filter: { '=DELETD': 'N' } }).ok);
    const lines = spec('crm.item.productrow.list');
    const owner = { '=ownerType': 'D', '=ownerId': 42 };
    for (const condition of [{ '>id': 10 }, { '@id': [1, 2] }, { '!=productId': 12 }]) {
        const result = B24Sim.validate(lines, { filter: { ...owner, ...condition } });
        assert(result.ok && !result.warnings.some((w) => w.class === 'unknown_field' || w.class === 'ignored_filter'));
    }
    for (const id of [null, 'abc', {}, 2.5]) {
        assert(!B24Sim.validate(lines, { filter: { ...owner, '@id': [1, id] } }).ok);
    }
    assert(!B24Sim.validate(lines, { filter: { '>id': 10 } }).ok);
    for (const key of ['!@id', '@productId', '!@productId']) {
        const result = B24Sim.validate(lines, { filter: { '=ownerType': 'D', '=ownerId': 42, [key]: [1, 2] } });
        assert(result.warnings.some((w) => w.class === 'ignored_filter'));
    }
});

test('альтернативы для файлов, списков и телефонии сохраняют проверку типов', () => {
    const file = spec('im.disk.file.commit');
    assert(B24Sim.validate(file, { CHAT_ID: 2, FILE_ID: [1, 2] }).ok);
    assert(B24Sim.validate(file, { DIALOG_ID: 'chat2', UPLOAD_ID: [1] }).ok);
    assert(!B24Sim.validate(file, { CHAT_ID: 2, FILE_ID: [1, 'err'] }).ok);
    assert(!B24Sim.validate(file, { CHAT_ID: 2 }).ok);
    const list = spec('lists.element.update');
    const params = { IBLOCK_TYPE_ID: 'lists', IBLOCK_ID: 3, ELEMENT_CODE: 'x', FIELDS: { NAME: 'Test', PROPERTY_951: ['a'] } };
    assert(B24Sim.validate(list, params).ok);
    assert(!B24Sim.validate(list, { ...params, ELEMENT_CODE: '' }).ok);
    const finish = spec('telephony.externalCall.finish');
    assert(B24Sim.validate(finish, { CALL_ID: 'a', USER_PHONE_INNER: ['101'] }).ok);
    assert(!B24Sim.validate(finish, { CALL_ID: 'a' }).ok);
});

test('обязательные пары проверяются для нуля, одного и двух аргументов', () => {
    const cases = [
        ['im.v2.Sticker.add', { packId: 1, packType: 'custom' }, { uuids: ['file'] }, { items: [{ uuid: 'file' }] }, false],
        ['im.v2.Sticker.Pack.add', { name: 'Test', type: 'custom' }, { uuids: ['file'] }, { items: [{ uuid: 'file' }] }, false],
        ['note.document.content.edit', { id: 1 }, { edits: [{ old: 'a', new: 'b' }] }, { markdown: 'a' }, false],
        ['im.disk.file.commit', { FILE_ID: 2 }, { CHAT_ID: 1 }, { DIALOG_ID: 'chat1' }, true],
        ['im.disk.file.commit', { CHAT_ID: 1 }, { FILE_ID: 1 }, { UPLOAD_ID: 2 }, true],
        ['lists.element.update', { IBLOCK_TYPE_ID: 'lists', ELEMENT_ID: 1, FIELDS: { NAME: 'test' } }, { IBLOCK_ID: 1 }, { IBLOCK_CODE: 'a' }, true],
        ['lists.element.update', { IBLOCK_TYPE_ID: 'lists', IBLOCK_ID: 1, FIELDS: { NAME: 'test' } }, { ELEMENT_ID: 2 }, { ELEMENT_CODE: 'b' }, true],
        ['sign.b2e.company.provider.list', {}, { companyUuid: '00000000-0000-4000-a000-000000000001' }, { companyCrmId: 1 }, true],
        ['telephony.externalCall.register', { PHONE_NUMBER: '123', TYPE: 1 }, { USER_ID: 2 }, { USER_PHONE_INNER: '102' }, true],
        ['telephony.externalCall.finish', { CALL_ID: 'a' }, { USER_ID: 2 }, { USER_PHONE_INNER: '102' }, true],
    ];
    for (const [method, base, a, b, both] of cases) {
        const schema = spec(method);
        const valid = (fields) => B24Sim.validate(schema, { ...base, ...fields }).ok;
        assert(!valid({}), method + ' без альтернатив');
        assert(valid(a) && valid(b), method + ' с одним аргументом');
        assertEqual(valid({ ...a, ...b }), both, method + ' с двумя аргументами');
        for (const arg of [a, b]) {
            const key = Object.keys(arg)[0];
            for (const empty of ['', [], null]) {
                assert(!valid({ [key]: empty }), method + ' пустое значение ' + key);
            }
        }
    }
});

test('ограничение 50 относится к стикерам и заменам, не к любому массиву', () => {
    const stickers = spec('im.v2.Sticker.add');
    const files = Array.from({ length: 51 }, (_, i) => 'id' + i);
    for (const [key, items] of [['uuids', files], ['items', files.map((uuid) => ({ uuid }))]]) {
        const valid = (v) => B24Sim.validate(stickers, { packId: 1, packType: 'custom', [key]: v }).ok;
        assert(valid(items.slice(0, 50)) && !valid(items), key);
    }
    const edits = files.map((id) => ({ old: id, new: 'new' }));
    assert(B24Sim.validate(spec('note.document.content.edit'), { id: 1, edits: edits.slice(0, 50) }).ok);
    assert(!B24Sim.validate(spec('note.document.content.edit'), { id: 1, edits }).ok);
    assert(B24Sim.validate(spec('user.get'), { filter: { ID: Array.from({ length: 51 }, (_, i) => i + 1) } }).ok);
});

test('один из двух обязательных аргументов — не оба и не пустой запрос', () => {
    const edit = spec('note.document.content.edit');
    const edits = [{ old: 'a', new: 'b' }];
    assert(B24Sim.validate(edit, { id: 1, edits }).ok);
    assert(B24Sim.validate(edit, { id: 1, markdown: 'текст' }).ok);
    for (const invalid of [[], [{}], [{ old: ' ', new: 'b' }], Array(51).fill(edits[0]), [42]]) {
        assert(!B24Sim.validate(edit, { id: 1, edits: invalid }).ok);
    }
    assert(!B24Sim.validate(edit, { id: 1, edits, markdown: 'текст' }).ok);
    assert(!B24Sim.validate(edit, { id: 1 }).ok);
    for (const method of ['im.v2.Sticker.add', 'im.v2.Sticker.Pack.add']) {
        const sticker = spec(method);
        const params = method.endsWith('Pack.add') ? { type: 'custom', name: 'Test' } : { packType: 'custom', packId: 1 };
        assert(B24Sim.validate(sticker, { ...params, uuids: ['uuid'] }).ok, method);
        assert(B24Sim.validate(sticker, { ...params, items: [{ uuid: 'uuid' }] }).ok, method);
        assert(!B24Sim.validate(sticker, params).ok);
        assert(!B24Sim.validate(sticker, { ...params, uuids: [] }).ok);
        assert(!B24Sim.validate(sticker, { ...params, items: [42] }).ok);
        assert(!B24Sim.validate(sticker, { ...params, items: [{}] }).ok);
        assert(!B24Sim.validate(sticker, { ...params, uuids: [''] }).ok);
    }
});

test('комбинации и границы значений проверяются до исполнения', () => {
    const edit = spec('note.document.content.edit');
    const valid = (params) => B24Sim.validate(edit, { id: 1, ...params }).ok;
    assert(!valid({ edits: [{ old: 'one ', new: 'a' }, { old: 'one', new: 'b' }] }));
    assert(!valid({ edits: [{ old: 'x', new: 42 }] }));
    assert(!valid({ edits: [{ old: 'x', new: 'y', replaceAll: 1 }] }));
    const large = 'а'.repeat(524288);
    assert(valid({ markdown: large }) && !valid({ markdown: large + 'a' }));
    assert(!valid({ edits: [{ old: 'a', new: large }, { old: 'b', new: 'x' }] }));
    assert(!B24Sim.validate(spec('im.v2.Sticker.add'), { packId: 1, packType: 'custom', items: [{ uuid: 42 }] }).ok);
    const finish = spec('telephony.externalCall.finish');
    assert(!B24Sim.validate(finish, { CALL_ID: 'a', USER_PHONE_INNER: [' '] }).ok);
    const list = spec('lists.element.update');
    const base = { IBLOCK_TYPE_ID: 'lists_socnet', IBLOCK_ID: 1, ELEMENT_ID: 2, FIELDS: { NAME: 'Test' } };
    assert(!B24Sim.validate(list, base).ok);
    assert(B24Sim.validate(list, { ...base, SOCNET_GROUP_ID: 4 }).ok);
    assert(!B24Sim.validate(list, { ...base, IBLOCK_TYPE_ID: 'lists', SOCNET_GROUP_ID: 4 }).ok);
});

test('поля CRM проверяются на нужном уровне вложенности', () => {
    const update = spec('crm.form.embedding.update');
    const call = (fields) => B24Sim.validate(update, { id: 1, updatedTime: '2026-11-04T12:00:00Z', fields });
    assert(call({ click: { settings: {} }, auto: { settings: {} } }).ok);
    assert(!call({ click: { setings: {} } }).ok);
    assert(!call({ click: 1 }).ok);
    assert(!call({ 'click.settings': {} }).ok);
    assert(!call({ 'click.settings': [] }).ok);
    assert(call({ click: { settings: null } }).ok);
    assert(!call({ inline: { settings: {} } }).ok);
    assert(!call([]).ok);
    const activity = spec('crm.activity.update');
    assert(B24Sim.validate(activity, { id: 1, fields: { DESCRIPTION: 'Текст' } }).ok);
    assert(!B24Sim.validate(activity, { id: 1, fields: { DESCRPTION: 'Текст' } }).ok);
});

test('числовой суффикс свойства распознаётся только там, где есть маска', () => {
    const product = spec('catalog.product.update');
    const validate = (field) => B24Sim.validate(product, { id: 1, fields: { [field]: { value: 'значение' } } });
    assert(validate('property301').ok);
    assert(!validate('propertyX').ok);
    assert(!B24Sim.validate(spec('crm.activity.update'), { id: 1, fields: { property301: 'нет' } }).ok);
});

test('коды настроек платёжной системы не подменяют имена полей значения', () => {
    const update = spec('sale.paysystem.settings.update');
    const validate = (entry) => B24Sim.validate(update, { ID: 45, SETTINGS: { SAMPLE: entry } });
    assert(validate({ TYPE: 'VALUE', VALUE: 'example' }).ok);
    assert(!validate('example').ok);
    assert(!validate({ TYPO: 'example' }).ok);
});

test('числовые шаблоны CRM сверяются без запуска shell и без ослабления типа id', () => {
    const { renderNumericId } = require('./check-examples');
    const methods = ['crm.catalog.get', 'crm.product.get', 'crm.product.delete',
        'crm.product.property.get', 'crm.product.property.delete'];
    for (const method of methods) {
        const schema = spec(method);
        const md = fs.readFileSync(path.join(ROOT, schema.source.file), 'utf8');
        const bodies = [...md.matchAll(/-d '(.+)' \\/g)];
        assertEqual(bodies.length, 2, method);
        for (const [, raw] of bodies) {
            const params = JSON.parse(renderNumericId(raw, schema));
            delete params.auth;
            assertEqual(params.id, 37, method);
            assert(B24Sim.validate(schema, params).ok);
            assert(!B24Sim.validate(schema, { id: 'your_id_here' }).ok);
            assertEqual(renderNumericId(raw, { ...schema, deprecated: null }), raw);
            const other = raw.replace('Укажите числовой', 'Другое');
            assertEqual(renderNumericId(other, schema), other);
        }
    }
});

test('таблицы CRM выбираются по entityTypeId, поля разных объектов не смешиваются', () => {
    const add = spec('crm.item.add');
    const invoice = { mycompanyId: 3, begindate: '2026-10-21', closedate: '2026-10-22', parentId2: 351 };
    assert(B24Sim.validate(add, { entityTypeId: 31, fields: invoice }).ok, 'счёт проверяется как лид');
    assert(!B24Sim.validate(add, { entityTypeId: 1, fields: invoice }).ok, 'поля счёта попали в лид');
    assert(!B24Sim.validate(add, { entityTypeId: 31, fields: { mycompnyId: 1 } }).ok, 'опечатка принята');
    assert(!B24Sim.validate(add, { entityTypeId: 31, fields: [{ mycompnyId: 1 }] }).ok, 'массив обошёл проверку');
    const deal = spec('crm.item.import');
    assert(B24Sim.validate(deal, { entityTypeId: 2, fields: { typeId: 'SALE', isRecurring: 'N' } }).ok);
    assert(!B24Sim.validate(deal, { entityTypeId: 1, fields: { isRecurring: 'N' } }).ok);
});

test('поля-связи и пользовательские поля CRM проверяются по маскам из документации', () => {
    const add = spec('crm.item.add');
    const validate = (fields) => B24Sim.validate(add, { entityTypeId: 31, fields });
    assert(validate({ parentId2: 351 }).ok);
    assert(!validate({ parentId2: 'abc' }).ok);
    const custom = validate({ ufCrm44_1721812760630: 1 });
    assert(custom.ok && custom.warnings.some((w) => w.class === 'unknown_dynamic_field'));
    assert(!validate({ ufCrmAnything: 1 }).ok);
});

test('после пустого раздела общих параметров таблица другого подраздела не подхватывается', () => {
    const md = [
        '# Метод example.get', '## Параметры метода',
        '#|', '|| **Название** | **Описание** ||', '|| **id** | Номер ||', '|#',
        '### Общие необязательные параметры', '### Другой подраздел',
        '#|', '|| **Название** | **Описание** ||', '|| **other** | Другое ||', '|#',
    ].join('\n');
    const { buildSpec } = require('./lib/build-spec');
    assertEqual(buildSpec(md, 'example.md').spec.params.map((p) => p.name).join(','), 'id');
});

test('составной тип integer | integer[] принимает число и массив целых', () => {
    const show = spec('telephony.externalCall.show');
    const check = (v) => B24Sim.validate(show, { CALL_ID: 'call', USER_ID: v }).ok;
    assert(check(7) && check([1, 2]) && check('7'));
    assert(!check('test') && !check([1, 'abc']) && !check(1.5) && !check({}));
});

// --- поле char не всегда флаг Y/N ---------------------------------------
//
// Клиент сообщил: у поля commentary в документах складского учёта форма
// предлагала выбрать Y или N, хотя это комментарий текстом. Причина — тип
// char в документации стоит и у флагов, и у коротких кодов, и у свободного
// текста, а виджет считал его флагом всегда.

test('char различает флаг, код из списка и свободный текст', () => {
    const md = [
        '# Метод example.add', '## Параметры метода', '#|', '|| **Название** | **Описание** ||',
        '|| **active** \x60char\x60 | Возможные значения: - Y — да - N — нет ||',
        '|| **kind** \x60char\x60 | Возможные значения:', '- A — первый', '', '- D — второй',
        '', 'Пояснение без точки ||',
        '|| **text** \x60char\x60 | Любой комментарий ||', '|#',
    ].join('\n');
    const { spec: parsed } = require('./lib/build-spec').buildSpec(md, 'example.md');
    const [active, kind, text] = parsed.params;
    assertEqual(active.flag, true, 'Y/N не распознаны');
    assertEqual(kind.flag, false, 'код принят за флаг');
    assertEqual(kind.values[1].title, 'второй', 'неверная граница списка');
    assertEqual(text.flag, false, 'текст принят за флаг');
});

test('перечень значений из описания попадает в схему', () => {
    const docType = spec('catalog.document.add').defs.fieldsFields.fields
        .find((f) => f.name === 'docType');
    assert(docType && docType.values, 'у docType нет перечня значений');
    assertEqual(docType.values.map((v) => v.value).join(','), 'A,S,M,R,D', 'значения docType');
    assertEqual(docType.values[4].title, 'списание товара', 'пояснение после списка попало в значение D');
    assert(docType.description.includes('Значение чувствительно к регистру'), 'потеряно пояснение к типу');
    assertEqual(docType.base, 'string', 'тип docType');
    assertEqual(docType.flag, undefined, 'docType не должен иметь флаг Y/N');
});

test('свободный текст не считается флагом Y/N', () => {
    const commentary = spec('catalog.document.update').defs.fieldsFields.fields
        .find((f) => f.name === 'commentary');
    assertEqual(commentary.base, 'string', 'тип комментария');
    assertEqual(commentary.flag, undefined, 'комментарию подсунут флаг Y/N');
    assert(!commentary.values, 'у комментария не должно быть перечня значений');
});

test('комментарий строкой принимается без ошибок', () => {
    const response = B24Sim.call(spec('catalog.document.update'),
        { id: 142, fields: { commentary: 'Обновили ответственного' } }, null);
    assert(!response.error, 'строка в commentary отклонена: ' + JSON.stringify(response.error));
});

test('значение вне перечня даёт предупреждение, а не ошибку', () => {
    const fields = { docType: 'ZZZ', currency: 'RUB', responsibleId: 1, title: 'Т' };
    const response = B24Sim.call(spec('catalog.document.add'), { fields }, null);
    assert(!response.error, 'неизвестное значение стало ошибкой, а должно быть предупреждением');
    const warning = (response.simulator.warnings || []).find((w) => w.class === 'value_not_in_list');
    assert(warning, 'нет предупреждения о значении вне перечня');
    assert(warning.message.indexOf('A, S, M, R, D') !== -1, 'в предупреждении нет списка значений');
});

test('значение из перечня предупреждения не вызывает', () => {
    const fields = { docType: 'A', currency: 'RUB', responsibleId: 1, title: 'Т' };
    const response = B24Sim.call(spec('catalog.document.add'), { fields }, null);
    const warning = (response.simulator.warnings || []).find((w) => w.class === 'value_not_in_list');
    assert(!warning, 'верное значение вызвало предупреждение');
});

// tasks.task.get отвечал отказом на каждый вызов подряд: у задач в датасете
// идентификаторы начинаются со 100, а подсказка звала пробовать единицу.
test('подсказка по идентификаторам берётся из датасета, а не из длины', function () {
    const taskGet = spec('tasks.task.get');
    const ids = dataset.entities.tasks.map(function (t) { return Number(t.id); });
    const low = Math.min.apply(null, ids);
    const high = Math.max.apply(null, ids);

    const miss = B24Sim.call(taskGet, { taskId: 1 }, dataset);
    assertEqual(miss.error, 'NOT_FOUND', 'несуществующая задача');
    assert(
        miss.error_description.indexOf(low + '…' + high) !== -1,
        'подсказка не назвала настоящий диапазон: ' + miss.error_description
    );
    assert(
        miss.error_description.indexOf('1…' + ids.length) === -1,
        'подсказка всё ещё считает идентификаторы по длине списка'
    );

    const hit = B24Sim.call(taskGet, { taskId: low }, dataset);
    assert(!hit.error, 'настоящий идентификатор не нашёлся: ' + hit.error);
});


console.log('Пройдено: ' + passed + ', провалено: ' + failures.length);

if (failures.length) {
    failures.forEach((failure) => console.error('  FAIL  ' + failure.name + '\n        ' + failure.message));
    process.exit(1);
}
