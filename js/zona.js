// Trova Krampus — pagine per zona: sposta le sfilate già passate in "Già svolte".
(function () {
  var oggi = new Date(); oggi.setHours(0, 0, 0, 0);
  var prossime = document.getElementById('prossime-zona');
  var svolte = document.getElementById('svolte-zona');
  if (!prossime || !svolte) return;
  var passate = [];
  prossime.querySelectorAll('li[data-data]').forEach(function (li) {
    if (new Date(li.dataset.data + 'T00:00') < oggi) { li.classList.add('passata'); passate.push(li); }
  });
  passate.reverse().forEach(function (li) { svolte.appendChild(li); });
  if (passate.length) document.getElementById('blocco-svolte').hidden = false;
  if (!prossime.children.length) {
    var p = document.createElement('p'); p.className = 'vuoto'; p.textContent = prossime.dataset.vuoto;
    prossime.replaceWith(p);
  }
})();
