const lockRules = [
  { page: 'lesson-2.html', needs: 'lesson1Passed' },
  { page: 'lesson-3.html', needs: 'lesson2Passed' }
];

lockRules.forEach(function (rule) {
  const link = document.querySelector('a[href="' + rule.page + '"]');
  if (link && localStorage.getItem(rule.needs) !== 'yes') {
    link.classList.add('card-locked');
  }
});