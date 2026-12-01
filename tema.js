/* =========================================================
   Aparência do site (cores, fontes e cantos).
   Os valores vêm de content/aparencia.json, editado pelo
   painel em /admin → Aparência.
   ========================================================= */
(function () {
  var FONTES = {
    'Manrope': ['Manrope:wght@300..800', 'sans-serif'],
    'Inter': ['Inter:wght@300..800', 'sans-serif'],
    'Plus Jakarta Sans': ['Plus+Jakarta+Sans:wght@300..800', 'sans-serif'],
    'DM Sans': ['DM+Sans:wght@300..800', 'sans-serif'],
    'Outfit': ['Outfit:wght@300..800', 'sans-serif'],
    'Sora': ['Sora:wght@300..800', 'sans-serif'],
    'Montserrat': ['Montserrat:wght@300..800', 'sans-serif'],
    'Poppins': ['Poppins:wght@300;400;500;600;700;800', 'sans-serif'],
    'Lora': ['Lora:wght@400..700', 'serif'],
    'Playfair Display': ['Playfair+Display:wght@400..800', 'serif'],
    'Fraunces': ['Fraunces:wght@300..800', 'serif']
  };
  /* [pequeno, médio, grande, botões] */
  var CANTOS = {
    'Arredondados': ['10px', '16px', '24px', '999px'],
    'Suaves': ['8px', '12px', '16px', '12px'],
    'Retos': ['2px', '4px', '6px', '4px']
  };
  var PADRAO = {
    cores: {principal: '#7B1E2E', destaque: '#D4A24C', fundo: '#FBF8F8', texto: '#231416'},
    fonte_titulos: 'Manrope', fonte_texto: 'Manrope', cantos: 'Arredondados',
    secoes: {}, chat_whatsapp: true
  };

  function nomeFonte(v) { return String(v || '').replace(/\s*\(.*\)\s*$/, '').trim(); }
  function pilha(nome) {
    var f = FONTES[nome] || FONTES.Manrope;
    return '"' + (FONTES[nome] ? nome : 'Manrope') + '", ' + (f[1] === 'serif' ? 'Georgia, serif' : 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif');
  }

  function aplicar(a) {
    a = a || {};
    var c = Object.assign({}, PADRAO.cores, a.cores || {});
    var r = document.documentElement.style;
    r.setProperty('--primary', c.principal);
    r.setProperty('--accent', c.destaque);
    r.setProperty('--bg', c.fundo);
    r.setProperty('--paper', c.fundo);
    r.setProperty('--ink', c.texto);

    var ft = nomeFonte(a.fonte_titulos || PADRAO.fonte_titulos);
    var fx = nomeFonte(a.fonte_texto || PADRAO.fonte_texto);
    r.setProperty('--font', pilha(fx));
    r.setProperty('--font-head', pilha(ft));
    var familias = [ft, fx].filter(function (n, i, arr) { return FONTES[n] && arr.indexOf(n) === i; });
    if (familias.length) {
      var href = 'https://fonts.googleapis.com/css2?' + familias.map(function (n) { return 'family=' + FONTES[n][0]; }).join('&') + '&display=swap';
      if (!document.querySelector('link[data-tema-fonte="' + href + '"]')) {
        var l = document.createElement('link');
        l.rel = 'stylesheet'; l.href = href; l.setAttribute('data-tema-fonte', href);
        document.head.appendChild(l);
      }
    }

    var k = CANTOS[a.cantos] || CANTOS[PADRAO.cantos];
    r.setProperty('--r-sm', k[0]); r.setProperty('--r-md', k[1]); r.setProperty('--r-lg', k[2]); r.setProperty('--r-btn', k[3]);
    r.setProperty('--radius-s', k[0]); r.setProperty('--radius-l', k[2]);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = c.fundo;
    return Object.assign({}, PADRAO, a, {cores: c});
  }

  /* window.TEMA é uma promessa com as configurações de aparência (usada pelas páginas) */
  if (window.TEMA_EMBUTIDO) {
    window.TEMA = Promise.resolve(aplicar(window.TEMA_EMBUTIDO));
  } else {
    window.TEMA = fetch('content/aparencia.json', {cache: 'no-store'})
      .then(function (res) { return res.ok ? res.json() : {}; })
      .catch(function () { return {}; })
      .then(aplicar);
  }
})();
