# 🚀 USDT TRC-20 Payment System

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
  <img src="https://img.shields.io/badge/TRON-TRC20-brightgreen" alt="TRON TRC-20" />
  <img src="https://img.shields.io/badge/USDT-Payment-blue" alt="USDT Payment" />
</p>

## 📋 Описание проекта

Система для принятия платежей в криптовалюте **USDT** в сети **TRON (TRC-20 токены)**. Проект разработан на базе фреймворка NestJS и предоставляет полный цикл обработки криптоплатежей от генерации адресов до подтверждения транзакций.

## 🎯 Цели проекта

- ✅ **Принятие USDT TRC-20 платежей** - Безопасное и надежное получение платежей в USDT
- ✅ **Автоматизация процессов** - Полная автоматизация обработки транзакций
- ✅ **Интеграция с API** - Подключение к существующим системам обмена
- ✅ **Мониторинг транзакций** - Отслеживание статуса платежей в реальном времени

## 🔧 Функциональные требования

### 3.1 Основной функционал

#### 💳 Генерация адресов кошельков
- **Создание уникальных TRON адресов** для каждого платежа
- **Привязка адреса к заказу/пользователю** с уникальными идентификаторами
- **Временное ограничение действия адреса (TTL)** для безопасности (15 минут)
- **Автоматическая ротация адресов** для предотвращения конфликтов

#### 📊 Мониторинг транзакций
- **Отслеживание входящих USDT TRC-20 транзакций** в реальном времени через API Trongrid
- **Проверка подтверждений в блокчейне** TRON
- **Валидация суммы платежа** с учетом комиссий сети
- **Детекция дублирующих транзакций** и защита от повторных платежей

#### ⚡ Обработка платежей
- **Автоматическое подтверждение** успешных платежей
- **Обновление статуса заказа** в системе
- **Email уведомления** о поступлении средств через Nodemailer
- **Логирование всех операций** для аудита

## 🛠 Технологический стек

- **Backend Framework**: NestJS (Node.js)
- **Database**: PostgreSQL с Prisma ORM
- **Blockchain**: TRON Network (TRC-20) с TronWeb
- **Email Service**: Nodemailer
- **Task Scheduling**: @nestjs/schedule
- **HTTP Client**: Axios для API запросов
- **Environment**: Docker (опционально)

## 📦 Установка и настройка

### Предварительные требования

- Node.js (версия 18+)
- PostgreSQL
- TRON Network API ключ
- SMTP настройки для email уведомлений

### Установка зависимостей

```bash
npm install
```

### Настройка переменных окружения

Скопируйте файл `env.example` в `.env` и настройте переменные:

```bash
cp env.example .env
```

Отредактируйте файл `.env`:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/usdt_payment_system"

# TRON Network
TRON_API_KEY="your_tron_api_key_here"
TRON_NETWORK="mainnet" # или "testnet"

# SMTP Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your_email@gmail.com"
SMTP_PASS="your_app_password"
SMTP_FROM="USDT Payment System <no-reply@myapp.com>"

# Application
APP_PORT=3000
NODE_ENV=development

# Admin email для уведомлений
ADMIN_EMAIL="admin@example.com"
```

### Настройка базы данных

```bash
# Генерация Prisma клиента
npx prisma generate

# Применение миграций
npx prisma migrate dev

# Синхронизация схемы (для разработки)
npx prisma db push
```

## 🚀 Запуск проекта

### Режим разработки

```bash
# Запуск в режиме разработки с hot reload
npm run start:dev
```

### Продакшн режим

```bash
# Сборка проекта
npm run build

# Запуск в продакшн режиме
npm run start:prod
```

### Тестирование

```bash
# Unit тесты
npm run test

# E2E тесты
npm run test:e2e

# Покрытие тестами
npm run test:cov
```

## 📚 API Endpoints

### Платежи

- `POST /payment/create-order` - Создание нового платежа
  ```json
  {
    "amount": 100
  }
  ```

### Структура ответа

```json
{
  "id": 1,
  "amount_usdt": 100,
  "status": "WAITING",
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z",
  "wallet": {
    "address": "TRxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "expired_at": "2024-01-01T00:15:00.000Z"
  }
}
```

## 🔄 Архитектура системы

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client App    │    │   Payment API   │    │   TRON Network  │
│                 │◄──►│   (NestJS)      │◄──►│   (TRC-20)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │   PostgreSQL    │
                       │   Database      │
                       └─────────────────┘
```

## 📊 База данных

### Схема базы данных

```sql
-- Заказы
CREATE TABLE "Order" (
  id SERIAL PRIMARY KEY,
  amount_usdt FLOAT NOT NULL,
  status StatusOrder NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  walletId INTEGER UNIQUE REFERENCES Wallet(id)
);

-- Кошельки
CREATE TABLE "wallets" (
  id SERIAL PRIMARY KEY,
  address VARCHAR UNIQUE NOT NULL,
  private_key VARCHAR NOT NULL,
  expired_at TIMESTAMP
);

-- Статусы заказов
CREATE TYPE StatusOrder AS ENUM ('WAITING', 'PAID', 'EXPIRED', 'CANCELLED');
```

## 🔐 Безопасность

- **HTTPS** для всех API запросов
- **Валидация входных данных** на уровне сервиса
- **Логирование** всех критических операций
- **TTL для адресов** (15 минут) для минимизации рисков
- **Безопасное хранение** приватных ключей в базе данных

## 📧 Email уведомления

Система автоматически отправляет уведомления на email через Nodemailer:

- **Подтверждение создания платежа** - с адресом кошелька и суммой
- **Уведомление о поступлении средств** - с подтверждением транзакции

### Настройка SMTP

Для Gmail используйте App Password:
1. Включите 2FA в Google аккаунте
2. Создайте App Password в настройках безопасности
3. Используйте App Password в `SMTP_PASS`

## ⚙️ Автоматические процессы

### Мониторинг транзакций

Система каждую минуту проверяет:
- Активные заказы (не истекшие)
- Транзакции на адресах кошельков
- Обновляет статусы заказов
- Отправляет уведомления о платежах

### Очистка истекших заказов

Автоматически отменяет заказы с истекшими адресами кошельков.

## 🐳 Docker развертывание

```bash
# Сборка образа
docker build -t usdt-payment-system .

# Запуск контейнера
docker run -p 3000:3000 --env-file .env usdt-payment-system
```

## 📊 Мониторинг и логирование

- **Console logging** для отслеживания операций
- **Email уведомления** о критических событиях
- **Автоматическое обновление** статусов заказов

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/amazing-feature`)
3. Commit изменения (`git commit -m 'Add amazing feature'`)
4. Push в branch (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект лицензирован под MIT License - см. файл [LICENSE](LICENSE) для деталей.

## 📞 Поддержка

- **Email**: support@example.com
- **Telegram**: @usdt_payment_support
- **Documentation**: [Wiki проекта](https://github.com/your-repo/wiki)

## 🔗 Полезные ссылки

- [NestJS Documentation](https://docs.nestjs.com/)
- [TRON Developer Hub](https://developers.tron.network/)
- [USDT TRC-20 Specification](https://tether.to/en/transparency/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Nodemailer Documentation](https://nodemailer.com/)

## 🚨 Важные замечания

1. **Тестовая сеть**: Для разработки используйте TRON Shasta testnet
2. **Безопасность**: Никогда не коммитьте `.env` файл в репозиторий
3. **Мониторинг**: Регулярно проверяйте логи и статусы заказов
4. **Резервное копирование**: Настройте регулярное резервное копирование базы данных

---

**⭐ Если проект вам понравился, поставьте звездочку!**
