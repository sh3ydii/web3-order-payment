# 🚀 Быстрый старт

## Установка и запуск за 5 минут

### 1. Клонирование и установка зависимостей
```bash
git clone <your-repo-url>
cd nest-app
npm install
```

### 2. Настройка базы данных
```bash
# Создайте базу данных PostgreSQL
createdb usdt_payment_system

# Настройте переменные окружения
cp env.example .env
# Отредактируйте .env файл

# Примените миграции
npx prisma generate
npx prisma db push
```

### 3. Запуск проекта
```bash
npm run start:dev
```

### 4. Тестирование API
```bash
# Создание заказа
curl -X POST http://localhost:3000/payment/create-order \
  -H "Content-Type: application/json" \
  -d '{"amount": 100}'
```

## Минимальная конфигурация .env

```env
DATABASE_URL="postgresql://username:password@localhost:5432/usdt_payment_system"
TRON_API_KEY="your_tron_api_key"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your_email@gmail.com"
SMTP_PASS="your_app_password"
ADMIN_EMAIL="admin@example.com"
```

## Что происходит после запуска

1. ✅ Система генерирует TRON адреса для платежей
2. ✅ Каждую минуту проверяет транзакции
3. ✅ Отправляет email уведомления
4. ✅ Автоматически обновляет статусы заказов

## Полезные команды

```bash
# Просмотр логов
npm run start:dev

# Сборка для продакшена
npm run build

# Запуск тестов
npm run test

# Просмотр схемы базы данных
npx prisma studio
``` 