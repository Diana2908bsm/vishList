# Wishlist API — Документация

Базовый URL: `https://mdanya.ru`

Все ответы возвращаются в формате JSON.

---

## Модель данных

### Item

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | string | MongoDB ObjectId |
| `name` | string | Название товара (обязательное) |
| `url` | string | Ссылка на товар (обязательное) |
| `type` | string | Принадлежность: `diana`, `danya`, `shared` |
| `is_reserved` | bool | Забронирован ли товар |
| `reserved_at` | datetime \| null | Время бронирования |
| `image_url` | string \| null | Локальный URL картинки |
| `created_at` | datetime | Дата создания |
| `updated_at` | datetime | Дата последнего обновления |

### Типы (`type`)

| Значение | Описание |
|----------|----------|
| `diana` | Подарок для Дианы |
| `danya` | Подарок для Дани |
| `shared` | Общий подарок |

### Пример документа

```json
{
  "id": "6b1497a60c0cdb3112070e64",
  "name": "iPhone 16 Pro",
  "url": "https://www.wildberries.ru/catalog/123456",
  "type": "diana",
  "is_reserved": false,
  "reserved_at": null,
  "image_url": "/api/images/1701849600000.jpg",
  "created_at": "2026-12-06T18:00:00Z",
  "updated_at": "2026-12-06T18:05:00Z"
}
```

---

## Endpoints

### Health Check

Проверка работоспособности API.

```
GET /health
```

**Ответ 200**

```json
{ "status": "ok" }
```

---

### Получить список товаров

```
GET /api/items
```

**Query params:**

| Параметр | Тип | Описание |
|----------|-----|----------|
| `type` | string | Фильтр по принадлежности: `diana`, `danya`, `shared` |

**Примеры:**

```bash
# Все товары
curl https://mdanya.ru/api/items

# Только для Дианы
curl "https://mdanya.ru/api/items?type=diana"
```

**Ответ 200** — массив товаров:

```json
[
  {
    "id": "6b1497a60c0cdb3112070e64",
    "name": "iPhone 16 Pro",
    "url": "https://www.wildberries.ru/catalog/123456",
    "type": "diana",
    "is_reserved": false,
    "reserved_at": null,
    "image_url": null,
    "created_at": "2026-12-06T18:00:00Z",
    "updated_at": "2026-12-06T18:00:00Z"
  }
]
```

---

### Получить один товар

```
GET /api/items/{id}
```

**Ответ 200** — объект товара.

**Ответ 404** — товар не найден:

```json
{ "error": "Item not found" }
```

---

### Создать один товар

```
POST /api/items
Content-Type: application/json
```

**Тело запроса:**

```json
{
  "name": "iPhone 16 Pro",
  "url": "https://www.wildberries.ru/catalog/123456",
  "type": "diana",
  "image_url": "https://cdn.wb.ru/images/iphone.jpg"
}
```

| Поле | Обязательное | Тип | Описание |
|------|-------------|-----|----------|
| `name` | да | string | Название товара |
| `url` | да | string | Ссылка на товар |
| `type` | да | string | `diana`, `danya` или `shared` |
| `image_url` | нет | string | URL картинки — бэк скачает и сохранит |

**Ответ 201** — созданный товар:

```json
{
  "id": "6b1497a60c0cdb3112070e64",
  "name": "iPhone 16 Pro",
  "url": "https://www.wildberries.ru/catalog/123456",
  "type": "diana",
  "is_reserved": false,
  "created_at": "2026-12-06T18:00:00Z",
  "updated_at": "2026-12-06T18:00:00Z"
}
```

---

### Создать пачку товаров

```
POST /api/items/bulk
Content-Type: application/json
```

**Тело запроса:**

```json
{
  "items": [
    {
      "name": "Наушники Sony",
      "url": "https://www.wildberries.ru/catalog/111",
      "type": "danya"
    },
    {
      "name": "Колонка JBL",
      "url": "https://www.ozon.ru/item/222",
      "type": "shared"
    }
  ]
}
```

**Ответ 201** — массив созданных товаров.

---

### Обновить товар

```
PATCH /api/items/{id}
Content-Type: application/json
```

**Тело запроса** — только нужные поля:

```json
{
  "name": "iPhone 16 Pro Max",
  "type": "shared"
}
```

| Поле | Тип | Описание |
|------|-----|----------|
| `name` | string | Новое название |
| `url` | string | Новая ссылка |
| `type` | string | Новый тип |
| `image_url` | string | Новый URL картинки |

**Ответ 200** — обновлённый товар.

---

### Удалить товар

```
DELETE /api/items/{id}
```

**Ответ 204** — успешно удалён.

**Ответ 404** — товар не найден.

---

### Забронировать / Разбронировать

```
POST /api/items/{id}/reserve
```

Переключает состояние `is_reserved`. Если товар забронирован — разбронирует. Если не забронирован — забронирует.

**Ответ 200** — обновлённый товар:

```json
{
  "id": "6b1497a60c0cdb3112070e64",
  "name": "iPhone 16 Pro",
  "type": "diana",
  "is_reserved": true,
  "reserved_at": "2026-12-06T18:10:00Z",
  "created_at": "2026-12-06T18:00:00Z",
  "updated_at": "2026-12-06T18:10:00Z"
}
```

---

### Получить картинку

```
GET /api/images/{filename}
```

Бэк скачивает картинки из URL при создании/обновлении и отдаёт по этому эндпоинту. Фронт просто ставит:

```html
<img src="/api/images/1701849600000.jpg" />
```

Картинки кэшируются браузером на 30 дней.
