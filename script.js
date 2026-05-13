let questions = [
    {
        title: "У доски с первой датой",
        story: "Преподаватель выводит мелом год, с которого начинается путь института.",
        question: "В каком году была создана Горьковская высшая партийная школа - предшественница современного Нижегородского института управления РАНХиГС?",
        answers: ["1939", "1946", "1952", "1961"],
        correct: "1946",
        info: "Правильный ответ - 1946. Именно с этой даты начинается история предшественницы современного института."
    },
    {
        title: "Старый учебный журнал",
        story: "Преподаватель открывает журнал и показывает, как менялось название учебного заведения.",
        question: "Как в 1990 году была переименована Горьковская высшая партийная школа?",
        answers: ["Нижегородский социально-политический институт", "Волго-Вятский институт менеджмента", "Нижегородский государственный университет", "Академия цифрового управления"],
        correct: "Нижегородский социально-политический институт",
        info: "Правильный ответ - Нижегородский социально-политический институт."
    },
    {
        title: "Документ 1992 года",
        story: "На столе лежит копия постановления, а преподаватель подчеркивает важную строку.",
        question: "Какое название получил вуз в 1992 году после очередной трансформации?",
        answers: ["Волго-Вятский кадровый центр", "Нижегородский лицей управления", "Институт экономики Поволжья", "Федеральная школа бизнеса"],
        correct: "Волго-Вятский кадровый центр",
        info: "Правильный ответ - Волго-Вятский кадровый центр."
    },
    {
        title: "Новый статус в истории",
        story: "Мел рисует стрелку от одного года к другому, а история института движется дальше.",
        question: "Во что в 1995 году был преобразован Волго-Вятский кадровый центр?",
        answers: ["Волго-Вятскую академию государственной службы", "Институт международной экономики", "Нижегородский колледж права", "Школу молодых губернаторов"],
        correct: "Волго-Вятскую академию государственной службы",
        info: "Правильный ответ - Волго-Вятская академия государственной службы."
    },
    {
        title: "Президентская академия",
        story: "На доске появляется современное название академии, а преподаватель отмечает важный год.",
        question: "В каком году вуз вошел в структуру РАНХиГС как филиал?",
        answers: ["2005", "2008", "2010", "2012"],
        correct: "2010",
        info: "Правильный ответ - 2010 год."
    },
    {
        title: "Юбилейная афиша",
        story: "Преподаватель разворачивает праздничную афишу и просит вспомнить месяц юбилея.",
        question: "В каком месяце 2026 года планируется отметить 80-летие НИУ Президентской академии?",
        answers: ["В марте", "В июне", "В сентябре", "В ноябре"],
        correct: "В ноябре",
        info: "Правильный ответ - в ноябре."
    },
    {
        title: "Музейная витрина",
        story: "Аудитория будто превращается в музей, где хранятся факты и память о вузе.",
        question: "Что планируют сделать к 80-летнему юбилею института?",
        answers: ["Открыть музей государственной гражданской службы и издать книгу об истории института", "Открыть новый кампус за границей", "Создать международный факультет авиации", "Запустить сеть школьных столовых"],
        correct: "Открыть музей государственной гражданской службы и издать книгу об истории института",
        info: "Правильный ответ - открыть музей государственной гражданской службы и издать книгу об истории института."
    },
    {
        title: "Кабинет руководителя",
        story: "Преподаватель останавливается у двери кабинета и задает вопрос о руководстве института.",
        question: "Кто указан директором Нижегородского института управления РАНХиГС на официальной странице руководства?",
        answers: ["Владимир Андреевич Мальцев", "Илья Алексеевич Коршунов", "Екатерина Александровна Лебедева", "Александр Васильевич Парамонов"],
        correct: "Екатерина Александровна Лебедева",
        info: "Правильный ответ - Екатерина Александровна Лебедева."
    },
    {
        title: "Галерея выпускников",
        story: "На стенах появляются фотографии выпускников, и преподаватель говорит о масштабе подготовки кадров.",
        question: "Сколько выпускников подготовил институт за время своей работы согласно официальной информации?",
        answers: ["Более 10 тысяч", "Более 30 тысяч", "Более 60 тысяч", "Более 100 тысяч"],
        correct: "Более 60 тысяч",
        info: "Правильный ответ - более 60 тысяч выпускников."
    },
    {
        title: "Пропуск в институт",
        story: "На парту ложится пропуск, а на нем указан адрес главного корпуса.",
        question: "Какой адрес указан для Нижегородского института управления РАНХиГС?",
        answers: ["Нижний Новгород, проспект Гагарина, 46", "Нижний Новгород, улица Большая Покровская, 1", "Москва, проспект Вернадского, 82", "Казань, Кремлевская улица, 18"],
        correct: "Нижний Новгород, проспект Гагарина, 46",
        info: "Правильный ответ - Нижний Новгород, проспект Гагарина, 46."
    },
    {
        title: "Факультетская развилка",
        story: "Преподаватель рисует три двери, и за одной из них находится реальный факультет.",
        question: "Какой факультет есть в структуре НИУ РАНХиГС?",
        answers: ["Факультет управления", "Факультет киберспорта", "Факультет морской навигации", "Факультет космического питания"],
        correct: "Факультет управления",
        info: "Правильный ответ - факультет управления."
    },
    {
        title: "Учебный план",
        story: "Преподаватель показывает профиль подготовки, связанный с развитием территории.",
        question: "Какой профиль указан у направления «Государственное и муниципальное управление»?",
        answers: ["Региональное управление", "Сценическое искусство", "Авиационный сервис", "Гостиничная анимация"],
        correct: "Региональное управление",
        info: "Правильный ответ - региональное управление."
    },
    {
        title: "Первый руководитель",
        story: "Преподаватель достает из папки старую фотографию и пишет на доске фамилию первого руководителя.",
        question: "Кто был первым руководителем Горьковской высшей партийной школы?",
        answers: ["Михаил Кондратьевич Колобов", "Петр Кузьмич Спикин", "Владимир Андреевич Мальцев", "Екатерина Александровна Лебедева"],
        correct: "Михаил Кондратьевич Колобов",
        info: "Правильный ответ - Михаил Кондратьевич Колобов."
    },
    {
        title: "Центр компетенций",
        story: "Преподаватель ведет студента к теме управленческих навыков и кадрового резерва.",
        question: "Какая цель указана у Центра оценки и развития управленческих компетенций?",
        answers: ["Формирование компетентного конкурентоспособного кадрового резерва", "Продажа учебников", "Организация школьных каникул", "Выпуск кинофильмов"],
        correct: "Формирование компетентного конкурентоспособного кадрового резерва",
        info: "Правильный ответ - формирование компетентного конкурентоспособного кадрового резерва."
    },
    {
        title: "Командное испытание",
        story: "Финальный вопрос переносит студента из аудитории на традиционное командное мероприятие.",
        question: "Какая традиция связана со сплочением первокурсников?",
        answers: ["Веревочный курс для студентов первого курса", "Экзамен в первый день учебы", "Ночная пересдача каждый месяц", "Обязательный конкурс по шахматам"],
        correct: "Веревочный курс для студентов первого курса",
        info: "Правильный ответ - веревочный курс для студентов первого курса."
    }
];

let introScreen = document.getElementById("introScreen");
let page = document.getElementById("page");
let startPanel = document.getElementById("startPanel");
let gamePanel = document.getElementById("gamePanel");
let resultPanel = document.getElementById("resultPanel");

let playerNameInput = document.getElementById("playerName");
let namePill = document.getElementById("namePill");
let scorePill = document.getElementById("scorePill");
let bestPill = document.getElementById("bestPill");
let progressBar = document.getElementById("progressBar");
let topicTitle = document.getElementById("topicTitle");
let storyBoard = document.getElementById("storyBoard");
let questionBoardText = document.getElementById("questionBoardText");
let questionNumber = document.getElementById("questionNumber");
let answersBox = document.getElementById("answersBox");
let feedbackBox = document.getElementById("feedbackBox");
let nextBtn = document.getElementById("nextBtn");
let lessonProfessor = document.getElementById("lessonProfessor");
let studentAvatar = document.getElementById("studentAvatar");
let finalFirework = document.getElementById("finalFirework");

let currentQuestion = 0;
let score = 0;
let playerName = "студент";
let playerGender = "male";
let isAnswered = false;
let userAnswers = [];
let writingTimer = null;

document.getElementById("openSiteBtn").onclick = openSite;
document.getElementById("startQuizBtn").onclick = startQuiz;
document.getElementById("restartBtn").onclick = restartQuiz;
document.getElementById("nextBtn").onclick = nextQuestion;
document.getElementById("playAgainBtn").onclick = restartQuiz;


function detectGender(name) {
    let firstName = String(name || "").trim().split(/\s+/)[0].toLowerCase();
    let maleExceptions = ["никита", "илья", "кузьма", "лука", "савва", "фома", "ерема", "даня", "женя", "валя", "саша", "шура"];
    if (maleExceptions.includes(firstName)) {
        return "male";
    }
    if (firstName.endsWith("а") || firstName.endsWith("я")) {
        return "female";
    }
    return "male";
}

function byGender(maleText, femaleText) {
    return playerGender === "female" ? femaleText : maleText;
}

function openSite() {
    introScreen.classList.add("hide");
    page.classList.add("show");
    makeConfetti();

    setTimeout(function() {
        introScreen.style.display = "none";
        typeStartBoard();
    }, 650);
}

function typeStartBoard() {
    let text = "История начинается...\nЗа партами тихо. Преподаватель пишет мелом на доске: «80 лет НИУ РАНХиГС».\nСегодня студент проходит путь по истории института.";
    typeText(document.getElementById("startBoardText"), text, 22, function() {});
}

function startQuiz() {
    let inputName = playerNameInput.value.trim();

    if (inputName !== "") {
        playerName = inputName;
    } else {
        playerName = "студент";
    }

    playerGender = detectGender(playerName);

    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    startPanel.style.display = "none";
    resultPanel.style.display = "none";
    gamePanel.style.display = "block";

    updateBestScore();
    showQuestion();
}

function showQuestion() {
    isAnswered = false;
    feedbackBox.style.display = "none";
    nextBtn.style.display = "none";
    answersBox.innerHTML = "";
    answersBox.classList.add("hidden");
    studentAvatar.classList.remove("writing");

    lessonProfessor.classList.add("writing");

    let q = questions[currentQuestion];
    lessonProfessor.classList.add("writing");

    namePill.textContent = "Студент: " + playerName;
    scorePill.textContent = "Баллы: " + score;
    questionNumber.textContent = "Вопрос " + (currentQuestion + 1) + " из " + questions.length;
    progressBar.style.width = (currentQuestion / questions.length * 100) + "%";

    topicTitle.textContent = "";
    storyBoard.textContent = "";
    questionBoardText.textContent = "";

    typeText(topicTitle, q.title, 24, function() {
        typeText(storyBoard, q.story, 12, function() {
            typeText(questionBoardText, q.question, 13, function() {
                lessonProfessor.classList.remove("writing");
                showAnswers(q);
            });
        });
    });
}

function showAnswers(q) {
    let mixedAnswers = shuffleArray(q.answers);
    studentAvatar.classList.add("writing");

    for (let i = 0; i < mixedAnswers.length; i++) {
        let button = document.createElement("button");
        button.className = "answer";
        button.textContent = mixedAnswers[i];
        button.style.animationDelay = (i * 0.16) + "s";

        button.onclick = function() {
            chooseAnswer(mixedAnswers[i]);
        };

        answersBox.appendChild(button);

        setTimeout(function() {
            button.classList.add("show");
        }, 60);
    }

    answersBox.classList.remove("hidden");

    setTimeout(function() {
        studentAvatar.classList.remove("writing");
    }, 1100);
}

function chooseAnswer(answerText) {
    if (isAnswered === true || answersBox.classList.contains("hidden")) {
        return;
    }

    isAnswered = true;

    let q = questions[currentQuestion];
    lessonProfessor.classList.add("writing");
    let buttons = document.querySelectorAll(".answer");
    let correct = answerText === q.correct;

    if (correct) {
        score = score + 1;
        makeConfetti();
    }

    userAnswers.push({
        question: q.question,
        selected: answerText,
        correct: q.correct,
        ok: correct
    });

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;

        if (buttons[i].textContent === q.correct) {
            buttons[i].classList.add("correct");
        }

        if (buttons[i].textContent === answerText && correct === false) {
            buttons[i].classList.add("wrong");
        }
    }

    scorePill.textContent = "Баллы: " + score;
    progressBar.style.width = ((currentQuestion + 1) / questions.length * 100) + "%";

    if (correct) {
        feedbackBox.innerHTML = "<b>✅ Верно!</b><br>Преподаватель улыбается и ставит аккуратную галочку в тетради.<br><br>" + q.info;
    } else {
        feedbackBox.innerHTML = "<b>❌ Не совсем.</b><br>Преподаватель спокойно исправляет ответ и пишет правильный вариант на доске.<br><br>" + q.info;
    }

    feedbackBox.style.display = "block";
    nextBtn.style.display = "inline-block";
}

function nextQuestion() {
    currentQuestion = currentQuestion + 1;

    if (currentQuestion >= questions.length) {
        showResult();
    } else {
        showQuestion();
    }
}

function showResult() {
    gamePanel.style.display = "none";
    resultPanel.style.display = "block";

    resultPanel.classList.remove("grade-5", "grade-4", "grade-3", "grade-2");

    let percent = Math.round(score / questions.length * 100);
    let grade = "";
    let gradeText = "";
    let title = "";
    let text = "";
    let medal = "";
    let gradeClass = "";
    let effectIcons = ["✦", "✦", "✦"];

    let nabral = byGender("набрал", "набрала");
    let ponyal = byGender("понял", "поняла");
    let proshol = byGender("прошел", "прошла");

    if (percent > 90) {
        grade = "5";
        gradeText = "Отлично! Преподаватель ставит пятерку.";
        title = "Победа в юбилейной викторине";
        text = playerName + ", ты " + nabral + " " + score + " из " + questions.length + " (" + percent + "%). Преподаватель ставит оценку 5 и говорит: «Молодец, отличная работа!»";
        medal = "🏆";
        gradeClass = "grade-5";
        effectIcons = ["🎆", "✨", "🎇"];
    } else if (percent > 75) {
        grade = "4";
        gradeText = "Хорошо! Преподаватель ставит четверку.";
        title = "Уверенный результат";
        text = playerName + ", ты " + nabral + " " + score + " из " + questions.length + " (" + percent + "%). Преподаватель ставит оценку 4 и говорит: «Хороший уровень, видно подготовку»";
        medal = "🏅";
        gradeClass = "grade-4";
        effectIcons = ["🎉", "🌟", "✨"];
    } else if (percent > 50) {
        grade = "3";
        gradeText = "Зачет есть. Преподаватель ставит тройку.";
        title = "Маршрут пройден";
        text = playerName + ", ты " + nabral + " " + score + " из " + questions.length + " (" + percent + "%). Преподаватель ставит оценку 3 и говорит: «Основу " + ponyal + ", но можно лучше»";
        medal = "🎓";
        gradeClass = "grade-3";
        effectIcons = ["⭐", "📘", "👍"];
    } else {
        grade = "2";
        gradeText = "Пока 2. Переделывай заново, получится лучше.";
        title = "Нужна повторная попытка";
        text = playerName + ", ты " + nabral + " " + score + " из " + questions.length + " (" + percent + "%). Преподаватель ставит 2 и советует заново пройти викторину, чтобы улучшить результат.";
        medal = "😔";
        gradeClass = "grade-2";
        effectIcons = ["☁️", "💧", "📉"];
    }

    resultPanel.classList.add(gradeClass);

    document.getElementById("gradeMark").textContent = grade;
    document.getElementById("gradeText").textContent = gradeText;
    document.getElementById("medal").textContent = medal;
    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultText").textContent = text;
    document.getElementById("finalFact").innerHTML = "<b>Финальная сцена:</b> преподаватель закрывает журнал, ставит оценку в тетрадь и поздравляет студента с завершением викторины. Путь " + proshol + " до конца.";

    let fx = finalFirework.querySelectorAll("span");
    for (let i = 0; i < fx.length; i++) {
        fx[i].textContent = effectIcons[i];
    }

    saveBestScore();
    updateBestScore();
    showReview();
    launchGradeEffects(gradeClass);
}


function launchGradeEffects(gradeClass) {
    if (gradeClass === "grade-5") {
        makeConfetti();
        setTimeout(makeConfetti, 250);
        setTimeout(makeConfetti, 520);
    } else if (gradeClass === "grade-4") {
        makeConfetti();
        setTimeout(makeConfetti, 280);
    } else if (gradeClass === "grade-3") {
        makeConfetti();
    }
}

function showReview() {
    let reviewBox = document.getElementById("reviewBox");
    reviewBox.innerHTML = "<h3>Проверка ответов</h3>";

    for (let i = 0; i < userAnswers.length; i++) {
        let item = document.createElement("div");
        item.className = "review-item";

        if (userAnswers[i].ok) {
            item.innerHTML = "<b>✅ " + (i + 1) + ". Верно</b><br>" + userAnswers[i].question + "<br>Ответ: " + userAnswers[i].selected;
        } else {
            item.innerHTML = "<b>❌ " + (i + 1) + ". Ошибка</b><br>" + userAnswers[i].question + "<br>Твой ответ: " + userAnswers[i].selected + "<br>Правильно: " + userAnswers[i].correct;
        }

        reviewBox.appendChild(item);
    }
}

function restartQuiz() {
    startPanel.style.display = "block";
    gamePanel.style.display = "none";
    resultPanel.style.display = "none";
    playerNameInput.focus();
    updateBestScore();

    setTimeout(function() {
        typeStartBoard();
    }, 200);
}

function saveBestScore() {
    let best = Number(localStorage.getItem("ranhigsNovelBest")) || 0;

    if (score > best) {
        localStorage.setItem("ranhigsNovelBest", score);
    }
}

function updateBestScore() {
    let best = Number(localStorage.getItem("ranhigsNovelBest")) || 0;
    bestPill.textContent = "Лучший результат: " + best;
}

function shuffleArray(array) {
    let newArray = array.slice();

    for (let i = newArray.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));
        let temp = newArray[i];
        newArray[i] = newArray[randomIndex];
        newArray[randomIndex] = temp;
    }

    return newArray;
}

function typeText(element, text, speed, callback) {
    clearInterval(writingTimer);
    element.textContent = "";
    let index = 0;

    writingTimer = setInterval(function() {
        element.textContent = element.textContent + text[index];
        index = index + 1;

        if (index >= text.length) {
            clearInterval(writingTimer);

            if (callback) {
                callback();
            }
        }
    }, speed);
}

function makeConfetti() {
    let colors = ["#b00020", "#e31b2f", "#ffd166", "#26355d", "#2dbd6e", "#ffffff"];

    for (let i = 0; i < 30; i++) {
        let piece = document.createElement("div");
        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 0.4 + "s";
        piece.style.transform = "rotate(" + Math.random() * 180 + "deg)";
        document.body.appendChild(piece);

        setTimeout(function() {
            piece.remove();
        }, 2600);
    }
}

updateBestScore();
