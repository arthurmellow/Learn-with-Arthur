const lockRules = [
  { page: 'lesson-2.html', needs: 'lesson1Passed' },
  { page: 'lesson-3.html', needs: 'lesson2Passed' },
  { page: 'lesson-4.html', needs: 'lesson3Passed' },
  { page: 'lesson-5.html', needs: 'lesson4Passed' },
  { page: 'lesson-6.html', needs: 'lesson5Passed' },
  { page: 'lesson-7.html', needs: 'lesson6Passed' },
  { page: 'lesson-8.html', needs: 'lesson7Passed' },
  { page: 'lesson-9.html', needs: 'lesson8Passed' }
];

lockRules.forEach(function (rule) {
  const link = document.querySelector('a[href="' + rule.page + '"]');
  if (link && localStorage.getItem(rule.needs) !== 'yes') {
    link.classList.add('card-locked');
  }
});