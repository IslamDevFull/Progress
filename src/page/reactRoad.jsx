function RactRoad() {
    return (
        <>
            <div>
                <h2>Уровень 1 — База</h2>
                <ul>
                    <li><span className="bgColor">Установка (Vite)</span></li>
                    <li><span className="bgColor">JSX (HTML внутри JS)</span></li>
                    <li><span className="bgColor">Компоненты</span></li>
                    <li><span className="bgColor">Props</span></li>
                    <li><span className="bgColor">События</span></li>
                    <li><span className="bgColor">Состояние (useState)</span></li>
                    <li><span className="bgColor">Условный рендеринг</span></li>
                    <li><span className="bgColor">Списки (map)</span></li>
                </ul>
            </div>
            <div>
                <h2>Уровень 2 — Средний</h2>
                <ul>
                    <li>Формы</li>
                    <li><span className="bgColor">useEffect (жизненный цикл)</span>
                    </li>
                    <li>Работа с API</li>
                    <li><span className="bgColor">Загрузка данных и состояния Loading/Error</span><i
                        className="userIslamIcons fa-solid"></i></li>
                    <li>Подъём состояния (lifting state)</li>
                </ul>
            </div>
            <div>
                <h2>Уровень 3 — Продвинутый</h2>
                <ul>
                    <li><span className="bgColor">React Router (страницы)</span></li>
                    <li> <span className="bgColor">Context API</span></li>
                    <li>useRef</li>
                    <li>useReducer</li>
                    <li>Кастомные хуки</li>
                    <li>LocalStorage</li>
                </ul>
            </div>
            <div>
                <h2>Проекты</h2>
                <ul>
                    <li title="
Функции:
1) Тёмная тема
2) Светлая тема
Навык
1) СобытияУсловный рендеринг
2) Состояние (useState)
"><span className="bgColor">Переключатель темы</span></li>
                    <li title="
Функции:
1) Увеличить
2) Уменьшить
3) Сбросить
Навык:
1) Состояние (useState)
2) События
"><span className="bgColor">Счётчик</span></li>
                    <li title="
Навык
1) Компоненты
2) Props
3) map
"><span className="bgColor">Карточки товаров</span></li>
                </ul>
            </div>
            <div>
                <h2>Проекты</h2>
                <ul>
                    <li title="
Функции:
1) Добавить
2) Удалить
3) Отметить выполненным
Навык:
1) Состояние (useState)
2) Формы
"><span className="bgColor">Список задач (Todo)</span></li>
                    <li title="
API:
1) JSONPlaceholder
Функции:
2) Загрузка пользователей
3) Поиск по имени
Навык:
1) API
2) useEffect
3) Формы
">Поиск пользователей</li>
                    <li title="
API:
1) API погоды
Функции:
2) Ввод города
3) Получение погоды
Навык:
1) API
2) useEffect
3) Формы                
">Погода</li>
                </ul>
            </div>
            <div>
                <h2>Проекты</h2>
                <ul>
                    <li title="
Функции:
1) Каталог товаров
2) Страница товара
3) Корзина
Навык:
1) Router
2) Context API
">Mini интернет-магазин</li>
                    <li title="
Функции:
1) Создать заметку
2) Удалить
3) Сохранять в LocalStorage
Навык:
1) LocalStorage
2) Кастомные хуки
">Система заметок</li>
                    <li title="
Функции:
1) Доходы
2) Расходы
3) Баланс
Навык:
1) useReducer
2) Context API
">Менеджер расходов</li>
                </ul>
            </div>
            <div>
                <h2>Уровень 4 — Профи</h2>
                <ul>
                    <li>Оптимизация (memo, useMemo, useCallback)</li>
                    <li>Архитектура проекта</li>
                    <li>React DevTools</li>
                    <li>Обработка ошибок (Error Boundaries)</li>
                    <li>React Query / TanStack Query</li>
                    <li>Авторизация (JWT)</li>
                    <li>Защищённые маршруты (Protected Routes)</li>
                </ul>
            </div>
            <div>
                <h2>Проекты</h2>
                <ul>
                    <li title="
Функции:
1) Авторизация
2) Таблицы
3) CRUD операции
Навык:
1) JWT
2) Router
3) API
">Админ-панель</li>
                    <li title="
Функции:
1) Клиенты
2) Поиск
3) Добавление
4) Редактирование
Навык:
1) Архитектуру проекта
">CRM для клиентов</li>
                    <li title="
Функции:
1) Посты
2) Лайки
3) Комментарии
Навык:
1) React Query
2) Оптимизацию
">Мини-соцсеть</li>
                    <li title="
Функции:
1) Регистрация
2) Вход
3) JWT
4) Каталог товаров
5) Корзина
6) Избранное
7) Поиск
8) Фильтры
9) Профиль пользователя
10) Админ-панель
Навык:
1) React Query
2) Оптимизацию
">Полноценный интернет-магазин</li>
                </ul>
            </div>
            <footer>
                <ul>
                    <li>e-commerce.</li>
                    <li>Redux</li>
                    <li>Zustand</li>
                    <h2>Проекты</h2>
                </ul>
                <ul>
                    <li>CRM</li>
                    <li>Dashboard</li>
                    <li>Admin panel</li>
                    <li>SaaS проекты</li>
                </ul>
            </footer>
        </>
    )
}

export default RactRoad