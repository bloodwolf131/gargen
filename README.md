# Gardenia — интернет-магазин садовых принадлежностей

Frontend на React + Vite. Используются Redux Toolkit, React Router DOM и React Hook Form. Backend из задания подключается отдельно и не изменяется.

## Запуск

1. Установите Node.js 18 или новее.
2. В терминале откройте папку `garden-store-frontend`.
3. Выполните `npm install`.
4. Создайте `.env` по примеру `.env.example`. Укажите `VITE_API_URL` — адрес запущенного backend (backend из репозитория запускается на порту 3333; если порт изменится, измените значение).
5. Запустите `npm run dev` и откройте адрес из терминала (по умолчанию http://localhost:5173).

Backend из задания: https://github.com/Ray3en/telran-backend . В его README описаны GET `/categories/all`, `/categories/:id`, `/products/all`, `/products/:id` и POST `/sale/send`, `/order/send`. Сначала запустите backend командами `npm i` и `npm run dev` в его папке.

## Структура

- `src/api` — HTTP-клиент и адаптация ответов API.
- `src/app` — маршрутизация и корневой компонент.
- `src/components` — переиспользуемые компоненты, каждый в отдельной папке с `index.jsx` и CSS-модулем.
- `src/pages` — страницы приложения.
- `src/store` — Redux Toolkit slices и store.
- `src/assets` — локальные ресурсы.

## Возможности

Каталог и категории, поиск и сортировка, карточка товара, корзина с сохранением в localStorage, форма оформления заказа, форма подписки на скидку, адаптивная верстка, обработка пустых состояний и 404. Если API недоступен, для демонстрации интерфейса используются локальные демонстрационные карточки; оформление заказа при этом не имитируется — пользователь получает сообщение об ошибке соединения.

## Важно о backend

По исходникам backend подтверждено: сервер запускается на порту 3333; товары содержат `title`, `price`, `discont_price`, `description`, `image`, категории — `title` и `image`. Клиент учитывает эти поля, а также ответ `/categories/:id` в формате `{ category, data }`. POST-маршруты отвечают `{ status: "OK", message: "request processed" }`, но сами поля заказа сервером не сохраняются и не проверяются. Клиент отправляет форму заказа в виде `{ customer: { name, phone, email, address }, items: [{ productId, quantity }], total }`. При необходимости поле запроса следует сверить с реализацией backend, не изменяя сам backend.
