# Скачать отчет по голосованию vote.AttachedVote.download

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Кто может выполнять метод: пользователь, которому доступен чат или пост с опросом. С параметром `signedAttachId` доступ не нужен

Метод `vote.AttachedVote.download` возвращает отчет по голосованию — файл `.xls`.

{% note warning "" %}

При успехе метод возвращает содержимое файла, а не JSON. Функция [BX24.callMethod](../../sdk/bx24-js-sdk/how-to-call-rest-methods/bx24-call-method.md) такой ответ не обработает. Отправляйте прямой HTTP-запрос, как в примерах ниже.

{% endnote %}

## Параметры метода

Доступно три варианта вызова метода.

### 1. Через идентификатор прикрепленного опроса

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **attachId***
[`integer`](../data-types.md) | Идентификатор прикрепленного голосования — `attach.ID` в ответе метода [vote.AttachedVote.get](./vote.attachedvote.get.md) или `ID` элемента `items` в ответе метода [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) ||
|#

### 2. Через элемент с опросом

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **moduleId***
[`string`](../data-types.md) | Идентификатор модуля, возможные значения:
- `Im` для опроса в чате
- `blog` для опроса в ленте ||
|| **entityType***
[`string`](../data-types.md) | Тип объекта, возможные значения в записи для JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` для опроса в чате
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` для опроса в ленте ||
|| **entityId***
[`integer`](../data-types.md) | Идентификатор элемента, возможные значения:
- идентификатор сообщения чата с опросом. Для нового опроса это `messageId` из ответа метода [vote.Integration.Im.send](./vote.integration.im.send.md). Если опрос уже есть в чате, найдите сообщение методом [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md): у сообщения с опросом `COMPONENT_ID` в `params` равен `VoteMessage`
- идентификатор поста с опросом в ленте — `ID` из ответа метода [log.blogpost.get](../log/log-blogpost-get.md) ||
|#

### 3. Через подписанный идентификатор

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Название**
`тип` | **Описание** ||
|| **signedAttachId***
[`string`](../data-types.md) | Подписанный идентификатор прикрепления — `attach.signedAttachId` в ответе метода [vote.AttachedVote.get](./vote.attachedvote.get.md).

По этому идентификатору отчет получит и пользователь без доступа к чату или посту. Передавайте его только тем, кому можно видеть опрос ||
|#

## Примеры кода

{% include [Сноска о примерах](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -L \
    --fail \
    -o vote_report.xls \
    -H "Content-Type: application/json" \
    -d '{"attachId":1}' \
    "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.download"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -L \
    --fail \
    -o vote_report.xls \
    -H "Content-Type: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    "https://**put_your_bitrix24_address**/rest/vote.AttachedVote.download"
    ```

- BX24.js

    ```js
    function downloadVoteReportById(attachId)
    {
        // 1. Получаем данные для авторизации из библиотеки BX24
        const auth = BX24.getAuth();
        if (!auth)
        {
            return;
        }

        // 2. Формируем URL для прямого запроса к REST API
        const restUrl = new URL(`https://${auth.domain}/rest/vote.AttachedVote.download`);
        restUrl.searchParams.append('auth', auth.access_token);
        restUrl.searchParams.append('attachId', attachId);

        // 3. Выполняем запрос и обрабатываем ответ как бинарный файл (blob)
        fetch(restUrl)
            .then(response => {
                if (!response.ok)
                {
                    // Если запрос не прошел, пытаемся обработать стандартную JSON-ошибку Bitrix24
                    return response.json().catch(() => {
                        // Если тело ответа - не JSON, выбрасываем общую сетевую ошибку
                        throw new Error(`Сетевая ошибка: ${response.status} ${response.statusText}`);
                    }).then(errorData => {
                        // Если удалось распарсить JSON-ошибку
                        throw new Error(`Ошибка API: ${errorData.error_description || 'Неизвестная ошибка'}`);
                    });
                }
                // В случае успеха получаем данные как бинарный объект
                return response.blob();
            })
            .then(blob => {
                // 4. Создаем "невидимую" ссылку и инициируем скачивание в браузере
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;

                // Задаем имя файла, которое увидит пользователь
                a.download = `vote_report_${attachId}.xls`;

                document.body.appendChild(a);
                a.click();

                // Очищаем временные данные
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            })
            .catch(error => {
                console.error('Ошибка при скачивании отчета:', error);
                alert(`Не удалось скачать отчет: ${error.message}`);
            });
    }

    downloadVoteReportById(1);
    ```

- PHP CRest

    ```php
    <?php
    require_once('crest.php');

    /**
    * Скачивает отчет прямым HTTP-запросом: метод возвращает содержимое файла, а не JSON.
    *
    * @param array $params - параметры REST-метода, например ['attachId' => 1]
    * @param string $saveToFile - путь, по которому нужно сохранить отчет
    */
    function downloadVoteReport(array $params, string $saveToFile): bool
    {
        // 1. Получаем настройки авторизации.
        // CRest::getAppSettings() вернет либо данные для OAuth, либо для вебхука.
        // Чтобы вызвать этот метод, сделайте его в crest.php публичным: замените private на public
        $authData = CRest::getAppSettings();

        if (empty($authData)) {
            echo "Ошибка: не удалось получить настройки авторизации. Проверьте crest.php/settings.php.\n";
            return false;
        }

        // 2. Определяем URL для запроса
        if (!empty($authData['is_web_hook']) && $authData['is_web_hook'] === 'Y') {
            // Случай с вебхуком
            $url = $authData['client_endpoint'] . 'vote.AttachedVote.download';
            $queryParams = $params;
        } else {
            // Случай с OAuth-приложением
            $url = $authData['client_endpoint'] . 'vote.AttachedVote.download';
            $params['auth'] = $authData['access_token'];
            $queryParams = $params;
        }

        $url .= '?' . http_build_query($queryParams);

        // 3. Выполняем запрос с помощью cURL
        $curl = curl_init();
        curl_setopt_array($curl, [
            CURLOPT_URL => $url,
            CURLOPT_HEADER => false,        // Не включать заголовки в ответ
            CURLOPT_RETURNTRANSFER => true, // Вернуть ответ в виде строки, а не выводить в браузер
            CURLOPT_USERAGENT => 'CRest based downloader',
            CURLOPT_FOLLOWLOCATION => true, // Следовать за редиректами
        ]);

        $response = curl_exec($curl);
        $httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $error = curl_error($curl);
        curl_close($curl);

        // 4. Проверяем результат и сохраняем файл
        if ($error) {
            echo "Ошибка cURL: " . $error . "\n";
            return false;
        }

        if ($httpCode >= 400) {
            echo "Сервер вернул ошибку HTTP " . $httpCode . ".\n";
            // Попытка декодировать ошибку, если она в формате JSON
            $errorData = json_decode($response, true);
            if ($errorData && isset($errorData['error_description'])) {
                echo "Описание ошибки: " . $errorData['error_description'] . "\n";
            } else {
                echo "Тело ответа: " . $response . "\n";
            }
            return false;
        }

        // Если все хорошо, сохраняем ответ в файл
        if (file_put_contents($saveToFile, $response)) {
            echo "Файл успешно сохранен в: " . $saveToFile . "\n";
            return true;
        } else {
            echo "Не удалось сохранить файл в: " . $saveToFile . "\n";
            return false;
        }
    }


    // --- Пример использования ---

    $attachId = 1;
    $fileName = "vote_report_{$attachId}.xls";

    $result = downloadVoteReport(
        [
            'attachId' => $attachId,
        ],
        $fileName
    );

    if ($result) {
        echo "Задание выполнено.\n";
    } else {
        echo "Во время выполнения произошли ошибки.\n";
    }
    ```

{% endlist %}

## Обработка ответа

HTTP-статус: **200**

Имя файла приходит в заголовке `Content-Disposition`. Число в имени — идентификатор голосования `VOTE_ID`.

```http
Content-Type: application/vnd.ms-excel
Content-Disposition: attachment;filename=vote1.xls
```

Внутри файла — HTML, а не книга Excel. Если читаете отчет программно, разбирайте его как HTML. В файле две таблицы:

- первая — вопросы, варианты ответа, число голосов и имена проголосовавших
- вторая — по строке на каждого проголосовавшего: дата, имя и выбранные варианты. У каждого вопроса свой столбец, несколько вариантов стоят в одной ячейке через запятую

В отчете по анонимному опросу вместо имен указано «Анонимно».

## Обработка ошибок

HTTP-статус: **400**

Ошибку метод возвращает в формате JSON. Перед тем как сохранить файл, проверьте статус ответа, иначе вместо отчета в файл попадет текст ошибки. В примерах cURL статус проверяет параметр `--fail`: при ошибке файл не создается.

```json
{
    "error": "ATTACH_NOT_FOUND",
    "error_description": "Attach not found"
}
```

{% include notitle [обработка ошибок](../../_includes/error-info.md) %}

### Возможные коды ошибок

#|
|| **Статус** | **Код** | **Описание** | **Значение** ||
|| `400` | `0` | Attach read access denied | У пользователя нет доступа к чату или посту с опросом ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | Голосование не найдено ||
|| `400` | `100` | Could not find value for parameter {moduleId} | Не указано голосование. Передайте `attachId`, `signedAttachId` либо связку `moduleId` + `entityType` + `entityId` ||
|#

{% include [системные ошибки](../../_includes/system-errors.md) %}

## Продолжите изучение

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
