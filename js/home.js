// Trova Krampus — home (IT, EN e DE): conto alla rovescia, braci, totali dai dati, conteggi per regione, social, avvisi e segnalazioni.
(function () {
  var LINGUA = ({ en: 'en', de: 'de' })[document.documentElement.lang] || 'it';
  var EN = LINGUA === 'en', DE = LINGUA === 'de';
  var MAPPA = { it: 'mappa.html', en: 'map.html', de: 'karte.html' }[LINGUA];
  var DATI = document.body.dataset.dati || 'dati/sfilate.json';
  var MESI = EN
    ? ['January','February','March','April','May','June','July','August','September','October','November','December']
    : DE ? ['Jänner','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember']
    : ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  var oggi = new Date(); oggi.setHours(0, 0, 0, 0);

  // Conto alla rovescia alla Krampusnacht (sera del 5 dicembre)
  var notte = new Date(oggi.getFullYear(), 11, 5);
  if (oggi > notte) notte = new Date(oggi.getFullYear() + 1, 11, 5);
  var giorni = Math.round((notte - oggi) / 86400000);
  var g = document.getElementById('giorni');
  if (g) g.textContent = giorni === 0 ? (EN ? 'Tonight' : DE ? 'Heute' : 'Stasera') : giorni;
  if (giorni === 0 && document.getElementById('conto-testo')) document.getElementById('conto-testo').textContent = EN ? 'is Krampusnacht.' : DE ? 'ist Krampusnacht.' : 'è Krampusnacht.';
  var a = document.getElementById('anno'); if (a) a.textContent = oggi.getFullYear();

  // Braci che salgono nell'apertura (decorazione, ferme con «riduci movimento»)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var box = document.querySelector('.braci');
    for (var i = 0; box && i < 22; i++) {
      var b = document.createElement('i');
      b.style.left = (Math.random() * 100) + '%';
      b.style.animationDelay = (Math.random() * 9) + 's';
      b.style.animationDuration = (7 + Math.random() * 6) + 's';
      b.style.setProperty('--x', (Math.random() * 80 - 40) + 'px');
      box.appendChild(b);
    }
  }

  // Dati: totale, prossime 4 sfilate, conteggio per regione
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  fetch(DATI).then(function (r) { return r.json(); }).then(function (lista) {
    document.querySelectorAll('[data-totale]').forEach(function (el) { el.textContent = lista.length; });

    var conti = {};
    lista.forEach(function (e) { conti[e.regione] = (conti[e.regione] || 0) + 1; });
    document.querySelectorAll('[data-regione]').forEach(function (el) {
      var n = conti[el.dataset.regione] || 0;
      el.textContent = n + (EN ? (n === 1 ? ' parade' : ' parades') : DE ? (n === 1 ? ' Lauf' : ' Läufe') : (n === 1 ? ' sfilata' : ' sfilate'));
    });

    var ul = document.getElementById('elenco-prossime');
    if (!ul) return;
    var prossime = lista.filter(function (e) { return e.data && new Date(e.data + 'T00:00') >= oggi; })
      .sort(function (x, y) { return x.data < y.data ? -1 : x.data > y.data ? 1 : 0; })
      .slice(0, 4);
    if (!prossime.length) { ul.outerHTML = '<p class="vuoto">' + esc(ul.dataset.vuoto) + '</p>'; return; }
    ul.innerHTML = prossime.map(function (e) {
      var d = new Date(e.data + 'T00:00');
      var nome = (LINGUA !== 'it' && e['nome_' + LINGUA]) || e.nome;
      var paese = (LINGUA !== 'it' && e['paese_' + LINGUA]) || e.paese;
      var dove = paese + (e.provincia && e.provincia.length <= 3 ? ' (' + e.provincia + ')' : '');
      var stato = (DE ? { austria: 'Österreich', slovenia: 'Slowenien' } : { austria: 'Austria', slovenia: 'Slovenia' })[e.regione];
      if (stato) dove = paese + ', ' + stato;
      var ora = e.ora ? (EN ? ' · ' : DE ? ' · ' : ' · ore ') + e.ora + (DE ? ' Uhr' : '') : '';
      return '<li><a class="sfilata" href="' + MAPPA + '?evento=' + encodeURIComponent(e.id) + '">' +
        '<div class="sfilata__data"><b>' + d.getDate() + '</b><span>' + MESI[d.getMonth()] + '</span></div>' +
        '<div><h3>' + esc(nome) + '</h3><p>' + esc(dove) + esc(ora) + '</p></div>' +
        '<span class="sfilata__vai">' + (EN ? 'See on the map' : DE ? 'Auf der Karte ansehen' : 'Vedi sulla mappa') + '</span></a></li>';
    }).join('');
  }).catch(function () {});

  // Profili social: un solo posto da cambiare. Un profilo a null non esiste ancora: il suo pulsante porta
  // alla fascia #social, che dice che è in apertura (niente link a profili che non esistono).
  // Instagram e TikTok attivi dal 09/12/2026, Facebook dal 10/12/2026.
  var SOCIAL = { instagram: 'https://www.instagram.com/trovakrampus/', tiktok: 'https://www.tiktok.com/@trovakrampus', facebook: 'https://www.facebook.com/profile.php?id=61597458298959' };
  document.querySelectorAll('[data-social]').forEach(function (a) {
    if (SOCIAL[a.dataset.social]) { a.href = SOCIAL[a.dataset.social]; a.target = '_blank'; a.rel = 'noopener'; }
  });
  var tutti = Object.keys(SOCIAL).every(function (k) { return SOCIAL[k]; });
  document.querySelectorAll('[data-social-attesa]').forEach(function (el) { el.hidden = tutti; });

  // «Avvisami»: prepara un'email (nessun dato salvato sul sito)
  var avv = document.getElementById('avvisami');
  if (avv) avv.addEventListener('submit', function (e) {
    e.preventDefault();
    var z = avv.zona.value.trim(); if (!z) { avv.zona.focus(); return; }
    var oggetto = EN ? 'Let me know about new dates near ' : DE ? 'Neue Termine in meiner Nähe: ' : 'Avvisami delle nuove date vicino a ';
    var corpo = EN ? 'Please send me one email when you publish new parade dates near: ' : DE ? 'Bitte schickt mir eine E-Mail, wenn ihr neue Termine in der Nähe von hier veröffentlicht: ' : 'Mandatemi una email quando pubblicate nuove date vicino a: ';
    location.href = 'mailto:info@trovakrampus.it?subject=' + encodeURIComponent(oggetto + z) + '&body=' + encodeURIComponent(corpo + z);
  });

  // Finestra «Segnala una sfilata»: si apre dal pulsante e dai link #segnala delle altre pagine
  var fin = document.getElementById('finestra-segnala');
  function apriSegnala() { if (fin && !fin.open) { fin.showModal(); var p = fin.querySelector('input'); if (p) p.focus(); } }
  if (fin) {
    var bs = document.getElementById('apri-segnala'); if (bs) bs.addEventListener('click', apriSegnala);
    // si chiude con la ×, con Esc o cliccando fuori dal riquadro (non nel suo bordo interno)
    fin.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-chiudi]')) { fin.close(); return; }
      if (ev.target !== fin) return;
      var r = fin.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) fin.close();
    });
    document.querySelectorAll('a[href="#segnala"], a[href="#report"], a[href="#melden"]').forEach(function (a) {
      a.addEventListener('click', function (ev) { ev.preventDefault(); apriSegnala(); });
    });
    if (/^#(segnala|report|melden)$/.test(location.hash)) setTimeout(apriSegnala, 400);
  }

  // Segnalazione: la riceve il nostro programma Google (strumenti/segnalazioni_google/Codice.gs), che la manda a
  // info@trovakrampus.it con la locandina allegata. Risponde in 2-5 secondi (43 con una foto da 7,5 MB). Il corpo è testo semplice (JSON): così
  // il browser non fa la richiesta preliminare, che Apps Script non gestisce.
  // «Grazie» compare solo se l'invio è riuscito; se fallisce si offre l'email già compilata.
  var INVIO = 'https://script.google.com/macros/s/AKfycbzXCsM68SZWulVNJrXPOdjnD9a9ZW_TAIqQC6IWqwCjopb3MzLcmajBe_ZqcyYnZ18p/exec';
  var modulo = document.getElementById('modulo'), inviando = false;
  var T = EN ? {
    grande: 'The poster is larger than 10 MB: please choose a smaller file.', tipo: 'The poster must be an image or a PDF.', prima: 'Krampus parade report — ',
    bottone: 'Sending…', attesa: 'We are sending your report. It takes a few seconds, up to a minute with a large photo: please keep this page open.',
    errore: 'The report could not be sent. Your details are still here: try again, or ', email: 'send them by email', allega: ' (remember to attach the poster).',
    campi: ['Town', 'Date', 'Time', 'Organiser', 'Link', 'Programme and notes']
  } : DE ? {
    grande: 'Das Plakat ist größer als 10 MB: bitte eine kleinere Datei wählen.', tipo: 'Das Plakat muss ein Bild oder ein PDF sein.', prima: 'Krampuslauf melden — ',
    bottone: 'Wird gesendet…', attesa: 'Deine Meldung wird gesendet. Das dauert ein paar Sekunden, mit einem großen Foto bis zu einer Minute: bitte lass diese Seite offen.',
    errore: 'Die Meldung konnte nicht gesendet werden. Deine Angaben sind noch da: versuch es noch einmal oder ', email: 'schick sie per E-Mail', allega: ' (denk daran, das Plakat anzuhängen).',
    campi: ['Ort', 'Datum', 'Uhrzeit', 'Veranstalter', 'Link', 'Programm und Hinweise']
  } : {
    grande: 'La locandina supera i 10 MB: scegli un file più piccolo.', tipo: 'La locandina deve essere una foto o un PDF.', prima: 'Segnalazione sfilata Krampus — ',
    bottone: 'Invio in corso…', attesa: 'Stiamo inviando la segnalazione. Bastano pochi secondi, fino a un minuto con una foto pesante: lascia aperta questa pagina.',
    errore: "L'invio non è riuscito. I tuoi dati sono ancora qui: riprova, oppure ", email: 'mandali per email', allega: ' (ricordati di allegare la locandina).',
    campi: ['Paese', 'Data', 'Orario', 'Organizzatore', 'Link', 'Programma e note']
  };
  // Alcuni sistemi non dicono il tipo del file (per esempio le foto HEIC su Windows): lo si ricava dal nome.
  function tipoFile(file) {
    if (file.type) return file.type;
    var est = (file.name.split('.').pop() || '').toLowerCase();
    return { pdf: 'application/pdf', heic: 'image/heic', heif: 'image/heif', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[est] || '';
  }
  function inBase64(file) {
    return new Promise(function (ok, no) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result).split(',')[1] || ''); };
      r.onerror = function () { no(r.error); };
      r.readAsDataURL(file);
    });
  }
  window.addEventListener('beforeunload', function (e) { if (inviando) { e.preventDefault(); e.returnValue = ''; } });
  if (modulo) {
    var stato = document.createElement('p');
    stato.className = 'stato-invio'; stato.hidden = true; stato.setAttribute('role', 'status');
    modulo.querySelector('button[type=submit]').closest('.campo').after(stato);
    modulo.addEventListener('submit', function (e) {
      e.preventDefault();
      if (inviando) return;
      var f = modulo, file = f.attachment.files[0];
      if (!f.paese.value.trim()) { f.paese.focus(); return; }
      if (file && file.size > 10 * 1024 * 1024) { stato.textContent = T.grande; stato.hidden = false; return; }
      if (file && !/^(image\/|application\/pdf$)/.test(tipoFile(file))) { stato.textContent = T.tipo; stato.hidden = false; return; }
      var luogo = f.paese.value.trim() + (f.provincia.value ? ' (' + f.provincia.value.trim().toUpperCase() + ')' : '');
      var dati = { lingua: EN ? 'en' : DE ? 'de' : 'it' };
      ['paese', 'provincia', 'data', 'ora', 'organizzatore', 'link', 'email', 'note', '_honey'].forEach(function (c) { dati[c] = f[c].value; });
      var b = f.querySelector('button[type=submit]'), scritta = b.innerHTML;
      inviando = true; b.disabled = true; b.textContent = T.bottone;
      stato.textContent = T.attesa; stato.hidden = false;
      var stop = new AbortController(), tempo = setTimeout(function () { stop.abort(); }, 180000);
      (file ? inBase64(file) : Promise.resolve('')).then(function (b64) {
        if (file) dati.file = { nome: file.name, tipo: tipoFile(file), base64: b64 };
        return fetch(INVIO, { method: 'POST', body: JSON.stringify(dati), signal: stop.signal });
      })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) {
          if (j.ok !== true) throw new Error(j.errore);
          stato.hidden = true; f.hidden = true; document.getElementById('grazie').hidden = false; f.reset();
        })
        .catch(function () {
          var v = [luogo, f.data.value, f.ora.value, f.organizzatore.value, f.link.value, f.note.value];
          var a = document.createElement('a');
          a.href = 'mailto:info@trovakrampus.it?subject=' + encodeURIComponent(T.prima + luogo) +
            '&body=' + encodeURIComponent(T.campi.map(function (c, i) { return c + ': ' + (v[i] || '—'); }).join('\n'));
          a.textContent = T.email;
          stato.textContent = T.errore; stato.append(a, file ? T.allega : '.');
        })
        .finally(function () { clearTimeout(tempo); inviando = false; b.disabled = false; b.innerHTML = scritta; });
    });
  }
})();

// Video YouTube a richiesta: niente contatto con YouTube finché non si clicca (vedi privacy, «I video»).
document.addEventListener('click', function (ev) {
  var b = ev.target.closest && ev.target.closest('.video-avvia'); if (!b) return;
  var box = document.createElement('div'); box.className = 'video-frame';
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.youtube) + '?autoplay=1';
  f.title = b.dataset.titolo || 'Video'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
  box.appendChild(f); b.replaceWith(box);
});
