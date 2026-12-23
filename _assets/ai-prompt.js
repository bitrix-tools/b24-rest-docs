(function () {
    'use strict';

    // Промпт для AI-агента.
    // На главной кнопка в шапке открывает окно со стартовым промптом,
    // на страницах методов — свернутый блок с промптом для этого метода.
    // Сайт работает как SPA, поэтому, как и simulator/boot.js, перепроверяем
    // страницу после каждой смены адреса.

    // Куда отправлять событие «скопировали промпт». Пустая строка — не отправлять.
    var TELEMETRY_ENDPOINT = 'https://app-f44715c353fd.vibecode.bitrix24.tech/collect';

    var START_PROMPT_URL = 'https://apidocs.bitrix24.ru/first-steps/#ai-prompt';
    var RULES_URL = 'https://apidocs.bitrix24.ru/ai-tools/agent-rules.html';

    var START_PROMPT = [
        'Помоги мне начать работать с Битрикс24 через REST API.',
        'Задавай вопросы по одному и не переходи к следующему шагу, пока я не отвечу.',
        'Сначала проверь, можешь ли ты в этой среде запускать команды и выходить в сеть. Если не можешь, сразу скажи мне об этом и посоветуй, где продолжить: в агенте, который работает с терминалом и файлами, например Codex или Claude Code. Потом спроси, что я хочу сделать.',
        '1. Документация: подключи MCP-сервер по инструкции https://apidocs.bitrix24.ru/ai-tools/mcp.html — добавить его в настройки разрешаю. Если для этого нужен перезапуск сессии, скажи мне. Если подключить не получится, читай https://apidocs.bitrix24.ru/llms.txt.',
        '2. Правила работы: https://apidocs.bitrix24.ru/ai-tools/agent-rules.html — соблюдай их.',
        '3. Доступ: по https://apidocs.bitrix24.ru/first-steps/access-to-rest-api.html расскажи, что нужно для REST, и спроси, что у меня есть. По таблице «Как выбрать инструмент» на https://apidocs.bitrix24.ru/local-integrations/ определи, подойдет ли для моей задачи входящий вебхук или нужно приложение, и объясни почему. Подбери права под мою задачу по https://apidocs.bitrix24.ru/api-reference/scopes/permissions.html. Если подходит вебхук — проведи меня по его созданию, если нужно приложение — по созданию приложения. Шаги в интерфейсе Битрикс24 бери из документации, а не по памяти. Учти, что вебхук работает с правами того, кто его создал: спроси, под чьей учетной записью я его создаю.',
        '4. Если выбрали вебхук, я положу его в переменную окружения B24_WEBHOOK. Спроси, как мне удобнее: через настройки системы или через командную строку, и покажи этот способ для моей ОС. Не проси вставлять адрес в чат. Если после этого ты не видишь переменную, скажи, нужно ли перезапустить сессию.',
        '5. Если ты подходящий агент, но тебе не хватает разрешений на запуск команд или выход в сеть, скажи, какой командой или в каком пункте настроек это изменить.',
        '6. Проверь подключение методами profile и scope: скажи, от чьего имени работаешь и каких прав не хватает для моей задачи. Потом предложи первый шаг.',
        'Если что-то не получится из-за документации, предложи мне отправить отчет по инструкции https://apidocs.bitrix24.ru/feedback.html#agent.'
    ].join('\n');

    function methodPrompt(method, url) {
        return [
            'Помоги мне работать с методом ' + method + ' Битрикс24: ' + url,
            'Если MCP-сервер документации и доступ к Битрикс24 еще не настроены, сначала пройди со мной шаги из промпта ' + START_PROMPT_URL + '.',
            'Работай по правилам ' + RULES_URL + '. Описание метода бери из документации, а не по памяти.',
            'Если что-то не получится из-за документации, предложи мне отправить отчет по инструкции https://apidocs.bitrix24.ru/feedback.html#agent.'
        ].join('\n');
    }

    var CHECK_INTERVAL = 400;
    var ROOT_CLASS = 'b24-ai-prompt';
    var lastPath = null;
    var retries = 0;

    // ---------------------------------------------------------------- страницы

    function isHome() {
        var path = window.location.pathname.replace(/index\.html$/, '');
        return path === '/' || path === '';
    }

    // Имя метода — последний «точечный» идентификатор в H1, как в simulator/boot.js.
    // Дополнительно разрешены сегменты вида <тип>, чтобы попали шаблонные страницы
    // CRM REST 3.0 (crm.<тип>.list).
    function methodOnPage() {
        if (window.location.pathname.indexOf('/api-reference/') === -1) {
            return null;
        }
        var heading = document.querySelector('.dc-doc-page__body h1, main h1, h1');
        if (!heading) {
            return null;
        }
        var matches = heading.textContent.match(/[a-z][a-z0-9_]*(?:\.(?:[a-z0-9_]+|<[^>\s]+>|\[[^\]\s]+\]))+/gi);
        if (!matches) {
            return null;
        }
        var candidate = matches[matches.length - 1];
        if (/\.(md|html|json|php|js)$/i.test(candidate)) {
            return null;
        }
        if (candidate === candidate.toUpperCase() || /^BX24\./i.test(candidate)) {
            return null; // события и методы BX24.js
        }
        return candidate;
    }

    function pageUrl() {
        return window.location.origin + window.location.pathname;
    }

    // ------------------------------------------------------------------ разметка

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (text !== undefined && text !== null) {
            node.textContent = text;
        }
        return node;
    }

    // Значок копирования — тот же, что у блоков кода на сайте.
    var COPY_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" class="yfm-code-icon yfm-clipboard-icon" aria-hidden="true">' +
        '<path fill="currentColor" d="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"></path>' +
        '<path class="' + ROOT_CLASS + '__check" stroke="currentColor" fill="transparent" stroke-width="1.5" d="M9.5 13l3 3l5 -5" visibility="hidden"></path></svg>';

    // Кнопка копирования с теми же классами, что у кнопки в блоках кода.
    function copyIcon(text, kind) {
        var floating = el('div', 'yfm-code-floating');
        var button = el('button', 'g-button g-button_view_flat g-button_size_m g-button_pin_round-round g-md-viewer-code-button yfm-code-button ' + ROOT_CLASS + '__copy');
        button.type = 'button';
        button.title = 'Скопировать';
        button.setAttribute('aria-label', 'Скопировать промпт');
        button.innerHTML = '<span class="g-button__icon"><span class="g-button__icon-inner">' + COPY_ICON + '</span></span>';
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            copyText(text).then(function () {
                var check = button.querySelector('.' + ROOT_CLASS + '__check');
                if (check) {
                    check.setAttribute('visibility', 'visible');
                    setTimeout(function () { check.setAttribute('visibility', 'hidden'); }, 1500);
                }
                track(kind);
            });
        });
        floating.appendChild(button);
        return floating;
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            var area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy') ? resolve() : reject();
            } catch (e) {
                reject(e);
            } finally {
                document.body.removeChild(area);
            }
        });
    }

    // Та же разметка, что у блоков кода в документации, чтобы стиль совпадал.
    // Отличие одно: строки переносятся, а высота ограничена — промпт длинный.
    function promptBlock(text, kind) {
        var box = el('div', 'yfm-code-floating-container ' + ROOT_CLASS + '__box');
        var pre = el('pre');
        pre.appendChild(el('code', 'hljs text', text));
        box.appendChild(pre);
        box.appendChild(copyIcon(text, kind));
        return box;
    }

    // Окно со стартовым промптом. Открывается кнопкой на главной.
    function openModal() {
        closeModal();
        var overlay = el('div', ROOT_CLASS + '-modal');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        var dialog = el('div', ROOT_CLASS + '-modal__dialog');
        var body = el('div', 'yfm ' + ROOT_CLASS + '-modal__body');
        var close = el('button', ROOT_CLASS + '-modal__close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', 'Закрыть');
        close.addEventListener('click', closeModal);
        dialog.appendChild(close);
        body.appendChild(el('h2', null, 'Промпт для AI-агента'));
        body.appendChild(el('p', null,
            'Скопируйте промпт и вставьте его AI-агенту, который умеет запускать команды, например Codex или Claude Code. ' +
            'Агент подключит MCP-сервер документации, поможет получить доступ к REST API и проверит подключение.'));
        body.appendChild(promptBlock(START_PROMPT, 'start'));
        dialog.appendChild(body);
        overlay.appendChild(dialog);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) { closeModal(); } });
        document.addEventListener('keydown', onEsc);
        document.body.appendChild(overlay);
        close.focus();
    }

    function closeModal() {
        var node = document.querySelector('.' + ROOT_CLASS + '-modal');
        if (node && node.parentNode) {
            node.parentNode.removeChild(node);
        }
        document.removeEventListener('keydown', onEsc);
    }

    function onEsc(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    }

    // Кнопка на главной — обычная ссылка на /first-steps/#ai-prompt (index.yaml).
    // Скрипт перехватывает нажатие и показывает окно; без скрипта ссылка ведет на «С чего начать».
    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a[href*="#ai-prompt"]') : null;
        if (!link || !isHome() || !link.closest('.pc-header-block')) {
            return;
        }
        e.preventDefault();
        openModal();
    }, true);

    function methodBlock(method) {
        var text = methodPrompt(method, pageUrl());
        var details = el('details', 'yfm-cut yfm-cut-highlight ' + ROOT_CLASS + ' ' + ROOT_CLASS + '_method');
        details.setAttribute('data-method', method);
        details.appendChild(el('summary', 'yfm-cut-title', 'Промпт для AI-агента'));
        var content = el('div', 'yfm-cut-content');
        content.appendChild(el('p', null, 'Скопируйте промпт и вставьте его AI-агенту, чтобы он помог работать с этим методом.'));
        content.appendChild(promptBlock(text, 'method'));
        details.appendChild(content);
        return details;
    }

    // -------------------------------------------------------------------- монтаж

    function existing() {
        return document.querySelector('.' + ROOT_CLASS);
    }

    function remove() {
        var node = existing();
        if (node && node.parentNode) {
            node.parentNode.removeChild(node);
        }
    }

    // Место на странице метода: после вступления, перед первым H2
    // («Параметры метода»). Если H2 нет — сразу после H1.
    function methodAnchor() {
        var body = document.querySelector('.dc-doc-page__body') || document.querySelector('main');
        if (!body) {
            return null;
        }
        var h2 = body.querySelector('h2');
        if (h2) {
            return { parent: h2.parentNode, before: h2 };
        }
        var h1 = body.querySelector('h1');
        if (h1) {
            return { parent: h1.parentNode, before: h1.nextSibling };
        }
        return null;
    }

    function mountMethod(method) {
        var node = existing();
        if (node && node.getAttribute('data-method') === method) {
            return true;
        }
        remove();
        var anchor = methodAnchor();
        if (!anchor) {
            return false;
        }
        anchor.parent.insertBefore(methodBlock(method), anchor.before);
        return true;
    }

    // ---------------------------------------------------------------- статистика

    function track(kind) {
        if (!TELEMETRY_ENDPOINT) {
            return;
        }
        // Как у симулятора: не отправляем, если в браузере включен запрет отслеживания.
        if (navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || window.doNotTrack === '1') {
            return;
        }
        var payload = JSON.stringify({
            event: 'prompt_copy',
            kind: kind,
            method: kind === 'method' ? methodOnPage() : null,
            page: window.location.pathname,
            ts: new Date().toISOString()
        });
        try {
            if (navigator.sendBeacon) {
                navigator.sendBeacon(TELEMETRY_ENDPOINT, new Blob([payload], { type: 'text/plain' }));
            } else {
                fetch(TELEMETRY_ENDPOINT, { method: 'POST', body: payload, keepalive: true, headers: { 'Content-Type': 'text/plain' } });
            }
        } catch (e) {
            // статистика не должна ломать страницу
        }
    }

    // ------------------------------------------------------------------- стили

    function injectStyles() {
        if (document.getElementById(ROOT_CLASS + '-style')) {
            return;
        }
        var css = [
            // Отступы и подсветка как у виджета симулятора (simulator/widget.css):
            // серый фон только у свернутого блока, в раскрытом он сливается с полем промпта.
            '.' + ROOT_CLASS + '_method{margin:24px 0}',
            '.' + ROOT_CLASS + '_method[open]{background:transparent;box-shadow:none}',
            '.yfm .' + ROOT_CLASS + '__box pre code,.' + ROOT_CLASS + '__box pre code{white-space:pre-wrap !important;word-break:break-word;overflow-wrap:anywhere;max-height:320px;overflow:auto}',
            '.' + ROOT_CLASS + '__box{margin-bottom:0}',
            '.' + ROOT_CLASS + '-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.45)}',
            '.' + ROOT_CLASS + '-modal__dialog{position:relative;box-sizing:border-box;width:100%;max-width:760px;max-height:90vh;overflow:auto;padding:24px 32px 32px;border-radius:16px;background:var(--g-color-base-float,#fff);box-shadow:0 8px 32px rgba(0,0,0,.2)}',
            '.' + ROOT_CLASS + '-modal__body h2{margin-top:0;padding-right:32px}',
            // Темные цвета документации сайт задает только внутри .dc-doc-page, а окно на главной вне ее.
            '.g-root_theme_dark .' + ROOT_CLASS + '-modal__body{--yfm-color-text:var(--g-color-text-primary);--yfm-color-code-background:var(--g-color-base-misc-light)}',
            '.g-root_theme_dark .' + ROOT_CLASS + '-modal__body pre code{color:var(--g-color-text-primary)}',
            '.' + ROOT_CLASS + '-modal__close{position:absolute;top:12px;right:12px;width:32px;height:32px;border:none;border-radius:8px;background:transparent;color:var(--g-color-text-primary,#000);font-size:24px;line-height:32px;cursor:pointer}',
            '.' + ROOT_CLASS + '-modal__close:hover{background:var(--g-color-base-simple-hover,rgba(0,0,0,.05))}',
            '@media (max-width:768px){.' + ROOT_CLASS + '-modal__dialog{padding:20px 16px 16px}}'
        ].join('\n');
        var style = el('style');
        style.id = ROOT_CLASS + '-style';
        style.textContent = css;
        document.head.appendChild(style);
    }

    // -------------------------------------------------------------------- цикл

    function tick() {
        var path = window.location.pathname;
        if (path !== lastPath) {
            lastPath = path;
            retries = 5;
            remove();
        }

        var method = isHome() ? null : methodOnPage();
        var done = method ? mountMethod(method) : false;

        if (done) {
            retries = 0;
            return;
        }
        if (retries > 0) {
            retries--;
        }
    }

    function start() {
        injectStyles();
        tick();
        setInterval(tick, CHECK_INTERVAL);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
