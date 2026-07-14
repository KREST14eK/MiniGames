function flip() {
    //Начало вращения монеты
    let coin = document.getElementById('coin');
    coin.classList.add('flip');
    let spinning = false;

    //Результат подбрасывания монеты
    setTimeout(() => {
        let poditog = Math.random();

        if (poditog < 0.5) {
            document.getElementById('itog').innerText = 'Орел';
            document.getElementById('coin').innerText = '🦅'
        } else {
            document.getElementById('itog').innerText = 'Решка';
            document.getElementById('coin').innerText = '💰'
        }
    }, 500);

    //Окончание вращения монеты
    setTimeout(() => {
        coin.classList.remove('flip');
        let spinning = true
    }, 1000);

    //Очистка результата через 4 секунды
    setTimeout(() => {
        document.getElementById('itog').innerText = 'Нажми кнопку "Бросить!"';
        document.getElementById('coin').innerText = '🪙'
    }, 4000)
}