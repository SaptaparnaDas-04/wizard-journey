let selectedSchool = "";
let selectedHouse = "";
let selectedRole = "";
let selectedWand = "";
let selectedPatronus = "";
let selectedSubject = "";
let selectedCareer = "";

// Page navigation
function nextPage(current) {
    document.getElementById("page" + current).classList.remove("active");
    document.getElementById("page" + (current + 1)).classList.add("active");
}

let currentPage = 1;

// Smooth page switch
function goToPage(pageNumber) {
    const current = document.querySelector(".page.active");
    const next = document.getElementById("page" + pageNumber);

    current.classList.remove("active");

    setTimeout(() => {
        current.style.display = "none";
        next.style.display = "block";

        setTimeout(() => {
            next.classList.add("active");
        }, 50);

    }, 400);

    currentPage = pageNumber;
}

// School result 
function selectSchool() {
    let answers = document.querySelectorAll('#schoolForm input[type="radio"]:checked');

    if (answers.length < 3) {
        document.getElementById("schoolResult").innerText = "Please answer all questions!";
        return;
    }

    let scores = {
        hogwarts: 0,
        beauxbatons: 0,
        durmstrang: 0
    };

    answers.forEach(ans => {
        scores[ans.value]++;
    });

    let school = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    let resultText = "";

    if (school === "hogwarts") resultText = "You belong to Hogwarts 🏰";
    if (school === "beauxbatons") resultText = "You belong to Beauxbatons ✨";
    if (school === "durmstrang") resultText = "You belong to Durmstrang 🔥";

    selectedSchool = resultText;

    document.getElementById("schoolResult").innerText = resultText;

    // 👉 MOVE TO NEXT PAGE AFTER 2 SECONDS
    setTimeout(() => {
        nextPage(1);
    }, 2000);
}

// House sorting 
function showHouseResult() {
    let answers = document.querySelectorAll('#quizForm input[type="radio"]:checked');

    if (answers.length < 7) {
        document.getElementById("result").innerText = "Please answer all questions!";
        return;
    }

    let scores = { gryff: 0, raven: 0, huff: 0, slyth: 0 };

    answers.forEach(ans => {
        scores[ans.value]++;
    });

    let house = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    let resultText = "";

    if (house === "gryff") resultText = "You belong to Gryffindor 🦁";
    if (house === "raven") resultText = "You belong to Ravenclaw 🦅";
    if (house === "huff") resultText = "You belong to Hufflepuff 🦡";
    if (house === "slyth") resultText = "You belong to Slytherin 🐍";

    selectedHouse = resultText;

    document.getElementById("result").innerText = resultText;

    // Optional: move to next page after 2 sec
    setTimeout(() => {
        nextPage(2);
    }, 2000);
}

// Quidditch role 
function showQuidditchResult() {
    let answers = document.querySelectorAll('#quidditchForm input[type="radio"]:checked');

    if (answers.length < 4) {
        document.getElementById("quidditchResult").innerText = "Please answer all questions!";
        return;
    }

    let scores = {
        seeker: 0,
        chaser: 0,
        beater: 0,
        keeper: 0
    };

    answers.forEach(ans => {
        scores[ans.value]++;
    });

    let role = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    let resultText = "";

    if (role === "seeker") resultText = "You are a Seeker 🟡";
    if (role === "chaser") resultText = "You are a Chaser 🔵";
    if (role === "beater") resultText = "You are a Beater 🔴";
    if (role === "keeper") resultText = "You are a Keeper 🟢";

    selectedRole = resultText;

    document.getElementById("quidditchResult").innerText = resultText;

    // Optional: move to next page after 2 sec
    setTimeout(() => {
        nextPage(3);
    }, 2000);
}

// Wand selection 
function showWandResult() {
    let answers = document.querySelectorAll('#wandForm input[type="radio"]:checked');

    if (answers.length < 3) {
        document.getElementById("wandResult").innerText = "Please answer all questions!";
        return;
    }

    let woodScores = { oak: 0, willow: 0, yew: 0 };
    let core = "";

    answers.forEach(ans => {
        if (ans.value === "phoenix" || ans.value === "dragon" || ans.value === "unicorn") {
            core = ans.value;
        } else {
            woodScores[ans.value]++;
        }
    });

    let wood = Object.keys(woodScores).reduce((a, b) => woodScores[a] > woodScores[b] ? a : b);

    let woodText = "";
    let coreText = "";

    if (wood === "oak") woodText = "Oak (Strength & Protection)";
    if (wood === "willow") woodText = "Willow (Healing & Flexibility)";
    if (wood === "yew") woodText = "Yew (Power & Mystery)";

    if (core === "phoenix") coreText = "Phoenix Feather (Independent)";
    if (core === "dragon") coreText = "Dragon Heartstring (Powerful)";
    if (core === "unicorn") coreText = "Unicorn Hair (Pure & Consistent)";

    selectedWand = woodText + " with " + coreText;

    document.getElementById("wandResult").innerText = "🪄 Your Wand: " + selectedWand;

    // Move to final page
    setTimeout(() => {
        nextPage(4);
    }, 2000);
}

// Patronus selection 
function showPatronusResult() {
    let answers = document.querySelectorAll('#patronusForm input[type="radio"]:checked');

    if (answers.length < 3) {
        document.getElementById("patronusResult").innerText = "Please answer all questions!";
        return;
    }

    let scores = {
        dog: 0,
        cat: 0,
        stag: 0
    };

    answers.forEach(ans => {
        scores[ans.value]++;
    });

    let patronus = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    let resultText = "";

    if (patronus === "dog") resultText = "🐶 Dog (Loyal & Protective)";
    if (patronus === "cat") resultText = "🐱 Cat (Independent & Curious)";
    if (patronus === "stag") resultText = "🦌 Stag (Brave Leader)";

    // ✅ store for final page
    selectedPatronus = resultText;

    let resultDiv = document.getElementById("patronusResult");
    resultDiv.innerText = "✨ Your Patronus: " + resultText;

    // go to final page
    setTimeout(() => {
        nextPage(5);
    }, 2000);
}

// Subject selection 
function showSubjectResult() {
    let answers = document.querySelectorAll('#subjectForm input[type="radio"]:checked');

    if (answers.length < 3) {
        document.getElementById("subjectResult").innerText = "Please answer all questions!";
        return;
    }

    let scores = {
        potions: 0,
        defense: 0,
        charms: 0,
        transfiguration: 0
    };

    answers.forEach(ans => {
        scores[ans.value]++;
    });

    let subject = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    let resultText = "";

    if (subject === "potions") resultText = "🧪 Potions (Precision & Patience)";
    if (subject === "defense") resultText = "🛡️ Defense Against the Dark Arts (Courage & Action)";
    if (subject === "charms") resultText = "✨ Charms (Creativity)";
    if (subject === "transfiguration") resultText = "🔮 Transfiguration (Intelligence & Discipline)";

    // ✅ store for final page
    selectedSubject = resultText;

    let resultDiv = document.getElementById("subjectResult");
    resultDiv.innerText = "📚 Your Favorite Subject: " + resultText;

    // move to next page or final
    setTimeout(() => {
        nextPage(6); 
    }, 2000);
}

// Career selection
function showCareerResult() {
    let answers = document.querySelectorAll('#careerForm input[type="radio"]:checked');

    if (answers.length < 3) {
        document.getElementById("careerResult").innerText = "Please answer all questions!";
        return;
    }

    let scores = {
        auror: 0,
        healer: 0,
        professor: 0,
        dark: 0
    };

    answers.forEach(ans => {
        scores[ans.value]++;
    });

    let career = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    let resultText = "";

    if (career === "auror") resultText = "🛡️ Auror (Brave & Justice-driven)";
    if (career === "healer") resultText = "💚 Healer (Caring & Empathetic)";
    if (career === "professor") resultText = "📚 Professor (Knowledge-focused)";
    if (career === "dark") resultText = "🖤 Dark Wizard (Power-driven)";

    // ✅ store for final profile
    selectedCareer = resultText;

    let resultDiv = document.getElementById("careerResult");
    resultDiv.innerText = "🔮 Your Destiny: " + resultText;

    // move to final page
    setTimeout(() => {
        showFinalProfile();
    }, 2000);
}

// Final page
function showFinalProfile() {
    document.getElementById("page7").classList.remove("active");
    document.getElementById("resultPage").classList.add("active");

    document.getElementById("finalSchool").innerText = selectedSchool;
    document.getElementById("finalHouse").innerText = selectedHouse;
    document.getElementById("finalRole").innerText = selectedRole;
    document.getElementById("finalWand").innerText = selectedWand;
    document.getElementById("finalPatronus").innerText = selectedPatronus;
    document.getElementById("finalSubject").innerText = selectedSubject;
    document.getElementById("finalCareer").innerText = selectedCareer;

    // 🏫 School Images
    let schoolImg = document.getElementById("schoolImg");

    if (selectedSchool.includes("Hogwarts"))
        schoolImg.src = "hogwarts.png";

    if (selectedSchool.includes("Beauxbatons"))
        schoolImg.src = "beauxbatons.png";

    if (selectedSchool.includes("Durmstrang"))
        schoolImg.src = "durmstrang.png";


    // 🏠 House Images
    let houseImg = document.getElementById("houseImg");

    if (selectedHouse.includes("Gryffindor"))
        houseImg.src = "gryffindor.png";

    if (selectedHouse.includes("Ravenclaw"))
        houseImg.src = "ravenclaw.png";

    if (selectedHouse.includes("Hufflepuff"))
        houseImg.src = "hufflepuff.png";

    if (selectedHouse.includes("Slytherin"))
        houseImg.src = "slytherin.png";
}

// Restart button
function restartJourney() {
    location.reload();
}

// Sparkle effect
document.addEventListener("mousemove", function(e) {
  createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
  let sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");

  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 800);
}