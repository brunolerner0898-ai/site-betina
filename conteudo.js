/* =========================================================
   Carrega o conteúdo do site, que fica dividido em arquivos
   por seção dentro de content/ (cada um editado no painel).
   window.CONTEUDO é uma promessa com tudo junto.
   ========================================================= */
(function () {
  var PARTES = {
    topo: 'topo.json', sobre: 'sobre.json', etapas: 'etapas.json', servicos: 'servicos.json',
    como_funciona: 'como-funciona.json', simulador: 'simulador.json', trajetoria: 'trajetoria.json',
    faq: 'perguntas.json', contato: 'contato.json', seo: 'seo.json'
  };
  function montar(p) {
    var topo = p.topo || {};
    return {
      hero: topo.hero || {}, cartao: topo.cartao || {}, sobre: p.sobre || {}, etapas: p.etapas || {},
      servicos: p.servicos || {}, como_funciona: p.como_funciona || {}, simulador: p.simulador || {},
      trajetoria: p.trajetoria || {}, faq: p.faq || {}, contato: p.contato || {}, seo: p.seo || {}
    };
  }
  window.montarConteudo = montar;
  if (window.CONTEUDO_EMBUTIDO) { window.CONTEUDO = Promise.resolve(window.CONTEUDO_EMBUTIDO); return; }
  var chaves = Object.keys(PARTES);
  window.CONTEUDO = Promise.all(chaves.map(function (k) {
    return fetch('content/' + PARTES[k], {cache: 'no-store'}).then(function (r) {
      if (!r.ok) throw new Error(PARTES[k]);
      return r.json();
    });
  })).then(function (lista) {
    var p = {};
    chaves.forEach(function (k, i) { p[k] = lista[i]; });
    return montar(p);
  });
})();
