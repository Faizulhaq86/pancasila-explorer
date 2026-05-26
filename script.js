const symbols = {
  bintang: {
    number: 1,
    icon: "⭐",
    title: "Bintang",
    sila: "Sila ke-1: Ketuhanan Yang Maha Esa",
    desc:
      "Bintang melambangkan cahaya Tuhan yang menjadi sumber segala kebenaran dan kebaikan. Sila ini mengajarkan kita untuk percaya dan bertakwa kepada Tuhan Yang Maha Esa serta menghargai kebebasan beribadah.",
    value: "Toleransi, saling menghormati, dan hidup rukun dalam perbedaan keyakinan.",
    short: "Melambangkan Ketuhanan Yang Maha Esa."
  },
  rantai: {
    number: 2,
    icon: "⛓️",
    title: "Rantai",
    sila: "Sila ke-2: Kemanusiaan yang Adil dan Beradab",
    desc:
      "Rantai melambangkan hubungan manusia yang saling membutuhkan. Mata rantai berbentuk bulat dan persegi menggambarkan laki-laki dan perempuan yang bekerja sama dengan adil.",
    value: "Saling menghargai, peduli, sopan, dan tidak membeda-bedakan sesama manusia.",
    short: "Melambangkan kemanusiaan yang adil dan beradab."
  },
  beringin: {
    number: 3,
    icon: "🌳",
    title: "Pohon Beringin",
    sila: "Sila ke-3: Persatuan Indonesia",
    desc:
      "Pohon beringin melambangkan tempat berteduh dan persatuan bangsa. Akar yang kuat menggambarkan keberagaman masyarakat Indonesia yang tetap menyatu.",
    value: "Cinta tanah air, menjaga persatuan, dan menghargai keberagaman budaya.",
    short: "Melambangkan persatuan Indonesia."
  },
  banteng: {
    number: 4,
    icon: "🐂",
    title: "Kepala Banteng",
    sila: "Sila ke-4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan",
    desc:
      "Banteng dikenal sebagai hewan yang suka berkumpul. Simbol ini menggambarkan semangat musyawarah, demokrasi, dan pengambilan keputusan bersama.",
    value: "Musyawarah, menghargai pendapat, dan mengambil keputusan dengan bijaksana.",
    short: "Melambangkan kerakyatan dan musyawarah."
  },
  padi: {
    number: 5,
    icon: "🌾",
    title: "Padi & Kapas",
    sila: "Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia",
    desc:
      "Padi dan kapas melambangkan kebutuhan dasar manusia, yaitu pangan dan sandang. Simbol ini mengingatkan pentingnya keadilan dan kesejahteraan bagi seluruh rakyat.",
    value: "Adil, suka menolong, bekerja keras, dan peduli terhadap kesejahteraan bersama.",
    short: "Melambangkan keadilan sosial bagi seluruh rakyat Indonesia."
  }
};

const quizzes = [
  {
    question: "Simbol bintang pada Garuda Pancasila melambangkan sila ke berapa?",
    answers: ["Sila ke-1", "Sila ke-2", "Sila ke-3", "Sila ke-5"],
    correct: 0
  },
  {
    question: "Rantai emas merupakan simbol dari nilai apa?",
    answers: ["Persatuan Indonesia", "Kemanusiaan yang adil dan beradab", "Keadilan sosial", "Ketuhanan"],
    correct: 1
  },
  {
    question: "Pohon beringin pada perisai Garuda melambangkan sila tentang...",
    answers: ["Persatuan Indonesia", "Musyawarah", "Ketuhanan", "Kesejahteraan"],
    correct: 0
  },
  {
    question: "Simbol kepala banteng berkaitan erat dengan nilai...",
    answers: ["Berdoa", "Musyawarah dan demokrasi", "Kebutuhan pangan", "Toleransi agama"],
    correct: 1
  },
  {
    question: "Padi dan kapas melambangkan sila ke-5, yaitu...",
    answers: ["Persatuan Indonesia", "Ketuhanan Yang Maha Esa", "Keadilan sosial bagi seluruh rakyat Indonesia", "Kemanusiaan"],
    correct: 2
  }
];

const panelIcon = document.getElementById("panelIcon");
const panelTitle = document.getElementById("panelTitle");
const panelSila = document.getElementById("panelSila");
const panelDesc = document.getElementById("panelDesc");
const panelValue = document.getElementById("panelValue");
const infoPanel = document.getElementById("infoPanel");

const symbolCards = document.getElementById("symbolCards");

function selectSymbol(key) {
  const data = symbols[key];

  panelIcon.textContent = data.icon;
  panelTitle.textContent = data.title;
  panelSila.textContent = data.sila;
  panelDesc.textContent = data.desc;
  panelValue.textContent = data.value;

  infoPanel.classList.remove("shake");
  void infoPanel.offsetWidth;
  infoPanel.classList.add("shake");

  document.querySelectorAll("[data-symbol]").forEach((el) => {
    el.classList.toggle("active", el.dataset.symbol === key);
  });
}

Object.entries(symbols).forEach(([key, item]) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-icon">${item.icon}</div>
    <h3>${item.number}. ${item.title}</h3>
    <p>${item.short}</p>
    <button type="button">Pelajari →</button>
  `;
  card.addEventListener("click", () => {
    selectSymbol(key);
    document.getElementById("eksplorasi").scrollIntoView({ behavior: "smooth" });
  });
  symbolCards.appendChild(card);
});

document.querySelectorAll("[data-symbol]").forEach((btn) => {
  btn.addEventListener("click", () => selectSymbol(btn.dataset.symbol));
});

let currentQuestion = 0;
let score = 0;
let hasAnswered = false;

const questionText = document.getElementById("questionText");
const answersEl = document.getElementById("answers");
const quizFeedback = document.getElementById("quizFeedback");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");

function renderQuestion() {
  const quiz = quizzes[currentQuestion];
  hasAnswered = false;
  questionText.textContent = quiz.question;
  questionCount.textContent = `Soal ${currentQuestion + 1} dari ${quizzes.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / quizzes.length) * 100}%`;
  quizFeedback.textContent = "";
  nextBtn.textContent = currentQuestion === quizzes.length - 1 ? "Lihat Hasil →" : "Selanjutnya →";

  answersEl.innerHTML = "";
  quiz.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    btn.addEventListener("click", () => chooseAnswer(btn, index));
    answersEl.appendChild(btn);
  });
}

function chooseAnswer(button, selectedIndex) {
  if (hasAnswered) return;

  hasAnswered = true;
  const quiz = quizzes[currentQuestion];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === quiz.correct) btn.classList.add("correct");
  });

  if (selectedIndex === quiz.correct) {
    score += 20;
    button.classList.add("correct");
    quizFeedback.textContent = "Benar! Jawabanmu tepat.";
    quizFeedback.style.color = "#2ea043";
  } else {
    button.classList.add("wrong");
    quizFeedback.textContent = "Belum tepat. Perhatikan jawaban yang berwarna hijau.";
    quizFeedback.style.color = "#d20714";
  }

  scoreText.textContent = `${score}/100`;
}

nextBtn.addEventListener("click", () => {
  if (!hasAnswered) {
    quizFeedback.textContent = "Pilih salah satu jawaban dulu, ya.";
    quizFeedback.style.color = "#d20714";
    return;
  }

  if (currentQuestion < quizzes.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    questionText.textContent =
      score >= 80
        ? "Hebat! Kamu sudah memahami simbol-simbol Pancasila dengan baik."
        : score >= 60
        ? "Bagus! Masih bisa ditingkatkan dengan membaca kembali bagian eksplorasi."
        : "Tetap semangat! Coba ulangi latihan setelah mempelajari simbol-simbolnya lagi.";

    answersEl.innerHTML = `
      <div class="answer-btn correct">Skor akhirmu: ${score}/100</div>
      <div class="answer-btn">Jumlah benar: ${score / 20} dari ${quizzes.length} soal</div>
    `;
    quizFeedback.textContent = "Klik tombol Ulangi untuk mencoba lagi.";
    quizFeedback.style.color = "#666";
    nextBtn.disabled = true;
  }
});

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  nextBtn.disabled = false;
  scoreText.textContent = "0/100";
  renderQuestion();
});

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navCta = document.querySelector(".nav-cta");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  navCta.classList.toggle("open");
});

document.querySelectorAll(".nav-menu a, .nav-cta").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navCta.classList.remove("open");
  });
});

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "beranda";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

renderQuestion();
selectSymbol("bintang");
