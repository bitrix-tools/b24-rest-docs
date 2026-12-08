# Автоматическое продление токенов OAuth 2.0

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

`access_token` живет один час. Чтобы не просить пользователя авторизоваться заново, приложение сохраняет у себя `refresh_token` и обменивает его на новую пару токенов без участия пользователя. Время жизни `refresh_token` — 180 дней.

Первую пару токенов приложение получает по [полному протоколу авторизации OAuth 2.0](index.md) или [упрощенным способом](simple-way.md). Продление работает одинаково для обоих случаев.

В любой момент до истечения срока действия `refresh_token` приложение может совершить GET-запрос к серверу авторизации `https://oauth.bitrix24.tech/oauth/token/`. Выполняйте запрос на сервере приложения:

{% list tabs %}

- cURL

    ```bash
    curl -G "https://oauth.bitrix24.tech/oauth/token/" \
      --data-urlencode "grant_type=refresh_token" \
      --data-urlencode "client_id=app.573ad8a0346747.09223434" \
      --data-urlencode "client_secret=LJSl0lNB76B5YY6u0YVQ3AW0DrVADcRTwVr4y99PXU1BWQybWK" \
      --data-urlencode "refresh_token=4f9k4jpmg13usmybzuqknt2v9fh0q6rl"
    ```

- PHP

    ```php
    <?php
    function refreshTokens(string $clientId, string $clientSecret, string $refreshToken): array
    {
        $url = 'https://oauth.bitrix24.tech/oauth/token/?' . http_build_query([
            'grant_type' => 'refresh_token',
            'client_id' => $clientId,
            'client_secret' => $clientSecret,
            'refresh_token' => $refreshToken,
        ]);

        $curl = curl_init($url);
        curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
        $body = curl_exec($curl);
        curl_close($curl);

        $result = json_decode((string)$body, true);
        if (!is_array($result))
        {
            throw new RuntimeException('Authorization server is unavailable');
        }

        if (isset($result['error']))
        {
            // invalid_grant: refresh_token истек, нужна повторная авторизация пользователя
            // PAYMENT_REQUIRED: истек пробный или оплаченный период приложения
            throw new RuntimeException($result['error'] . ': ' . ($result['error_description'] ?? ''));
        }

        // Сохраните новую пару токенов вместо прежней
        return [
            'access_token' => $result['access_token'],
            'refresh_token' => $result['refresh_token'],
            'expires' => $result['expires'],
            'client_endpoint' => $result['client_endpoint'],
        ];
    }
    ```

- JS

    ```js
    // Выполняйте на сервере (Node.js 18+): client_secret нельзя передавать в браузер
    async function refreshTokens(clientId, clientSecret, refreshToken) {
      const url = new URL('https://oauth.bitrix24.tech/oauth/token/');
      url.search = new URLSearchParams({
        grant_type: 'refresh_token',
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
      }).toString();

      const response = await fetch(url);
      const result = await response.json();

      if (result.error) {
        // invalid_grant: refresh_token истек, нужна повторная авторизация пользователя
        // PAYMENT_REQUIRED: истек пробный или оплаченный период приложения
        throw new Error(`${result.error}: ${result.error_description ?? ''}`);
      }

      // Сохраните новую пару токенов вместо прежней
      return {
        accessToken: result.access_token,
        refreshToken: result.refresh_token,
        expires: result.expires,
        clientEndpoint: result.client_endpoint,
      };
    }
    ```

- Python

    ```python
    import json
    import urllib.error
    import urllib.parse
    import urllib.request


    def refresh_tokens(client_id: str, client_secret: str, refresh_token: str) -> dict:
        query = urllib.parse.urlencode({
            "grant_type": "refresh_token",
            "client_id": client_id,
            "client_secret": client_secret,
            "refresh_token": refresh_token,
        })
        url = "https://oauth.bitrix24.tech/oauth/token/?" + query

        try:
            with urllib.request.urlopen(url) as response:
                body = response.read()
        except urllib.error.HTTPError as error:
            body = error.read()

        result = json.loads(body)

        if "error" in result:
            # invalid_grant: refresh_token истек, нужна повторная авторизация пользователя
            # PAYMENT_REQUIRED: истек пробный или оплаченный период приложения
            raise RuntimeError(f"{result['error']}: {result.get('error_description', '')}")

        # Сохраните новую пару токенов вместо прежней
        return {
            "access_token": result["access_token"],
            "refresh_token": result["refresh_token"],
            "expires": result["expires"],
            "client_endpoint": result["client_endpoint"],
        }
    ```

{% endlist %}

Параметры:

{% include [Сноска об обязательных параметрах](../../_includes/required.md) %}

#|
|| **Параметр** | **Описание** ||
|| **grant_type***
[`string`](../../api-reference/data-types.md) | Тип авторизационных данных. Для продления передайте значение `refresh_token` ||
|| **client_id***
[`string`](../../api-reference/data-types.md) | Код приложения из партнерского кабинета или из формы локального приложения ||
|| **client_secret***
[`string`](../../api-reference/data-types.md) | Секретный ключ приложения из партнерского кабинета или из формы локального приложения ||
|| **refresh_token***
[`string`](../../api-reference/data-types.md) | Сохраненный токен продления авторизации ||
|#

{% note warning %}

Секретный ключ `client_secret` участвует только в запросах к серверу авторизации **oauth.bitrix24.tech**. Не размещайте его в коде, который выполняется в браузере.

{% endnote %}

Сервер авторизации ответит статусом `200 OK` и телом в формате `application/json`:

```json
{
    "access_token": "ydtj8pho532wydb5ixk78ol7uqlb7sch",
    "client_endpoint": "https://portal.bitrix24.ru/rest/",
    "domain": "oauth.bitrix24.tech",
    "expires": 1780319382,
    "expires_in": 3600,
    "member_id": "a223c6b3710f85df22e9377d6c4f7553",
    "refresh_token": "3s6lr4kr3cv2od4v853gvrchb875bwxb",
    "scope": "crm,entity,im,task",
    "server_endpoint": "https://oauth.bitrix24.tech/rest/",
    "status": "F",
    "user_id": 67
}
```

Данные ответа:

#|
|| **Параметр** | **Описание** ||
|| **access_token**
[`string`](../../api-reference/data-types.md) | Новый основной авторизационный токен для доступа к REST API. Время жизни — один час ||
|| **refresh_token**
[`string`](../../api-reference/data-types.md) | Новое значение токена продления. Сохраните его вместо прежнего ||
|| **expires**
[`integer`](../../api-reference/data-types.md) | Момент истечения срока действия `access_token` в формате Unix-времени ||
|| **expires_in**
[`integer`](../../api-reference/data-types.md) | Время жизни `access_token` в секундах ||
|| **client_endpoint**
[`string`](../../api-reference/data-types.md) | Адрес REST-интерфейса Битрикс24. С него начинаются все вызовы методов ||
|| **server_endpoint**
[`string`](../../api-reference/data-types.md) | Адрес REST-интерфейса сервера авторизации ||
|| **domain**
[`string`](../../api-reference/data-types.md) | Домен сервера авторизации ||
|| **member_id**
[`string`](../../api-reference/data-types.md) | Уникальный идентификатор Битрикс24 ||
|| **scope**
[`string`](../../api-reference/data-types.md) | Разделенный запятыми список прав доступа, выданных приложению ||
|| **status**
[`string`](../../api-reference/data-types.md) | Статус приложения в Битрикс24. Значения совпадают с полем `STATUS` метода [app.info](../../api-reference/common/system/app-info.md) ||
|| **user_id**
[`integer`](../../api-reference/data-types.md) | Идентификатор пользователя, для которого выдан токен ||
|#

Если продлить токены не удалось, сервер авторизации вернет код ошибки в поле `error` и пояснение в поле `error_description` вместо пары токенов:

```json
{
    "error": "PAYMENT_REQUIRED",
    "error_description": "Payment required"
}
```

Ошибки при продлении:

#|
|| **Код** | **Описание** | **Что делать** ||
|| `invalid_request` | Запрос сформирован некорректно, например не передан один из обязательных параметров | Проверьте состав и написание параметров запроса ||
|| `invalid_client` | Переданы некорректные `client_id` или `client_secret`. Возможно, приложение не установлено в Битрикс24 | Проверьте `client_id` и `client_secret`, убедитесь, что приложение установлено в этом Битрикс24 ||
|| `invalid_grant` | Передан некорректный или истекший `refresh_token` | Если истек `refresh_token`, пройдите авторизацию заново по [полному протоколу](index.md) ||
|| `PAYMENT_REQUIRED` | Истек пробный или оплаченный период приложения | Продлите оплату приложения. До этого сервер авторизации токены не выдаст ||
|#

Полный список ошибок сервера авторизации — в статье [Коды ошибок](error-codes.md).

## Когда обновлять сохраненные токены

Если приложение постоянно обменивается данными с Битрикс24 без участия пользователя, продумайте хранение токенов продления и механизм их использования.

`refresh_token` действует 180 дней. Если приложение само по себе не обращается к Битрикс24 чаще, достаточно раз в 180 дней запрашивать новую пару токенов, чтобы сохраненная авторизация не истекла.

{% note alert "" %}

Не обновляйте токен перед каждым обращением к REST API и не ставьте обновление по расписанию — раз в час или раз в сутки. Такие сценарии создают лишнюю нагрузку на сервер авторизации, и приложение может быть заблокировано автоматикой.

{% endnote %}

## Рекомендуемая логика работы с токенами

1. Сохраните полученную пару `access_token` и `refresh_token` на своей стороне. Держите их в хранилище, недоступном из браузера.
2. Вызывайте методы REST API с сохраненным `access_token`.
3. Дождитесь ошибки `expired_token` со статусом `401` — она означает, что срок действия токена истек.
4. Запросите новую пару токенов у сервера авторизации по сохраненному `refresh_token`.
5. Сохраните новую пару вместо прежней.
6. Повторите вызов метода с теми же параметрами и новым `access_token`.

## Что делать дальше

- получить первую пару токенов — [Полный протокол авторизации OAuth 2.0](index.md)
- разобрать ошибку сервера авторизации — [Коды ошибок](error-codes.md)
- вызвать метод с новым токеном — [Как вызывать методы REST API](../how-to-call-rest-api/index.md)