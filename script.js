// Инициализация Telegram WebApp
const tg = window.Telegram.WebApp;

// Расширяем приложение на весь экран
tg.expand();

// Показываем, что приложение готово
tg.ready();

// Показываем главную кнопку (опционально)
tg.MainButton.setText("Готово");
tg.MainButton.hide();

// Получаем данные пользователя
function displayUserInfo() {
    const user = tg.initDataUnsafe?.user;
    
    if (user) {
        document.getElementById('userName').textContent = 
            `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || 'Пользователь';
        document.getElementById('userAvatar').textContent = 
            user.first_name ? user.first_name[0] : '👤';
        document.querySelector('.user-status').textContent = 'Пользователь Telegram';
    } else {
        // Режим разработки — используем заглушку
        document.getElementById('userName').textContent = 'Тестовый пользователь';
        document.querySelector('.user-status').textContent = 'Режим разработки';
    }
}

// Основная логика калькулятора
function calculate() {
    const billAmount = parseFloat(document.getElementById('billAmount').value) || 0;
    const tipPercent = parseFloat(document.getElementById('tipPercent').value) || 0;
    const peopleCount = parseInt(document.getElementById('peopleCount').value) || 1;

    const tipAmount = (billAmount * tipPercent) / 100;
    const totalAmount = billAmount + tipAmount;
    const perPerson = totalAmount / peopleCount;

    document.getElementById('tipAmount').textContent = `${Math.round(tipAmount)} ₽`;
    document.getElementById('totalAmount').textContent = `${Math.round(totalAmount)} ₽`;
    document.getElementById('perPerson').textContent = `${Math.round(perPerson)} ₽`;
    document.getElementById('percentValue').textContent = `${tipPercent}%`;
}

// Обновление при изменении полей
document.getElementById('billAmount').addEventListener('input', calculate);
document.getElementById('tipPercent').addEventListener('input', calculate);
document.getElementById('peopleCount').addEventListener('input', calculate);

// Отправка результата в Telegram
document.getElementById('sendButton').addEventListener('click', () => {
    const billAmount = parseFloat(document.getElementById('billAmount').value) || 0;
    const tipPercent = parseFloat(document.getElementById('tipPercent').value) || 0;
    const tipAmount = (billAmount * tipPercent) / 100;
    const totalAmount = billAmount + tipAmount;
    const peopleCount = parseInt(document.getElementById('peopleCount').value) || 1;
    const perPerson = totalAmount / peopleCount;

    const message = `🍽️ **Счёт в ресторане**\n\n` +
        `💰 Сумма: ${billAmount} ₽\n` +
        `⭐ Чаевые (${tipPercent}%): ${Math.round(tipAmount)} ₽\n` +
        `📊 Итого: ${Math.round(totalAmount)} ₽\n` +
        `👥 ${peopleCount} чел. → ${Math.round(perPerson)} ₽ с каждого`;

    // Отправляем данные в Telegram (бот получит их)
    tg.sendData(JSON.stringify({
        action: 'tip_calculator',
        bill: billAmount,
        tip_percent: tipPercent,
        tip_amount: Math.round(tipAmount),
        total: Math.round(totalAmount),
        people: peopleCount,
        per_person: Math.round(perPerson)
    }));

    // Показываем уведомление
    tg.showPopup({
        title: '✅ Отправлено!',
        message: 'Результат отправлен в чат',
        buttons: [{ type: 'ok' }]
    });
});

// Запускаем
displayUserInfo();
calculate();

// Настройка темы Telegram (автоматически)
document.body.style.backgroundColor = 'var(--tg-theme-bg-color)';