# CyberX — Конкурсы (сайт сезонных конкурсов клуба)

Сайт-витрина сезонных конкурсов клуба CyberX (Красный пр. 81): действующий сезон
«Киберзима», архив «Киберлистопад», живой призовой фонд, призы, победители.

## Где что лежит

- Ветка **`source`** этого репозитория — исходники (Vite + React + Tailwind).
- Ветка **`main`** — собранный сайт для GitHub Pages: https://sorokin1969s-hash.github.io/cyberx-contests/
- Сайт колеса/рейтинга (отдельный репозиторий): https://github.com/sorokin1969s-hash/cyberx-wheel
  (там только сборка; фикс шапки 08.12.2026 применён прямо в бандл `assets/index-FkR3mW7v.js`)

## Разработка

```bash
npm install
npm run dev        # локальный превью-сервер
npm run build      # сборка в app/dist
```

## Публикация обновлений

GitHub Pages отдаёт ветку `main` (корень репозитория). Сборка публикуется так:

```bash
npm run build
cd dist
git init -q && git checkout -q -b main   # при повторной публикации репозиторий уже есть — просто add/commit/push
git remote add origin https://github.com/sorokin1969s-hash/cyberx-contests.git
git add -A
git commit -m "deploy"
git push -f origin main
```

`dist` — отдельный git-репозиторий внутри проекта; `rm -rf dist` при пересборке
стирает его, поэтому при первой публикации после чистой сборки нужен `git init` заново.

## Живые данные

- Призовой фонд в шапке и плашка «Колесо фортуны» в разделе Киберзимы берут сумму
  бонусов из `https://sorokin1969s-hash.github.io/cyberx-wheel/data/db.json`
  (сумма спинов с `prizeKind === 'points'`), обновление каждые 20 секунд —
  см. `src/hooks/useWheelBonuses.ts`.
- База фонда: 40 000 ₽ призовые + 7 150 ₽ колесо 1 сезона (`FUND_BASE` в `src/sections/Hero.tsx`).
- Плашка Киберлистопада «7 150 бонусов» статична (`src/sections/PastSeason.tsx`).

## Требования заказчика

- Слово «турнир(ы)» на сайте не использовать.
- Сайт только про клуб «Красный проспект 81».
- Контакты: +7 993 955-18-92 (подвал), 8 (800) 444-13-02.
- Призы Киберзимы — заглушки, фото/названия добавят позже (`src/data/seasons.ts`).

## Деплой-заметки

- Header — `fixed` (не `sticky`): sticky дёргается под плавающей адресной строкой
  мобильных браузеров и в Telegram in-app browser (виден «просвет»).
- Роутер удалён намеренно: сайт живёт в подпути `/cyberx-contests/`, все пути
  к ассетам относительные (`assets/...`).
