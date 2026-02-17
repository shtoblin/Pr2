const expenseTracker = {
    expenses: [],
    nextId: 1,

    addExpense(title, amount, category) {
        if (!title || !category) {
            console.log('Ошибка: название и категория не могут быть пустыми');
            return;
        }
        if (amount < 0) {
            console.log('Ошибка: сумма не может быть отрицательной');
            return;
        }

        const expense = {
            id: this.nextId++,
            title,
            amount,
            category
        };
        this.expenses.push(expense);
        console.log(`Добавлено: ${title} (${amount} руб.)`);
    },

    printAllExpenses() {
        if (this.expenses.length === 0) {
            console.log('Список расходов пуст');
            return;
        }
        console.log('--- Все расходы ---');
        this.expenses.forEach(e => {
            console.log(`${e.id}: ${e.title} | ${e.amount} руб. | ${e.category}`);
        });
    },

    getTotalAmount() {
        const total = this.expenses.reduce((sum, e) => sum + e.amount, 0);
        console.log(`Общая сумма: ${total} руб.`);
        return total;
    },

    getExpensesByCategory(category) {
        const filtered = this.expenses.filter(e => e.category === category);
        if (filtered.length === 0) {
            console.log(`В категории "${category}" нет записей`);
            return [];
        }
        const total = filtered.reduce((sum, e) => sum + e.amount, 0);
        console.log(`--- Категория: ${category} ---`);
        filtered.forEach(e => console.log(`  ${e.title}: ${e.amount} руб.`));
        console.log(`Итого: ${total} руб.`);
        return filtered;
    },

    findExpenseByTitle(search) {
        const found = this.expenses.find(e =>
            e.title.toLowerCase().includes(search.toLowerCase())
        );
        if (found) {
            console.log('Найдено:', found);
        } else {
            console.log(`По запросу "${search}" ничего не найдено`);
        }
        return found;
    },

    deleteExpenseById(id) {
        const index = this.expenses.findIndex(e => e.id === id);
        if (index === -1) {
            console.log(`Запись с id ${id} не найдена`);
            return false;
        }
        const deleted = this.expenses.splice(index, 1)[0];
        console.log(`Удалено: ${deleted.title}`);
        return true;
    },

    getCategoryStatistics() {
        const stats = {};
        this.expenses.forEach(e => {
            if (!stats[e.category]) stats[e.category] = { count: 0, total: 0 };
            stats[e.category].count++;
            stats[e.category].total += e.amount;
        });
        console.log('--- Статистика по категориям ---');
        for (let cat in stats) {
            console.log(`${cat}: ${stats[cat].count} записей, ${stats[cat].total} руб.`);
        }
        return stats;
    }
};

// ТЕСТИРОВАНИЕ
console.log('=== ТРЕКЕР РАСХОДОВ ===\n');

// Добавляем расходы
expenseTracker.addExpense('Пицца', 700, 'Еда');
expenseTracker.addExpense('Метро', 150, 'Транспорт');
expenseTracker.addExpense('Интернет', 1000, 'Связь');
expenseTracker.addExpense('Футболка', 1200, 'Одежда');
expenseTracker.addExpense('Чай', 200, 'Еда');
expenseTracker.addExpense('Такси', 450, 'Транспорт');
expenseTracker.addExpense('Кроссовки', 3500, 'Одежда');
expenseTracker.addExpense('Квартплата', 4500, 'Жильё');
console.log('');

// Показываем все расходы
expenseTracker.printAllExpenses();
console.log('');

// Общая сумма
expenseTracker.getTotalAmount();
console.log('');

// Фильтр по категории
expenseTracker.getExpensesByCategory('Одежда');
console.log('');

// Поиск по названию
expenseTracker.findExpenseByTitle('ча');
console.log('');

// Статистика
expenseTracker.getCategoryStatistics();
console.log('');

// Удаление
expenseTracker.deleteExpenseById(3);
console.log('');

// Проверяем после удаления
expenseTracker.printAllExpenses();
console.log('');

// Пробуем добавить с ошибками
expenseTracker.addExpense('', 300, 'Еда');
expenseTracker.addExpense('Сигареты', -200, 'Вредное');
expenseTracker.addExpense('Лекарство', 800, '');