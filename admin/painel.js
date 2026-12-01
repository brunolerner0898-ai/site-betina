/* =========================================================
   Painel da Betina: prévia ao vivo e inicialização do Decap CMS
   ========================================================= */
(function () {
  /* Arquivo de cada seção (igual ao conteudo.js do site) */
  var ARQUIVOS = {
    topo: 'topo.json', sobre: 'sobre.json', etapas: 'etapas.json', servicos: 'servicos.json',
    como_funciona: 'como-funciona.json', simulador: 'simulador.json', trajetoria: 'trajetoria.json',
    faq: 'perguntas.json', contato: 'contato.json', seo: 'seo.json'
  };
  /* Para qual parte do site a prévia rola quando cada seção é aberta */
  var ANCORA = {
    topo: 'inicio', sobre: 'sobre', etapas: 'processo', servicos: 'servicos', como_funciona: 'como-funciona',
    simulador: 'simulador', trajetoria: 'trajetoria', faq: 'faq', contato: 'contato', aparencia: 'inicio'
  };

  function lerJSON(caminho) {
    return fetch(caminho, {cache: 'no-store'}).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
  }
  var base = {partes: {}, aparencia: {}};
  var carregarBase = Promise.all(Object.keys(ARQUIVOS).map(function (k) {
    return lerJSON('/content/' + ARQUIVOS[k]).then(function (j) { base.partes[k] = j; });
  }).concat([lerJSON('/content/aparencia.json').then(function (j) { base.aparencia = j; })]));

  function montar(p) {
    var topo = p.topo || {};
    return {
      hero: topo.hero || {}, cartao: topo.cartao || {}, sobre: p.sobre || {}, etapas: p.etapas || {},
      servicos: p.servicos || {}, como_funciona: p.como_funciona || {}, simulador: p.simulador || {},
      trajetoria: p.trajetoria || {}, faq: p.faq || {}, contato: p.contato || {}, seo: p.seo || {}
    };
  }

  /* ---------- Prévia ao vivo: o site de verdade, com os dados que estão sendo editados ---------- */
  var Previa = createClass({
    getInitialState: function () { return {modo: 'computador', largura: 800, altura: 800}; },

    componentDidMount: function () {
      var self = this;
      this.primeira = true;
      this.janela = this.palco.ownerDocument.defaultView;
      this.medir = function () {
        if (!self.palco) return;
        self.setState({largura: self.palco.clientWidth, altura: self.palco.clientHeight});
      };
      this.janela.addEventListener('resize', this.medir);
      this.medir();
      carregarBase.then(function () { self.atualizar(); });
    },
    componentWillUnmount: function () {
      if (this.janela) this.janela.removeEventListener('resize', this.medir);
      clearTimeout(this.timer);
    },
    componentDidUpdate: function (anterior, estadoAnterior) {
      var self = this;
      if (estadoAnterior && estadoAnterior.modo !== this.state.modo) {
        /* Ao trocar entre computador e celular, volta para a seção que está sendo editada */
        setTimeout(function () { self.irParaSecao(); }, 120);
      }
      if (anterior.entry !== this.props.entry) {
        clearTimeout(this.timer);
        this.timer = setTimeout(function () { self.atualizar(); }, 450);
      }
    },

    nome: function () { return this.props.entry.get('slug'); },
    dados: function () {
      var nome = this.nome();
      var editando = this.props.entry.get('data').toJS();
      var partes = Object.assign({}, base.partes);
      var aparencia = base.aparencia;
      if (nome === 'aparencia') aparencia = editando; else partes[nome] = editando;
      return {conteudo: montar(partes), aparencia: aparencia};
    },
    atualizar: function () {
      window.__bbPreview = this.dados();
      var f = this.frame;
      if (!f) return;
      var url = '/index.html?preview=1#' + (ANCORA[this.nome()] || 'inicio');
      if (this.primeira) { this.primeira = false; f.src = url; return; }
      try {
        var w = f.contentWindow, y = w.scrollY;
        f.onload = function () { try { f.contentWindow.history.scrollRestoration = 'manual'; f.contentWindow.scrollTo(0, y); setTimeout(function () { f.contentWindow.scrollTo(0, y); }, 60); } catch (e) {} };
        w.location.reload();
      } catch (e) { f.src = url; }
    },
    modo: function (m) { this.setState({modo: m}); },
    irParaSecao: function () {
      try {
        var w = this.frame.contentWindow, el = w.document.getElementById(ANCORA[this.nome()] || 'inicio');
        if (el) w.scrollTo(0, el.getBoundingClientRect().top + w.scrollY - 80);
        if (this.palco) this.palco.scrollTop = 0;
      } catch (e) {}
    },

    render: function () {
      var self = this;
      var desk = this.state.modo === 'computador';
      var LARG = 1280;
      var escala = desk ? Math.min(1, this.state.largura / LARG) : 1;
      var estiloFrame = desk
        ? {width: LARG + 'px', height: Math.ceil(this.state.altura / escala) + 'px', transform: 'scale(' + escala + ')'}
        : {width: '390px', height: Math.max(Math.min(this.state.altura - 44, 844), 300) + 'px'};
      return h('div', {className: 'bb-previa'},
        h('div', {className: 'bb-barra'},
          h('span', {className: 'bb-ao-vivo'}, h('i'), 'Prévia ao vivo'),
          h('div', {className: 'bb-modos'},
            h('button', {className: desk ? 'ativo' : '', onClick: function () { self.modo('computador'); }}, 'Computador'),
            h('button', {className: desk ? '' : 'ativo', onClick: function () { self.modo('celular'); }}, 'Celular')
          )
        ),
        h('div', {className: 'bb-palco' + (desk ? '' : ' celular'), ref: function (el) { self.palco = el; }},
          h('iframe', {title: 'Prévia do site', style: estiloFrame, ref: function (el) { self.frame = el; }})
        ),
        h('p', {className: 'bb-dica'}, 'A prévia mostra como fica. Para valer no site, clique em Publicar.')
      );
    }
  });

  ['topo', 'sobre', 'etapas', 'servicos', 'como_funciona', 'simulador', 'trajetoria', 'faq', 'contato', 'aparencia']
    .forEach(function (n) { CMS.registerPreviewTemplate(n, Previa); });
  CMS.registerPreviewStyle('/admin/previa.css');

  CMS.init({config: window.PAINEL_TESTE || {}});
})();
