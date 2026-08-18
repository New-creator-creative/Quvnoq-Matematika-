/* =========================================
   🧮 QUVNOQ MATEMATIKA
   TO‘LIQ SCRIPT
========================================= */


/* =========================================
   🎁 SOVRINLAR
========================================= */

const ITEMS = {

    car: {
        name: "Qizil mashina",
        icon: "🚗",
        price: 50
    },

    cat: {
        name: "Quvnoq mushuk",
        icon: "🐱",
        price: 100
    },

    rocket: {
        name: "Raketa",
        icon: "🚀",
        price: 200
    },

    rainbow: {
        name: "Kamalak fon",
        icon: "🌈",
        price: 300
    },

    unicorn: {
        name: "Sehrli qahramon",
        icon: "🦄",
        price: 500
    },

    king: {
        name: "Matematika qiroli",
        icon: "👑",
        price: 1000
    }

};


/* =========================================
   💾 SAQLASH
========================================= */

let score =
    Number(localStorage.getItem("qm_score")) || 0;

let level =
    Number(localStorage.getItem("qm_level")) || 1;

let questionNumber =
    Number(localStorage.getItem("qm_question")) || 1;

let ownedItems;

try {

    ownedItems =
        JSON.parse(
            localStorage.getItem("qm_items") || "[]"
        );

    if (!Array.isArray(ownedItems)) {
        ownedItems = [];
    }

} catch (error) {

    ownedItems = [];

}


let selectedItem =
    localStorage.getItem("qm_selected") || "default";


/* =========================================
   🧮 O‘YIN
========================================= */

let correctAnswer = 0;

let answered = false;


/* =========================================
   🔊 AUDIO
========================================= */

let audioContext = null;


/* =========================================
   🔊 AUDIO ISHGA TUSHIRISH
========================================= */

function startAudio() {

    try {

        if (!audioContext) {

            const AudioContext =
                window.AudioContext ||
                window.webkitAudioContext;

            if (AudioContext) {

                audioContext =
                    new AudioContext();

            }

        }

        if (
            audioContext &&
            audioContext.state === "suspended"
        ) {

            audioContext.resume();

        }

    } catch (error) {

        console.log(
            "Audio ishlamadi:",
            error
        );

    }

}


/* =========================================
   🗣️ OVOZ BILAN GAPIRISH
========================================= */

function speakText(text) {

    if (
        !("speechSynthesis" in window)
    ) {

        return;

    }


    try {

        speechSynthesis.cancel();


        const voice =
            new SpeechSynthesisUtterance(
                text
            );


        /*
           O‘zbek tili mavjud bo‘lsa
           o‘zbekcha ovozdan foydalanadi.
        */

        voice.lang = "uz-UZ";

        voice.rate = 0.82;

        voice.pitch = 1.25;

        voice.volume = 1;


        speechSynthesis.speak(
            voice
        );

    } catch (error) {

        console.log(
            "Ovozli gapirish ishlamadi:",
            error
        );

    }

}


/* =========================================
   ✅ TO‘G‘RI JAVOB OVOZI
========================================= */

function correctSound() {

    startAudio();


    if (!audioContext) {

        speakText(
            "To‘g‘ri! Barakalla!"
        );

        return;

    }


    const now =
        audioContext.currentTime;


    const notes = [
        523.25,
        659.25,
        783.99
    ];


    notes.forEach(
        function(freq, index) {

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();


            oscillator.type =
                "sine";


            oscillator.frequency.value =
                freq;


            gain.gain.setValueAtTime(
                0.001,
                now + index * 0.12
            );


            gain.gain.exponentialRampToValueAtTime(
                0.22,
                now + index * 0.12 + 0.03
            );


            gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + index * 0.12 + 0.25
            );


            oscillator.connect(gain);

            gain.connect(
                audioContext.destination
            );


            oscillator.start(
                now + index * 0.12
            );


            oscillator.stop(
                now + index * 0.12 + 0.3
            );

        }
    );


    /* 🗣️ GAPIRADI */

    setTimeout(
        function() {

            speakText(
                "To‘g‘ri! Barakalla!"
            );

        },
        300
    );

}


/* =========================================
   ❌ XATO JAVOB OVOZI
========================================= */

function wrongSound() {

    startAudio();


    if (!audioContext) {

        speakText(
            "Noto‘g‘ri. Yana urinib ko‘r!"
        );

        return;

    }


    const now =
        audioContext.currentTime;


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.type =
        "triangle";


    oscillator.frequency.setValueAtTime(
        320,
        now
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        180,
        now + 0.18
    );


    gain.gain.setValueAtTime(
        0.001,
        now
    );


    gain.gain.exponentialRampToValueAtTime(
        0.20,
        now + 0.03
    );


    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.35
    );


    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );


    oscillator.start(now);

    oscillator.stop(
        now + 0.4
    );


    /* 🗣️ GAPIRADI */

    setTimeout(
        function() {

            speakText(
                "Noto‘g‘ri. Yana urinib ko‘r!"
            );

        },
        350
    );

}


/* =========================================
   🔘 TUGMA BOSILGANDA AUDIO
========================================= */

document.addEventListener(
    "click",
    function(event) {

        if (
            event.target.closest("button")
        ) {

            startAudio();

        }

    }
);


/* =========================================
   📌 HTML ELEMENTLAR
========================================= */

const homeScreen =
    document.getElementById("homeScreen");

const gameScreen =
    document.getElementById("gameScreen");

const shopScreen =
    document.getElementById("shopScreen");

const inventoryScreen =
    document.getElementById("inventoryScreen");

const levelsScreen =
    document.getElementById("levelsScreen");


const homeScore =
    document.getElementById("homeScore");

const gameScore =
    document.getElementById("gameScore");

const shopScore =
    document.getElementById("shopScore");


const levelNumber =
    document.getElementById("levelNumber");

const questionNumberElement =
    document.getElementById("questionNumber");


const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const gameMessage =
    document.getElementById("gameMessage");


const progressFill =
    document.getElementById("progressFill");


const gameCharacter =
    document.getElementById("gameCharacter");

const homeCharacter =
    document.getElementById("homeCharacter");


const nextButton =
    document.getElementById("nextButton");


/* =========================================
   📱 EKRAN
========================================= */

function showScreen(screen) {

    const screens = [

        homeScreen,
        gameScreen,
        shopScreen,
        inventoryScreen,
        levelsScreen

    ];


    screens.forEach(
        function(item) {

            if (item) {

                item.classList.add(
                    "hidden"
                );

            }

        }
    );


    if (screen) {

        screen.classList.remove(
            "hidden"
        );

    }

}


/* =========================================
   ⭐ BALL
========================================= */

function updateScore() {

    if (homeScore) {

        homeScore.textContent =
            score;

    }


    if (gameScore) {

        gameScore.textContent =
            score;

    }


    if (shopScore) {

        shopScore.textContent =
            score;

    }

}


/* =========================================
   💾 SAQLASH
========================================= */

function saveGame() {

    localStorage.setItem(
        "qm_score",
        score
    );


    localStorage.setItem(
        "qm_level",
        level
    );


    localStorage.setItem(
        "qm_question",
        questionNumber
    );


    localStorage.setItem(
        "qm_items",
        JSON.stringify(
            ownedItems
        )
    );


    localStorage.setItem(
        "qm_selected",
        selectedItem
    );

}


/* =========================================
   🎲 RANDOM
========================================= */

function randomNumber(min, max) {

    return Math.floor(
        Math.random() *
        (max - min + 1)
    ) + min;

}


/* =========================================
   🧮 YANGI MISOL
========================================= */

function generateQuestion() {

    answered = false;


    if (nextButton) {

        nextButton.classList.add(
            "hidden"
        );

    }


    if (questionNumberElement) {

        questionNumberElement.textContent =
            questionNumber;

    }


    if (levelNumber) {

        levelNumber.textContent =
            level;

    }


    if (progressFill) {

        progressFill.style.width =
            (questionNumber * 10) + "%";

    }


    if (gameMessage) {

        gameMessage.textContent =
            "Javobni tanla 👇";

    }


    let a;

    let b;

    let operation;


    /* 🌱 1-BOSQICH */

    if (level === 1) {

        a = randomNumber(1, 5);

        b = randomNumber(1, 5);

        operation = "+";

    }


    /* ⭐ 2-BOSQICH */

    else if (level === 2) {

        a = randomNumber(1, 10);

        b = randomNumber(1, 5);

        operation = "+";

    }


    /* 🚗 3-BOSQICH */

    else if (level === 3) {

        a = randomNumber(1, 10);

        b = randomNumber(1, 10);

        operation =
            Math.random() < 0.5
            ? "+"
            : "-";

    }


    /* 🚀 4-BOSQICH */

    else if (level === 4) {

        a = randomNumber(1, 20);

        b = randomNumber(1, 10);

        operation =
            Math.random() < 0.5
            ? "+"
            : "-";

    }


    /* 👑 5-BOSQICH */

    else {

        a = randomNumber(1, 20);

        b = randomNumber(1, 20);

        operation =
            Math.random() < 0.5
            ? "+"
            : "-";

    }


    /* Ayirishda manfiy bo‘lmasin */

    if (
        operation === "-" &&
        a < b
    ) {

        const temp = a;

        a = b;

        b = temp;

    }


    if (
        operation === "+"
    ) {

        correctAnswer =
            a + b;

    }

    else {

        correctAnswer =
            a - b;

    }


    if (questionElement) {

        questionElement.textContent =
            `${a} ${operation} ${b} = ?`;

    }


    createAnswers();

}


/* =========================================
   🎈 JAVOBLAR
========================================= */

function createAnswers() {

    if (!answersElement) {

        return;

    }


    answersElement.innerHTML =
        "";


    const answers = [
        correctAnswer
    ];


    while (
        answers.length < 3
    ) {

        const wrong =
            correctAnswer +
            randomNumber(-3, 3);


        if (
            wrong < 0
        ) {

            continue;

        }


        if (
            !answers.includes(wrong)
        ) {

            answers.push(wrong);

        }

    }


    answers.sort(
        function() {

            return Math.random() - 0.5;

        }
    );


    const colors = [
        "red",
        "blue",
        "green"
    ];


    const objects = [
        "🎈",
        "🚗",
        "🌈"
    ];


    answers.forEach(
        function(answer, index) {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "answer " +
                colors[index];


            button.innerHTML = `

                <div style="
                    font-size:42px;
                    margin-bottom:4px;
                ">
                    ${objects[index]}
                </div>

                <div style="
                    font-size:27px;
                ">
                    ${answer}
                </div>

            `;


            button.dataset.answer =
                answer;


            button.addEventListener(
                "click",
                checkAnswer
            );


            answersElement.appendChild(
                button
            );

        }
    );

}


/* =========================================
   ✅❌ JAVOBNI TEKSHIRISH
========================================= */

function checkAnswer(event) {

    if (answered) {

        return;

    }


    const selectedAnswer =
        Number(
            event.currentTarget.dataset.answer
        );


    const allButtons =
        answersElement.querySelectorAll(
            ".answer"
        );


    /* =====================================
       ✅ TO‘G‘RI
    ===================================== */

    if (
        selectedAnswer === correctAnswer
    ) {

        answered = true;


        /* 🔊 + 🗣️ */

        correctSound();


        /* ⭐ +10 */

        score += 10;


        updateScore();

        saveGame();


        if (gameMessage) {

            gameMessage.textContent =
                "🎉 BARAKALLA! To‘g‘ri! ✅";

        }


        event.currentTarget.classList.add(
            "correct-animation"
        );


        allButtons.forEach(
            function(button) {

                button.disabled = true;


                if (
                    Number(
                        button.dataset.answer
                    ) !== correctAnswer
                ) {

                    button.style.opacity =
                        "0.45";

                }

            }
        );


        if (nextButton) {

            nextButton.classList.remove(
                "hidden"
            );

        }


        /* 🐰 QAHRAMON */

        updateCharacter();


        if (gameCharacter) {

            gameCharacter.classList.add(
                "correct-animation"
            );


            setTimeout(
                function() {

                    gameCharacter.classList.remove(
                        "correct-animation"
                    );

                },
                600
            );

        }


        /* 🎊 KONFETTI */

        createConfetti();

    }


    /* =====================================
       ❌ XATO
    ===================================== */

    else {

        /* 🔊 + 🗣️ */

        wrongSound();


        if (gameMessage) {

            gameMessage.textContent =
                "😊 Noto‘g‘ri. Yana urinib ko‘r! ❌";

        }


        event.currentTarget.classList.add(
            "wrong-animation"
        );


        setTimeout(
            function() {

                event.currentTarget.classList.remove(
                    "wrong-animation"
                );

            },
            450
        );


        setTimeout(
            function() {

                if (!answered && gameMessage) {

                    gameMessage.textContent =
                        "💡 Shoshilma, yana bir marta o‘ylab ko‘r!";

                }

            },
            1800
        );

    }

}


/* =========================================
   ➡️ KEYINGI SAVOL
========================================= */

if (nextButton) {

    nextButton.addEventListener(
        "click",
        function() {

            questionNumber++;


            if (
                questionNumber > 10
            ) {

                questionNumber = 1;


                /* 🎉 KEYINGI BOSQICH */

                if (
                    level < 5
                ) {

                    level++;


                    saveGame();


                    if (gameMessage) {

                        gameMessage.textContent =
                            `🎉 ${level}-bosqichga o‘tding!`;

                    }


                    createConfetti();


                    setTimeout(
                        function() {

                            generateQuestion();

                        },
                        1000
                    );

                }


                /* 🏆 O‘YIN TUGADI */

                else {

                    answered = true;


                    if (gameMessage) {

                        gameMessage.textContent =
                            "🏆 SEN MATEMATIKA QAHRAMONISAN!";

                    }


                    nextButton.classList.add(
                        "hidden"
                    );


                    speakText(
                        "Barakalla! Sen matematika qahramonisan!"
                    );


                    createConfetti();

                    createConfetti();

                }

            }

            else {

                generateQuestion();

            }

        }
    );

}


/* =========================================
   ▶️ O‘YNASH
========================================= */

const playButton =
    document.getElementById(
        "playButton"
    );


if (playButton) {

    playButton.addEventListener(
        "click",
        function() {

            startAudio();


            showScreen(
                gameScreen
            );


            updateCharacter();


            generateQuestion();

        }
    );

}


/* =========================================
   🏠 UYGA
========================================= */

const backHomeButton =
    document.getElementById(
        "backHomeButton"
    );


if (backHomeButton) {

    backHomeButton.addEventListener(
        "click",
        function() {

            saveGame();


            showScreen(
                homeScreen
            );

        }
    );

}


/* =========================================
   🛍️ DO‘KON
========================================= */

const shopButton =
    document.getElementById(
        "shopButton"
    );


if (shopButton) {

    shopButton.addEventListener(
        "click",
        function() {

            updateScore();


            showScreen(
                shopScreen
            );


            updateShop();

        }
    );

}


/* =========================================
   🎒 SOVRINLAR
========================================= */

const inventoryButton =
    document.getElementById(
        "inventoryButton"
    );


if (inventoryButton) {

    inventoryButton.addEventListener(
        "click",
        function() {

            showScreen(
                inventoryScreen
            );


            renderInventory();

        }
    );

}


/* =========================================
   🏆 BOSQICHLAR
========================================= */

const levelsButton =
    document.getElementById(
        "levelsButton"
    );


if (levelsButton) {

    levelsButton.addEventListener(
        "click",
        function() {

            showScreen(
                levelsScreen
            );


            updateLevels();

        }
    );

}


/* =========================================
   ← ORQAGA
========================================= */

document
    .querySelectorAll(".backButton")
    .forEach(
        function(button) {

            button.addEventListener(
                "click",
                function() {

                    showScreen(
                        homeScreen
                    );

                }
            );

        }
    );


/* =========================================
   🛍️ DO‘KON
========================================= */

function updateShop() {

    document
        .querySelectorAll(".buyButton")
        .forEach(
            function(button) {

                const item =
                    button.dataset.item;


                if (
                    ownedItems.includes(item)
                ) {

                    button.textContent =
                        "✅ Olingan";


                    button.classList.add(
                        "owned"
                    );

                }

                else {

                    const data =
                        ITEMS[item];


                    if (data) {

                        button.textContent =
                            `Sotib olish — ${data.price} ⭐`;

                    }

                    button.classList.remove(
                        "owned"
                    );

                }

            }
        );

}


/* =========================================
   💰 SOTIB OLISH
========================================= */

document
    .querySelectorAll(".buyButton")
    .forEach(
        function(button) {

            button.addEventListener(
                "click",
                function() {

                    const item =
                        button.dataset.item;


                    const data =
                        ITEMS[item];


                    if (!data) {

                        return;

                    }


                    /* Oldin olingan */

                    if (
                        ownedItems.includes(item)
                    ) {

                        alert(
                            "😊 Bu sovrin sizda bor!"
                        );

                        return;

                    }


                    /* Ball yetarli emas */

                    if (
                        score < data.price
                    ) {

                        alert(
                            `⭐ Sizga yana ${
                                data.price - score
                            } ball kerak!`
                        );

                        return;

                    }


                    /* Sotib olish */

                    score -= data.price;


                    ownedItems.push(
                        item
                    );


                    saveGame();

                    updateScore();

                    updateShop();

                    renderInventory();


                    speakText(
                        "Sovrin sotib olindi! Barakalla!"
                    );


                    alert(
                        `🎉 ${data.name} sotib olindi!`
                    );

                }
            );

        }
    );


/* =========================================
   🎒 INVENTAR
========================================= */

function renderInventory() {

    const grid =
        document.getElementById(
            "inventoryGrid"
        );


    if (!grid) {

        return;

    }


    grid.innerHTML =
        "";


    if (
        ownedItems.length === 0
    ) {

        grid.innerHTML = `

            <div
                class="inventory-item"
                style="grid-column:1/-1">

                <div class="inventory-icon">
                    🎁
                </div>

                <h3>
                    Hali sovrin yo‘q
                </h3>

                <p>
                    Misollarni yechib
                    ⭐ ball yig‘!
                </p>

            </div>

        `;


        return;

    }


    ownedItems.forEach(
        function(item) {

            const data =
                ITEMS[item];


            if (!data) {

                return;

            }


            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "inventory-item";


            const active =
                selectedItem === item;


            div.innerHTML = `

                <div class="inventory-icon">
                    ${data.icon}
                </div>

                <h3>
                    ${data.name}
                </h3>

                <button
                    class="equip-button ${
                        active
                        ? "active"
                        : ""
                    }"
                    data-item="${item}">

                    ${
                        active
                        ? "✅ Jihozlangan"
                        : "Jihozlash"
                    }

                </button>

            `;


            grid.appendChild(
                div
            );

        }
    );


    grid
        .querySelectorAll(
            ".equip-button"
        )
        .forEach(
            function(button) {

                button.addEventListener(
                    "click",
                    function() {

                        selectedItem =
                            button.dataset.item;


                        saveGame();


                        updateCharacter();


                        renderInventory();

                    }
                );

            }
        );

}


/* =========================================
   🐰 QAHRAMON
========================================= */

function updateCharacter() {

    let icon = "🐰";


    if (
        selectedItem === "car"
    ) {

        icon = "🚗";

    }

    else if (
        selectedItem === "cat"
    ) {

        icon = "🐱";

    }

    else if (
        selectedItem === "rocket"
    ) {

        icon = "🚀";

    }

    else if (
        selectedItem === "unicorn"
    ) {

        icon = "🦄";

    }

    else if (
        selectedItem === "king"
    ) {

        icon = "👑";

    }


    if (homeCharacter) {

        homeCharacter.textContent =
            icon;

    }


    if (gameCharacter) {

        gameCharacter.textContent =
            icon;

    }


    /* 🌈 KAMALAK FONI */

    if (
        selectedItem === "rainbow"
    ) {

        document.body.style.background =
            "linear-gradient(135deg,#ff9ecb,#ffe66d,#91dcff)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#ffe5ef,#fff1a8,#bde7ff)";

    }

}


/* =========================================
   🏆 BOSQICHLAR
========================================= */

function updateLevels() {

    document
        .querySelectorAll(".level-card")
        .forEach(
            function(card) {

                const cardLevel =
                    Number(
                        card.dataset.level
                    );


                const lock =
                    card.querySelector(
                        "strong"
                    );


                if (!lock) {

                    return;

                }


                if (
                    cardLevel <= level
                ) {

                    lock.textContent =
                        "🔓";

                }

                else {

                    lock.textContent =
                        "🔒";

                }

            }
        );

}


/* =========================================
   🎊 KONFETTI
========================================= */

function createConfetti() {

    const emojis = [
        "🎉",
        "⭐",
        "🎈",
        "✨",
        "💖",
        "🌟"
    ];


    for (
        let i = 0;
        i < 18;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );


        confetti.textContent =
            emojis[
                randomNumber(
                    0,
                    emojis.length - 1
                )
            ];


        confetti.style.position =
            "fixed";


        confetti.style.left =
            randomNumber(5, 95) + "%";


        confetti.style.top =
            "40%";


        confetti.style.fontSize =
            randomNumber(18, 30) + "px";


        confetti.style.zIndex =
            "9999";


        confetti.style.pointerEvents =
            "none";


        confetti.style.transition =
            "all 1s ease";


        document.body.appendChild(
            confetti
        );


        setTimeout(
            function() {

                confetti.style.top =
                    "105%";


                confetti.style.transform =
                    `rotate(
                        ${randomNumber(180, 720)}deg
                    )`;


                confetti.style.opacity =
                    "0";

            },
            50
        );


        setTimeout(
            function() {

                confetti.remove();

            },
            1200
        );

    }

}


/* =========================================
   🚀 BOSHLANG‘ICH HOLAT
========================================= */

updateScore();

updateCharacter();

updateShop();

updateLevels();

renderInventory();