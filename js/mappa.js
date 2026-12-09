// Trova Krampus — motore unico della mappa: usato da mappa.html (en/map.html, de/karte.html) e dalla home.
// Gli elementi della pagina sono facoltativi: ogni pagina mette solo quelli che le servono.
(function () {
  // Lingua dalla pagina: <html lang="it">, "en" oppure "de"
  var LINGUA = ({ en: 'en', de: 'de' })[document.documentElement.lang] || 'it';
  var TESTI = {
    it: {
      mesi: ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'],
      giorni: ['dom','lun','mar','mer','gio','ven','sab'],
      dataIgnota: 'data ?', daConfermare: 'data da confermare', ore: 'ore',
      svolta: 'già svolta', inProgramma: 'in programma', conNicolo: 'con San Nicolò',
      mercatino: 'mercatino', biglietto: 'biglietto ', fonte: 'Fonte ufficiale ↗', krampusA: 'Krampus a ',
      conteggio: function (n, p) { return '<span><b>' + n + '</b> sfilate · ' + p + ' in programma</span>'; },
      inProgramma: function (n) { return '<span><b>' + n + '</b> ' + (n === 1 ? 'sfilata in programma' : 'sfilate in programma') + '</span>'; },
      mostraPassate: 'Mostra anche le passate', nascondiPassate: 'Solo quelle in programma',
      pieno: 'Mappa a schermo intero', esciPieno: 'Esci dallo schermo intero', prossima: 'Prossima sfilata', prossimaVicino: 'Prossima sfilata vicino a te', prossimaA: function (l) { return 'Prossima sfilata vicino a ' + l; }, filtri: 'Filtri',
      vuoto: 'Nessuna sfilata con questi filtri.<br>Prova a toglierne qualcuno o ad allargare il raggio.',
      seiQui: 'Sei qui', noPosizione: 'Posizione non disponibile', noDati: 'Impossibile caricare le sfilate.',
      vistaMappa: '🗺 Mappa', vistaElenco: '☰ Elenco',
      confermata: 'Confermata ', stimata: 'Data stimata', daFonte: 'Data dalla fonte',
      bambini: 'Adatto ai bambini', intensa: 'Grande sfilata, intensa',
      tipi: { krampus: 'Krampus', perchten: 'Perchten', parklji: 'Parklji' },
      avviso: 'Date e orari possono cambiare: controlla sempre la fonte prima di partire.',
      cerco: function (q) { return 'Cerco «' + q + '» sulla mappa…'; },
      nessunaA: function (l) { return 'A <b>' + l + '</b> non ci sono sfilate in calendario.'; },
      ancheA: function (l) { return 'Sfilate a <b>' + l + '</b> e dintorni.'; },
      piuVicina: 'La più vicina in programma:', nessunaProssima: 'Nessuna sfilata in programma: sotto trovi le più vicine degli ultimi mesi.',
      apri: 'Apri la scheda', togli: 'Togli il luogo', km: 'km', aria: "in linea d'aria",
      condividi: 'Condividi', calendario: 'Calendario', google: 'Google Calendar', ics: 'Apple, Outlook e altri (.ics)',
      copia: 'Copia link', copiato: 'Link copiato!', italia: 'Italia',
      testoCondivisione: function (n, q) { return n + ' — ' + q + '. Tutte le sfilate dei Krampus su Trova Krampus:'; },
      dettagli: 'Orario e programma possono cambiare: controlla la fonte prima di partire.', scheda: 'Scheda su Trova Krampus: ',
      chiudi: 'Chiudi', quando: 'Quando', dove: 'Dove', parcheggio: 'Parcheggio', bigliettoT: 'Biglietto',
      gmaps: 'Apri su Google Maps', dormire: 'Dove dormire vicino alla sfilata',
      alloggi: function (p) { return 'Cerca alloggi vicino a ' + p + ' ↗'; },
      notaAlloggi: 'Si apre Booking.com con la ricerca già fatta.',
      atmosfera: "Guarda l'atmosfera", caricaVideo: '▶ Carica il video', apriVideo: 'Guarda il video ↗',
      notaVideo: 'Il video arriva da un sito esterno e si carica solo se lo chiedi.',
      fineStagione: 'Le sfilate di questa stagione sono finite: qui sotto trovi quelle già svolte. Il calendario della prossima stagione arriva in autunno.',
      raggioServe: 'Per usare il raggio scegli un paese o tocca «Usa la mia posizione».',
      entro: function (r, l) { return 'Entro ' + r + ' km da <b>' + l + '</b>'; }
    },
    en: {
      mesi: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      giorni: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
      dataIgnota: 'date ?', daConfermare: 'date to be confirmed', ore: 'at',
      svolta: 'already held', inProgramma: 'upcoming', conNicolo: 'with St Nicholas',
      mercatino: 'Christmas market', biglietto: 'ticket ', fonte: 'Official source ↗', krampusA: 'Krampus in ',
      conteggio: function (n, p) { return '<span><b>' + n + '</b> parades · ' + p + ' upcoming</span>'; },
      vuoto: 'No parades match these filters.<br>Try removing some or widening the radius.',
      seiQui: 'You are here', noPosizione: 'Location not available', noDati: 'Could not load the parades.',
      vistaMappa: '🗺 Map', vistaElenco: '☰ List',
      confermata: 'Confirmed ', stimata: 'Estimated date', daFonte: 'Date from source',
      bambini: 'Good for children', intensa: 'Big, intense parade',
      tipi: { krampus: 'Krampus', perchten: 'Perchten', parklji: 'Parklji' },
      avviso: 'Dates and times can change: always check the source before you go.',
      cerco: function (q) { return 'Looking for "' + q + '" on the map…'; },
      nessunaA: function (l) { return 'No parades listed in <b>' + l + '</b>.'; },
      ancheA: function (l) { return 'Parades in and around <b>' + l + '</b>.'; },
      piuVicina: 'Nearest upcoming parade:', nessunaProssima: 'No upcoming parades: below are the nearest from recent months.',
      apri: 'Open details', togli: 'Clear place', km: 'km', aria: 'as the crow flies',
      condividi: 'Share', calendario: 'Calendar', google: 'Google Calendar', ics: 'Apple, Outlook and others (.ics)',
      copia: 'Copy link', copiato: 'Link copied!', italia: 'Italy',
      testoCondivisione: function (n, q) { return n + ' — ' + q + '. Every Krampus parade on Trova Krampus:'; },
      dettagli: 'Times and programme can change: check the source before you go.', scheda: 'Details on Trova Krampus: ',
      inProgramma: function (n) { return '<span><b>' + n + '</b> upcoming ' + (n === 1 ? 'parade' : 'parades') + '</span>'; },
      mostraPassate: 'Show past ones too', nascondiPassate: 'Only upcoming ones',
      pieno: 'Full-screen map', esciPieno: 'Exit full screen', prossima: 'Next parade', prossimaVicino: 'Next parade near you', prossimaA: function (l) { return 'Next parade near ' + l; }, filtri: 'Filters',
      chiudi: 'Close', quando: 'When', dove: 'Where', parcheggio: 'Parking', bigliettoT: 'Ticket',
      gmaps: 'Open in Google Maps', dormire: 'Where to stay near the parade',
      alloggi: function (p) { return 'Search places to stay near ' + p + ' ↗'; },
      notaAlloggi: 'Opens Booking.com with the search ready.',
      atmosfera: 'Watch the atmosphere', caricaVideo: '▶ Load the video', apriVideo: 'Watch the video ↗',
      notaVideo: 'The video comes from another site and only loads if you ask.',
      fineStagione: 'This season’s parades are over: below are the ones already held. Next season’s calendar arrives in autumn.',
      raggioServe: 'To use the radius, pick a town or tap “Use my location”.',
      entro: function (r, l) { return 'Within ' + r + ' km of <b>' + l + '</b>'; }
    },
    de: {
      mesi: ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.'],
      giorni: ['So','Mo','Di','Mi','Do','Fr','Sa'],
      dataIgnota: 'Datum ?', daConfermare: 'Datum noch offen', ore: 'um',
      svolta: 'bereits vorbei', inProgramma: 'demnächst', conNicolo: 'mit Nikolaus',
      mercatino: 'Adventmarkt', biglietto: 'Eintritt ', fonte: 'Offizielle Quelle ↗', krampusA: 'Krampuslauf in ',
      conteggio: function (n, p) { return '<span><b>' + n + '</b> Läufe · ' + p + ' demnächst</span>'; },
      vuoto: 'Keine Läufe mit diesen Filtern.<br>Entferne einige oder vergrößere den Umkreis.',
      seiQui: 'Du bist hier', noPosizione: 'Standort nicht verfügbar', noDati: 'Die Läufe konnten nicht geladen werden.',
      vistaMappa: '🗺 Karte', vistaElenco: '☰ Liste',
      confermata: 'Bestätigt ', stimata: 'Datum geschätzt', daFonte: 'Datum laut Quelle',
      bambini: 'Für Kinder geeignet', intensa: 'Großer, wilder Lauf',
      tipi: { krampus: 'Krampus', perchten: 'Perchten', parklji: 'Parklji' },
      avviso: 'Termine und Uhrzeiten können sich ändern: vor der Anreise immer die Quelle prüfen.',
      cerco: function (q) { return 'Suche „' + q + '“ auf der Karte…'; },
      nessunaA: function (l) { return 'In <b>' + l + '</b> ist kein Lauf eingetragen.'; },
      ancheA: function (l) { return 'Läufe in und um <b>' + l + '</b>.'; },
      piuVicina: 'Nächster kommender Lauf:', nessunaProssima: 'Derzeit keine kommenden Läufe: unten die nächsten der letzten Monate.',
      apri: 'Details öffnen', togli: 'Ort entfernen', km: 'km', aria: 'Luftlinie',
      condividi: 'Teilen', calendario: 'Kalender', google: 'Google Kalender', ics: 'Apple, Outlook und andere (.ics)',
      copia: 'Link kopieren', copiato: 'Link kopiert!', italia: 'Italien',
      testoCondivisione: function (n, q) { return n + ' — ' + q + '. Alle Krampusläufe auf Trova Krampus:'; },
      dettagli: 'Uhrzeit und Programm können sich ändern: vor der Anreise die Quelle prüfen.', scheda: 'Details auf Trova Krampus: ',
      inProgramma: function (n) { return '<span><b>' + n + '</b> ' + (n === 1 ? 'kommender Lauf' : 'kommende Läufe') + '</span>'; },
      mostraPassate: 'Auch vergangene zeigen', nascondiPassate: 'Nur kommende',
      pieno: 'Karte im Vollbild', esciPieno: 'Vollbild verlassen', prossima: 'Nächster Lauf', prossimaVicino: 'Nächster Lauf in deiner Nähe', prossimaA: function (l) { return 'Nächster Lauf bei ' + l; }, filtri: 'Filter',
      chiudi: 'Schließen', quando: 'Wann', dove: 'Wo', parcheggio: 'Parken', bigliettoT: 'Eintritt',
      gmaps: 'In Google Maps öffnen', dormire: 'Übernachten in der Nähe',
      alloggi: function (p) { return 'Unterkünfte bei ' + p + ' suchen ↗'; },
      notaAlloggi: 'Öffnet Booking.com mit der fertigen Suche.',
      atmosfera: 'Stimmung ansehen', caricaVideo: '▶ Video laden', apriVideo: 'Video ansehen ↗',
      notaVideo: 'Das Video kommt von einer anderen Seite und lädt erst, wenn du es willst.',
      fineStagione: 'Die Läufe dieser Saison sind vorbei: unten findest du die bereits gelaufenen. Der Kalender der nächsten Saison kommt im Herbst.',
      raggioServe: 'Für den Umkreis zuerst einen Ort wählen oder „Meinen Standort nutzen“ tippen.',
      entro: function (r, l) { return 'Im Umkreis von ' + r + ' km um <b>' + l + '</b>'; }
    }
  };
  var T = TESTI[LINGUA], MESI = T.mesi, GIORNI = T.giorni;
  var DATI = document.body.dataset.dati || 'dati/sfilate.json';
  var HOME = document.body.classList.contains('home-nuova');
  // Home «chiara» (index.html, body.home-chiara): mappa ed elenco chiari, solo sfilate in programma all'inizio, raggio automatico, filtri raccolti
  var CHIARA = document.body.classList.contains('home-chiara');

  function $(id) { return document.getElementById(id); }
  function su(id, tipo, fn) { var el = $(id); if (el) el.addEventListener(tipo, fn); }

  var NOMI_REGIONE = { 'veneto':'Veneto', 'friuli-venezia-giulia':'Friuli VG', 'trentino':'Trentino', 'alto-adige':'Alto Adige', 'austria':'Austria', 'slovenia':'Slovenia' };
  var BANDIERA = { 'austria':'🇦🇹 ', 'slovenia':'🇸🇮 ' };
  var oggi = new Date(); oggi.setHours(0,0,0,0);

  var stato = { testo: '', regione: '', quando: null, nicolo: false, tipo: '', raggio: 0, ordine: 'vicine', soloZona: false, io: null, ioDa: null, luogo: null };
  if (CHIARA) stato.quando = 'prossime';
  var tutte = [], spille = {};

  // Nella home: sul computer la rotella zooma subito; sul telefono il trascinamento col dito si attiva dopo un tocco (per non bloccare lo scorrimento della pagina)
  var mobile = L.Browser.mobile;
  var mappa = L.map('mappa', { zoomControl: true, minZoom: 5, scrollWheelZoom: !(HOME && mobile), dragging: !(HOME && mobile) }).setView([46.35, 12.1], 7);
  if (HOME) {
    mappa.once('click', function () { mappa.scrollWheelZoom.enable(); mappa.dragging.enable(); $('mappa').classList.add('attiva'); });
    mappa.on('focus', function () { mappa.scrollWheelZoom.enable(); });
  }
  // Home: pulsante in alto a destra per la mappa a schermo intero (Esc o di nuovo il pulsante per uscire)
  var ICONA_APRI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var ICONA_CHIUDI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  var bottonePieno = null;
  function schermoPieno(on) {
    document.body.classList.toggle('mappa-piena', on);
    if (bottonePieno) { bottonePieno.innerHTML = on ? ICONA_CHIUDI : ICONA_APRI; bottonePieno.title = on ? T.esciPieno : T.pieno; bottonePieno.setAttribute('aria-label', bottonePieno.title); }
    if (on) { mappa.scrollWheelZoom.enable(); mappa.dragging.enable(); $('mappa').classList.add('attiva'); }
    setTimeout(function () { mappa.invalidateSize(); }, 60);
  }
  if (HOME) {
    var Pieno = L.Control.extend({ options: { position: 'topright' }, onAdd: function () {
      var b = L.DomUtil.create('button', 'bottone-pieno'); b.type = 'button';
      b.innerHTML = ICONA_APRI; b.title = T.pieno; b.setAttribute('aria-label', T.pieno);
      L.DomEvent.disableClickPropagation(b);
      L.DomEvent.on(b, 'click', function () { schermoPieno(!document.body.classList.contains('mappa-piena')); });
      bottonePieno = b; return b;
    } });
    mappa.addControl(new Pieno());
    document.addEventListener('keydown', function (ev) {
      var d = document.getElementById('dettaglio');
      if (ev.key === 'Escape' && document.body.classList.contains('mappa-piena') && !(d && !d.hidden)) schermoPieno(false);
    });
  }
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, className: CHIARA ? 'sfondo-chiaro' : 'sfondo-scuro',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · ' + ({ de: '<a href="datenschutz.html">Datenschutz</a>' }[LINGUA] || '<a href="privacy.html">Privacy</a>')
  }).addTo(mappa);
  var gruppo = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 40 });
  mappa.addLayer(gruppo);

  function data(s) { var p = s.split('-'); return new Date(+p[0], +p[1]-1, +p[2]); }
  function passata(e) { return e.data && data(e.data) < oggi; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  // distanza in linea d'aria (formula di Haversine), in km
  function km(a, b, c, d) {
    var R = 6371, r = Math.PI/180, x = (c-a)*r, y = (d-b)*r;
    var h = Math.sin(x/2)*Math.sin(x/2) + Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)*Math.sin(y/2);
    return 2*R*Math.asin(Math.sqrt(h));
  }
  // le coordinate delle sfilate sono del centro del paese: distanza arrotondata
  function kmTesto(k) { return '≈ ' + (k < 10 ? Math.max(1, Math.round(k)) : Math.round(k / 5) * 5) + ' ' + T.km; }
  // Testi della sfilata nella lingua giusta
  function nome(e) {
    if (LINGUA !== 'it') return e['nome_' + LINGUA] || (T.krampusA + paese(e));
    return e.nome || (T.krampusA + e.paese);
  }
  function descrizione(e) { return LINGUA !== 'it' ? (e['descrizione_' + LINGUA] || e.descrizione_en || e.descrizione_breve) : e.descrizione_breve; }
  function campo(e, k) { return (LINGUA !== 'it' && e[k + '_' + LINGUA]) || e[k]; }
  function paese(e) { return campo(e, 'paese'); }
  function provincia(e) { return campo(e, 'provincia'); }
  function luogo(e) {
    var p = paese(e), pr = provincia(e);
    // niente provincia se ripete il paese, es. «Salzburg (Maxglan) (Salzburg)»
    if (pr && p.toLowerCase().indexOf(pr.toLowerCase()) >= 0) pr = null;
    return (BANDIERA[e.regione] || '') + esc(p) + (pr ? ' (' + esc(pr) + ')' : '');
  }
  function etichetta(e) {
    if (!e.data) return T.dataIgnota;
    var d = data(e.data); return LINGUA === 'en' ? MESI[d.getMonth()] + ' ' + d.getDate() : LINGUA === 'de' ? d.getDate() + '. ' + MESI[d.getMonth()] : d.getDate() + ' ' + MESI[d.getMonth()];
  }

  // ---- Foto della scheda ----
  // Se la sfilata ha «foto» nei dati (es. la locandina mandata dagli organizzatori, con «foto_credito»), si usa quella.
  // Altrimenti una foto d'archivio (Wikimedia, crediti nel piè di pagina) scelta per tipo, sempre la stessa per la stessa sfilata.
  var BASE = DATI.replace(/dati\/sfilate\.json$/, '');
  var FOTO = {
    krampus: ['apertura', 'maschera', 'oltre-confine', 'cap4-sfilata'],
    perchten: ['perchten-brutti', 'perchten-belli', 'perchten-maschere'],
    parklji: ['cap4-sfilata'],
    nicolo: ['cap3-nicolo']
  };
  var W = 'https://commons.wikimedia.org/wiki/File:';
  var CREDITI = {
    'apertura': ['Davide Bon', 'CC BY 3.0', W + 'Le_Porte_Dell_Inferno_Krampus_(179450417).jpeg'],
    'maschera': ['Johann Jaritz', 'CC BY-SA 3.0 AT', W + 'Poertschach_Krampuslauf_Hoellenteufel_29112013_907.jpg'],
    'oltre-confine': ['Johann Jaritz', 'CC BY-SA 3.0 AT', W + 'Poertschach_Krampuslauf_30112012_133.jpg'],
    'cap4-sfilata': ['Jernej Furman', 'CC BY 2.0', W + 'Krampus_parade,_People_in_scary_fur_costumes_and_masks_with_hornes_walk_on_the_street_(52700524735).jpg'],
    'cap3-nicolo': ['Tourismusregion Katschberg-Rennweg', 'CC BY-SA 2.0', W + 'Adventmarkt_Krampus_und_Nikolo_(6481043547).jpg'],
    'perchten-belli': ['Holger Uwe Schmitt', 'CC BY-SA 4.0', W + 'Sch%C3%B6nperchten_beim_Pongauer_Perchtenlauf_2017._02.jpg'],
    'perchten-brutti': ['Isiwal', 'CC BY-SA 4.0', W + 'Neukirchen_bei_Altm%C3%BCnster_Viechtauer_Schiachperchten-9464.jpg'],
    'perchten-maschere': ['Isiwal', 'CC BY-SA 4.0', W + 'Neukirchen_bei_Altm%C3%BCnster_Viechtauer_Schiachperchtenmasken-9458.jpg']
  };
  function fotoDi(e) {
    if (e.foto) return { src: /^https?:/.test(e.foto) ? e.foto : BASE + e.foto, credito: e.foto_credito || '', vera: true };
    var c = categorie(e), lista = FOTO[c.indexOf('perchten') >= 0 && c.length === 1 ? 'perchten' : c[0]] || FOTO.krampus;
    if (e.con_san_nicolo === true && c[0] !== 'perchten') lista = lista.concat(FOTO.nicolo);
    var h = 0; String(e.id).split('').forEach(function (ch) { h = (h * 31 + ch.charCodeAt(0)) >>> 0; });
    var nomeFoto = lista[h % lista.length], cr = CREDITI[nomeFoto];
    return { src: BASE + 'img/scheda/' + nomeFoto + '.jpg', credito: '', cr: cr, vera: false };
  }

  // ---- Tipologie: in Slovenia il Krampus è il parkelj (plurale parklji) ----
  function categorie(e) {
    if (e.regione === 'slovenia') return ['parklji'];
    var t = e.tipo || [], c = [];
    if (t.indexOf('krampus') >= 0) c.push('krampus');
    if (t.indexOf('perchten') >= 0) c.push('perchten');
    return c.length ? c : ['krampus'];
  }
  // «per bambini»: segnata così nei dati, oppure con San Nicolò (come consiglia la guida per le famiglie)
  // le sfilate grandi e intense restano fuori anche se c'è San Nicolò
  function perBambini(e) { return e.intensita !== 'forte' && (e.famiglie === true || (e.con_san_nicolo === true && e.famiglie !== false)); }
  function passaTipo(e) {
    var t = stato.tipo; if (!t) return true;
    if (t === 'famiglie') return perBambini(e);
    if (t === 'forte') return e.intensita === 'forte';
    return categorie(e).indexOf(t) >= 0;
  }
  // Stato della data: confermata (ricontrollata), stimata (data di un anno prima o fonte debole), oppure come dice la fonte
  function conferma(e) {
    if (!e.data || passata(e)) return null;
    var anno = +e.data.slice(0, 4);
    if (e.verificata) return { cls: 'ok', testo: T.confermata + anno };
    if ((e.anno_dato && e.anno_dato < anno) || e.affidabilita === 'bassa') return { cls: 'stima', testo: T.stimata };
    return { cls: 'fonte', testo: T.daFonte };
  }

  function passaQuando(e) {
    var q = stato.quando; if (!q) return true;
    if (!e.data) return false;
    var d = data(e.data), m = d.getMonth(), g = d.getDate();
    if (q === 'prossime') return d >= oggi;
    if (q === 'weekend') {
      // venerdì-domenica di questa settimana (se è già weekend, quello in corso)
      var dow = oggi.getDay(), spost = dow === 0 ? -2 : dow === 6 ? -1 : 5 - dow;
      var ven = new Date(oggi); ven.setDate(oggi.getDate() + spost);
      var dom = new Date(ven); dom.setDate(ven.getDate() + 2);
      return d >= ven && d <= dom && d >= oggi;
    }
    if (q === '7gg' || q === '30gg') { var fine = new Date(oggi); fine.setDate(oggi.getDate() + (q === '7gg' ? 7 : 30)); return d >= oggi && d <= fine; }
    if (q.indexOf('g:') === 0) return e.data === q.slice(2);
    if (q === 'novembre') return m === 10;
    if (q === '5-6') return m === 11 && (g === 5 || g === 6);
    if (q === 'dicembre') return m === 11;
    if (q === 'gennaio') return m === 0 || (e.tipo || []).indexOf('perchten') >= 0;
    return true;
  }

  function filtrate(senzaZona) {
    var t = stato.testo.trim().toLowerCase(), zona = mappa.getBounds();
    return tutte.filter(function (e) {
      if (stato.regione) {
        if (stato.regione === 'altre') { if (NOMI_REGIONE[e.regione]) return false; }
        else if (e.regione !== stato.regione) return false;
      }
      if (stato.nicolo && !e.con_san_nicolo) return false;
      if (!passaQuando(e) || !passaTipo(e)) return false;
      if (stato.io && stato.raggio && e._km > stato.raggio) return false;
      if (t) {
        var dove = [e.nome, e.nome_en, e.nome_de, e.paese, e.paese_en, e.paese_de, e.provincia_en, e.provincia_de, e.nome_tedesco, e.nome_sloveno, e.provincia, (e.gruppi || []).join(' '), e.organizzatore].join(' ').toLowerCase();
        if (dove.indexOf(t) < 0) return false;
      }
      if (!senzaZona && stato.soloZona && e.lat != null && !zona.contains([e.lat, e.lon])) return false;
      return true;
    }).sort(function (a, b) {
      var pa = passata(a), pb = passata(b);
      if (pa !== pb) return pa ? 1 : -1;
      if (stato.io && stato.ordine === 'vicine') return a._km - b._km;
      var da = a.data || '9', db = b.data || '9';
      if (pa) return da < db ? 1 : -1;  // già svolte: la più recente per prima
      return da < db ? -1 : 1;
    });
  }

  function scheda(e) {
    var d = e.data ? data(e.data) : null, quando;
    if (!d) quando = T.daConfermare;
    else if (LINGUA === 'en') quando = GIORNI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear();
    else if (LINGUA === 'de') quando = GIORNI[d.getDay()] + ', ' + d.getDate() + '. ' + MESI[d.getMonth()] + ' ' + d.getFullYear();
    else quando = GIORNI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear();
    var b = [], c = conferma(e);
    if (passata(e)) b.push('<span class="bollino">' + T.svolta + '</span>');
    else if (c) b.push('<span class="bollino ' + c.cls + '">' + (c.cls === 'ok' ? '✓ ' : '') + c.testo + '</span>');
    categorie(e).forEach(function (k) { b.push('<span class="bollino tipo">' + T.tipi[k] + '</span>'); });
    if (e.famiglie === true && e.intensita !== 'forte') b.push('<span class="bollino bimbi">' + T.bambini + '</span>');
    else if (e.con_san_nicolo) b.push('<span class="bollino' + (e.intensita === 'forte' ? '' : ' bimbi') + '">' + T.conNicolo + '</span>');
    if (e.intensita === 'forte') b.push('<span class="bollino forte">' + T.intensa + '</span>');
    if (e.mercatino) b.push('<span class="bollino">' + T.mercatino + '</span>');
    if (e.biglietto) b.push('<span class="bollino">' + T.biglietto + esc(campo(e, 'biglietto')) + '</span>');
    return { quando: quando + (e.ora ? ' · ' + T.ore + ' ' + esc(e.ora) + (LINGUA === 'de' ? ' Uhr' : '') : ''), bollini: b.join('') };
  }

  // ---- Condividere una sfilata e aggiungerla al calendario ----
  function perId(id) { for (var i = 0; i < tutte.length; i++) if (tutte[i].id === id) return tutte[i]; return null; }
  function linkSfilata(e) { return location.origin + location.pathname + '?evento=' + encodeURIComponent(e.id); }
  function nazione(e) { return e.regione === 'austria' ? (LINGUA === 'de' ? 'Österreich' : 'Austria') : e.regione === 'slovenia' ? (LINGUA === 'de' ? 'Slowenien' : 'Slovenia') : T.italia; }
  function dove(e) {
    var pr = provincia(e), p = paese(e);
    return p + (pr && p.toLowerCase().indexOf(pr.toLowerCase()) < 0 ? ' (' + pr + ')' : '') + ', ' + nazione(e);
  }
  function due(n) { return (n < 10 ? '0' : '') + n; }
  function utc(d) { return d.getUTCFullYear() + due(d.getUTCMonth() + 1) + due(d.getUTCDate()) + 'T' + due(d.getUTCHours()) + due(d.getUTCMinutes()) + '00Z'; }
  function giorno(d) { return d.getFullYear() + due(d.getMonth() + 1) + due(d.getDate()); }
  // Orari: ora delle Alpi (da novembre a marzo UTC+1, d'estate UTC+2). Senza orario: evento di tutto il giorno. Durata 2 ore.
  function tempi(e) {
    if (!e.ora) {
      var g = data(e.data), dopo = new Date(g); dopo.setDate(g.getDate() + 1);
      return { tuttoIlGiorno: true, inizio: giorno(g), fine: giorno(dopo) };
    }
    var m = +e.data.slice(5, 7), off = (m >= 4 && m <= 10) ? '+02:00' : '+01:00';
    var a = new Date(e.data + 'T' + e.ora + ':00' + off), b = new Date(a.getTime() + 2 * 3600000);
    return { tuttoIlGiorno: false, inizio: utc(a), fine: utc(b) };
  }
  function dettagli(e) {
    return [descrizione(e) || '', T.dettagli, e.fonte ? ({ en: 'Source: ', de: 'Quelle: ' }[LINGUA] || 'Fonte: ') + e.fonte : '', T.scheda + linkSfilata(e)].filter(Boolean).join('\n\n');
  }
  function linkGoogle(e) {
    var t = tempi(e);
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(nome(e)) +
      '&dates=' + t.inizio + '/' + t.fine + '&ctz=Europe/Rome&location=' + encodeURIComponent(dove(e)) +
      '&details=' + encodeURIComponent(dettagli(e));
  }
  function testoIcs(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function scaricaIcs(e) {
    var t = tempi(e), ora = utc(new Date());
    var righe = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trova Krampus//IT', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:' + e.id + '@trovakrampus.it', 'DTSTAMP:' + ora,
      t.tuttoIlGiorno ? 'DTSTART;VALUE=DATE:' + t.inizio : 'DTSTART:' + t.inizio,
      t.tuttoIlGiorno ? 'DTEND;VALUE=DATE:' + t.fine : 'DTEND:' + t.fine,
      'SUMMARY:' + testoIcs(nome(e)), 'LOCATION:' + testoIcs(dove(e)), 'DESCRIPTION:' + testoIcs(dettagli(e)),
      'URL:' + linkSfilata(e)];
    if (e.lat != null) righe.push('GEO:' + e.lat + ';' + e.lon);
    righe.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + testoIcs(nome(e)), 'TRIGGER:-PT3H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR');
    var blob = new Blob([righe.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'krampus-' + e.id + '.ics';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function copia(testo, bottone) {
    var fatto = function () { var v = bottone.textContent; bottone.textContent = T.copiato; setTimeout(function () { bottone.textContent = v; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(testo).then(fatto, function () { prompt(T.copia, testo); });
    else prompt(T.copia, testo);
  }
  function testoDa(e) { return T.testoCondivisione(nome(e), scheda(e).quando.replace(/<[^>]+>/g, '') + ', ' + dove(e)); }
  function linkWhatsApp(e) { return 'https://wa.me/?text=' + encodeURIComponent(testoDa(e) + ' ' + linkSfilata(e)); }

  // Pulsanti di condivisione, calendario, link (nelle schede dell'elenco e nel pannello)
  function azioneSfilata(ev) {
    var b = ev.target.closest('[data-azione]'); if (!b) return false;
    var e = perId(b.dataset.id); if (!e) return false;
    var box = b.closest('.dettaglio, .voce'), menu = box && box.querySelector('.menu-sfilata');
    var az = b.dataset.azione, url = linkSfilata(e);
    if (az === 'condividi') {
      if (navigator.share) { navigator.share({ title: nome(e), text: testoDa(e), url: url }).catch(function () {}); return true; }
      if (!menu) return true;
      menu.innerHTML =
        '<a class="azione" target="_blank" rel="noopener" href="' + esc(linkWhatsApp(e)) + '">WhatsApp</a>' +
        '<a class="azione" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '">Facebook</a>' +
        '<button type="button" class="azione" data-azione="copia" data-id="' + esc(e.id) + '">' + T.copia + '</button>';
      menu.hidden = !menu.hidden || menu.dataset.tipo !== 'condividi'; menu.dataset.tipo = 'condividi';
    } else if (az === 'calendario') {
      if (!menu) return true;
      menu.innerHTML =
        '<a class="azione" target="_blank" rel="noopener" href="' + esc(linkGoogle(e)) + '">' + T.google + '</a>' +
        '<button type="button" class="azione" data-azione="ics" data-id="' + esc(e.id) + '">' + T.ics + '</button>';
      menu.hidden = !menu.hidden || menu.dataset.tipo !== 'calendario'; menu.dataset.tipo = 'calendario';
    } else if (az === 'ics') scaricaIcs(e);
    else if (az === 'copia') copia(url, b);
    else if (az === 'video') caricaVideo(b, e);
    return true;
  }

  // ---- Pannello con la scheda completa della sfilata ----
  var pannello = null, ultimoFuoco = null;
  function creaPannello() {
    pannello = document.createElement('div');
    pannello.className = 'dettaglio'; pannello.id = 'dettaglio';
    pannello.setAttribute('role', 'dialog'); pannello.setAttribute('aria-modal', 'false'); pannello.setAttribute('aria-labelledby', 'dettaglio-t');
    pannello.hidden = true;
    document.body.appendChild(pannello);
    pannello.addEventListener('click', function (ev) {
      if (ev.target.closest('.dettaglio__chiudi')) { chiudiPannello(); return; }
      azioneSfilata(ev);
    });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !pannello.hidden) chiudiPannello(); });
  }
  function idVideo(u) { var m = String(u).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/); return m && m[1]; }
  function caricaVideo(b, e) {
    var id = idVideo(e.video); if (!id) return;
    var box = document.createElement('div'); box.className = 'video';
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1" title="' + esc(nome(e)) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
    b.replaceWith(box);
  }
  function apriPannello(e) {
    if (!pannello) creaPannello();
    var s = scheda(e), desc = descrizione(e), park = campo(e, 'parcheggio'), big = campo(e, 'biglietto');
    var cerca = paese(e).replace(/\s*\(.*\)$/, '') + ', ' + nazione(e);
    var foto = fotoDi(e);
    var h = '<button type="button" class="dettaglio__chiudi" aria-label="' + T.chiudi + '">×</button>' +
      '<figure class="dettaglio__foto' + (foto.vera ? ' vera' : '') + '"><img src="' + esc(foto.src) + '" alt="" width="880" height="586">' +
      (foto.credito ? '<small>' + esc(foto.credito) + '</small>' : '') +
      (foto.cr ? '<small><a href="' + esc(foto.cr[2]) + '" target="_blank" rel="noopener">' + esc(foto.cr[0]) + ', ' + esc(foto.cr[1]) + '</a></small>' : '') + '</figure>' +
      '<h2 id="dettaglio-t">' + esc(nome(e)) + '</h2>' +
      '<div class="bollini">' + s.bollini + '</div>' +
      '<dl class="dettaglio__dati">' +
        '<div><dt>' + T.quando + '</dt><dd>' + s.quando + '</dd></div>' +
        '<div><dt>' + T.dove + '</dt><dd>' + luogo(e) + (stato.io && e._km != null ? ' · <b title="' + T.aria + '">' + kmTesto(e._km) + '</b>' : '') + '</dd></div>' +
        (big ? '<div><dt>' + T.bigliettoT + '</dt><dd>' + esc(big) + '</dd></div>' : '') +
        (park ? '<div><dt>' + T.parcheggio + '</dt><dd>' + esc(park) + '</dd></div>' : '') +
      '</dl>' +
      (desc ? '<p class="dettaglio__testo">' + esc(desc) + '</p>' : '') +
      '<div class="azioni-sfilata">' +
        (e.lat != null ? '<a class="azione" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + e.lat + ',' + e.lon + '">' + T.gmaps + '</a>' : '') +
        '<button type="button" class="azione" data-azione="condividi" data-id="' + esc(e.id) + '">' + T.condividi + '</button>' +
        (passata(e) ? '' : '<button type="button" class="azione" data-azione="calendario" data-id="' + esc(e.id) + '">' + T.calendario + '</button>') +
      '</div>' +
      '<div class="menu-sfilata" hidden></div>' +
      (e.video ? '<section class="dettaglio__box"><h3>' + T.atmosfera + '</h3>' +
        (idVideo(e.video) ? '<button type="button" class="azione" data-azione="video" data-id="' + esc(e.id) + '">' + T.caricaVideo + '</button>'
                          : '<a class="azione" target="_blank" rel="noopener" href="' + esc(e.video) + '">' + T.apriVideo + '</a>') +
        '<p>' + T.notaVideo + '</p></section>' : '') +
      // Box alloggi: oggi una semplice ricerca su Booking.com; qui andrà il link di affiliazione quando ci sarà
      '<section class="dettaglio__box" data-alloggi><h3>' + T.dormire + '</h3>' +
        '<a class="azione" target="_blank" rel="noopener nofollow" href="https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(cerca) + '">' + T.alloggi(esc(paese(e).replace(/\s*\(.*\)$/, ''))) + '</a>' +
        '<p>' + T.notaAlloggi + '</p></section>' +
      (e.fonte ? '<p class="dettaglio__fonte"><a href="' + esc(e.fonte) + '" target="_blank" rel="noopener">' + T.fonte + '</a></p>' : '') +
      '<p class="avviso">' + T.avviso + '</p>';
    pannello.innerHTML = h;
    if (pannello.hidden) ultimoFuoco = document.activeElement;
    pannello.hidden = false;
    document.body.classList.add('con-dettaglio');
    pannello.scrollTop = 0;
    pannello.querySelector('.dettaglio__chiudi').focus({ preventScroll: true });
  }
  function chiudiPannello() {
    if (!pannello) return;
    pannello.hidden = true; document.body.classList.remove('con-dettaglio');
    document.querySelectorAll('.spilla.attiva').forEach(function (s) { s.classList.remove('attiva'); });
    if (ultimoFuoco && ultimoFuoco.focus) ultimoFuoco.focus({ preventScroll: true });
  }

  function disegna() {
    var lista = filtrate(), voci = $('voci');
    gruppo.clearLayers(); spille = {};
    lista.forEach(function (e) {
      if (e.lat == null) return;
      var icona = L.divIcon({ className: '', html: '<div class="spilla' + (passata(e) ? ' passata' : '') + '">' + etichetta(e) + '</div>', iconSize: null });
      var m = L.marker([e.lat, e.lon], { icon: icona, title: e.paese, keyboard: true, zIndexOffset: passata(e) ? -1000 : 0 });
      m.on('click', function () { evidenzia(e.id, false); apriPannello(e); });
      spille[e.id] = m; gruppo.addLayer(m);
    });
    disegnaCerchio();
    var prossime = lista.filter(function (e) { return !passata(e); }).length;
    var cont = $('conteggio');
    var passaggio = CHIARA ? ' <button type="button" class="passate-bottone" data-passate="' + (stato.quando === 'prossime' ? 'mostra' : 'nascondi') + '">' + (stato.quando === 'prossime' ? T.mostraPassate : T.nascondiPassate) + '</button>' : '';
    if (CHIARA) aggiornaProssima();
    if (cont) cont.innerHTML = (CHIARA && stato.quando === 'prossime' ? T.inProgramma(lista.length) : T.conteggio(lista.length, prossime)) + passaggio + (stato.io && stato.raggio && stato.luogo ? '<small>' + T.entro(stato.raggio, esc(stato.luogo.breve)) + '</small>' : '');
    if (stato.luogo) mostraTrovato();
    if (!voci) return;
    if (!lista.length) { voci.innerHTML = '<p class="vuoto">' + (staCercando ? T.cerco(esc(stato.testo.trim())) : T.vuoto) + '</p>'; return; }
    voci.innerHTML = (prossime ? '' : '<p class="fine-stagione">' + T.fineStagione + '</p>') + lista.map(function (e) {
      var d = e.data ? data(e.data) : null, s = scheda(e);
      return '<article class="voce' + (passata(e) ? ' passata' : '') + '" data-id="' + esc(e.id) + '" tabindex="0" aria-label="' + esc(nome(e)) + '">' +
        '<div class="giorno">' + (d ? '<b>' + d.getDate() + '</b><small>' + MESI[d.getMonth()] + '</small>' : '<small>' + T.dataIgnota + '</small>') + '</div>' +
        '<div class="voce__testo"><h3>' + esc(nome(e)) + '</h3>' +
        '<p>' + luogo(e) + ' · ' + s.quando + '</p>' +
        '<div class="bollini">' + s.bollini + '</div>' +
        '<div class="voce__azioni">' +
          (stato.io && e._km != null ? '<span class="km" title="' + T.aria + '">' + kmTesto(e._km) + '</span>' : '') +
          (CHIARA ? '' : '<a class="mini" target="_blank" rel="noopener" href="' + esc(linkWhatsApp(e)) + '">WhatsApp</a>' +
          '<button type="button" class="mini" data-azione="copia" data-id="' + esc(e.id) + '">' + T.copia + '</button>') +
        '</div></div></article>';
    }).join('');
  }

  function evidenzia(id, vola) {
    document.querySelectorAll('.voce.attiva').forEach(function (v) { v.classList.remove('attiva'); });
    var v = document.querySelector('.voce[data-id="' + CSS.escape(id) + '"]');
    if (v) { v.classList.add('attiva'); if (!vola) v.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    var m = spille[id];
    if (m && vola) {
      gruppo.zoomToShowLayer(m, function () {
        var el = m.getElement(); if (el) { var s = el.querySelector('.spilla'); if (s) s.classList.add('attiva'); }
      });
    }
  }

  function apriVoce(v) {
    var e = perId(v.dataset.id); if (!e) return;
    evidenzia(e.id, true); apriPannello(e);
  }
  su('voci', 'click', function (ev) {
    if (azioneSfilata(ev) || ev.target.closest('a')) return;
    var v = ev.target.closest('.voce'); if (v) apriVoce(v);
  });
  su('voci', 'keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target.classList.contains('voce')) apriVoce(ev.target);
  });

  var attesa;
  su('testo', 'input', function (ev) {
    stato.testo = ev.target.value; clearTimeout(attesa); clearTimeout(attesaLuogo);
    if (stato.ioDa === 'ricerca') togliPunto();
    var q = stato.testo.trim(); staCercando = q.length >= 3;
    attesa = setTimeout(function () { disegna(); inquadra(); }, 150);
    if (staCercando) attesaLuogo = setTimeout(function () { cercaLuogo(q); }, 900);
  });
  su('testo', 'keydown', function (ev) {
    if (ev.key === 'Enter') { ev.preventDefault(); var q = ev.target.value.trim(); if (q.length >= 2) { clearTimeout(attesaLuogo); cercaLuogo(q); } }
  });
  su('regione', 'change', function (ev) { stato.regione = ev.target.value; disegna(); inquadra(); });
  su('soloZona', 'change', function (ev) { stato.soloZona = ev.target.checked; disegna(); });
  mappa.on('moveend', function () { if (stato.soloZona) disegna(); });

  // Raggio di ricerca intorno al luogo scelto
  var cerchio = null;
  function disegnaCerchio() {
    if (cerchio) { mappa.removeLayer(cerchio); cerchio = null; }
    if (stato.io && stato.raggio) {
      cerchio = L.circle(stato.io, { radius: stato.raggio * 1000, color: '#F97316', weight: 1.5, opacity: .9, fillColor: '#F97316', fillOpacity: .07, interactive: false, dashArray: '6 6' }).addTo(mappa);
    }
  }
  su('raggio', 'change', function (ev) {
    stato.raggio = +ev.target.value || 0; stato.raggioAuto = false;
    if (stato.raggio && !stato.io) { avviso(T.raggioServe); return; }
    disegna();
    if (cerchio) mappa.fitBounds(cerchio.getBounds(), { padding: [20, 20] }); else inquadra();
  });
  document.querySelectorAll('[data-ordine]').forEach(function (b) {
    b.addEventListener('click', function () {
      stato.ordine = b.dataset.ordine;
      document.querySelectorAll('[data-ordine]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      disegna();
    });
  });

  // Home: menu «Quando» nella barra di ricerca (con «Un giorno preciso…» compare il calendario)
  su('quando', 'change', function (ev) {
    var v = ev.target.value, g = $('giorno');
    if (g) g.hidden = v !== 'giorno';
    if (v === 'giorno') { if (g && g.value) stato.quando = 'g:' + g.value; else { if (g) { g.focus(); if (g.showPicker) try { g.showPicker(); } catch (x) {} } return; } }
    else stato.quando = v || null;
    disegna(); inquadra();
  });
  su('giorno', 'change', function (ev) { stato.quando = ev.target.value ? 'g:' + ev.target.value : null; disegna(); inquadra(); });

  document.querySelectorAll('.chip[data-quando]').forEach(function (c) {
    c.addEventListener('click', function () {
      var q = c.dataset.quando, on = c.getAttribute('aria-pressed') !== 'true';
      if (q === 'nicolo') { stato.nicolo = on; c.setAttribute('aria-pressed', on); }
      else {
        document.querySelectorAll('.chip[data-quando]:not([data-quando="nicolo"])').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        c.setAttribute('aria-pressed', on); stato.quando = on ? q : null;
      }
      disegna(); inquadra();
    });
  });
  // Tipologia: una alla volta («Tutte» toglie il filtro)
  document.querySelectorAll('.chip[data-tipo]').forEach(function (c) {
    c.addEventListener('click', function () {
      stato.tipo = c.dataset.tipo;
      document.querySelectorAll('.chip[data-tipo]').forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
      disegna(); inquadra();
    });
  });

  function inquadra() {
    if (cerchio) { mappa.fitBounds(cerchio.getBounds(), { padding: [20, 20] }); return; }
    var punti = filtrate(true).filter(function (e) { return e.lat != null; }).map(function (e) { return [e.lat, e.lon]; });
    if (stato.io) punti.push(stato.io);
    if (punti.length) mappa.fitBounds(punti, { padding: [40, 40], maxZoom: 11 });
  }

  su('vicino', 'click', function () {
    if (!navigator.geolocation) { avviso(T.noPosizione); return; }
    navigator.geolocation.getCurrentPosition(function (p) {
      raggioAuto([p.coords.latitude, p.coords.longitude]);
      mettiPunto([p.coords.latitude, p.coords.longitude], 'gps', T.seiQui);
      stato.luogo = { nome: T.seiQui, breve: T.seiQui.toLowerCase(), inPaese: true, gps: true };
      disegna();
      if (cerchio) mappa.fitBounds(cerchio.getBounds(), { padding: [20, 20] }); else mappa.setView(stato.io, 9);
    }, function () { avviso(T.noPosizione); }, { timeout: 10000 });
  });
  // ---- Cerca la tua città: anche se non è in calendario, trova il luogo e mostra la sfilata più vicina ----
  // Il nome scritto viene mandato solo a Nominatim, il motore di ricerca di OpenStreetMap (una richiesta dopo una pausa).
  var attesaLuogo, staCercando = false, richiesta = 0, segnoPunto = null;

  function mettiPunto(p, da, etichetta) {
    stato.io = p; stato.ioDa = da;
    tutte.forEach(function (e) { e._km = e.lat != null ? km(p[0], p[1], e.lat, e.lon) : 99999; });
    if (segnoPunto) mappa.removeLayer(segnoPunto);
    segnoPunto = L.circleMarker(p, { radius: 9, color: '#fff', weight: 2, fillColor: da === 'gps' ? '#3b82f6' : '#D97706', fillOpacity: 1 })
      .addTo(mappa).bindTooltip(etichetta, { permanent: da === 'ricerca', direction: 'top', offset: [0, -8], className: 'etichetta-luogo' });
  }
  // Prova chiara: scelto un luogo, il raggio si imposta da solo (50 km, o 100/200 se entro 50 non c'è nulla in programma)
  function raggioAuto(p) {
    if (!CHIARA || stato.raggio) return;
    var r = [50, 100, 200].filter(function (k) {
      return tutte.some(function (e) { return e.lat != null && !passata(e) && km(p[0], p[1], e.lat, e.lon) <= k; });
    })[0] || 0;
    if (!r) return;
    stato.raggio = r; stato.raggioAuto = true;
    var s = $('raggio'); if (s) s.value = String(r);
  }
  function togliPunto() {
    if (segnoPunto) { mappa.removeLayer(segnoPunto); segnoPunto = null; }
    stato.io = null; stato.ioDa = null; stato.luogo = null;
    if (stato.raggioAuto) { stato.raggio = 0; stato.raggioAuto = false; var sr = $('raggio'); if (sr) sr.value = ''; }
    var box = $('trovato'); if (box) { box.hidden = true; box.innerHTML = ''; }
  }
  function normale(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  // 1) elenco dei luoghi dentro il sito (GeoNames: Italia, Austria, Slovenia), un file per iniziale;
  // 2) se lì non c'è, Nominatim (OpenStreetMap), per esempio per le città tedesche o svizzere.
  var memoria = {}, lettere = {};
  var CARTELLA_LUOGHI = DATI.replace(/sfilate\.json$/, 'luoghi/');
  var STATI = {
    en: { 'Carinzia': 'Carinthia', 'Stiria': 'Styria', 'Tirolo': 'Tyrol', 'Salisburgo': 'Salzburg', 'Alta Austria': 'Upper Austria', 'Bassa Austria': 'Lower Austria' },
    de: { 'Carinzia': 'Kärnten', 'Stiria': 'Steiermark', 'Tirolo': 'Tirol', 'Salisburgo': 'Salzburg', 'Alta Austria': 'Oberösterreich', 'Bassa Austria': 'Niederösterreich' }
  }[LINGUA] || {};

  function luogoLocale(q) {
    var testo = normale(q.split(',')[0]).trim(), sigla = '';
    var m = testo.match(/^(.*\S)\s+\(?([a-z]{2})\)?$/);  // «Portogruaro VE» o «Portogruaro (VE)»
    if (m) { testo = m[1]; sigla = m[2]; }
    var c = testo.charAt(0), l = c >= 'a' && c <= 'z' ? c : '_';
    if (!lettere[l]) lettere[l] = fetch(CARTELLA_LUOGHI + l + '.json').then(function (r) { return r.json(); });
    return lettere[l].then(function (lista) {
      var esatto = null, inizio = null;  // la lista è già in ordine di abitanti: il primo trovato è il più grande
      for (var i = 0; i < lista.length && !esatto; i++) {
        var v = lista[i];
        if (sigla && normale(v[3]) !== sigla) continue;
        var nomi = [v[0]].concat(v[5] || []);
        for (var k = 0; k < nomi.length; k++) {
          var x = normale(nomi[k]);
          if (x === testo) { esatto = { v: v, nome: nomi[k] }; break; }
          if (!inizio && testo.length >= 4 && x.indexOf(testo) === 0) inizio = { v: v, nome: nomi[k] };
        }
      }
      var t = esatto || inizio;
      if (!t) return null;
      var z = t.v[3], zona = z.length === 2 ? '(' + z + ')' : STATI[z] || z;
      return { nome: t.nome, completo: t.nome + (zona === t.nome ? '' : (z.length === 2 ? ' ' : ', ') + zona), lat: t.v[1], lon: t.v[2] };
    });
  }

  function luogoNominatim(q) {
    var url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&featureType=settlement' +
      '&countrycodes=it,at,si,de,ch,hr&accept-language=' + LINGUA + '&q=' + encodeURIComponent(q);
    return fetch(url).then(function (r) { return r.json(); }).then(function (g) {
      var f = (g || [])[0]; if (!f) return null;
      var a = f.address || {}, nomeBreve = f.name || q, zona = a.county || a.province || a.state || '';
      return { nome: nomeBreve, completo: nomeBreve + (zona && zona !== nomeBreve ? ', ' + zona : ''), lat: +f.lat, lon: +f.lon };
    });
  }

  function cercaLuogo(q) {
    var n = ++richiesta, chiave = normale(q);
    var p = memoria[chiave] || (memoria[chiave] = luogoLocale(q).catch(function () { return null; })
      .then(function (r) { return r || luogoNominatim(q); }));
    p.then(function (f) {
      if (n !== richiesta || q !== stato.testo.trim()) return;
      staCercando = false;
      if (!f) { disegna(); return; }
      var nomeBreve = f.nome, nomeLuogo = f.completo;
      // Ci sono sfilate proprio in quel paese? Allora le teniamo filtrate, altrimenti mostriamo tutte dalla più vicina.
      var nq = ' ' + normale(nomeBreve).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
      function delPaese(e) {  // parola intera: «Roma» non deve trovare «Valromana»
        return [e.paese, e.paese_en, e.paese_de, e.nome_tedesco, e.nome_sloveno].some(function (x) {
          return x && (' ' + normale(x).replace(/[^a-z0-9]+/g, ' ') + ' ').indexOf(nq) >= 0;
        });
      }
      // anche se scritto in un'altra lingua (Villaco = Villach): conta una sfilata entro 3 km
      var inPaese = tutte.some(function (e) { return delPaese(e) || (e.lat != null && km(f.lat, f.lon, e.lat, e.lon) < 3); });
      // con un raggio scelto si guardano tutte le sfilate intorno; senza, il filtro sul paese resta solo se lì c'è ancora una sfilata da fare
      raggioAuto([f.lat, f.lon]);
      if (stato.raggio || !tutte.some(function (e) { return delPaese(e) && !passata(e); })) stato.testo = '';
      else stato.testo = nomeBreve;  // «Pontebba (UD)» → filtro su «Pontebba»
      mettiPunto([f.lat, f.lon], 'ricerca', nomeBreve);
      stato.luogo = { nome: nomeLuogo, breve: nomeBreve, inPaese: inPaese };
      disegna();
      if (cerchio) { mappa.fitBounds(cerchio.getBounds(), { padding: [20, 20] }); return; }
      var vicine = filtrate().filter(function (e) { return e.lat != null && !passata(e); }).slice(0, 3);
      var punti = [stato.io].concat(vicine.map(function (e) { return [e.lat, e.lon]; }));
      if (punti.length > 1) mappa.fitBounds(punti, { padding: [50, 50], maxZoom: 11 }); else mappa.setView(stato.io, 10);
    }).catch(function () { delete memoria[chiave]; staCercando = false; disegna(); });
  }

  // comune scelto dai suggerimenti (js/suggerimenti.js): coordinate già note, nessuna nuova ricerca
  su('testo', 'luogoscelto', function (ev) {
    ev.preventDefault();
    var l = ev.detail, q = l.query;
    clearTimeout(attesa); clearTimeout(attesaLuogo);
    if (stato.ioDa === 'ricerca') togliPunto();
    var zona = l.zona.length === 2 ? '(' + l.zona + ')' : (STATI[l.zona] || l.zona);
    memoria[normale(q)] = Promise.resolve({ nome: l.nome, completo: l.nome + (zona === l.nome ? '' : (l.zona.length === 2 ? ' ' : ', ') + zona), lat: l.lat, lon: l.lon });
    stato.testo = q; staCercando = true;
    cercaLuogo(q);
  });

  function mostraTrovato() {
    var box = $('trovato'), l = stato.luogo;
    if (!box) return;
    if (!l || l.gps) { box.hidden = true; return; }
    var prima = filtrate().filter(function (e) { return e.lat != null && !passata(e); })
      .sort(function (a, b) { return a._km - b._km; })[0];
    var h = '<p>📍 ' + (l.inPaese ? T.ancheA(esc(l.nome)) : T.nessunaA(esc(l.nome))) + '</p>';
    if (prima) {
      var s = scheda(prima);
      h += '<p class="trovato__eti">' + T.piuVicina + '</p>' +
        '<button type="button" class="trovato__sfilata" data-id="' + esc(prima.id) + '">' +
        '<b>' + esc(nome(prima)) + '</b><span>' + luogo(prima) + ' · ' + s.quando + '</span>' +
        '<em>' + kmTesto(prima._km) + ' · ' + T.apri + ' →</em></button>';
    } else h += '<p>' + T.nessunaProssima + '</p>';
    h += '<button type="button" class="trovato__togli">' + T.togli + ' ×</button>';
    box.innerHTML = h; box.hidden = false;
  }
  su('trovato', 'click', function (ev) {
    var b = ev.target.closest('.trovato__sfilata');
    if (b) { var e = perId(b.dataset.id); if (e) { evidenzia(e.id, true); apriPannello(e); } return; }
    if (ev.target.closest('.trovato__togli')) {
      togliPunto(); stato.testo = ''; var t = $('testo'); if (t) t.value = ''; disegna(); mappa.setView([46.3, 12.0], 7);
    }
  });
  // Prova chiara: «Mostra anche le passate» / «Solo quelle in programma»
  su('conteggio', 'click', function (ev) {
    var b = ev.target.closest('.passate-bottone'); if (!b) return;
    stato.quando = b.dataset.passate === 'mostra' ? null : 'prossime';
    var q = $('quando'); if (q) q.value = stato.quando || '';
    var g = $('giorno'); if (g) g.hidden = true;
    disegna(); inquadra();
  });
  // Prova chiara: i tipi di sfilata stanno dietro il bottone «Filtri»
  su('filtri-bottone', 'click', function (ev) {
    var b = ev.currentTarget, aperto = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', aperto); var f = $('filtri-tipi'); if (f) f.hidden = !aperto;
  });
  function segnaFiltro() {
    var sc = $('filtri-scelto'); if (!sc) return;
    var c = document.querySelector('.chip[data-tipo][aria-pressed="true"]');
    sc.textContent = c && c.dataset.tipo ? '· ' + c.textContent : '';
  }
  document.querySelectorAll('.chip[data-tipo]').forEach(function (c) { c.addEventListener('click', segnaFiltro); });
  // Prova chiara: sotto il titolo, la prossima sfilata (vicino a te se c'è un luogo con raggio)
  function aggiornaProssima() {
    var box = $('prossima'); if (!box) return;
    var vicino = !!(stato.io && stato.raggio);
    var p = tutte.filter(function (e) { return e.data && !passata(e) && (!vicino || (e._km != null && e._km <= stato.raggio)); })
      .sort(function (a, b) { return a.data < b.data ? -1 : a.data > b.data ? 1 : 0; })[0];
    if (!p) { box.innerHTML = ''; return; }
    var d = data(p.data).toLocaleDateString(LINGUA === 'en' ? 'en-GB' : LINGUA === 'de' ? 'de-AT' : 'it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
    box.innerHTML = '<button type="button" class="prossima" data-id="' + esc(p.id) + '"><span>' + (vicino ? (stato.luogo && !stato.luogo.gps ? T.prossimaA(esc(stato.luogo.breve)) : T.prossimaVicino) : T.prossima) + ':</span> <b>' + esc(d) + '</b> · ' + esc(paese(p).replace(/\s*\([A-Z]{2}\)$/, '')) + (vicino ? ' (' + kmTesto(p._km) + ')' : '') + ' →</button>';
  }
  su('prossima', 'click', function (ev) {
    var b = ev.target.closest('.prossima'); if (!b) return;
    var e = perId(b.dataset.id); if (e) { evidenzia(e.id, true); apriPannello(e); }
  });
  function avviso(t) { var c = $('conteggio'); if (c) c.textContent = t; }

  // Mappa / elenco sul telefono
  function cambiaVista() {
    var el = document.body.classList.toggle('vista-elenco');
    var b = $('interruttore'); if (b) b.textContent = el ? T.vistaMappa : T.vistaElenco;
    if (!el) setTimeout(function () { mappa.invalidateSize(); inquadra(); }, 50);
  }
  su('interruttore', 'click', cambiaVista);
  // Nella home, sul telefono si parte dall'elenco: la mappa non blocca lo scorrimento della pagina
  if (HOME && matchMedia('(max-width: 820px)').matches) {
    document.body.classList.add('vista-elenco');
    var bi = $('interruttore'); if (bi) bi.textContent = T.vistaMappa;
  }

  // Parametri dall'indirizzo: mappa.html?q=pedavena&regione=veneto
  var u = new URLSearchParams(location.search);
  if (u.get('q')) { stato.testo = u.get('q'); var ti = $('testo'); if (ti) ti.value = stato.testo; staCercando = stato.testo.trim().length >= 3; }
  if (u.get('regione')) { stato.regione = u.get('regione'); var sr = $('regione'); if (sr) sr.value = stato.regione; }

  fetch(DATI, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    tutte = d;
    // tipologie senza nessuna sfilata: il bottone non serve
    document.querySelectorAll('.chip[data-tipo]').forEach(function (c) {
      var t = c.dataset.tipo; if (!t) return;
      var vecchio = stato.tipo; stato.tipo = t;
      var n = tutte.filter(passaTipo).length; stato.tipo = vecchio;
      if (!n) c.hidden = true;
    });
    disegna();
    if (stato.testo || stato.regione) inquadra(); else mappa.setView(HOME ? [46.6, 12.6] : [46.3, 12.0], 7);
    if (staCercando) cercaLuogo(stato.testo.trim());
    // link condiviso: ?evento=<id> apre direttamente la sfilata
    var ev = u.get('evento') && perId(u.get('evento'));
    if (ev) {
      if (ev.lat != null) mappa.setView([ev.lat, ev.lon], 11);
      if (HOME) { var area = $('esplora'); if (area) area.scrollIntoView(); }
      setTimeout(function () { evidenzia(ev.id, true); apriPannello(ev); }, 300);
    }
  }).catch(function () { avviso(T.noDati); });
})();
