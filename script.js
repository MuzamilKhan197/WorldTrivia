console.log("Script loaded successfully!");

/* =========================
   GLOBAL STATE
========================= */
let questions = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;
let category = "history";

/* =========================
   QUIZ DATA
========================= */
const quizData = {
    history: [
        { q: "Who built the Colosseum?", options: ["Romans", "Greeks", "Egyptians"], answer: "Romans" },
        { q: "World War 1 started in?", options: ["1914", "1939", "1905"], answer: "1914" },
        { q: "Who discovered America?", options: ["Columbus", "Marco Polo", "Newton"], answer: "Columbus" },
        { q: "First President of USA?", options: ["George Washington", "Lincoln", "Jefferson"], answer: "George Washington" },
        { q: "Pyramids built in?", options: ["Egypt", "Rome", "India"], answer: "Egypt" },
        { q: "Great Wall located in?", options: ["China", "India", "Japan"], answer: "China" },
        { q: "World War 2 ended in?", options: ["1945", "1939", "1950"], answer: "1945" },
        { q: "Who was Napoleon?", options: ["French Emperor", "King of England", "Roman General"], answer: "French Emperor" },
        { q: "Mahatma Gandhi was from?", options: ["India", "Pakistan", "Nepal"], answer: "India" },
        { q: "Berlin Wall fell in?", options: ["1989", "1975", "1991"], answer: "1989" },
        { q: "First human in space?", options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin"], answer: "Yuri Gagarin" },
        { q: "Titanic sank in?", options: ["1912", "1905", "1920"], answer: "1912" },
        { q: "Roman Empire fell in?", options: ["476 AD", "1492", "1200 AD"], answer: "476 AD" },
        { q: "Hitler nationality?", options: ["German", "Austrian", "Italian"], answer: "Austrian" },
        { q: "Cold War was between?", options: ["USA & USSR", "USA & China", "UK & France"], answer: "USA & USSR" },
        { q: "First World War was also called?", options: ["Great War", "Cold War", "Civil War"], answer: "Great War" },
        { q: "Independence of USA year?", options: ["1776", "1789", "1801"], answer: "1776" },
        { q: "Cleopatra was queen of?", options: ["Egypt", "Greece", "Rome"], answer: "Egypt" },
        { q: "Christopher Columbus sailed for?", options: ["Spain", "England", "France"], answer: "Spain" },
        { q: "The Renaissance began in?", options: ["Italy", "France", "Germany"], answer: "Italy" }
    ],

    geography: [
        { q: "Capital of France?", options: ["Paris", "Rome", "Berlin"], answer: "Paris" },
        { q: "Largest ocean?", options: ["Pacific", "Atlantic", "Indian"], answer: "Pacific" },
        { q: "Largest desert?", options: ["Sahara", "Gobi", "Kalahari"], answer: "Sahara" },
        { q: "Mount Everest is in?", options: ["Nepal", "India", "China"], answer: "Nepal" },
        { q: "Longest river?", options: ["Nile", "Amazon", "Yangtze"], answer: "Nile" },
        { q: "Capital of Pakistan?", options: ["Islamabad", "Karachi", "Lahore"], answer: "Islamabad" },
        { q: "Country shaped like a boot?", options: ["Italy", "Spain", "Greece"], answer: "Italy" },
        { q: "Largest country?", options: ["Russia", "USA", "Canada"], answer: "Russia" },
        { q: "Smallest country?", options: ["Vatican", "Monaco", "Malta"], answer: "Vatican" },
        { q: "Amazon rainforest is in?", options: ["South America", "Africa", "Asia"], answer: "South America" },
        { q: "Capital of Japan?", options: ["Tokyo", "Seoul", "Beijing"], answer: "Tokyo" },
        { q: "Sahara is located in?", options: ["Africa", "Asia", "Australia"], answer: "Africa" },
        { q: "Which continent is Australia?", options: ["Australia", "Europe", "Asia"], answer: "Australia" },
        { q: "Capital of USA?", options: ["Washington DC", "New York", "Los Angeles"], answer: "Washington DC" },
        { q: "Great Barrier Reef is in?", options: ["Australia", "USA", "India"], answer: "Australia" },
        { q: "River Thames is in?", options: ["UK", "France", "USA"], answer: "UK" },
        { q: "Biggest continent?", options: ["Asia", "Africa", "Europe"], answer: "Asia" },
        { q: "Dead Sea is between?", options: ["Jordan & Israel", "India & Pakistan", "USA & Canada"], answer: "Jordan & Israel" },
        { q: "Capital of China?", options: ["Beijing", "Shanghai", "Hong Kong"], answer: "Beijing" },
        { q: "Niagara Falls is between?", options: ["USA & Canada", "USA & Mexico", "France & Germany"], answer: "USA & Canada" }
    ],

    science: [
        { q: "H2O is?", options: ["Water", "Oxygen", "Hydrogen"], answer: "Water" },
        { q: "Sun is a?", options: ["Star", "Planet", "Moon"], answer: "Star" },
        { q: "Human heart has how many chambers?", options: ["4", "2", "3"], answer: "4" },
        { q: "Planet closest to Sun?", options: ["Mercury", "Venus", "Earth"], answer: "Mercury" },
        { q: "Gas we breathe?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen"], answer: "Oxygen" },
        { q: "Speed of light?", options: ["300,000 km/s", "150,000 km/s", "1,000 km/s"], answer: "300,000 km/s" },
        { q: "Human body bones?", options: ["206", "150", "300"], answer: "206" },
        { q: "Plants make food via?", options: ["Photosynthesis", "Respiration", "Digestion"], answer: "Photosynthesis" },
        { q: "Largest organ?", options: ["Skin", "Heart", "Liver"], answer: "Skin" },
        { q: "Earth is a?", options: ["Planet", "Star", "Galaxy"], answer: "Planet" },
        { q: "Chemical symbol for gold?", options: ["Au", "Ag", "Go"], answer: "Au" },
        { q: "Boiling point of water?", options: ["100°C", "0°C", "50°C"], answer: "100°C" },
        { q: "Earth revolves around?", options: ["Sun", "Moon", "Mars"], answer: "Sun" },
        { q: "Human DNA is in?", options: ["Nucleus", "Heart", "Blood"], answer: "Nucleus" },
        { q: "Force that pulls objects?", options: ["Gravity", "Magnetism", "Friction"], answer: "Gravity" },
        { q: "Electric unit?", options: ["Ampere", "Volt", "Watt"], answer: "Ampere" },
        { q: "Water freezes at?", options: ["0°C", "100°C", "10°C"], answer: "0°C" },
        { q: "Human lungs used for?", options: ["Breathing", "Digestion", "Pumping blood"], answer: "Breathing" },
        { q: "Atom is made of?", options: ["Protons, Neutrons, Electrons", "Cells", "Molecules only"], answer: "Protons, Neutrons, Electrons" },
        { q: "Galaxy we live in?", options: ["Milky Way", "Andromeda", "Solar"], answer: "Milky Way" }
    ]
};

/* =========================
   CATEGORY
========================= */
function getCategory() {
    const params = new URLSearchParams(window.location.search);
    return params.get("category") || "history";
}

/* =========================
   THEME
========================= */
function initTheme() {
    const toggleTheme = (e) => {
        e?.preventDefault();

        document.body.classList.toggle("dark");

        localStorage.setItem(
            "theme",
            document.body.classList.contains("dark") ? "dark" : "light"
        );
    };

    document.getElementById("themeBtn")?.addEventListener("click", toggleTheme);
    document.getElementById("themeBtnDropdown")?.addEventListener("click", toggleTheme);

    document.body.classList.toggle("dark", localStorage.getItem("theme") === "dark");
}

/* =========================
   DROPDOWN
========================= */
function initDropdown() {
    const hamburger = document.getElementById("hamburger");
    const dropdown = document.getElementById("dropdownMenu");

    if (!hamburger || !dropdown) return;

    const icon = hamburger.querySelector("i");

    hamburger.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("active");

        icon?.classList.toggle("fa-bars");
        icon?.classList.toggle("fa-xmark");
    });

    document.addEventListener("click", () => {
        dropdown.classList.remove("active");
        icon?.classList.add("fa-bars");
        icon?.classList.remove("fa-xmark");
    });
}

/* =========================
   COUNTER
========================= */
function animateCounter(id, target) {
    const el = document.getElementById(id);
    if (!el) return;

    let count = 0;

    const interval = setInterval(() => {
        el.textContent = count++;
        if (count > target) clearInterval(interval);
    }, 10);
}

/* =========================
   QUIZ INIT
========================= */
function initQuiz() {
    const questionEl = document.getElementById("question");
    if (!questionEl) return;

    category = getCategory();

    const title = document.getElementById("quizTitle");
    if (title) title.textContent = category.toUpperCase() + " QUIZ";

    questions = [...(quizData[category] || [])]
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    currentIndex = 0;
    score = 0;

    loadQuestion();
}

/* =========================
   LOAD QUESTION
========================= */
function loadQuestion() {
    const q = questions[currentIndex];

    if (!q) return showResult();

    document.getElementById("question").textContent = q.q;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;

        btn.onclick = () => {
            if (opt === q.answer) score++;
            nextQuestion();
        };

        optionsDiv.appendChild(btn);
    });

    startTimer();
}

/* =========================
   NEXT QUESTION
========================= */
function nextQuestion() {
    currentIndex++;
    loadQuestion();
}

/* =========================
   TIMER
========================= */
function startTimer() {
    clearInterval(timer);
    timeLeft = 30;

    timer = setInterval(() => {
        const timerEl = document.getElementById("timer");
        if (timerEl) timerEl.textContent = `Time: ${timeLeft}`;

        timeLeft--;

        if (timeLeft < 0) {
            nextQuestion();
        }
    }, 1000);
}

/* =========================
   RESULT
========================= */
function showResult() {
    clearInterval(timer);

    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("finalScore").textContent =
        `Your Score: ${score} / ${questions.length}`;
}

/* =========================
   TRIVIA FILTER
========================= */
function filterTrivia(cat) {
    document.querySelectorAll(".trivia-card").forEach(card => {
        card.style.display =
            cat === "all" || card.classList.contains(cat)
                ? "block"
                : "none";
    });
}

/* =========================
   SUBSCRIBE
========================= */
function initSubscribe() {
    const form = document.getElementById("subscribeForm");
    const msg = document.getElementById("successMsg");
    const emailInput = document.getElementById("email");

    if (!form || !msg || !emailInput) return;

    if (form.dataset.bound) return;
    form.dataset.bound = "true";

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        msg.textContent = "";

        if (!email) {
            msg.textContent = "❌ Email cannot be empty!";
            msg.style.color = "red";
            return;
        }

        if (!valid) {
            msg.textContent = "❌ Invalid email!";
            msg.style.color = "red";
            return;
        }

        msg.textContent = "✅ Subscribed successfully!";
        msg.style.color = "green";

        form.reset();
    });
}

/* =========================
   CONTACT FORM
========================= */
function initContactForm() {
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("contactMsg");

    if (!form || !msg) return;

    if (!window.emailjsInitDone) {
        emailjs.init("1a4LFiRqWbWjoz5of");
        window.emailjsInitDone = true;
    }

    if (form.dataset.initialized) return;
    form.dataset.initialized = "true";

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            msg.textContent = "❌ Fill all fields!";
            msg.style.color = "red";
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            msg.textContent = "❌ Invalid email!";
            msg.style.color = "red";
            return;
        }

        msg.textContent = "📨 Sending...";
        msg.style.color = "blue";

        try {
            await emailjs.send("service_lvp58ud", "template_86rc4as", {
                from_name: name,
                from_email: email,
                message
            });

            await emailjs.send("service_lvp58ud", "template_urir3cc", {
                to_name: name,
                to_email: email,
                message
            });

            msg.textContent = "✅ Sent + Auto reply delivered!";
            msg.style.color = "green";

            form.reset();
        } catch (err) {
            console.error(err);
            msg.textContent = "❌ Failed to send message";
            msg.style.color = "red";
        }
    });
}

/* =========================
   COUNTERS
========================= */
function runCounters() {
    animateCounter("c1", 500);
    animateCounter("c2", 100);
    animateCounter("c3", 50);
}

/* =========================
   INIT ALL
========================= */
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initDropdown();
    initSubscribe();
    initContactForm();
    initQuiz();
    runCounters();

    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) nextBtn.addEventListener("click", nextQuestion);
});
/* ========================= ADMIN PANEL ========================= */

const ADMIN_EMAIL = "muziadmin@gmail.com";
const ADMIN_PASS = "admin12";

/* ========================= DUMMY DATA (AUTO LOAD) ========================= */
function initDummyData() {
  if (!localStorage.getItem("messages")) {
    const dummyMessages = [
      {
        name: "Ali Khan",
        email: "ali@example.com",
        message: "Hello admin, great website!",
        time: "2026-04-21 10:30 AM"
      },
      {
        name: "Sara Ahmed",
        email: "sara@example.com",
        message: "I love the quiz section 😍",
        time: "2026-04-21 11:10 AM"
      },
      {
        name: "John Smith",
        email: "john@example.com",
        message: "Can you add more categories?",
        time: "2026-04-21 12:00 PM"
      },
      {
        name: "Ayesha",
        email: "ayesha@example.com",
        message: "Dark mode is awesome 🔥",
        time: "2026-04-21 01:20 PM"
      }
    ];

    localStorage.setItem("messages", JSON.stringify(dummyMessages));
  }
}

/* ========================= LOGIN ========================= */
function login() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
    sessionStorage.setItem("auth", "true"); // ✅ session storage
    showPanel();
  } else {
    document.getElementById("msg").innerText = "❌ Wrong credentials";
  }
}

/* ========================= SHOW PANEL ========================= */
function showPanel() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("panel").classList.remove("hidden");
  loadMessages();
}

/* ========================= LOGOUT ========================= */
function logout() {
  sessionStorage.removeItem("auth"); // ✅ reset on refresh/logout
  location.reload();
}

/* ========================= LOAD MESSAGES ========================= */
function loadMessages() {
  const data = JSON.parse(localStorage.getItem("messages")) || [];
  const table = document.getElementById("messageTable");

  table.innerHTML = "";

  data.forEach(msg => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${msg.name}</td>
      <td>${msg.email}</td>
      <td>${msg.message}</td>
      <td>${msg.time}</td>
    `;

    table.appendChild(row);
  });
}

/* ========================= CLEAR MESSAGES ========================= */
function clearMessages() {
  localStorage.removeItem("messages");
  initDummyData();
  loadMessages();
}

/* ========================= AUTO LOAD ========================= */
window.onload = function () {
  initDummyData();

  // ✅ refresh pe login required
  if (sessionStorage.getItem("auth") === "false") {
    showPanel();
  } else {
    document.getElementById("loginBox").style.display = "flex";
    document.getElementById("panel").classList.add("hidden");
  }
};

/* ========================= AUTO REFRESH TABLE ========================= */
setInterval(loadMessages, 2000);