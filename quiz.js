const quiz = document.getElementById('quiz');
const lessonNumber = quiz.dataset.lesson;
const feedback = document.getElementById('quiz-feedback');
const nextBtn = document.getElementById('next-btn');
const options = document.querySelectorAll('.quiz-option');
const hint = quiz.dataset.hint || 'Hint: have another look at the lesson, then try again.';

function unlock() {
  nextBtn.classList.remove('locked');
  nextBtn.textContent = nextBtn.textContent.replace(' 🔒', ' →');
  feedback.textContent = 'Correct! Nice work. Next lesson unlocked.';
}

if (localStorage.getItem('lesson' + lessonNumber + 'Passed') === 'yes') {
  unlock();
}

options.forEach(function (btn) {
  btn.addEventListener('click', function () {
    options.forEach(function (o) { o.classList.remove('correct', 'wrong'); });
    if (btn.dataset.correct === 'true') {
      btn.classList.add('correct');
      localStorage.setItem('lesson' + lessonNumber + 'Passed', 'yes');
      if (window.saveLessonToCloud) window.saveLessonToCloud(lessonNumber);
      unlock();
    } else {
      btn.classList.add('wrong');
      feedback.textContent = hint;
    }
  });
});