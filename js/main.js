// Год в подвале — чтобы не править вручную каждый январь.
(function () {
  var el = document.getElementById('year');
  if (el) {
    el.textContent = String(new Date().getFullYear());
  }
})();
