/* Aviso de novidades - desenvolvido por Adilton Andre. (c) 2026 Todos os direitos reservados.
   Peça separada: carregue depois do base.js. O servidor manda a lista junto com o "inicio";
   cada pessoa vê uma vez o que mudou, e a lista completa fica em Conta > Novidades. */
var Novidades = (function () {
  var dados = null, token = '', aberta = false, pedir = window.servidor;

  window.servidor = function (acao, t, d) {
    return pedir(acao, t, d).then(function (r) {
      if (acao === 'inicio' && r && r.novidades) { dados = r.novidades; token = t; if (dados.mostrar) esperarTela(0); }
      if (acao === 'sair') dados = null;
      return r;
    });
  };

  /* Só aparece com a tela pronta e sem outra janela aberta, para não atrapalhar. */
  function esperarTela(n) {
    if (!dados || !dados.mostrar || aberta || n > 60) return;
    if ($('.nav') && !topo() && !$('.tampa')) mostrar(true);
    else setTimeout(function () { esperarTela(n + 1); }, 500);
  }

  function mostrar(soNovas) {
    if (aberta || !dados) return;
    aberta = true;
    var l = dados.lista.filter(function (v) { return !soNovas || v.nova; });
    var f = abrir(cab(soNovas ? 'O app foi atualizado' : 'Novidades') + '<div class="pilha">' + l.map(function (v) {
      return '<section class="nova"><p class="sub">Versão ' + esc(v.versao) + ' · ' + dataBr(v.data) + '</p><ul>' + v.itens.map(function (i) {
        return '<li><b>' + esc(i.t) + '</b><span>' + esc(i.d) + '</span></li>';
      }).join('') + '</ul></section>';
    }).join('') + '<button class="bt t p" data-ok>Entendi</button></div>', { fechou: function () {
      aberta = false;
      if (!soNovas || !dados) return;
      dados.mostrar = false;
      dados.lista.forEach(function (v) { v.nova = false; });
      pedir('novidadesVistas', token).catch(function () { console.info('O aviso volta na próxima vez'); });
    } });
    $('[data-ok]', f).onclick = function () { fechar(f); };
  }

  /* Põe "Novidades" na aba Conta, logo acima de "Como usar", toda vez que a aba é desenhada. */
  function porNoMenu() {
    var ajuda = $('#app .item[data-a=ajuda]');
    if (!dados || !ajuda || $('#app [data-novidades]')) return;
    ajuda.insertAdjacentHTML('beforebegin', '<button class="item" data-novidades>' + ic('estrela') + '<span class="txt">Novidades<small>O que mudou em cada versão</small></span>' + ic('seta') + '</button>');
    $('#app [data-novidades]').onclick = function () { mostrar(false); };
  }
  new MutationObserver(porNoMenu).observe($('#app'), { childList: true, subtree: true });

  return { mostrar: mostrar, tem: function () { return !!dados; } };
})();
