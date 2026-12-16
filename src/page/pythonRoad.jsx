import { useState } from "react"
function PythonRoad() {
    const [tioria, setTioria] = useState([
        {
            id: 1,
            qadam1: 'Введение и Подключени',
            foiz: 100
        },
        {
            id: 2,
            qadam1: 'Ввод и вывод данных',
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'print()',
                    foiz: 100
                },
                {
                    id: 2,
                    qadamcha: 'input()',
                    foiz: 100
                },
            ],
            foiz: 100
        },
        {
            id: 3,
            qadam1: 'Переменные',
            foiz: 100
        },
        {
            id: 4,
            qadam1: 'Типы данных',
            foiz: 100,
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'int',
                    foiz: 100
                },
                {
                    id: 2,
                    qadamcha: 'float',
                    foiz: 50
                },
                {
                    id: 3,
                    qadamcha: 'str',
                    foiz: 50
                },
                {
                    id: 4,
                    qadamcha: 'bool',
                    foiz: 50
                },
            ]
        },
        {
            id: 5,
            qadam1: 'Операторы',
            foiz: 100,
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'Арифметические',
                    foiz: 100
                },
                {
                    id: 2,
                    qadamcha: 'Присвоение',
                    foiz: 100
                },
                {
                    id: 3,
                    qadamcha: 'Сравнения',
                    foiz: 100
                },
                {
                    id: 4,
                    qadamcha: 'Логические',
                    foiz: 100
                },
            ]
        },
        {
            id: 6,
            qadam1: 'Условия',
            foiz: 100,
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'if',
                    foiz: 100
                },
                {
                    id: 2,
                    qadamcha: 'elif',
                    foiz: 100
                },
                {
                    id: 3,
                    qadamcha: 'else',
                    foiz: 100
                },
            ]
        },
        {
            id: 7,
            qadam1: 'Циклы',
            foiz: 100,
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'for',
                    foiz: 100
                },
                {
                    id: 2,
                    qadamcha: 'while',
                    foiz: 100
                },
            ]
        },
        {
            id: 8,
            qadam1: 'Функции',
            foiz: 100,
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'параметры',
                    foiz: 100
                },
                {
                    id: 2,
                    qadamcha: 'return',
                    foiz: 100
                },
            ]
        },

    ])
    const [struktura, setStruktura] = useState([
        {
            id: 1,
            qadam1: 'list',
            foiz: 40,
            qadam2: [
                {
                    id: 1,
                    qadamcha: 'Индексы',
                    foiz: 5
                },
                {
                    id: 2,
                    qadamcha: 'Slicing',
                    foiz: 5
                },
                {
                    id: 3,
                    qadamcha: 'методы списков',
                    foiz: 5
                }
            ],
        },
        {
            id: 2,
            qadam1: 'tuple',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'dict',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'set',
            foiz: 5,
        },

    ])
    const [vajno, setVajno] = useState([
        {
            id: 1,
            qadam1: 'Вложенные циклы',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'Методы работа со строками',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'Цикл по словарям',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'List Comprehension',
            foiz: 5,
        },
        {
            id: 5,
            qadam1: 'Распаковка',
            foiz: 5,
        },


    ])
    const [proyekt, setProyekt] = useState([
        {
            id: 1,
            qadam1: 'Калькулятор ⭐',
            foiz: 100,
        },
        {
            id: 2,
            qadam1: 'Викторина ⭐',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'Конвертер валют без API ⭐⭐',
            foiz: 100,
        },
        {
            id: 4,
            qadam1: 'ToDo List (консольный) ⭐⭐⭐',
            foiz: 10,
        },
    ])
    const [fayl, setFayl] = useState([
        {
            id: 1,
            qadam1: 'open()',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'read()',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'write()',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'with open()',
            foiz: 5,
        },
    ])
    const [oshibki, setOshibki] = useState([
        {
            id: 1,
            qadam1: 'try',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'except',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'finally',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'raise',
            foiz: 5,
        },
    ])
    const [modul, setModul] = useState([
        {
            id: 1,
            qadam1: 'import',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'import ... from ...',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'создание своих модулей',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'создание своих пакетов',
            foiz: 5,
        },
    ])
    const [paket, setPaket] = useState([
        {
            id: 1,
            qadam1: 'pip',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'venv',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'requirements.txt',
            foiz: 5,
        },
    ])
    const [danie, setDanie] = useState([
        {
            id: 1,
            qadam1: 'JSON',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'CSV',
            foiz: 5,
        },
    ])
    const [oop, setOop] = useState([
        {
            id: 1,
            qadam1: 'class',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'object',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'attributes',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'methods',
            foiz: 5,
        },
        {
            id: 5,
            qadam1: 'constructor (__init__)',
            foiz: 5,
        },
        {
            id: 6,
            qadam1: 'inheritance',
            foiz: 5,
        },
        {
            id: 7,
            qadam1: 'encapsulation',
            foiz: 5,
        },
        {
            id: 8,
            qadam1: 'polymorphism',
            foiz: 5,
        },
    ])
    const [test, setTest] = useState([
        {
            id: 1,
            qadam1: 'pytest',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'unit tests',
            foiz: 5,
        },
    ])
    const [arxitectura, setArxitectura] = useState([
        {
            id: 1,
            qadam1: 'разделение ответственности',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'слои приложения',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'clean architecture',
            foiz: 5,
        },
    ])
    const [proyekti, setProyekti] = useState([
        {
            id: 1,
            qadam1: 'Камень-ножницы-бумага ⭐⭐',
            foiz: 5,
        },
        {
            id: 2,
            qadam1: 'Генератор паролей ⭐⭐',
            foiz: 5,
        },
        {
            id: 3,
            qadam1: 'Менеджер заметок ⭐⭐',
            foiz: 5,
        },
        {
            id: 4,
            qadam1: 'Учёт товаров ⭐⭐⭐',
            foiz: 5,
        },
        {
            id: 5,
            qadam1: 'Система пользователей ⭐⭐⭐⭐',
            foiz: 5,
        },
        {
            id: 6,
            qadam1: 'Банковская система ⭐⭐⭐⭐⭐',
            foiz: 5,
        },
        {
            id: 7,
            qadam1: 'Telegram CLI бот ⭐⭐⭐⭐⭐',
            foiz: 5,
        },
    ])
    return (
        <>
            <div>
                <h1 title="Научиться думать как программист.">ЭТАП 1</h1>
                <h2>Основа Python</h2>
                <h3>Теория общего программирования</h3>
                <ol>
                    {
                        tioria.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                    <ul>
                                        {
                                            e.qadam2?.map((t) => {
                                                return <li key={t.id}><span className="box"><span>{t.qadamcha}</span><span className="progressNum">{t.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(t.foiz > 50) ? { backgroundColor: 'green', width: `${t.foiz}%` } : (t.foiz > 30 && t.foiz <= 50) ? { backgroundColor: 'yellow', width: `${t.foiz}%` } : { backgroundColor: 'red', width: `${t.foiz}%` }}></span></span></span></li>
                                            })
                                        }
                                    </ul>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Структуры данных</h3>
                <ol>
                    {
                        struktura.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                    <ul>
                                        {
                                            e.qadam2?.map((t) => {
                                                return <li key={t.id}>
                                                    <span className="box"><span>{t.qadamcha}</span><span className="progressNum">{t.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(t.foiz > 50) ? { backgroundColor: 'green', width: `${t.foiz}%` } : (t.foiz > 30 && t.foiz <= 50) ? { backgroundColor: 'yellow', width: `${t.foiz}%` } : { backgroundColor: 'red', width: `${t.foiz}%` }}></span></span></span>
                                                </li>
                                            })
                                        }
                                    </ul>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Очень важные темы</h3>
                <ol>
                    {
                        vajno.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Проекты этого этапа</h3>
                <ol>
                    {
                        proyekt.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
            </div>
            <div>
                <h1 title="Очень важный этап.">ЭТАП 2</h1>
                <h2>Настоящий Python</h2>
                <h3>Файлы</h3>
                <ol>
                    {
                        fayl.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Обработка ошибок</h3>
                <ol>
                    {
                        oshibki.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Модули и пакеты</h3>
                <ol>
                    {
                        modul.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Работа с пакетами</h3>
                <ol>
                    {
                        paket.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Работа с данными</h3>
                <ol>
                    {
                        danie.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>OOP — ООП</h3>
                <ol>
                    {
                        oop.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Тестирование</h3>
                <ol>
                    {
                        test.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Архитектуру</h3>
                <ol>
                    {
                        arxitectura.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
                <h3>Проекты этого этапа</h3>
                <ol>
                    {
                        proyekti.map((e) => {
                            return (
                                <li key={e.id}>
                                    <span className="box"><span>{e.qadam1}</span><span className="progressNum">{e.foiz}%</span> <span className="progressFon"><span className="progressFoiz" style={(e.foiz > 50) ? { backgroundColor: 'green', width: `${e.foiz}%` } : (e.foiz > 30 && e.foiz <= 50) ? { backgroundColor: 'yellow', width: `${e.foiz}%` } : { backgroundColor: 'red', width: `${e.foiz}%` }}></span></span></span>
                                </li>
                            )
                        })
                    }
                </ol>
            </div>
            
            
        <div>
            <h1 title="Большинство пропускают это.
            Из-за этого остаются слабыми.
            Нужно:
            научиться решать задачи;
            понимать эффективность кода.">ЭТАП 3</h1>
            <h2>Алгоритмы и мышление</h2>
            <h3>Асинхронность</h3>
            <ol>
                <li><span>async</span><i></i></li>
                <li><span>await</span><i></i></li>
            </ol>
            <h3>Алгоритмы</h3>
            <ol>
                <li><span>sorting</span><i></i></li>
                <li><span>searching</span><i></i></li>
                <li><span>recursion</span><i></i></li>
            </ol>
            <h3>Структуры данных</h3>
            <ol>
                <li><span>stack</span><i></i></li>
                <li><span>queue</span><i></i></li>
                <li><span>linked list</span><i></i></li>
                <li><span>hash table</span><i></i></li>
                <li><span>Big O</span><i></i></li>
            </ol>
            <h3>Где решать задачи</h3>
            <ol>
                <li><span>LeetCode</span><i></i></li>
                <li><span>Codewars</span><i></i></li>
                <li><span>HackerRank</span><i></i></li>
            </ol>

        </div>
        <div>
            <h1>ЭТАП 4</h1>
            <h3>Вариант 1 — Backend Developer</h3>
            <ol>
                <li><span>сайты,</span><i></i></li>
                <li><span>API,</span><i></i></li>
                <li><span>фриланс,</span><i></i></li>
                <li><span>серверы.</span><i></i></li>
            </ol>
            <h3>Frameworks</h3>
            <ol>
                <li><span>FastAPI</span><i></i></li>
                <li><span>Django</span><i></i></li>
                <li><span>Flask</span><i></i></li>
            </ol>
            <h3>Базы данных</h3>
            <ol>
                <li><span>PostgreSQL</span><i></i></li>
                <li><span>SQLite</span><i></i></li>
                <li><span>Redis</span><i></i></li>
            </ol>
            <h3>API</h3>
            <ol>
                <li><span>REST API</span><i></i></li>
                <li><span>JWT</span><i></i></li>
                <li><span>Authentication</span><i></i></li>
            </ol>
            <h3>Проекты</h3>
            <ol>
                <li><span>Интернет-магазин API</span><i></i></li>
                <li><span>Telegram backend</span><i></i></li>
                <li><span>Auth system</span><i></i></li>
                <li><span>Blog platform</span><i></i></li>
                <li><span>Chat system</span><i></i></li>
            </ol>

        </div>
        <div>
            <h1>ЭТАП 4</h1>
            <h3>Вариант 2 — AI / Machine Learning</h3>
            <ol>
                <li><span>AI,</span><i></i></li>
                <li><span>нейросети,</span><i></i></li>
                <li><span>LLM,</span><i></i></li>
                <li><span>Transformers.</span><i></i></li>
            </ol>
            <h3>Математика</h3>
            <ol>
                <li><span>линейная алгебра</span><i></i></li>
                <li><span>статистика</span><i></i></li>
                <li><span>вероятность</span><i></i></li>
            </ol>
            <h3>Библиотеки</h3>
            <ol>
                <li><span>NumPy</span><i></i></li>
                <li><span>Pandas</span><i></i></li>
                <li><span>Matplotlib</span><i></i></li>
            </ol>
            <h3>ML</h3>
            <ol>
                <li><span>Scikit-learn</span><i></i></li>
            </ol>
            <h3>Deep Learning</h3>
            <ol>
                <li><span>PyTorch</span><i></i></li>
                <li><span>TensorFlow</span><i></i></li>
            </ol>
            <h3>Transformers</h3>
            <ol>
                <li><span>Transformers</span><i></i></li>
            </ol>
            <h3>Проекты</h3>
            <ol>
                <li><span>AI чат-бот</span><i></i></li>
                <li><span>Анализ текста</span><i></i></li>
                <li><span>Распознавание изображений</span><i></i></li>
                <li><span>Голосовой AI</span><i></i></li>
                <li><span>Telegram AI assistant</span><i></i></li>
            </ol>
        </div>
        <div>
            <h1>ЭТАП 4</h1>
            <h3>Вариант 3 — Automation / Ethical Hacking</h3>
            <ol>
                <li><span>Selenium</span><i></i></li>
                <li><span>Playwright</span><i></i></li>
                <li><span>requests</span><i></i></li>
            </ol>
            <h3>Парсинг</h3>
            <ol>
                <li><span>BeautifulSoup</span><i></i></li>
            </ol>
            <h3>Сети</h3>
            <ol>
                <li><span>sockets</span><i></i></li>
                <li><span>TCP/IP</span><i></i></li>
            </ol>
            <h3>Безопасность</h3>
            <ol>
                <li><span>hashing</span><i></i></li>
                <li><span>encryption</span><i></i></li>
                <li><span>Linux</span><i></i></li>
            </ol>
            <h3>Инструменты</h3>
            <ol>
                <li><span>Scapy</span><i></i></li>
                <li><span>Nmap</span><i></i></li>
                <li><span>Wireshark</span><i></i></li>
            </ol>
            <h3>Проекты</h3>
            <ol>
                <li><span>Web scraper</span><i></i></li>
                <li><span>Auto bot</span><i></i></li>
                <li><span>Network scanner</span><i></i></li>
                <li><span>Password audit tool</span><i></i></li>
                <li><span>Monitoring system</span><i></i></li>
            </ol>

        </div>
        </>
    )
}

export default PythonRoad