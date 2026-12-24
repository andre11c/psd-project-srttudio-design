# Project Studio Design

**Пространство дизайна, технологий и идей.**

Самостоятельный сайт проекта: Experimental Digital Architecture. Статическая сборка, собственные геометрические иллюстрации, интерактивная 3D-сцена и редакционные разделы. Без обязательного backend и без платных API.

## Стек

- React 19 + TypeScript + Vite
- React Router (`BrowserRouter`; старые hash-адреса `#/…` перенаправляются на обычный путь)
- Three.js + React Three Fiber
- GSAP, Lenis
- CSS (глобальная система + композиция страниц)
- Шрифты Geist, Inter, Manrope, Geist Mono — внутри сборки

## Локальный запуск

```bash
npm install
npm run dev
```

Сборка и проверка production-превью:

```bash
npm run build
npm run preview
```

После `preview` сайт доступен как статическое приложение. Внутренние маршруты человекочитаемые (`/projects`, `/journal/opening-note`). Прямое открытие и обновление страницы на хостинге требуют SPA-fallback.

## Структура

```
src/
  components/   бренд, навигация, курсор, сетка, 3D-сцена, медиа, SEO
  data/         проекты, визуальный ряд, research, journal, media, about
  pages/        Index, Projects, Visual, Research, Journal, About
  styles/       токены, глобальные стили, страницы
  lib/          маршруты, устройство, геометрия знака, метаданные
```

Каталог внешних публикаций: `src/data/media.ts`. Новые записи добавляются туда, интерфейс MediaDesk менять не нужно.

## Публикация на Cloudflare Pages

Не деплойте, пока сборка не проверена локально.

1. Соберите проект: `npm run build`. Каталог результата — `dist`.
2. В Cloudflare Dashboard: **Workers & Pages → Create → Pages → Connect to Git** (или Direct Upload папки `dist`).
3. Параметры сборки:

   | Поле | Значение |
   | --- | --- |
   | Framework preset | Vite |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/` (корень репозитория) |

4. Переменные окружения (Production):

   - `VITE_SITE_URL` — публичный адрес без завершающего слэша, например `https://example.pages.dev`. Нужен для canonical, Open Graph и `sitemap.xml`.
   - `VITE_BASE` не задавайте, если сайт на корневом домене. Для подпути задайте `/подпуть/`.

5. Файл `public/_redirects` копируется в `dist` и отвечает за клиентскую маршрутизацию:

   ```
   /*    /index.html   200
   ```

6. После первого деплоя проверьте прямое открытие `/about`, `/projects/mark-system` и обновление этих страниц. Если открывается 404, убедитесь, что в проекте Pages используется `_redirects`, а не отдельный Worker.

Wrangler, Workers, D1 и R2 для этого сайта не нужны.

## Публикация на GitHub Pages

1. Создайте репозиторий и запушьте ветку `main`.
2. В GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Workflow `.github/workflows/pages.yml` собирает проект и публикует `dist` после каждого push в `main`.

Базовый путь задаётся автоматически:

- для `owner.github.io` — `/`
- для остальных репозиториев — `/<repo-name>/`

Локально `VITE_BASE` можно задать вручную:

```bash
# Windows PowerShell
$env:VITE_BASE="/your-repo-name/"; npm run build
```

## Принципы

- Все разделы заполнены, ссылки рабочие.
- Three.js подключается лениво и только на главной сцене.
- `prefers-reduced-motion`, слабые устройства и сенсорные экраны учитываются: кастомный курсор отключается, 3D упрощается или заменяется знаком.
- Контент не имитирует агентство: нет выдуманной команды, клиентов и отзывов.
- Статусы работ честные: концепция, эксперимент, в разработке, завершённая работа.
