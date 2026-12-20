"use strict";

const menuButton = document.querySelector(".menu-button");
const primaryNav = document.querySelector(".primary-nav");
const themeToggle = document.querySelector("#theme-toggle");

function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("CyberBrief could not save local progress.", error);
  }
}

function loadLocal(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn("CyberBrief could not read local progress.", error);
    return fallback;
  }
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  primaryNav.classList.toggle("open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("open");
  }
});

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.querySelector("span").textContent = isLight ? "☾" : "☼";
}

const savedTheme = loadLocal("cyberbrief-theme", "dark");
applyTheme(savedTheme);
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);
  saveLocal("cyberbrief-theme", theme);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-wrap")) {
    menuButton.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("open");
  }
});

const passwordInput = document.querySelector("#password-demo");
const togglePassword = document.querySelector("#toggle-password");
const strengthLabel = document.querySelector("#strength-label");
const strengthScore = document.querySelector("#strength-score");
const strengthBar = document.querySelector("#strength-bar");
const criteriaItems = [...document.querySelectorAll("#password-criteria li")];
const passwordScoreValue = document.querySelector("#password-score-value");

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.setAttribute("aria-pressed", String(!showing));
  togglePassword.setAttribute("aria-label", showing ? "Show sample password" : "Hide sample password");
});

function updatePasswordDemo() {
  const value = passwordInput.value;
  const rules = {
    length: value.length >= 12,
    case: /[a-z]/.test(value) && /[A-Z]/.test(value),
    number: /\d/.test(value),
    symbol: /[^A-Za-z0-9\s]/.test(value)
  };
  const score = Object.values(rules).filter(Boolean).length;
  const labels = ["No sample entered", "Very basic", "Getting better", "Good sample", "Strong sample"];
  const colors = ["#ff667f", "#ff667f", "#f9c56b", "#4ba4ff", "#20d4c7"];

  criteriaItems.forEach((item) => item.classList.toggle("met", rules[item.dataset.rule]));
  strengthLabel.textContent = value ? labels[score] : labels[0];
  strengthScore.textContent = `${score} / 4`;
  strengthBar.style.width = `${score * 25}%`;
  strengthBar.style.background = colors[score];
  passwordScoreValue.textContent = `${score * 25}%`;
  updateSecurityScore();
}

passwordInput.addEventListener("input", updatePasswordDemo);

const checkboxes = [...document.querySelectorAll("#security-checklist input")];
const checkCount = document.querySelector("#check-count");
const checkProgress = document.querySelector("#check-progress");
const checklistMessage = document.querySelector("#checklist-message");
const habitScore = document.querySelector("#habit-score");
const scoreValue = document.querySelector("#score-value");
const scoreRing = document.querySelector("#score-ring");
const scoreSummary = document.querySelector("#score-summary");
const quizScoreValue = document.querySelector("#quiz-score-value");
const savedChecklist = loadLocal("cyberbrief-checklist", []);

checkboxes.forEach((item) => {
  item.checked = savedChecklist.includes(item.value);
});

function updateChecklist() {
  const count = checkboxes.filter((item) => item.checked).length;
  checkCount.textContent = `${count} / ${checkboxes.length}`;
  checkProgress.style.width = `${(count / checkboxes.length) * 100}%`;
  checklistMessage.textContent =
    count === checkboxes.length
      ? "Great — you have covered the four core habits."
      : count === 0
        ? "Check each habit you already use."
        : `${checkboxes.length - count} habit${checkboxes.length - count === 1 ? "" : "s"} left to review.`;
  habitScore.textContent = `${Math.round((count / checkboxes.length) * 100)}%`;
  saveLocal("cyberbrief-checklist", checkboxes.filter((item) => item.checked).map((item) => item.value));
  updateSecurityScore();
}

checkboxes.forEach((item) => item.addEventListener("change", updateChecklist));

document.querySelector("#download-checklist").addEventListener("click", () => {
  const lines = ["CyberBrief — Personal Security Checklist", "", ...checkboxes.map((item) => {
    const label = item.closest("label").querySelector("strong").textContent;
    return `[${item.checked ? "x" : " "}] ${label}`;
  }), "", "Educational use only. No data was uploaded."];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cyberbrief-security-checklist.txt";
  link.click();
  URL.revokeObjectURL(url);
});

function updateSecurityScore() {
  const habitPercent = Math.round((checkboxes.filter((item) => item.checked).length / checkboxes.length) * 100);
  const passwordPercent = Number.parseInt(passwordScoreValue.textContent, 10) || 0;
  const quizPercent = Number.parseInt(quizScoreValue.textContent, 10) || 0;
  const total = Math.round(habitPercent * .45 + quizPercent * .35 + passwordPercent * .20);
  scoreValue.textContent = String(total);
  scoreRing.style.setProperty("--score", String(total));
  scoreSummary.textContent = total >= 80
    ? "Strong progress. Keep reviewing your habits and account settings."
    : total >= 50
      ? "Good foundation. Complete the remaining checkup steps."
      : "Start with the checklist and phishing quiz to improve your score.";
}

const quizMessages = [
  {
    initial: "N",
    sender: "Northwind Bank",
    address: "alerts@example.test",
    content: "Urgent: Your account has been limited. Confirm your identity within 30 minutes to avoid closure.",
    feedback: "A real bank would not pressure you to act within minutes. Open the bank's official app or type its known address yourself."
  },
  {
    initial: "P",
    sender: "Parcel Desk",
    address: "delivery@example.test",
    content: "Your package needs a small delivery fee. Tap here to pay before the parcel is returned.",
    feedback: "Unexpected fees and a link in a message are warning signs. Check your parcel status in the official carrier app or website."
  },
  {
    initial: "M",
    sender: "Maya from Work",
    address: "maya.work@example.test",
    content: "Hi, I sent you a document. Please open it and enter your work sign-in to view it.",
    feedback: "A document that asks for sign-in is risky. Confirm with Maya through a known channel and use the official company sign-in page."
  },
  {
    initial: "C",
    sender: "Cloud Space",
    address: "storage@example.test",
    content: "Your cloud storage is full. Sign in from this message to prevent permanent deletion.",
    feedback: "A storage warning may be real, but links in unexpected messages can be fake. Open the official cloud app to check your storage."
  },
  {
    initial: "H",
    sender: "Health Portal",
    address: "records@example.test",
    content: "You have a new health record. Use the attached file and enter your account details to view it.",
    feedback: "Do not enter account details through an attachment. Sign in through the official portal or contact the provider through a known number."
  },
  {
    initial: "S",
    sender: "Social Circle",
    address: "security@example.test",
    content: "Someone tried to sign in to your account. Reply with the code sent to your phone to secure it.",
    feedback: "Never share a sign-in code by reply. Use the official app, review active sessions, and change your password from a trusted device."
  }
];

const quizStep = document.querySelector("#quiz-step");
const quizDots = document.querySelector("#quiz-dots");
const senderAvatar = document.querySelector("#sender-avatar");
const senderName = document.querySelector("#sender-name");
const senderAddress = document.querySelector("#sender-address");
const messageContent = document.querySelector("#message-content");
const quizQuestion = document.querySelector("#quiz-question");
const quizFeedback = document.querySelector("#quiz-feedback");
const feedbackIcon = document.querySelector("#feedback-icon");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const quizNext = document.querySelector("#quiz-next");
const quizResult = document.querySelector("#quiz-result");
const quizScore = document.querySelector("#quiz-score");
const quizRestart = document.querySelector("#quiz-restart");
const answerButtons = [...document.querySelectorAll(".answer-button")];

let quizIndex = 0;
let score = Math.min(loadLocal("cyberbrief-quiz-score", 0), quizMessages.length);
quizScoreValue.textContent = `${Math.round((score / quizMessages.length) * 100)}%`;

function renderQuizMessage() {
  const message = quizMessages[quizIndex];
  quizStep.textContent = `Message ${quizIndex + 1} of ${quizMessages.length}`;
  senderAvatar.textContent = message.initial;
  senderName.textContent = message.sender;
  senderAddress.textContent = message.address;
  messageContent.textContent = message.content;
  quizDots.innerHTML = "";
  quizMessages.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.toggle("active", index <= quizIndex);
    quizDots.append(dot);
  });
  quizQuestion.hidden = false;
  quizFeedback.hidden = true;
  quizNext.hidden = true;
  answerButtons.forEach((button) => {
    button.disabled = false;
    button.setAttribute("aria-pressed", "false");
  });
}

answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const correct = button.dataset.answer === "verify";
    if (correct) score += 1;
    answerButtons.forEach((item) => {
      item.disabled = true;
      item.setAttribute("aria-pressed", String(item === button));
    });
    quizFeedback.hidden = false;
    quizFeedback.classList.toggle("wrong", !correct);
    feedbackIcon.textContent = correct ? "✓" : "!";
    feedbackTitle.textContent = correct ? "Good choice" : "Pause and verify";
    feedbackText.textContent = quizMessages[quizIndex].feedback;
    quizNext.hidden = false;
    quizNext.textContent = quizIndex === quizMessages.length - 1 ? "See my score →" : "Next message →";
  });
});

quizNext.addEventListener("click", () => {
  if (quizIndex < quizMessages.length - 1) {
    quizIndex += 1;
    renderQuizMessage();
  } else {
    quizQuestion.hidden = true;
    quizFeedback.hidden = true;
    quizNext.hidden = true;
    quizResult.hidden = false;
    quizScore.textContent = `You chose the safer option ${score} out of ${quizMessages.length} times.`;
    quizScoreValue.textContent = `${Math.round((score / quizMessages.length) * 100)}%`;
    saveLocal("cyberbrief-quiz-score", score);
    updateSecurityScore();
  }
});

quizRestart.addEventListener("click", () => {
  quizIndex = 0;
  score = 0;
  quizScoreValue.textContent = "0%";
  saveLocal("cyberbrief-quiz-score", 0);
  quizResult.hidden = true;
  renderQuizMessage();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const analyzerInput = document.querySelector("#message-analyzer");
const analyzerResult = document.querySelector("#analysis-result");
const analysisScore = document.querySelector("#analysis-score");
const analysisTitle = document.querySelector("#analysis-title");
const analysisText = document.querySelector("#analysis-text");
const analysisFlags = document.querySelector("#analysis-flags");

document.querySelector("#analyze-message").addEventListener("click", () => {
  const text = analyzerInput.value.trim();
  if (!text) {
    analyzerResult.hidden = false;
    analysisScore.textContent = "0";
    analysisTitle.textContent = "Add a sample";
    analysisText.textContent = "Paste a fictional message or link text first.";
    analysisFlags.innerHTML = "";
    return;
  }

  const checks = [
    { rule: /urgent|immediately|within \d+ minutes|act now|expires/i.test(text), label: "Uses urgency or a deadline" },
    { rule: /password|pin|verification code|sign-in|login|credit card|bank account/i.test(text), label: "Requests sensitive account details" },
    { rule: /click here|tap here|open this link|attached file/i.test(text), label: "Pushes you to click or open something" },
    { rule: /dear customer|dear user|hello friend|valued customer/i.test(text), label: "Uses a generic greeting" },
    { rule: /bit\.ly|tinyurl|t\.co|shorturl|goo\.gl/i.test(text), label: "Contains a shortened link" },
    { rule: /@example\.test|@[\w.-]+\.(?:xyz|top|click|loan)/i.test(text), label: "Contains an unusual or fictional sender domain" }
  ];
  const flags = checks.filter((check) => check.rule);
  analysisScore.textContent = String(flags.length);
  analysisTitle.textContent = flags.length >= 3 ? "High caution" : flags.length ? "Review carefully" : "Few common flags";
  analysisText.textContent = flags.length
    ? "This sample has warning signs. Verify through an official app or known address instead of using the message."
    : "No common warning signs were found, but this is only a simple pattern check—not a complete safety assessment.";
  analysisFlags.innerHTML = flags.map((check) => `<li>${check.label}</li>`).join("");
  analyzerResult.hidden = false;
});

updatePasswordDemo();
updateChecklist();
renderQuizMessage();
updateSecurityScore();
