## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Запуск проекта

```bash
npm run dev
```

## Доступные команды

| Команда | Назначение |
|---|---|
| `npm run dev` | Запуск локального сервера |
| `npm run build` | Сборка проекта |
| `npm run preview` | Просмотр production-сборки |
| `npm run lint` | Проверка кода ESLint |
| `npm run lint:fix` | Автоматическое исправление ESLint |
| `npm run format` | Форматирование Prettier |
| `npm run format:check` | Проверка форматирования |

## Технологии

- React
- TypeScript
- Vite
- MobX
- mobx-react-lite
- SCSS
- ESLint
- Prettier
- simple-import-sort

## Структура проекта

```text
src/
├── App/
├── Widgets/
├── Shared/
├── Features/
├── Entities/
├── Pages/
└── main.tsx
```

## Алиасы

Для импортов используется алиас `@`, указывающий на директорию `src`.

Пример:

```tsx
import { Button } from '@/Shared/ui/Button';
```

## Форматирование

Форматирование и исправление автоматически исправляемых ошибок выполняются при сохранении файлов в WebStorm.

Ручной запуск:

```bash
npm run lint:fix
npm run format
```