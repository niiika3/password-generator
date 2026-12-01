//находим элементы на странице
let range = document.getElementById('range');
let lenText = document.getElementById('len-text');
let passText = document.getElementById('pass-text');
let errorMsg = document.getElementById('error-msg');
let strengthText = document.getElementById('strength-text');
let historyList = document.getElementById('history-list');

//массив для истории
let history = [];

//когда двигаем ползунок, меняем цифру
range.oninput = function() {
    lenText.innerText = range.value;
}

//гл функция
function generate() {
    errorMsg.innerText = "";
    strengthText.innerText = "";

    let length = parseInt(range.value);
    let useLow = document.getElementById('low').checked;
    let useUp = document.getElementById('up').checked;
    let useNum = document.getElementById('num').checked;
    let useSym = document.getElementById('sym').checked;

    //проверки из ТЗ
    if (length < 6) {
        errorMsg.innerText = "Длина должна быть минимум 6!";
        return;
    }
    if (!useLow && !useUp && !useNum && !useSym) {
        errorMsg.innerText = "Выберите хотя бы один тип символов!";
        return;
    }

    //собираем строку с нужными символами
    let chars = "";
    if (useLow) chars += "abcdefghijklmnopqrstuvwxyz";
    if (useUp) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useNum) chars += "0123456789";
    if (useSym) chars += "!@#$%^&*";

    //создаем пароль в обычном цикле
    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    //показываем пароль
    passText.innerText = password;

    //простая оценка надежности (как в ТЗ)
    let setsCount = 0;
    if (useLow) setsCount++;
    if (useUp) setsCount++;
    if (useNum) setsCount++;
    if (useSym) setsCount++;

    if (length < 8 || setsCount < 2) {
        strengthText.innerText = "Слабый пароль";
        strengthText.style.color = "red";
    } else if (length < 12 || setsCount < 3) {
        strengthText.innerText = "Средний пароль";
        strengthText.style.color = "orange";
    } else {
        strengthText.innerText = "Надежный пароль";
        strengthText.style.color = "green";
    }

    //добав в историю
    addToHistory(password);
}

//копирование
function copyPass() {
    let text = passText.innerText;
    if (text === "Нажми кнопку") {
        alert("Сначала создайте пароль!");
        return;
    }
    navigator.clipboard.writeText(text);
    alert("Пароль скопирован!");
}

//добавление в историю
function addToHistory(password) {
    history.unshift(password); //добавл в начало массива
    if (history.length > 5) {
        history.pop(); //удаляем последний если больше 5
    }
    drawHistory();
    saveData();
}

//рисуем список на странице
function drawHistory() {
    historyList.innerHTML = ""; //чистка старый список
    for (let i = 0; i < history.length; i++) {
        let li = document.createElement('li');
        li.innerText = history[i];
        historyList.appendChild(li);
    }
}

//очистка
function clearHistory() {
    history = [];
    drawHistory();
    saveData();
}

//сохранение в память браузера
function saveData() {
    localStorage.setItem('myPassHistory', JSON.stringify(history));
}

//загрузка при старте
function loadData() {
    let saved = localStorage.getItem('myPassHistory');
    if (saved) {
        history = JSON.parse(saved);
        drawHistory();
    }
}

//запускаем загрузку сразу
loadData();