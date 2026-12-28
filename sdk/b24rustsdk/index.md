# Установка и использование B24RustSDK

{% note tip "" %}

Выберите инструмент для работы с AI-агентом:

- используйте [Битрикс24 Вайбкод](../../ai-tools/vibecode.md), чтобы создать приложение для Битрикс24 по описанию задачи без знания языков программирования. Агент напишет код и разместит приложение на сервере без ручной настройки хостинга
- используйте [MCP-сервер](../../ai-tools/mcp.md) и [правила для AI-агента](../../ai-tools/agent-rules.md), чтобы агент писал код интеграции или работал с данными Битрикс24 по вашему поручению. Агент будет обращаться к официальной REST-документации, подтверждать действия с последствиями и проверять результат

{% endnote %}

[B24RustSDK](https://github.com/bitrix24/b24rustsdk) — официальный Rust SDK для REST API Битрикс24. Он берет на себя авторизацию, повторы при превышении лимита, обход списков и разбор ответов. Любой метод можно вызвать по имени, а для 203 методов есть типизированные функции.

Используйте B24RustSDK, если:

- разрабатываете интеграцию, приложение или фоновый сервис на Rust
- подключаетесь к Битрикс24 через [входящий вебхук](../../local-integrations/local-webhooks.md) или [OAuth 2.0](../../settings/oauth/index.md)
- отправляете [пакетные запросы](../../settings/how-to-call-rest-api/batch.md) и выгружаете большие списки
- вызываете методы [REST 3.0](../../api-reference/rest-v3.md)

SDK работает асинхронно в среде [Tokio](https://tokio.rs). Для программ без `async` есть [синхронный клиент](#blocking).

## Установите SDK

Установите Rust 1.88 или новее вместе с Cargo. Создайте приложение и перейдите в каталог проекта:

```bash
cargo new b24-demo
cd b24-demo
```

Добавьте в секцию `[dependencies]` файла `Cargo.toml` строки:

```toml
bitrix24 = { version = "0.2.0", features = ["typed"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
```

SDK опубликован на [crates.io](https://crates.io/crates/bitrix24). Если проект уже использует версию 0.1, перед обновлением прочитайте [список несовместимых изменений](https://github.com/bitrix24/b24rustsdk/blob/main/CHANGELOG.md#migration-from-01).

Вызов методов по имени, обход списков и пакетные запросы доступны всегда. Остальное подключите в `features`:

#|
|| **Значение** | **Что добавляет** ||
|| `typed` | Типизированные функции для работы с пользователями, подразделениями, CRM и задачами ||
|| `oauth` | Авторизацию OAuth 2.0 с продлением токенов ||
|| `app` | Проверку данных, которые Битрикс24 передает приложению. Включает `oauth` ||
|| `multipart` | Загрузку файлов в формате `multipart/form-data` ||
|| `blocking` | Синхронный клиент ||
|| `test-support` | Локальный сервер для тестов ||
|#

## Выполните первый запрос {#first-call}

Создайте [входящий вебхук](../../local-integrations/local-webhooks.md) с правом `user_brief`. Скопируйте адрес вебхука без имени метода и сохраните его в переменной окружения:

```bash
export B24_WEBHOOK_URL='https://example.bitrix24.ru/rest/1/xxxxxxxx/'
```

{% note warning "" %}

Адрес вебхука содержит секретный код. Любой, кто знает адрес, может вызывать методы с правами сотрудника, который создал вебхук. Не добавляйте адрес в исходный код и не записывайте его в журнал.

{% endnote %}

Замените содержимое файла `src/main.rs`:

```rust
use bitrix24::Client;
use serde_json::{json, Value};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let url = std::env::var("B24_WEBHOOK_URL")?;
    let client = Client::new(&url)?;
    run(&client).await
}

async fn run(client: &Client) -> Result<(), Box<dyn std::error::Error>> {
    let result: Value = client.call_json("user.current", &json!({})).await?;
    println!("{result:#}");
    Ok(())
}
```

Выполните `cargo run`. Программа вызовет метод [user.current](../../api-reference/user/user-current.md) и напечатает данные сотрудника, который создал вебхук.

Создавайте один объект `Client` на вебхук или сессию OAuth 2.0 и используйте его во всех вызовах. Клоны клиента работают с общим набором соединений.

## Запустите пример из документации

На страницах методов откройте вкладку `Rust`. Код на ней использует готовую переменную `client`, поэтому его можно вставить в функцию `run` из [первого запроса](#first-call).

1. Проверьте права доступа на странице метода и версию REST в первой строке примера. Для REST 3.0 сохраните в `B24_WEBHOOK_URL` адрес вебхука с `/rest/api/`
2. Замените строку `let result` кодом со вкладки `Rust`. Строку `println!` оставьте, чтобы увидеть ответ
3. Подставьте свои идентификаторы, даты и другие значения
4. Выполните `cargo run`

**Переменные окружения.** Если код читает значение через `std::env::var`, задайте переменную до запуска. Например, `B24_FILE_BASE64` хранит содержимое файла в Base64.

**Типизированные функции.** Если пример вызывает функцию вроде `client.user().fields()`, печатайте ответ строкой `println!("{result:#?}");`.

**Методы приложений.** Часть методов недоступна через вебхук. В первой строке таких примеров указано `OAuth`, для них [подключите приложение по OAuth 2.0](#oauth).

Примеры, которые создают, изменяют или удаляют данные, запускайте в тестовом Битрикс24. Вместо адресов на доменах `example.com` и `.example` укажите свои обработчики, а сообщения отправляйте на свои номера и адреса.

В рабочем приложении не выводите ответ целиком: он может содержать персональные данные и ссылки с токенами.

## Вызовите метод

Примеры в этом и следующих разделах вставляйте в функцию `run` по одному вместо строк `let result` и `println!`. Для них добавьте вебхуку права `crm`, `task` и `disk`.

Функция `call_json` возвращает поле `result`, а `call` — весь ответ с полями `next` и `total`:

```rust
let deal: Value = client.call_json("crm.deal.get", &json!({"id": 1})).await?;
println!("{}", deal["TITLE"]);

let page = client.call("crm.deal.list", &json!({"select": ["ID", "TITLE"]})).await?;
println!("всего: {:?}, следующая страница: {:?}", page.total, page.next);
```

SDK не проверяет, существует ли метод и верны ли имена параметров. Берите их из [справочника REST API](../../api-reference/index.md).

Типизированная функция принимает и возвращает структуры Rust, поэтому редактор кода подсказывает имена полей:

```rust
let user = client.user().current().await?;
println!("{:?} {:?}", user.id, user.name);
```

Полный перечень функций опубликован в [каталоге типизированных методов](https://github.com/bitrix24/b24rustsdk/blob/main/docs/typed-0.1.md).

Версию REST определяет адрес вебхука. Для методов REST 3.0 создайте второй клиент с адресом вида `https://example.bitrix24.ru/rest/api/1/xxxxxxxx/`:

```rust
let url_v3 = std::env::var("B24_WEBHOOK_URL_V3")?;
let client_v3 = Client::new(&url_v3)?;
```

Типизированные функции `client.crm()` и `client.tasks()` вызывают методы REST 3.0. Если адрес клиента относится к другой версии, SDK вернет ошибку и не отправит запрос.

## Разберите ответ

Опишите структуру с нужными полями и укажите ее как тип результата. Лишние поля ответа SDK пропустит:

```rust
use bitrix24::Id;

#[derive(serde::Deserialize)]
struct Deal {
    #[serde(rename = "ID")]
    id: Id,
    #[serde(rename = "TITLE")]
    title: String,
}

let deal: Deal = client.call_json("crm.deal.get", &json!({"id": 1})).await?;
println!("{}: {}", deal.id, deal.title);
```

Для идентификаторов используйте тип `Id`. Одни методы возвращают идентификатор числом, другие — строкой, и `Id` принимает оба варианта.

Чтобы прочитать одно вложенное поле без структуры, передайте путь к нему в `path`. Если поля нет, функция вернет `None`:

```rust
use bitrix24::lookup::Segment::Key;

let reply = client.call("tasks.task.get", &json!({"taskId": 1})).await?;
if let Some(title) = reply.path(&[Key("task"), Key("title")])? {
    println!("{title}");
}
```

## Выгрузите список

Функция `scan` сортирует записи по идентификатору и запрашивает следующую страницу фильтром `>ID`. Битрикс24 при этом не считает общее количество записей, что [снижает нагрузку на больших списках](../../settings/performance/huge-data.md):

```rust
use bitrix24::ScanOptions;

let params = json!({"select": ["ID", "TITLE"], "filter": {">OPPORTUNITY": 10000}});
let mut deals = client.scan("crm.deal.list", &params, ScanOptions::asc())?;
while let Some(rows) = deals.next_page().await? {
    for row in rows {
        let deal: Value = serde_json::from_str(row.get())?;
        println!("{} {}", deal["ID"], deal["TITLE"]);
    }
}
```

Если передаете `select`, включите в него идентификатор. Чтобы начать с последних записей, используйте `ScanOptions::desc()`.

У некоторых методов список лежит внутри `result` под отдельным ключом, а идентификатор называется иначе. Укажите эти имена в настройках:

```rust
use bitrix24::ScanOptions;

let options = ScanOptions::asc().row_path(&["tasks"]).id_field("id").id_key("ID");
let mut tasks = client.scan("tasks.task.list", &json!({"select": ["ID", "TITLE"]}), options)?;
let first = tasks.take(100).await?;
println!("получено задач: {}", first.len());
```

Если нужна своя сортировка, используйте `client.pages`. Эта функция переходит по страницам с помощью поля `next`.

Обе функции работают с первой версией REST. В REST 3.0 передавайте номер страницы в параметре `pagination`.

## Отправьте пакет запросов

Пакет выполняет до 50 команд за один запрос. Результат команды можно передать в следующую через `result_ref`:

```rust
use bitrix24::{result_ref, Batch, Id};

let mut batch = Batch::new();
batch.halt = true;

let contact = batch.add("crm.contact.add", &json!({"fields": {"NAME": "Анна"}}))?;
batch.add("crm.timeline.comment.add", &json!({
    "fields": {
        "ENTITY_ID": result_ref(&contact, &[])?,
        "ENTITY_TYPE": "contact",
        "COMMENT": "Контакт создан из приложения"
    }
}))?;

let result = client.call_batch(&batch).await?;
for (command, error) in result.errors() {
    println!("{command}: {}", error.code);
}
let contact_id: Id = result.decode(&contact)?;
println!("создан контакт {contact_id}");
```

Если включена настройка `halt`, Битрикс24 не выполняет команды после первой ошибки. SDK требует включить ее, если команды связаны через `result_ref`.

Даже если команда завершилась ошибкой, `call_batch` возвращает `Ok`. Проверяйте `errors()` после каждого пакета. Состояние команды возвращает `result.state(&contact)`:

#|
|| **Состояние** | **Что означает** ||
|| `Success` | Команда выполнена, результат доступен ||
|| `Failed` | Битрикс24 вернул ошибку команды ||
|| `Skipped` | Команда пропущена из-за предыдущей ошибки и `halt` ||
|| `Unknown` | Запрос отправлен, но результат неизвестен ||
|| `NotSent` | Запрос с командой не отправлен ||
|#

Если команд больше 50, вызовите `call_batch_chunked`. SDK разделит их на части и отправит по очереди. Связанные команды должны находиться в одной части.

Если не удался сам запрос, `call_batch` и `call_batch_chunked` возвращают `Error::Chunked`. Поле `partial` содержит результаты и состояния всех команд. Перед повтором команд в состоянии `Unknown` проверьте, появились ли данные в Битрикс24.

Для REST 3.0 используйте `BatchV3` и `call_batch_v3`. Особенности такого пакета описаны в статье [Как выполнить пакет запросов batch 3.0](../../settings/how-to-call-rest-api/batch-v3.md).

## Измените телефоны и почту

Телефоны и адреса почты CRM хранит списком записей, и у каждой записи свой идентификатор. Передайте только те записи, которые нужно изменить:

```rust
use bitrix24::{Id, Multifield};

let params = json!({
    "id": 1,
    "fields": {
        "PHONE": [
            Multifield::add("+7 900 000-00-00", "MOBILE"),
            {"ID": 7, "VALUE": "+7 900 111-11-11", "VALUE_TYPE": "MOBILE"},
            Multifield::delete(Id(8))
        ]
    }
});
let updated: bool = client.call_json("crm.contact.update", &params).await?;
println!("{updated}");
```

Функция `add` всегда добавляет новую запись. Чтобы изменить номер, передайте идентификатор записи, новое значение и тип. Идентификаторы возвращает метод [crm.contact.get](../../api-reference/crm/contacts/crm-contact-get.md) в поле `PHONE`.

## Загрузите файл

Содержимое файла передавайте в параметрах запроса в кодировке Base64. Формат параметра зависит от метода: например, [disk.folder.uploadfile](../../api-reference/disk/folder/disk-folder-upload-file.md) принимает массив из имени и содержимого файла. Добавьте в проект зависимость `base64 = "0.22"`:

```rust
use base64::{engine::general_purpose::STANDARD, Engine};

let content = std::fs::read("report.pdf")?;
let params = json!({
    "id": 1,
    "data": {"NAME": "report.pdf"},
    "fileContent": ["report.pdf", STANDARD.encode(content)]
});
let file: Value = client.call_json("disk.folder.uploadfile", &params).await?;
println!("{}", file["ID"]);
```

Форматы для разных методов описаны в статье [Как загрузить файлы](../../api-reference/files/how-to-upload-files.md).

## Обработайте ошибки

При сбое вызова SDK возвращает ошибку `bitrix24::Error`. Код ошибки Битрикс24 проверяйте через `is_code`:

```rust
use bitrix24::{codes, Error};

match client.call("crm.deal.get", &json!({"id": 1})).await {
    Ok(reply) => println!("{}", reply.result),
    Err(error) if error.is_code(codes::INSUFFICIENT_SCOPE) => {
        println!("добавьте вебхуку право crm");
    }
    Err(Error::Api(error)) => println!("{} {}", error.http_status, error.code),
    Err(error) => return Err(error.into()),
}
```

#|
|| **Ошибка** | **Когда возникает** ||
|| `Error::Api` | Битрикс24 вернул ошибку. Код и описание находятся в полях `code` и `description` ||
|| `Error::Transport` | Не удалось отправить запрос или получить ответ ||
|| `Error::CallTimeout` | Истекло время, заданное в `with_call_timeout` ||
|| `Error::Decode` | Ответ не соответствует указанному типу. Метод при этом мог выполниться ||
|| `Error::Params` | Параметры не прошли проверку, запрос не отправлен ||
|#

В текст ошибки SDK не включает адрес вебхука и токены. Поля `description` и `raw_body` содержат данные из ответа Битрикс24, поэтому не записывайте их в журнал без проверки.

### Настройте повторы

SDK повторяет вызов сам, если Битрикс24 отклонил его с кодом `QUERY_LIMIT_EXCEEDED`. Метод в этом случае не выполнялся. По умолчанию SDK делает до четырех попыток с паузами 1, 2 и 4 секунды.

После обрыва связи или ошибки сервера без кода неизвестно, выполнился ли метод. Такой вызов SDK не повторяет, чтобы не создать вторую запись. Если повтор безопасен, разрешите его:

```rust
use bitrix24::CallOptions;

let params = json!({"id": 1});
let reply = client.call_opts("crm.deal.get", &params, CallOptions::idempotent()).await?;
println!("{}", reply.result);
```

Загрузку страниц в `scan` и `pages` и типизированные функции чтения SDK повторяет без этой настройки.

Ошибку `OPERATION_TIME_LIMIT` SDK не повторяет, потому что метод заблокирован на пять минут. Причины и действия описаны в статье [Лимиты REST API](../../limits.md).

### Ограничьте время вызова

По умолчанию каждая попытка длится не дольше 90 секунд. Общее время вызова вместе с повторами и паузами задайте через `with_call_timeout`:

```rust
use std::time::Duration;

let limited = client.with_call_timeout(Duration::from_secs(20));
let user: Value = limited.call_json("user.current", &json!({})).await?;
println!("{}", user["ID"]);
```

### Проверьте ошибки BI-коннектора

Методы [BI-коннектора](../../api-reference/biconnector/index.md#errors) могут вернуть HTTP 200 и ошибку внутри `result`. Начиная с версии 0.2.0 SDK возвращает ее как `Error::Api`, поэтому отдельно проверять поле `error` не нужно. Версия 0.1.0 считает такой ответ успешным.

В пакете ошибку команды вернет `BatchResult::get`. Битрикс24 считает такую команду успешной и может выполнить следующие даже при `halt = true`. Перед повторной отправкой проверьте, какие изменения уже применены.

## Подключите приложение по OAuth 2.0 {#oauth}

Зарегистрируйте [локальное](../../local-integrations/local-apps.md) или [тиражное](../../market/index.md) приложение. Сохраните его `client_id` и `client_secret` в переменных окружения `B24_CLIENT_ID` и `B24_CLIENT_SECRET`. Шаги авторизации описаны в статье [Полный протокол авторизации OAuth 2.0](../../settings/oauth/index.md).

Добавьте `oauth` в `features` и создайте файл `src/auth.rs`. Опишите в нем хранилище токенов — структуру, которая реализует типаж `TokenStore`. Пример хранит токены в памяти, в рабочем приложении замените его на защищенную базу данных:

```rust
use bitrix24::oauth::{StoreError, StoreFuture, TokenSet, TokenStore};
use std::sync::Mutex;

#[derive(Default)]
pub struct MemoryStore(Mutex<(u64, TokenSet)>);

impl TokenStore for MemoryStore {
    fn load(&self) -> StoreFuture<'_, (u64, TokenSet)> {
        Box::pin(async move {
            let saved = self.0.lock().map_err(|_| StoreError::Unavailable)?;
            Ok(saved.clone())
        })
    }

    fn save<'a>(&'a self, expected: u64, pair: &'a TokenSet) -> StoreFuture<'a, ()> {
        Box::pin(async move {
            let mut saved = self.0.lock().map_err(|_| StoreError::Unavailable)?;
            if saved.0 != expected {
                return Err(StoreError::Conflict);
            }
            *saved = (expected + 1, pair.clone());
            Ok(())
        })
    }
}
```

Функция `save` заменяет оба токена вместе и увеличивает номер версии на единицу. Если версия в хранилище отличается от `expected`, верните `StoreError::Conflict`.

Для каждой авторизации создавайте отдельное хранилище. Одна авторизация — это одно приложение, один Битрикс24 и один пользователь. Если пользователь авторизуется повторно, начните с нового хранилища.

Добавьте в тот же файл функции, которые создают адрес страницы авторизации и обменивают полученный код на токены:

```rust
use bitrix24::oauth::{self, OAuthError, Region, Session};
use bitrix24::Client;
use std::sync::Arc;

pub fn oauth_client() -> Result<oauth::Client, Box<dyn std::error::Error>> {
    let id = std::env::var("B24_CLIENT_ID")?;
    let secret = std::env::var("B24_CLIENT_SECRET")?;
    Ok(oauth::Client::new(Region::Ru, id, secret)?)
}

pub fn login_url(
    oauth: &oauth::Client,
    address: &str,
    state: &str,
) -> Result<String, OAuthError> {
    let url = oauth.authorize_url(address, state, None)?;
    Ok(url.into())
}

pub async fn connect(
    oauth: oauth::Client,
    store: Arc<dyn TokenStore>,
    code: &str,
) -> bitrix24::Result<Client> {
    let pair = oauth.exchange_code(code).await?;
    store.save(0, &pair).await.map_err(|_| OAuthError::Storage)?;
    let session = Session::load(oauth, store).await?;
    Client::from_session(session)
}
```

Регион определяет сервер авторизации: `Region::Ru` — `oauth.bitrix24.tech`, `Region::Global` — `oauth.bitrix.info`. Домен сервера Битрикс24 передает вместе с кодом в параметре `server_domain`.

Функция `login_url` принимает адрес Битрикс24 пользователя, например `https://example.bitrix24.ru`, и случайную строку `state`. Сохраните строку в сессии пользователя и направьте его по полученному адресу.

Битрикс24 вернет пользователя в приложение с параметрами `code` и `state`. Сравните `state` с сохраненной строкой и сразу обменяйте код на токены: код действует 30 секунд. Подключите файл в `src/main.rs` строкой `mod auth;` и создайте клиент:

```rust
let oauth = auth::oauth_client()?;
let store = std::sync::Arc::new(auth::MemoryStore::default());
let client = auth::connect(oauth, store, code).await?;
```

Дальше вызывайте методы так же, как с вебхуком. SDK добавляет токен к запросу, продлевает его после истечения срока и сохраняет новую пару в `TokenStore`. Если токены хранятся в базе данных, после перезапуска приложения загрузите сессию через `Session::load`. Новый код для этого не нужен.

Для методов REST 3.0 создайте клиент из той же сессии через `Client::from_session_v3`.

### Проверьте событие приложения

Добавьте `app` в `features`, чтобы проверять события [установки](../../settings/app-installation/index.md), обновления и удаления приложения, а также [другие события](../../api-reference/events/index.md) Битрикс24:

```rust
use bitrix24::app::{AppError, AppEvent, EventKind, Installation, Verified, Verifier};

async fn check_event(
    verifier: &Verifier,
    content_type: &str,
    body: &[u8],
    find: impl Fn(&str) -> Option<Installation>,
) -> Result<Verified<AppEvent>, AppError> {
    let event = AppEvent::parse(content_type, body)?;
    let saved = match event.kind() {
        EventKind::Install => None,
        _ => find(&event.auth.member_id),
    };
    verifier.verify_event(event, saved.as_ref()).await
}
```

Создайте проверяющий объект через `Verifier::new(client_id)`. Значения `content_type` и `body` возьмите из запроса, который Битрикс24 отправил вашему обработчику.

Функция `find` ищет в вашей базе данных запись о приложении по `member_id` — уникальному идентификатору Битрикс24. Для события установки записи еще нет. После установки или обновления сохраните запись, которую возвращает `replacement()`.

## Подключите синхронный клиент {#blocking}

Добавьте `blocking` в `features`, если программа не использует `async`:

```rust
use bitrix24::blocking::Client;
use serde_json::{json, Value};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = Client::new(&std::env::var("B24_WEBHOOK_URL")?)?;
    let result: Value = client.call_json("user.current", &json!({}))?;
    println!("{result:#}");

    let user = client.run(async |c| c.user().current().await)?;
    println!("{:?}", user.id);
    Ok(())
}
```

Типизированные функции вызывайте внутри `run`. В программе с Tokio используйте асинхронный клиент: синхронный вернет `Error::Blocking` и не отправит запрос.

## Протестируйте код без Битрикс24

Добавьте локальный сервер в тестовые зависимости:

```toml
[dev-dependencies]
bitrix24 = { version = "0.2.0", features = ["test-support"] }
```

Создайте файл `tests/deal.rs`. Задайте в нем ответ метода, выполните свой код и проверьте отправленные параметры:

```rust
use bitrix24::testing::{Portal, Reply, Version::V1};
use serde_json::{json, Value};

#[tokio::test]
async fn reads_deal() -> Result<(), Box<dyn std::error::Error>> {
    let portal = Portal::start().await;
    portal.enqueue(V1, "crm.deal.get", Reply::ok(json!({"ID": "1", "TITLE": "Сделка"})))?;

    let client = portal.client(V1)?;
    let deal: Value = client.call_json("crm.deal.get", &json!({"id": 1})).await?;

    assert_eq!(deal["TITLE"], "Сделка");
    assert_eq!(portal.calls_to(V1, "crm.deal.get")[0].params["id"], 1);
    portal.verify()?;
    Ok(())
}
```

Запустите тест командой `cargo test`. Функция `verify` вернет ошибку, если код вызвал метод без заданного ответа или использовал не все ответы.

## Передайте описание SDK AI-агенту

Если код пишет AI-агент, дайте ему ссылку на файл [llms.txt](https://github.com/bitrix24/b24rustsdk/blob/main/llms.txt) из репозитория SDK. В файле собраны ссылки на описания функций, типов и ограничений. Имена и параметры методов агент найдет через [MCP-сервер документации](../../ai-tools/mcp.md).

## Что делать дальше

После первого запроса и настройки авторизации переходите к своей задаче:

- выберите метод в [справочнике REST API](../../api-reference/index.md) и запустите пример со вкладки `Rust`
- найдите готовый сценарий в разделе [Туториалы](../../tutorials/index.md)
- прочитайте [рекомендации по производительности](../../settings/performance/index.md), если приложение часто вызывает методы или выгружает большие списки
