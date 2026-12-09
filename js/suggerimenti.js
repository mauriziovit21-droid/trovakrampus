// Trova Krampus — suggerimenti dei comuni mentre si scrive (home e mappa, IT e EN).
// Uso: <input data-suggerimenti data-luoghi="dati/luoghi/"> ; alla scelta l'input riceve l'evento «luogoscelto»
// con detail = { nome, zona, query, lat, lon }. Se nessuno lo gestisce (home), il modulo del campo viene inviato.
(function () {
  var LINGUA = document.documentElement.lang;
  var STATI = {
    en: { 'Carinzia': 'Carinthia', 'Stiria': 'Styria', 'Tirolo': 'Tyrol', 'Salisburgo': 'Salzburg', 'Alta Austria': 'Upper Austria', 'Bassa Austria': 'Lower Austria' },
    de: { 'Carinzia': 'Kärnten', 'Stiria': 'Steiermark', 'Tirolo': 'Tirol', 'Salisburgo': 'Salzburg', 'Alta Austria': 'Oberösterreich', 'Bassa Austria': 'Niederösterreich' }
  }[LINGUA] || {};
  var cache = {};

  function normale(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function zonaLeggibile(z) { return z.length === 2 ? z : STATI[z] || z; }

  function carica(cartella, testo) {
    var c = testo.charAt(0), l = c >= 'a' && c <= 'z' ? c : '_', url = cartella + l + '.json';
    if (!cache[url]) cache[url] = fetch(url).then(function (r) { return r.json(); }).catch(function () { delete cache[url]; return []; });
    return cache[url];
  }

  // Punteggio: abitanti, ma con la precedenza ai luoghi vicini alle Alpi orientali (dove sfilano i Krampus):
  // «port» propone Portogruaro prima di Portici.
  function punteggio(v) {
    var dLat = (v[1] - 46.4) * 111, dLon = (v[2] - 12.6) * 77, km = Math.sqrt(dLat * dLat + dLon * dLon);
    return Math.log((v[4] || 0) + 1) - km / 120;
  }
  // Prima i nomi uguali a quello scritto, poi quelli che iniziano così, ognuno per punteggio.
  function trova(lista, testo, quanti) {
    var esatti = [], inizio = [], visti = {};
    for (var i = 0; i < lista.length && esatti.length + inizio.length < 400; i++) {
      var v = lista[i], nomi = [v[0]].concat(v[5] || []);
      for (var k = 0; k < nomi.length; k++) {
        var x = normale(nomi[k]);
        if (x.indexOf(testo) !== 0) continue;
        var chiave = normale(v[0]) + '|' + v[3];
        if (visti[chiave]) break;
        visti[chiave] = 1;
        (x === testo ? esatti : inizio).push({ v: v, come: nomi[k] });
        break;
      }
    }
    // il nome esatto ha un vantaggio, ma una frazione minuscola non passa davanti a una città («vill» → Villach prima di Vill)
    esatti.forEach(function (t) { t.p = punteggio(t.v) + 3; });
    inizio.forEach(function (t) { t.p = punteggio(t.v); });
    return esatti.concat(inizio).sort(function (a, b) { return b.p - a.p; }).slice(0, quanti);
  }

  function aggancia(input) {
    var cartella = input.dataset.luoghi || 'dati/luoghi/';
    var ospite = input.parentNode; ospite.classList.add('sugg-ospite');
    var lista = document.createElement('ul');
    var id = 'sugg-' + (input.id || Math.random().toString(36).slice(2));
    lista.id = id; lista.className = 'sugg'; lista.setAttribute('role', 'listbox'); lista.hidden = true;
    ospite.appendChild(lista);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-controls', id); input.setAttribute('aria-expanded', 'false'); input.setAttribute('autocomplete', 'off');
    var voci = [], attiva = -1, giro = 0;

    function chiudi() { lista.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); attiva = -1; }
    function evidenzia(i) {
      attiva = i;
      Array.prototype.forEach.call(lista.children, function (li, j) { li.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
      if (i >= 0) input.setAttribute('aria-activedescendant', id + '-' + i); else input.removeAttribute('aria-activedescendant');
    }
    function scegli(i) {
      var t = voci[i]; if (!t) return;
      var v = t.v, z = v[3];
      var query = t.come + (z.length === 2 ? ' (' + z + ')' : '');
      input.value = query; chiudi();
      var ev = new CustomEvent('luogoscelto', { detail: { nome: t.come, zona: z, query: query, lat: v[1], lon: v[2] }, cancelable: true });
      if (input.dispatchEvent(ev) && input.form) input.form.requestSubmit ? input.form.requestSubmit() : input.form.submit();
    }
    function mostra(testo) {
      var n = ++giro;
      carica(cartella, testo).then(function (dati) {
        if (n !== giro) return;
        voci = trova(dati, testo, 7);
        if (!voci.length) { chiudi(); return; }
        lista.innerHTML = voci.map(function (t, i) {
          var v = t.v, principale = t.come, quanti = testo.length;
          var altro = normale(principale) !== normale(v[0]) ? ' · ' + esc(v[0]) : '';
          return '<li id="' + id + '-' + i + '" role="option" aria-selected="false" data-i="' + i + '">' +
            '<span class="sugg__nome"><b>' + esc(principale.slice(0, quanti)) + '</b>' + esc(principale.slice(quanti)) + altro + '</span>' +
            '<span class="sugg__zona">' + esc(zonaLeggibile(v[3])) + '</span></li>';
        }).join('');
        lista.hidden = false; input.setAttribute('aria-expanded', 'true'); evidenzia(-1);
      });
    }

    input.addEventListener('input', function () {
      var t = normale(input.value);
      if (t.length < 2) { giro++; chiudi(); return; }
      mostra(t);
    });
    input.addEventListener('keydown', function (e) {
      if (lista.hidden) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); evidenzia(Math.min(attiva + 1, voci.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); evidenzia(Math.max(attiva - 1, -1)); }
      else if (e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); scegli(attiva >= 0 ? attiva : 0); }
      else if (e.key === 'Escape') { chiudi(); }
    });
    lista.addEventListener('mousedown', function (e) { e.preventDefault(); });  // non far perdere il fuoco all'input
    lista.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) scegli(+li.dataset.i); });
    input.addEventListener('blur', function () { setTimeout(chiudi, 150); });
  }

  document.querySelectorAll('input[data-suggerimenti]').forEach(aggancia);
})();
