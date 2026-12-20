"use strict";

const menuButton = document.querySelector(".menu-button");
const primaryNav = document.querySelector(".primary-nav");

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
}

passwordInput.addEventListener("input", updatePasswordDemo);

const checkboxes = [...document.querySelectorAll("#security-checklist input")];
const checkCount = document.querySelector("#check-count");
const checkProgress = document.querySelector("#check-progress");
const checklistMessage = document.querySelector("#checklist-message");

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
}

checkboxes.forEach((item) => item.addEventListener("change", updateChecklist));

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
  }
];

const quizStep = document.querySelector("#quiz-step");
const quizDots = [...document.querySelectorAll(".quiz-dots span")];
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
let score = 0;

function renderQuizMessage() {
  const message = quizMessages[quizIndex];
  quizStep.textContent = `Message ${quizIndex + 1} of ${quizMessages.length}`;
  senderAvatar.textContent = message.initial;
  senderName.textContent = message.sender;
  senderAddress.textContent = message.address;
  messageContent.textContent = message.content;
  quizDots.forEach((dot, index) => dot.classList.toggle("active", index <= quizIndex));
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
  }
});

quizRestart.addEventListener("click", () => {
  quizIndex = 0;
  score = 0;
  quizResult.hidden = true;
  renderQuizMessage();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
updatePasswordDemo();
updateChecklist();
renderQuizMessage();
