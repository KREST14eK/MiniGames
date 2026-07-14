let state = 'waiting';
let startTime;

function startGame() {
    let timer = Math.random() * (10000 - 3000) + 3000; // случайное время от 3 до 10 секунд

    const screen = document.getElementById('screen');
    screen.classList.remove('wait');
    screen.classList.add('red');
    screen.innerHTML = 'Готовтесь...';

    setTimeout(() => {
        screen.innerHTML = 'Ждите...';
    }, 3000);

    setTimeout(() => {
        state = 'PUSH';
        screen.classList.remove('red');
        screen.classList.add('green');
        screen.innerHTML = 'Жмите!';
        startTime = Date.now()
    }, timer)
}

function endGame() {
    let screen = document.getElementById('screen');
    let endTime = Date.now();
    let reactionTime = endTime - startTime;
    screen.innerHTML = `Ваше время реакции: ${reactionTime} мс`;
    screen.classList.remove('green');
    screen.classList.add('wait')
    restart()
}

function handleClick() {
    const screen = document.getElementById('screen')

    if (state === 'waiting') {
        state = 'nowInGame';
        startGame()
    };

    if (state === 'PUSH') {
        state = 'nowInResults';
        endGame()
    }
}

function restart() {
    setTimeout(() => {
        const screen = document.getElementById('screen');
        screen.innerHTML = 'Нажмите на экран, чтобы начать игру';
        state = 'waiting'
    }, 3000)
}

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
