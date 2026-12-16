function JavascriptRoad() {
    return (
        <div>
            <h1>ЭТАП 1</h1>
            <h2 className="sovet" title="Теория общего программирования.">Основа JavaScript</h2>
            <ol>
                <li><span>Введение и Подключени</span></li>
                <li><span>Ввод и вывод данных</span></li>
                <ul>
                    <li><span className="bgColor">alert()</span></li>
                    <li><span className="bgColor">confirm()</span></li>
                    <li className="sovet" title="консоль — это «глаза программиста»"><span className="bgColor">console.log()</span></li>
                    <li><span className="bgColor">prompt()</span></li>
                </ul>
                <li><span>Переменные</span></li>
                <ul>
                    <li><span className="bgColor">let</span></li>
                    <li><span className="bgColor">const</span></li>
                </ul>
                <li className="sovet" title="🎯 Цель урока:
            Понять, какие бывают типы данных;
            Научиться работать с числами и строками;
            Освоить базовые математические и текстовые операции;
            Научиться использовать prompt() и alert() для взаимодействия с пользователем.
            "><span>Типы данных</span></li>
                <ul>
                    <li><span className="bgColor">typeof()</span></li>
                    <li><span className="bgColor">number</span></li>
                    <li><span className="bgColor">string</span></li>
                    <li><span className="bgColor">boolean</span></li>
                    <li><span className="bgColor">null</span></li>
                    <li><span className="bgColor">undefined</span></li>
                </ul>
                <li><span>Операторы</span></li>
                <ul>
                    <li><span className="bgColor">Арифметические</span></li>
                    <li><span className="bgColor">Присвоение</span></li>
                    <li><span className="bgColor">Сравнения</span></li>
                    <li className="sovet" title="🎯 Цель урока:
                Понять, как объединять несколько условий;
                Научиться использовать && (и), || (или), ! (не);
                Научиться делать вложенные условия (if внутри if);
                Научиться писать более “умный” код, принимающий решения на основе нескольких факторов.
                "><span className="bgColor">Логические</span></li>
                </ul>
                <li className="sovet" title="🎯 Цель урока:
            Понять, как работает логика “если — то — иначе”;
            Научиться сравнивать значения;
            Создавать программы, которые реагируют на разные ситуации;
            Развить алгоритмическое мышление.

            Пример:
            Если на улице дождь — я беру зонт.
            Если нет — я не беру зонт.


            как программа принимает решения."><span>Условия</span></li>
                <ul>
                    <li><span className="bgColor">if</span></li>
                    <li><span className="bgColor">else if</span></li>
                    <li><span className="bgColor">else</span></li>
                    <li><span className="bgColor">switch/case</span></li>
                </ul>
                <li className="sovet" title="🎯 Цель урока:
            Понять, зачем нужны циклы;
            Освоить for и while;
            Научиться повторять действия без копирования кода;
            Научиться использовать счётчики и условия внутри цикла.
            "><span>Циклы</span></li>
                <ul>
                    <li><span className="bgColor">for</span></li>
                    <li><span className="bgColor">while</span></li>
                    <li><span className="bgColor">break</span></li>
                    <li><span className="bgColor">continue</span></li>
                </ul>
                <li className="sovet" title="🎯 Цель урока:
            Понять, зачем нужны функции;
            Научиться создавать и вызывать функции;
            Разобраться с параметрами и возвратом значений (return);
            Понять разницу между глобальными и локальными переменными.
            "><span>Функции</span></li>
                <ul>
                    <li><span className="bgColor">параметры</span></li>
                    <li><span className="bgColor">return</span></li>
                </ul>
                <li className="sovet" title="🎯 Цель урока:
            Понять, что такое DOM и как JavaScript “видит” HTML;
            Научиться искать элементы на странице (getElementById, querySelector);
            Научиться менять текст, стили и содержимое HTML;
            Понять, как реагировать на действия пользователя (нажатие кнопки).
            "><span>DOM</span></li>
                <ul>
                    <li><span className="bgColor">Работа с элементами.</span></li>
                    <li><span className="bgColor">Работа с атрибутами</span></li>
                    <li><span className="bgColor">События</span></li>
                    <li><span className="bgColor">ClassList</span></li>
                </ul>
                <li className="sovet" title="Цель урока:
            научатся:
            Понимать, что такое массив
            Создавать массивы
            Получать элементы по индексу
            Перебирать массив с помощью цикла
            Добавлять и удалять элементы

            Если переменная — это коробка, то 
            массив — это шкаф с ячейками"><span>Masiv</span></li>
                <ul>
                    <li><span className="bgColor">Методы массивов</span></li>
                </ul>
                <li><span className="bgColor">Object</span></li>
                <li><span>Встроенные методы</span></li>
                <ul>
                    <li><span>String</span></li>
                    <li><span>Number</span></li>
                    <li><span>Math</span></li>
                    <li><span>Data</span></li>
                </ul>
                <li><span className="bgColor">localStorage</span></li>
                <li><span className="bgColor">API</span></li>
            </ol>
        </div>
    )
}

export default JavascriptRoad