// Learn With Arthur: quiz and lock system
// Progress is saved in the browser's localStorage.

const KEY = 'lwa-passed';

function getPassed() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {
    return [];
  }
}

function markPassed(level) {
  const passed = getPassed();
  if (!passed.includes(level)) {
    passed.push(level);
    localStorage.setItem(KEY, JSON.stringify(passed));
  }
}

function isUnlocked(level) {
  if (level === 1) return true;
  return getPassed().includes(level - 1);
}

// Lesson pages: block the page if the lesson is still locked.
function guardLesson() {
  const page = document.body.dataset.level;
  if (!page) return;
  const level = Number(page);
  if (!isUnlocked(level)) {
    document.body.innerHTML =
      '<main class="lesson"><div class="challenge">' +
      '<span class="level">Locked</span>' +
      '<p>Pass the quiz in Level ' + (level - 1) + ' to unlock this lesson.</p>' +
      '<p><a href="index.html">Back to all lessons</a></p>' +
      '</div></main>';
  }
}

// Quiz box on a lesson page.
function setupQuiz() {
  const box = document.getElementById('quiz');
  if (!box) return;

  const level = Number(document.body.dataset.level);
  const answer = box.dataset.answer;
  const hint = box.dataset.hint;
  const nextPage = box.dataset.next;

  const buttons = box.querySelectorAll('.option');
  const message = box.querySelector('.quiz-message');
  const nextLink = box.querySelector('.next-lesson');

  function unlockNext() {
    nextLink.classList.remove('locked');
    if (nextPage) nextLink.setAttribute('href', nextPage);
  }

  if (getPassed().includes(level)) {
    message.textContent = 'You already passed this one. Nice!';
    unlockNext();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.value === answer) {
        message.textContent = 'Correct! Next lesson unlocked.';
        message.className = 'quiz-message good';
        markPassed(level);
        unlockNext();
      } else {
        message.textContent = 'Not quite. Hint: ' + hint + ' Try again!';
        message.className = 'quiz-message bad';
      }
    });
  });
}

// Home page: lock the cards that are not open yet.
function lockCards() {
  const cards = document.querySelectorAll('[data-level]');
  cards.forEach(function (card) {
    if (card.tagName === 'BODY') return;
    const level = Number(card.dataset.level);
    if (!isUnlocked(level)) {
      card.classList.add('locked');
      card.removeAttribute('href');
      const go = card.querySelector('.go');
      if (go) go.textContent = 'Locked \uD83D\uDD12';
    }
  });
}

guardLesson();
setupQuiz();
lockCards();