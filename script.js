const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section[id]")];

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);

  let currentSection = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) {
      currentSection = section.id;
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

document.getElementById("year").textContent = new Date().getFullYear();

const quizQuestions = [
  {
    question: "What is Narmin's university major?",
    options: ["Computer Science", "Electrical and Electronics Engineering", "Architecture", "Mechanical Engineering"],
    answer: 1
  },
  {
    question: "What is Narmin's DIM entrance exam score?",
    options: ["607.6", "667.6", "690.0", "700.0"],
    answer: 1
  },
  {
    question: "How many years did Narmin practice rhythmic gymnastics professionally?",
    options: ["5 years", "7 years", "10 years", "12 years"],
    answer: 2
  },
  {
    question: "Which subjects are Narmin's favourites?",
    options: ["Chemistry and Biology", "History and Literature", "Advanced Mathematics and Physics", "Art and Music"],
    answer: 2
  },
  {
    question: "What is Narmin's long-term career goal?",
    options: ["Become a Chief Engineer", "Become a professional athlete", "Become a school teacher", "Become a travel photographer"],
    answer: 0
  }
];

const quizContent = document.getElementById("quiz-content");
const quizScore = document.getElementById("quiz-score");
const quizProgress = document.getElementById("quiz-progress");
let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  answered = false;
  const item = quizQuestions[currentQuestion];
  quizScore.textContent = `${score} / ${quizQuestions.length}`;
  quizProgress.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

  quizContent.innerHTML = `
    <div class="quiz-meta">Question ${currentQuestion + 1} of ${quizQuestions.length}</div>
    <h4>${item.question}</h4>
    <div class="quiz-options">
      ${item.options.map((option, index) => `
        <button class="quiz-option" type="button" data-index="${index}">
          <span>${String.fromCharCode(65 + index)}</span>
          ${option}
        </button>
      `).join("")}
    </div>
    <div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div>
  `;

  document.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(button));
  });
}

function selectAnswer(selectedButton) {
  if (answered) return;
  answered = true;

  const selectedIndex = Number(selectedButton.dataset.index);
  const correctIndex = quizQuestions[currentQuestion].answer;
  const options = [...document.querySelectorAll(".quiz-option")];
  const feedback = document.getElementById("quiz-feedback");

  options.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) button.classList.add("correct");
  });

  if (selectedIndex === correctIndex) {
    score += 1;
    selectedButton.classList.add("selected-correct");
    feedback.className = "quiz-feedback success";
    feedback.innerHTML = `<strong>Correct!</strong> Great job.`;
  } else {
    selectedButton.classList.add("incorrect");
    feedback.className = "quiz-feedback error";
    feedback.innerHTML = `<strong>Not quite.</strong> The correct answer is highlighted.`;
  }

  quizScore.textContent = `${score} / ${quizQuestions.length}`;
  feedback.innerHTML += `
    <button class="quiz-next" type="button">
      ${currentQuestion === quizQuestions.length - 1 ? "See my result" : "Next question"} <span aria-hidden="true">→</span>
    </button>
  `;
  feedback.querySelector(".quiz-next").addEventListener("click", () => {
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
    } else {
      renderFinal();
    }
  });
}

function renderFinal() {
  quizProgress.style.width = "100%";
  quizScore.textContent = `${score} / ${quizQuestions.length}`;

  let title = "Keep discovering";
  let message = "You know a little more about Narmin now.";
  if (score === quizQuestions.length) {
    title = "Perfect score!";
    message = "You discovered Narmin beautifully.";
  } else if (score >= 3) {
    title = "Great result!";
    message = "You paid close attention to Narmin's story.";
  }

  quizContent.innerHTML = `
    <div class="quiz-result">
      <span class="quiz-result-score">${score}</span>
      <div>
        <p class="quiz-meta">Final score</p>
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
      <button class="quiz-restart" type="button">Play again <span aria-hidden="true">↻</span></button>
    </div>
  `;
  quizContent.querySelector(".quiz-restart").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    renderQuestion();
  });
}

if (quizContent) renderQuestion();