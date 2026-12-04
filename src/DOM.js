/*
  В функцию appendToBody передаются 3 параметра:
  tag - имя тега, content - содержимое тега и count - количество вставок.
*/
export function appendToBody(tag, content, count) {
    // Создаем тег count раз
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

/*
  Создайте дерево вложенных тегов DIV.
  Каждый узел дерева должен содержать childrenCount узлов.
  Глубина дерева задается параметром level.
*/
export function generateTree(childrenCount, level) {
    // Вспомогательная рекурсивная функция для создания уровней
    function createLevel(currentLevel) {
        const div = document.createElement('div');
        // Добавляем класс вида item_n, где n - текущий уровень
        div.className = `item_${currentLevel}`;

        // Если мы не достигли максимальной глубины, создаем детей
        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                div.appendChild(createLevel(currentLevel + 1));
            }
        }
        return div;
    }

    // Начинаем с первого уровня
    return createLevel(1);
}

/*
  Создайте дерево с вложенностью 3 и числом элементов в каждом узле 2.
  Далее замените все узлы второго уровня (т.е. имеющие класс item_2) на теги SECTION.
*/
export function replaceNodes() {
    // 1. Создаем дерево: 2 ребенка на узел, глубина 3
    const tree = generateTree(2, 3);

    // 2. Находим все элементы с классом item_2
    const nodesToReplace = tree.querySelectorAll('.item_2');

    // 3. Проходимся по каждому найденному узлу и заменяем его на SECTION
    nodesToReplace.forEach((node) => {
        // Создаем новый элемент section
        const section = document.createElement('section');
        // Копируем ему класс от старого узла (item_2)
        section.className = node.className;

        // Переносим всех детей из старого div в новый section
        while (node.firstChild) {
            section.appendChild(node.firstChild);
        }

        // Заменяем старый узел на новый
        node.parentNode.replaceChild(section, node);
    });

    // Возвращаем измененное дерево
    return tree;
}
