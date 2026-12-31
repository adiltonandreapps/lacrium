/* Lacrium - desenvolvido por Adilton Andre (adiltonandre@gmail.com). (c) 2026 Todos os direitos reservados. */
(function () {
'use strict';
var token = '', D = null, aba = 'inicio', limite = 60, minis = {}, pedindo = {}, cacheArq = [], scan = null, destino = null, abrirDepois = '';
function semFiltro() { return { texto: '', setor: '', tipo: '', ano: '', mes: '', ordem: 'recentes', inv: false, so: '' }; }
var filtro = semFiltro(), app = $('#app');
var INFO = {}, conta = null, vigia = 0;
var CONTATO_PADRAO = { nome: 'Adilton Andre', email: 'adiltonandre@gmail.com', whatsapp: '5569999772514' };

/* Internet que cai por instantes: o app tenta de novo sozinho, sem a pessoa perceber.
   Ações que não podem repetir ficam de fora; nas outras, "pedido" faz o servidor reconhecer a repetição. */
var UMA_VEZ = ['entrar', 'sair', 'trocarSenha', 'iniciarDuas', 'confirmarDuas', 'desligarDuas', 'definirPin', 'desbloquear'], ultimos = {};
async function chamar(acao, dados) {
  var j = JSON.stringify(dados || {}), u = ultimos[acao], p = u && u.j === j ? u.p : novoId();
  if (/^(salvar(Usuario|Setor|Tipo)|criarLink|responderTarefa|eliminarDocumento)$/.test(acao)) { ultimos[acao] = { j: j, p: p }; dados = Object.assign({}, dados, { pedido: p }); }
  for (var n = 0; ; n++) {
    try { var r = await servidor(acao, token, dados); delete ultimos[acao]; rede(true); return r; }
    catch (e) {
      rede(e.codigo !== 'REDE');
      if (e.codigo === 'REDE' && n < 3 && UMA_VEZ.indexOf(acao) < 0) { await new Promise(function (ok) { setTimeout(ok, [1200, 2500, 5000][n]); }); continue; }
      if (e.codigo !== 'REDE') delete ultimos[acao];
      if (e.codigo === 'SESSAO' && (D || acao !== 'entrar')) { esquecer(); telaEntrar(e.message); }
      if (e.codigo === 'TROCAR_SENHA') telaNovaSenha();
      if (e.codigo === 'LIGAR_DUAS') telaExigeDuas();
      if (e.codigo === 'PIN') telaPin();
      throw e;
    }
  }
}
/* O servidor achou algo parecido já cadastrado: mostra e deixa a pessoa decidir. */
async function comCerteza(f, dados) {
  try { return await f(dados); }
  catch (e) {
    if (e.codigo !== 'PARECIDO') throw e;
    tampa();
    if (!await confirmar('Pode ser repetido', e.message, 'Salvar mesmo assim')) throw new Error('Nada foi salvo. ' + e.message);
    return f(Object.assign({}, dados, { mesmoAssim: true }));
  }
}

/* ---------- internet caiu ---------- */
var semRede = false;
function rede(ok) {
  if (ok === !semRede) return;
  semRede = !ok;
  var f = $('#rede');
  if (ok) { if (f) f.remove(); avisar('A internet voltou.'); esvaziar(); return; }
  if (!f) { f = document.createElement('div'); f.id = 'rede'; f.setAttribute('role', 'status'); document.body.appendChild(f); }
  f.innerHTML = ic('alerta') + '<span><b>Sem internet.</b> Pode continuar digitando: o app tenta de novo sozinho.</span>';
}
window.addEventListener('offline', function () { rede(false); });
window.addEventListener('online', function () { rede(true); });
setInterval(function () { if (semRede) servidor('estado', '').then(function () { rede(true); }, function () { return null; }); else esvaziar(); }, 12000);

/* Documentos que ainda não chegaram ao servidor, com a ficha e o arquivo, guardados só neste computador e só para quem os digitou.
   fila: a pessoa já mandou guardar e falta a internet. Sem fila: a ficha ficou pela metade. Saem daqui assim que são guardados ou descartados. */
var Fila = { l: [], disco: true, andando: false };
async function lerFila() {
  var eu = D.eu.id, l = [];
  if (window.LACRIUM.DEMO && !window.LACRIUM.DEMO.disco) { mostrarFila(); return; }
  try { l = await guardaLocal('readonly', function (s) { return s.getAll(IDBKeyRange.bound('fila_', 'fila_\uffff')); }) || []; } catch (e) { Fila.disco = false; console.info('Sem memória no navegador'); }
  if (!D || D.eu.id !== eu) return;
  var velho = Date.now() - 7 * 864e5, tem = Fila.l.map(function (x) { return x.id; });
  l.forEach(function (x) { if (!x.fila && Date.parse(x.em) < velho) tirarFila(x); else if (tem.indexOf(x.id) < 0) Fila.l.push(x); });
  mostrarFila(); esvaziar();
}
function minhaFila() { return D ? Fila.l.filter(function (x) { return x.u === D.eu.id && !x.aberta; }) : []; }
async function gravarFila(l) {
  if (Fila.l.indexOf(l) < 0) Fila.l.push(l);
  if (window.LACRIUM.DEMO && !window.LACRIUM.DEMO.disco) return;
  var c = { id: l.id, u: l.u, em: l.em, fila: l.fila, erro: l.erro, nome: l.nome, campos: l.campos, dados: l.dados, varios: l.varios, scan: l.scan, itens: l.itens.map(function (x) { return { id: x.id, blob: x.blob, nome: x.nome, paginas: x.paginas, mini: x.mini, hash: x.hash, nota: x.nota || null, chavePasta: x.chavePasta || '', enviado: !!x.enviado, mesmoAssim: !!x.mesmoAssim }; }) };
  try { await guardaLocal('readwrite', function (s) { return s.put(c, 'fila_' + l.id); }); if (l.morta) tirarFila(l); } catch (e) { Fila.disco = false; console.info('Rascunho só na memória', e && e.message); }
}
function tirarFila(l) {
  l.morta = true; Fila.l = Fila.l.filter(function (x) { return x.id !== l.id; });
  if (window.LACRIUM.DEMO && !window.LACRIUM.DEMO.disco) return;
  guardaLocal('readwrite', function (s) { return s.delete('fila_' + l.id); }).catch(function () { return null; });
}
function htmlFila() {
  return minhaFila().map(function (l) {
    var n = esc(l.nome || 'Documento sem nome');
    return '<section class="aviso' + (l.fila ? ' az' : '') + ' espera">' + ic(l.fila ? 'relogio' : 'lapis') + '<span><b>' + n + '</b><br>' + (l.fila ? 'Esperando a internet. Vai sozinho quando ela voltar.' : l.erro ? esc(l.erro) : 'Você começou e não terminou de guardar.') + '</span>' + (l.fila ? '' : '<span class="acoes2"><button class="bt p peq" data-a="filaAbrir" data-id="' + esc(l.id) + '">Continuar</button><button class="bt peq" data-a="filaTirar" data-id="' + esc(l.id) + '">Descartar</button></span>') + '</section>';
  }).join('');
}
function mostrarFila() { var e = $('[data-fila]'); if (e) e.innerHTML = htmlFila(); }
async function esvaziar() {
  if (!D || Fila.andando || semRede || $('.pin')) return;
  var l = minhaFila().filter(function (x) { return x.fila; })[0], eu = D.eu.id, novo;
  if (!l) return;
  Fila.andando = true;
  try {
    novo = await guardarLote(l); tirarFila(l);
    if (D) { avisar('Guardado: ' + novo.protocolo + ' ' + novo.titulo); if (!pilha.length && (aba === 'inicio' || aba === 'docs')) corpo(); }
  } catch (e) { if (e.codigo !== 'REDE' && D && D.eu.id === eu) { l.fila = false; l.erro = e.message; await gravarFila(l); mostrarFila(); } }
  Fila.andando = false;
  if (novo && D) esvaziar();
}
/* Manda ao servidor cada arquivo do lote. Usado pela ficha e pela fila; "diz" só existe na ficha, onde dá para perguntar. */
async function guardarLote(l, diz) {
  var total = l.itens.length, novo, sem = function (n) { return n.replace(/\.[^.]+$/, ''); };
  while (l.itens.length) {
    var x = l.itens[0], proprio = l.varios ? Object.assign({ titulo: sem(x.nome) }, x.nota || {}) : {};
    if (l.varios && x.nota && !x.nota.data) proprio.data = l.dados.data;
    if (diz) diz(total > 1 ? 'Guardando ' + (total - l.itens.length + 1) + ' de ' + total + '…' : 'Guardando…');
    if (x.subindo) { await x.subindo.catch(function () { x.enviado = false; }); x.subindo = null; }
    if (!x.enviado) { await enviarArquivo(x, l.dados.setorId); x.enviado = true; }
    var d = Object.assign({}, l.dados, proprio, { id: x.id, paginas: x.paginas, hash: x.hash, miniatura: x.mini, mesmoAssim: !!x.mesmoAssim });
    try { novo = await chamar('salvarDocumento', d); }
    catch (e) {
      if (e.codigo === 'REENVIAR') { x.enviado = false; if (!x.denovo) { x.denovo = true; continue; } }
      if (e.codigo !== 'PARECIDO' || !diz) throw e;
      tampa();
      if (!await confirmar('Pode ser repetido', e.message, 'Guardar mesmo assim')) throw new Error('Não guardei. ' + e.message);
      x.mesmoAssim = true; continue;
    }
    if (!D) throw new Error('A sessão terminou.');
    if (!doc(novo.id)) D.documentos.push(novo);
    minis[novo.id] = x.mini; l.itens.shift(); if (x.chavePasta) marcarVisto(x.chavePasta);
    if (l.itens.length) await gravarFila(l);
  }
  return novo;
}
function falhou(e) { if (['SESSAO', 'TROCAR_SENHA', 'PIN', 'LIGAR_DUAS'].indexOf(e.codigo) < 0) avisar(e.message, true); }

/* ---------- entrada ---------- */
var casa = null;      // aparência da empresa: nome, logo, cor, sistema e recado
function marca(c) {
  c = c === undefined ? casa : c;
  return c ? '<div class="marca casa">' + (c.logo ? '<img alt="" src="' + esc(c.logo) + '">' : LOGO) + '<div><b>' + esc(c.nome) + '</b><br><small>' + esc(c.sistema || 'Lacrium') + '</small></div></div>' : '<div class="marca">' + LOGO + '<b>Lacrium</b></div>';
}
/* Uma cor só vira o tema inteiro. Escurece ou clareia o necessário para o texto continuar legível. */
function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
function hex(c) { return '#' + c.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
function mistura(c, alvo, q) { return c.map(function (v, i) { return v + (alvo[i] - v) * q; }); }
function luz(c) { var l = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; }
function contraste(a, b) { var x = luz(a), y = luz(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function ate(c, alvo, fundo, min) { for (var q = 0; q < 1; q += .04) { var r = mistura(c, alvo, q); if (contraste(r, fundo) >= min) return r; } return alvo; }
function tema(cor) {
  if (!/^#[0-9a-f]{6}$/i.test(cor || '')) return '';
  var c = rgb(cor), branco = [255, 255, 255], preto = [0, 0, 0], botao = ate(c, preto, branco, 5.2), barra = ate(c, preto, branco, 9), noite = mistura(barra, preto, .55), clara = ate(c, branco, [32, 43, 62], 6.5);
  function v(escuro) { return '--marca:' + hex(botao) + ';--titulo:' + (escuro ? '#e8edf6' : hex(barra)) + ';--armario:' + hex(escuro ? noite : barra) + ';--armario2:' + hex(mistura(barra, preto, .4)) + ';--acao:' + hex(escuro ? clara : botao) + ';--acao-f:' + hex(escuro ? mistura(botao, [24, 33, 49], .6) : mistura(botao, branco, .88)) + ';--foco:' + hex(escuro ? clara : botao); }
  return ':root{' + v(false) + '}:root[data-tela=escura]{' + v(true) + '}';
}
function pintar(cor) { var s = $('#tema'); if (!s) { s = document.createElement('style'); s.id = 'tema'; document.head.appendChild(s); } s.textContent = tema(cor); }
function vestir(c) { casa = c || null; pintar(casa && casa.cor); }
function lerFachada() { try { return JSON.parse(Memoria.ler('fachada') || 'null'); } catch (e) { return null; } }
function guardarFachada(c) { Memoria.gravar('fachada', c ? JSON.stringify(c) : ''); }
var LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 4.500A1.500 1.500 0 0 1 9.500 3h14.500l7 7v18H8z" fill="#dbe7fb"/><path d="M24 3v5.500a1.500 1.500 0 0 0 1.500 1.500H31z" fill="#a9c2ee"/><path d="M12 9h8M12 13h13" stroke="#7f9ed4" stroke-width="1.800" stroke-linecap="round"/><path d="M4 21h31v5.500H4z" fill="#7ea2e8"/><g transform="translate(19.500 24.500) scale(.115)"><path d="M98.8 -6.8Q102.4 0.0 103.8 7.6Q105.3 15.1 100.4 21.6Q95.6 28.1 90.2 33.4Q84.8 38.7 83.6 45.8Q82.4 52.9 80.7 60.7Q79.0 68.5 72.9 72.8Q66.9 77.2 59.9 79.7Q52.8 82.2 47.3 86.7Q41.7 91.3 35.3 94.9Q28.9 98.4 21.4 97.5Q13.9 96.6 6.9 95.7Q0.0 94.8 -7.2 97.7Q-14.5 100.6 -22.3 101.6Q-30.1 102.6 -36.0 97.2Q-42.0 91.9 -46.4 85.5Q-50.9 79.2 -57.4 76.4Q-63.9 73.7 -70.9 70.6Q-78.0 67.6 -81.5 61.1Q-85.0 54.6 -87.1 47.7Q-89.1 40.7 -93.3 34.7Q-97.5 28.6 -100.1 21.7Q-102.7 14.8 -100.2 7.4Q-97.6 0.0 -95.2 -6.7Q-92.7 -13.3 -94.5 -20.8Q-96.3 -28.3 -96.7 -36.3Q-97.1 -44.4 -91.5 -49.8Q-85.9 -55.2 -79.0 -58.8Q-72.1 -62.5 -68.1 -68.3Q-64.1 -74.0 -59.7 -80.0Q-55.3 -86.0 -48.3 -88.4Q-41.4 -90.7 -34.4 -92.1Q-27.4 -93.4 -21.0 -97.4Q-14.6 -101.3 -7.3 -103.2Q-0.0 -105.2 7.0 -101.3Q14.0 -97.4 20.1 -93.3Q26.2 -89.3 33.7 -89.7Q41.1 -90.1 49.2 -89.6Q57.2 -89.1 62.2 -83.3Q67.1 -77.4 70.1 -70.4Q73.2 -63.4 78.2 -58.4Q83.2 -53.5 88.0 -47.9Q92.8 -42.4 93.6 -35.1Q94.4 -27.7 94.8 -20.7Q95.3 -13.7 98.8 -6.8z" fill="#c0362a"/><circle r="72" fill="none" stroke="#8f1f16" stroke-width="8"/><path d="M-20-38v74h46" fill="none" stroke="#fff" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
/* Entrada: de um lado a apresentação, com a imagem de fundo; do outro, o formulário. No celular a apresentação vira só o topo. */
function moldura(html, larga) {
  tirarPin(); fecharTudo(); window.MODO = 'app';
  function i(icone, t) { return '<li>' + ic(icone) + '<span>' + t + '</span></li>'; }
  app.innerHTML = '<div class="porta' + (larga ? ' larga' : '') + '"><section class="arte">' + marca() + '<div class="fala"><p class="frase">Do papel ao digital, <em>guardado e lacrado.</em></p><p>Cada documento recebe um protocolo e um lacre próprio. Se alguém trocar o arquivo, a conferência acusa.</p></div><ul>' +
    i('escudo', 'Cada pessoa vê só os setores dela') + i('relogio', 'Histórico de quem abriu e mudou') + i('busca', 'Acha até pelo que está escrito dentro') + '</ul></section><div class="lado-form"><div><div class="cartao">' + html + '</div><div class="instalar">' + Instalar.botao() + '</div><div class="rodape">' + creditos() + (conta ? botaoPainel() : '') + '</div></div></div></div>';
  pintarFundo(); scrollTo(0, 0);
}
/* Imagem de fundo escolhida pela empresa; sem ela, a do app (fundo-entrada.png). A escolhida fica na memória do navegador até mudar. */
function porFundo(e, img, forca) { if (!e) return; e.classList.toggle('padrao', !img); e.style.setProperty('--imagem', 'url("' + (img || 'fundo-entrada.png') + '")'); e.style.setProperty('--forca', img ? (Number(forca) || 35) / 100 : 1); }
async function lerFundo(codigo, v) {
  if (!v) return '';
  try { var g = JSON.parse(Memoria.ler('fundo') || 'null'); if (g && g.v === v) return g.img; } catch (e) { console.info('Fundo guardado estragou'); }
  try { var r = await servidor('fundoEntrada', '', { empresa: codigo }); if (!r) return ''; Memoria.gravar('fundo', JSON.stringify(r)); return r.img; } catch (e) { return ''; }
}
async function pintarFundo() {
  var e = $('.arte', app), c = casa, campoCod = $('form [name=empresa]', app), cod = campoCod && campoCod.value || Memoria.ler('empresa');
  if (!e) return;
  if (!c || !c.fundo) return porFundo(e);
  var img = await lerFundo(cod, c.fundo);
  if (casa === c && e.isConnected) porFundo(e, img, c.forca);
}
function creditos() {
  var c = INFO.contato || CONTATO_PADRAO;
  return '<p>Desenvolvido por <b>' + esc(c.nome) + '</b></p><p>Quer o Lacrium na sua empresa? <a target="_blank" rel="noopener" href="' + esc(linkZap(c.whatsapp, 'Olá! Quero saber mais sobre o Lacrium para a minha empresa.')) + '">WhatsApp</a> · <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></p><p><a href="privacidade.html">Privacidade</a> · <a href="termos.html">Termos de uso</a></p>';
}
function esquecer() { token = ''; D = null; minis = {}; cacheArq = []; Memoria.gravar('token', ''); }
function botaoPainel() { return Memoria.ler('painel') ? '<button class="escudo" data-a="painel" title="Painel do desenvolvedor" aria-label="Painel do desenvolvedor">' + ic('painel') + '</button>' : ''; }

/* Todo dia: código da empresa, usuário e senha. O Google só aparece no registro da empresa. */
function telaEntrar(msg) {
  clearInterval(vigia); conta = null;
  var cod = Memoria.ler('empresa');
  vestir(cod ? lerFachada() : null);
  moldura('<h2>Entrar</h2><p class="recado" data-recado>' + esc(casa ? casa.recado : '') + '</p><form>' + campo('Código da empresa', 'name="empresa" class="cod" autocomplete="organization" autocapitalize="characters" spellcheck="false" maxlength="12" required value="' + esc(cod) + '"', cod ? '' : 'Seis letras e números. Peça ao administrador.') +
    campo('Usuário', 'name="usuario" autocomplete="username" autocapitalize="none" spellcheck="false" required') + campo('Senha', 'name="senha" type="password" autocomplete="current-password" required') +
    '<div data-duas hidden>' + campo('Código do aplicativo autenticador', 'name="codigo" inputmode="numeric" autocomplete="one-time-code" maxlength="6"', 'Os 6 números que aparecem agora.') + '</div>' +
    '<label class="marcar"><input type="checkbox" name="manter"> Manter conectado neste aparelho</label><p class="erro" role="alert">' + esc(msg || '') + '</p><button class="bt p t" type="submit">Entrar</button></form><p class="sub">Esqueceu a senha? O administrador da sua empresa cria uma nova.</p><div class="ou">empresa nova</div><button class="bt t" data-a="registrar">Registrar minha empresa</button>');
  var f = $('form', app);
  if (cod) f.elements.usuario.focus();
  /* Com o código digitado, a tela já fica com a cara da empresa. Se não achar, continua a do Lacrium e a entrada decide. */
  var ultimo = '';
  async function buscarCasa() {
    var k = f.elements.empresa.value.trim().toUpperCase(), r = null;
    if (k.length < 6 || k === ultimo) return;
    ultimo = k;
    try { r = await servidor('fachada', '', { empresa: k }); } catch (e) { return; }
    if (!f.isConnected || f.elements.empresa.value.trim().toUpperCase() !== k || JSON.stringify(r) === JSON.stringify(casa)) return;
    vestir(r); $('.marca', app).outerHTML = marca(); $('[data-recado]', app).textContent = r ? r.recado : ''; pintarFundo();
    if (k === Memoria.ler('empresa')) guardarFachada(r);
  }
  f.elements.empresa.addEventListener('input', buscarCasa); buscarCasa();
  aoEnviar(f, 'Entrando…', async function (c) {
    var r;
    try { r = await chamar('entrar', { empresa: c.empresa.value, usuario: c.usuario.value, senha: c.senha.value, codigo: c.codigo.value, manter: c.manter.checked, aparelho: aparelho() }); }
    catch (e) { if (e.codigo === 'DUAS') { $('[data-duas]', f).hidden = false; c.codigo.value = ''; c.codigo.focus(); } throw e; }
    token = r.token; Memoria.gravar('token', token, !c.manter.checked); Memoria.gravar('empresa', c.empresa.value.trim().toUpperCase());
    if (r.trocarSenha) telaNovaSenha(); else await carregar();
  });
}
var CAMPOS_SENHA = campo('Senha atual', 'name="atual" type="password" autocomplete="current-password" required') +
  campo('Senha nova', 'name="nova" type="password" autocomplete="new-password" minlength="8" required', 'Pelo menos 8 caracteres. Misture palavras e números.') +
  campo('Repita a senha nova', 'name="nova2" type="password" autocomplete="new-password" required') + '<p class="erro" role="alert"></p>';
async function trocar(c) {
  if (c.nova.value !== c.nova2.value) throw new Error('As duas senhas novas estão diferentes.');
  await chamar('trocarSenha', { atual: c.atual.value, nova: c.nova.value });
}
function telaNovaSenha() {
  moldura('<h2>Crie sua senha</h2><p class="sub">A senha que você recebeu é provisória. Escolha uma que só você saiba.</p><form>' + CAMPOS_SENHA + '<button class="bt p t" type="submit">Salvar e continuar</button></form>');
  aoEnviar($('form', app), 'Salvando…', async function (c) { await trocar(c); await carregar(); });
}
async function carregar(abertura) { D = await chamar('inicio', { abertura: !!abertura }); aba = 'inicio'; window.MODO = 'app'; vestirEmpresa(); letras(); desenhar(); lerPendentes(); lembrarPasta(); lerFila(); if (abrirDepois) { var x = abrirDepois; abrirDepois = ''; if (doc(x)) verDoc(x); else avisar('Você não tem acesso ao documento desta etiqueta.', true); } }

function vestirEmpresa() { var e = D.empresa; vestir({ nome: e.nome, logo: e.logo, cor: e.cor, fundo: e.fundo, forca: e.forca, sistema: e.sistema, recado: e.recado }); guardarFachada(casa); }

/* ---------- registro da empresa, com a conta Google dela ---------- */
function telaRegistrar(msg) {
  vestir(null);
  clearInterval(vigia);
  moldura('<h2>Registrar minha empresa</h2><p>Use a <b>conta Google da empresa</b>, de preferência uma só para isso. Os documentos ficam no Google Drive dela.</p><ol class="passos"><li>Entre com o Google, só desta vez.</li><li>Preencha os dados e crie o administrador.</li><li>Receba o <b>código da empresa</b>. A equipe entra com ele, usuário e senha.</li></ol><p class="erro" role="alert">' + esc(msg || '') + '</p><button class="bt google t" data-a="google">' + ic('google') + 'Continuar com o Google</button><p class="sub">Já registrou? Entre aqui também para ver o código ou recuperar o administrador.</p>' + (window.LACRIUM.DEMO ? '' : '<a class="bt t" href="demo.html">Ver uma demonstração</a>') + '<button class="bt t" data-a="voltarEntrada">Voltar</button>');
}
async function irAoGoogle() {
  if (window.LACRIUM.DEMO) return window.LACRIUM.DEMO.google(aoRegistro);
  tampa('Abrindo o Google…');
  try {
    if (!INFO.clientId) INFO = await servidor('estado', '');
    if (!INFO.configurado) { tampa(); return telaConfigurar(); }
    var v = b64url(crypto.getRandomValues(new Uint8Array(32))), estado = b64url(crypto.getRandomValues(new Uint8Array(16)));
    var desafio = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    localStorage.setItem('lacrium_ida', JSON.stringify({ v: v, estado: estado, em: Date.now() }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: INFO.clientId, redirect_uri: linkApp(), response_type: 'code', scope: 'openid email profile https://www.googleapis.com/auth/drive.file',
      access_type: 'offline', prompt: 'select_account consent', include_granted_scopes: 'false', code_challenge: desafio, code_challenge_method: 'S256', state: estado }));
  } catch (e) { tampa(); avisar(e.message, true); }
}
/* Volta do Google: confere se a resposta é do login que este aparelho pediu. */
async function voltaDoGoogle(q) {
  var ida = null;
  try { ida = JSON.parse(localStorage.getItem('lacrium_ida')); localStorage.removeItem('lacrium_ida'); } catch (e) { console.info('Sem memória no navegador'); }
  history.replaceState(null, '', linkApp());
  if (q.get('error')) throw new Error(q.get('error') === 'access_denied' ? 'O login com o Google foi cancelado.' : 'O Google não concluiu o login. Tente de novo.');
  if (!ida || ida.estado !== q.get('state') || Date.now() - ida.em > 9e5) throw new Error('Este login expirou. Tente de novo.');
  aoRegistro(await servidor('entrarGoogle', '', { codigo: q.get('code'), verificador: ida.v, retorno: linkApp() }));
}
function aoRegistro(r) { Memoria.gravar('painel', r.painel); conta = r.situacao; Memoria.gravar('conta', r.conta, true); telaConta(); }
function linhaConta() { return '<p class="sub">Conta Google: ' + esc(conta.email) + ' · <button class="link" data-a="outraConta">sair dela</button></p>'; }
function telaConta(msg) {
  vestir(null);
  clearInterval(vigia);
  var s = conta.situacao, c = conta.contato;
  if (s === 'registrada') return telaRegistrada();
  if (s === 'liberado') return telaDadosEmpresa(msg);
  if (s === 'pendente') {
    moldura('<h2>Pedido enviado</h2><p>Assim que ' + esc(c.nome) + ' liberar, esta tela muda sozinha. Você também recebe um e-mail.</p>' + linhaConta() +
      '<a class="bt p t" target="_blank" rel="noopener" href="' + esc(linkZap(c.whatsapp, 'Olá! Pedi a liberação do Lacrium com a conta ' + conta.email + '.')) + '">Falar no WhatsApp</a><button class="bt t" data-a="verConta">Já fui liberado</button><button class="bt t" data-a="outroPedido">Tenho um código ou quero testar</button>');
    vigia = setInterval(function () { if (!document.hidden) verConta(true); }, 30000);
    return;
  }
  if (s === 'vencida' || s === 'bloqueado') return moldura('<h2>' + (s === 'vencida' ? 'O prazo terminou' : 'Acesso suspenso') + '</h2><p>Fale com ' + esc(c.nome) + ' para continuar.</p>' + linhaConta() + '<a class="bt p t" target="_blank" rel="noopener" href="' + esc(linkZap(c.whatsapp, 'Olá! Quero assinar o Lacrium com a conta ' + conta.email + '.')) + '">Falar no WhatsApp</a><button class="bt t" data-a="verConta">Conferir de novo</button>');
  telaPedido();
}
function telaPedido() {
  clearInterval(vigia);
  var t = conta.teste;
  moldura('<h2>Como a empresa quer começar?</h2>' + linhaConta() + '<form><div class="escolha">' +
    (t ? '<label><input type="radio" name="modo" value="teste" checked><span><b>Testar grátis por ' + t + ' dias</b><small>Começa agora, sem pagar e sem cartão.</small></span></label>' : '') +
    '<label><input type="radio" name="modo" value="assinar"' + (t ? '' : ' checked') + '><span><b>Quero assinar</b><small>' + esc(conta.contato.nome) + ' combina o valor com você e libera.</small></span></label>' +
    '<label><input type="radio" name="modo" value="codigo"><span><b>Tenho um código de ativação</b><small>O app abre liberado na hora.</small></span></label></div>' +
    '<label class="campo" data-so="assinar"><span>Por quanto tempo?</span><select name="interesse">' + opcoesMeses(12) + '</select></label><div data-so="codigo">' + campo('Código de ativação', 'name="codigo" autocomplete="off" autocapitalize="characters"') + '</div>' +
    campo('WhatsApp do responsável, com DDD', 'name="whatsapp" type="tel" inputmode="tel" autocomplete="tel-national" required') +
    '<p class="sub">Ao continuar, você aceita os <a class="link" href="termos.html" target="_blank">termos</a>. Seu nome, e-mail e WhatsApp vão para o desenvolvedor; os documentos, não.</p><p class="erro" role="alert"></p><button class="bt p t" type="submit">Continuar</button></form>');
  var f = $('form', app), c = f.elements;
  function mostra() { f.querySelectorAll('[data-so]').forEach(function (e) { e.style.display = e.dataset.so === c.modo.value ? '' : 'none'; }); }
  f.addEventListener('change', mostra); mostra();
  aoEnviar(f, 'Enviando…', async function () {
    var m = c.modo.value;
    if (m === 'codigo' && !c.codigo.value.trim()) throw new Error('Digite o código de ativação.');
    conta = await naConta('pedir', { modo: m, whatsapp: c.whatsapp.value, interesse: c.interesse.value, codigo: m === 'codigo' ? c.codigo.value : '' });
    telaConta();
  });
}
var ORGANIZACOES = [['empresa', 'Empresa', 'Comércio, indústria, escritório, prestador'], ['publico', 'Órgão público', 'Prefeitura, câmara, autarquia, escola'], ['outra', 'Associação ou outra', 'ONG, igreja, sindicato, cooperativa']];
function escolhaOrganizacao(v) { return '<fieldset><legend>Tipo de organização</legend><div class="escolha">' + ORGANIZACOES.map(function (o) { return '<label><input type="radio" name="tipo" value="' + o[0] + '"' + (o[0] === v ? ' checked' : '') + '><span><b>' + o[1] + '</b><small>' + o[2] + '</small></span></label>'; }).join('') + '</div></fieldset>'; }
function telaDadosEmpresa(msg) {
  moldura('<h2>Dados da empresa</h2>' + linhaConta() + '<form>' + escolhaOrganizacao('empresa') + campo('Nome da empresa ou órgão', 'name="nome" maxlength="60" autocomplete="organization" required') + campo('CNPJ', 'name="cnpj" autocomplete="off" maxlength="18" placeholder="Opcional"') +
    '<h3>Quem vai administrar</h3><p class="sub">Esta pessoa cria os outros usuários. Ela entra com este usuário e senha, não com o Google.</p>' + campo('Nome', 'name="adm" maxlength="60" autocomplete="name" required value="' + esc(conta.nome) + '"') + campo('Usuário para entrar', 'name="usuario" autocapitalize="none" spellcheck="false" autocomplete="username" required', 'Pode ser um e-mail ou um nome curto, sem espaço nem acento.') +
    campo('Senha', 'name="senha" type="password" autocomplete="new-password" minlength="8" required', 'Pelo menos 8 caracteres.') + campo('Repita a senha', 'name="senha2" type="password" autocomplete="new-password" required') +
    '<label class="campo"><span>Onde guardar no Google Drive</span><select name="onde"><option value="">Meu Drive</option><option value="escolher">Escolher uma pasta…</option></select></label><p class="erro" role="alert">' + esc(msg || '') + '</p><button class="bt p t" type="submit">Registrar a empresa</button></form>');
  aoEnviar($('form', app), 'Registrando…', async function (c) {
    if (c.senha.value !== c.senha2.value) throw new Error('As duas senhas estão diferentes.');
    var pasta = '';
    try {
      if (c.onde.value) { tampa('Abrindo suas pastas…'); pasta = await escolherPasta((await naConta('seletor')).acesso); if (!pasta) throw new Error('Nenhuma pasta escolhida.'); }
      tampa('Criando as pastas no Google Drive…');
      conta = await comCerteza(function (x) { return naConta('registrarEmpresa', x); }, { nome: c.nome.value, cnpj: c.cnpj.value, tipo: c.tipo.value, pasta: pasta, admin: { nome: c.adm.value, usuario: c.usuario.value, senha: c.senha.value } });
    } finally { tampa(); }
    telaRegistrada(true);
  });
}
function telaRegistrada(nova) {
  var e = conta.empresa, l = conta.licenca;
  moldura((nova ? '<h2>Empresa registrada</h2><p>Guarde o código. A equipe usa ele para entrar.</p>' : '<h2>' + esc(e.nome) + '</h2><p>Registro da empresa. Os documentos se abrem só com usuário e senha.</p>') + '<div class="codigo"><small>Código da empresa</small><b>' + esc(e.codigo) + '</b><button class="bt peq" data-cp>Copiar</button></div>' +
    '<p class="sub">Assinatura: ' + ({ ativa: l.teste ? 'teste grátis' : 'ativa', vencida: 'vencida', bloqueado: 'suspensa' }[l.situacao] || l.situacao) + (l.validade ? ', até ' + dataBr(l.validade) : '') + '</p><button class="bt p t" data-ir>Entrar com usuário e senha</button><button class="bt t" data-rec>Recuperar o administrador</button>' + linhaConta());
  $('[data-cp]', app).onclick = function () { copiar(e.codigo); };
  $('[data-ir]', app).onclick = function () { if (Memoria.ler('empresa') !== e.codigo) guardarFachada(null); Memoria.gravar('empresa', e.codigo); Memoria.gravar('conta', ''); telaEntrar(); };
  $('[data-rec]', app).onclick = function () {
    var f = abrir(cab('Recuperar o administrador') + '<p class="sub" style="margin-bottom:14px">Cria uma senha provisória e desliga o PIN e as duas etapas dessa pessoa. Fica no histórico.</p><form><label class="campo"><span>Administrador</span><select name="id">' + e.admins.map(function (a) { return '<option value="' + esc(a.id) + '">' + esc(a.nome) + ' (' + esc(a.usuario) + ')</option>'; }).join('') + '</select></label>' + campo('Senha provisória', 'name="senha" autocomplete="off" autocapitalize="none" spellcheck="false" minlength="8" required') + '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Criar senha provisória</button></form>');
    aoEnviar($('form', f), 'Salvando…', async function (c) { var r = await naConta('recuperarAdmin', { id: c.id.value, senha: c.senha.value }); fechar(f); avisar('Pronto. Entre com o usuário ' + r.usuario + ' e a senha provisória.'); });
  };
}
function telaConfigurar() {
  moldura('<h2>Ligar o login do Google</h2><p class="sub">Só o desenvolvedor faz isto, uma vez. O passo a passo está no guia do desenvolvedor.</p><form>' +
    campo('Código de configuração', 'name="codigo" autocomplete="off" autocapitalize="characters" required', 'Aparece ao executar a função instalar.') + campo('ID do cliente', 'name="clientId" autocomplete="off" required') + campo('Chave secreta do cliente', 'name="segredo" type="password" autocomplete="off" required') + campo('Chave de API', 'name="chaveApi" autocomplete="off" required') +
    '<p class="sub">Endereço para autorizar no Google Cloud:<br><b>' + esc(linkApp()) + '</b></p><p class="erro" role="alert"></p><button class="bt p t" type="submit">Salvar</button></form>');
  aoEnviar($('form', app), 'Salvando…', async function (c) {
    await servidor('configurar', '', { codigo: c.codigo.value, clientId: c.clientId.value, segredo: c.segredo.value, chaveApi: c.chaveApi.value });
    avisar('Login do Google ligado.'); await comecar();
  });
}
function copiar(t) { navigator.clipboard.writeText(t).then(function () { avisar('Copiado.'); }, function () { avisar('Não deu para copiar. Selecione e copie: ' + t, true); }); }

/* ---------- verificação em duas etapas ---------- */
function formDuas(alvo, depois) {
  alvo.innerHTML = '<form>' + campo('Sua senha', 'name="senha" type="password" autocomplete="current-password" required') + '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Continuar</button></form>';
  aoEnviar($('form', alvo), 'Preparando…', async function (c) {
    var r = await chamar('iniciarDuas', { senha: c.senha.value }), q = qrcode(0, 'M');
    q.addData(r.link, 'Byte'); q.make();
    alvo.innerHTML = '<ol class="passos"><li>Instale um aplicativo autenticador no celular: Google Authenticator, Microsoft Authenticator ou outro.</li><li>Nele, toque em adicionar e aponte para este quadrado. <a class="link" href="' + esc(r.link) + '">Estou no celular: abrir o autenticador</a></li><li>Digite aqui os 6 números que aparecerem.</li></ol><div class="qr">' + q.createSvgTag(5, 10) + '</div><p class="sub" style="overflow-wrap:anywhere">Não consegue apontar? Digite esta chave no autenticador: <b>' + esc(r.segredo.match(/.{1,4}/g).join(' ')) + '</b></p><form>' + campo('Código de 6 números', 'name="codigo" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required') + '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Ligar</button></form>';
    aoEnviar($('form', alvo), 'Conferindo…', async function (k) { await chamar('confirmarDuas', { codigo: k.codigo.value }); await depois(); });
  });
}
function telaDuas() {
  if (D.eu.temDuas) {
    var g = abrir(cab('Verificação em duas etapas') + '<p class="sub" style="margin-bottom:14px">Está ligada. Ao entrar, além da senha, o app pede o código do autenticador.</p><form>' + campo('Sua senha', 'name="senha" type="password" autocomplete="current-password" required') + '<p class="erro" role="alert"></p><button class="bt x t" type="submit">Desligar</button></form>');
    return aoEnviar($('form', g), 'Desligando…', async function (c) { await chamar('desligarDuas', { senha: c.senha.value }); D.eu.temDuas = false; fechar(g); desenhar(); avisar('Verificação em duas etapas desligada.'); });
  }
  var f = abrir(cab('Verificação em duas etapas') + '<p class="sub" style="margin-bottom:14px">Mesmo que alguém descubra sua senha, não entra sem o seu celular.</p><div data-d></div>');
  formDuas($('[data-d]', f), async function () { D.eu.temDuas = true; fechar(f); desenhar(); avisar('Verificação em duas etapas ligada.'); });
}
function telaExigeDuas() {
  moldura('<h2>Proteja o seu acesso</h2><p>A empresa exige a verificação em duas etapas. Leva um minuto.</p><div data-d></div><button class="bt t" data-a="sair">Sair</button>');
  formDuas($('[data-d]', app), carregar);
}

/* ---------- busca dentro dos documentos ---------- */
var achados = { texto: '', r: {}, procurando: false }, espera = 0, lendo = false, pulados = {};
function porLer() { return ativos().filter(function (d) { return !d.lido && setor(d.setorId).nivel >= 2; }); }
/* O servidor lê um documento por vez, enquanto o app está aberto. Se falhar, tenta de novo em outra abertura. */
async function lerPendentes() {
  if (lendo || !D || !D.licenca.pode) return;
  lendo = true;
  var meu = D, erros = 0, d;
  try {
    while (D === meu && !document.hidden && erros < 2 && (d = porLer().filter(function (x) { return !pulados[x.id + x.versao]; }).sort(function (a, b) { return b.criadoEm.localeCompare(a.criadoEm); })[0])) {
      try { var r = await servidor('lerTexto', token, { id: d.id }); d.lido = r.lido; erros = 0; if (!d.lido) pulados[d.id + d.versao] = true; }
      catch (e) { console.info('Leitura fica para depois:', e.message); if (e.codigo) break; pulados[d.id + d.versao] = true; erros++; }
      if (D === meu && d.lido === 'sim' && filtro.texto) procurarDentro();
    }
  } finally { lendo = false; }
  if (D && D !== meu) lerPendentes();
}
function procurarDentro() {
  clearTimeout(espera);
  var q = filtro.texto;
  if (semAcento(q).trim().length < 3 || !ativos().some(function (d) { return d.lido === 'sim'; })) { achados = { texto: '', r: {}, procurando: false }; return; }
  if (achados.texto !== q) achados = { texto: q, r: {}, procurando: true };
  espera = setTimeout(async function () {
    var r = {};
    try { r = await chamar('buscarTexto', { texto: q }); } catch (e) { if (D) falhou(e); }
    if (!D || achados.texto !== q || filtro.texto !== q) return;
    achados = { texto: q, r: r, procurando: false };
    if (aba === 'docs' && window.MODO === 'app') corpo();
  }, 450);
}

/* ---------- dados ---------- */
function admin() { return D.eu.perfil === 'admin'; }
function auditor() { return D.eu.perfil === 'auditor'; }
function pode(k) { return admin() || !!(D.eu.pode && D.eu.pode[k]); }
function setoresTodos() { return D.todosSetores || D.setores; }
function guardaEm() { return D.setores.filter(function (s) { return s.nivel >= 2; }); }
function setor(id) { return D.setores.find(function (s) { return s.id === id; }) || { nome: '?', sigla: '', cor: '#475569', nivel: 0 }; }
function tipo(id) { return D.tiposDoc.find(function (t) { return t.id === id; }) || { nome: 'Sem tipo', guardaAnos: 0, destino: '' }; }
function doc(id) { return D.documentos.find(function (d) { return d.id === id; }); }
function ativos() { return D.documentos.filter(function (d) { return !d.apagadoEm; }); }
function diasAte(s) { return Math.round((Date.parse(s + 'T12:00:00Z') - Date.parse(hoje() + 'T12:00:00Z')) / 864e5); }
function faltam(d) { return diasAte(d.validade); }
function selo(d) {
  if (!d.validade) return '';
  var n = faltam(d);
  if (n < 0) return '<span class="selo v">Venceu em ' + dataBr(d.validade) + '</span>';
  if (n === 0) return '<span class="selo v">Vence hoje</span>';
  if (n <= 30) return '<span class="selo">Vence em ' + plural(n, 'dia', 'dias') + '</span>';
  return '<span class="selo n">Vence em ' + dataBr(d.validade) + '</span>';
}
function urgentes() { return ativos().filter(function (d) { return d.validade && faltam(d) <= 30; }); }
/* Igual à conta do servidor: data do documento, ou de quando foi guardado, mais os anos do tipo. */
function guardaAte(d) {
  var t = tipo(d.tipoId);
  if (t.destino === 'permanente') return 'permanente';
  if (!t.guardaAnos) return '';
  var b = (d.data || d.criadoEm.slice(0, 10)).split('-').map(Number), ultimo = new Date(Date.UTC(b[0] + t.guardaAnos, b[1], 0)).getUTCDate();
  return (b[0] + t.guardaAnos) + '-' + dois(b[1]) + '-' + dois(Math.min(b[2], ultimo));
}
function guardaCumprida() { return ativos().filter(function (d) { var g = guardaAte(d); return g && g !== 'permanente' && g < hoje(); }); }
function paraMim() { return D.tarefas.filter(function (t) { return t.minha && t.situacao === 'aberta'; }); }
function numeros(s) { return String(s || '').replace(/[.\-\/\s]/g, ''); }
function mostraDoc(s) { return s.length === 11 ? s.replace(/(...)(...)(...)(..)/, '$1.$2.$3-$4') : s.length === 14 ? s.replace(/(..)(...)(...)(....)(..)/, '$1.$2.$3/$4-$5') : s; }
function podeBaixar(d) { return pode('baixar') && (D.empresa.baixar === 'sim' || setor(d.setorId).nivel >= 2); }

/* ---------- casca ---------- */
function abas() {
  var l = [['inicio', 'inicio', 'Início'], ['docs', 'pasta', 'Documentos'], ['tarefas', 'tarefa', 'Encaminhados'], ['prazos', 'relogio', 'Prazos']];
  if (pode('historico')) l.push(['historico', 'historico', 'Histórico']);
  if (pode('usuarios')) l.push(['usuarios', 'familia', 'Usuários']);
  if (pode('setores')) l.push(['estrutura', 'etiqueta', 'Setores e tipos']);
  if (admin()) l.push(['empresa', 'predio', 'Empresa']);
  l.push(['duvidas', 'ajuda', 'Dúvidas e leis']);
  return l;
}
function desenhar() {
  if (!D) return;
  var pend = { tarefas: paraMim().length, prazos: urgentes().length }, e = D.empresa;
  function bt(a) { return '<button data-a="aba" data-id="' + a[0] + '"' + (aba === a[0] ? ' aria-current="page"' : '') + '>' + ic(a[1]) + '<span>' + a[2] + '</span>' + (pend[a[0]] ? '<em>' + pend[a[0]] + '</em>' : '') + '</button>'; }
  var id = '<div class="emp">' + (e.logo ? '<img alt="" src="' + esc(e.logo) + '">' : LOGO) + '<span><b>' + esc(e.nome) + '</b><small>' + esc(e.sistema) + '</small></span></div>', guarda = guardaEm().length > 0;
  app.innerHTML = '<div class="casca"><aside class="lado">' + id + (guarda ? '<button class="bt sol t" data-a="guardar">' + ic('scan') + 'Guardar documento</button>' : '') + '<nav aria-label="Menu">' + abas().map(bt).join('') + '</nav><div class="pe">' + bt(['conta', 'conta', esc(D.eu.nome)]) + '</div></aside>' +
    '<div class="miolo"><header class="topo"><div class="larg">' + id + '<label class="busca">' + ic('busca') + '<input id="busca" type="search" placeholder="Protocolo, nome, CNPJ ou texto do documento" aria-label="Buscar documentos" value="' + esc(filtro.texto) + '"></label><button class="bt falarBt" data-a="voz" title="Falar ou escrever um pedido (F)">' + ic('microfone') + '<span>Falar</span></button></div></header><main class="larg" id="corpo"></main></div></div>' +
    '<nav class="nav" aria-label="Menu do celular">' + bt(['inicio', 'inicio', 'Início']) + bt(['docs', 'pasta', 'Documentos']) + (guarda ? '<button class="mais" data-a="guardar"><span>' + ic('scan') + '</span>Guardar</button>' : '') + bt(['tarefas', 'tarefa', 'Encaminhados']) + '<button data-a="aba" data-id="mais"' + (['inicio', 'docs', 'tarefas'].indexOf(aba) < 0 ? ' aria-current="page"' : '') + '>' + ic('menu') + '<span>Mais</span>' + (pend.prazos ? '<em>' + pend.prazos + '</em>' : '') + '</button></nav>';
  var b = $('#busca');
  b.oninput = function () {
    filtro.texto = b.value; limite = 60; procurarDentro();
    if (aba === 'docs') return corpo();
    aba = 'docs'; desenhar(); var n = $('#busca'); n.focus(); n.setSelectionRange(n.value.length, n.value.length);
  };
  corpo();
}
function corpo() {
  $('#corpo').innerHTML = { inicio: htmlInicio, docs: htmlDocs, tarefas: htmlTarefas, prazos: htmlPrazos, historico: htmlHistorico, usuarios: htmlUsuarios, estrutura: htmlEstrutura, empresa: htmlEmpresa, conta: htmlConta, duvidas: telaDuvidas, mais: htmlMais }[aba]();
  if (aba === 'historico') verHistorico();
  if (aba === 'empresa') ligarEmpresa();
  if (aba === 'duvidas') $('#bd').oninput = function (e) { procuraDuvida = e.target.value; $('[data-duv]').innerHTML = htmlDuvidas(); };
  buscarMinis();
}
function titulo(t, s, dir) { return '<div class="tit"><div><h1>' + t + '</h1>' + (s ? '<p class="sub">' + s + '</p>' : '') + '</div>' + (dir || '') + '</div>'; }
function bloco(t, itens, dir) { return '<section class="bloco"><header><h2>' + t + '</h2>' + (dir || '') + '</header>' + itens + '</section>'; }
function htmlMais() {
  return titulo('Mais') + '<section class="bloco">' + abas().filter(function (a) { return ['inicio', 'docs', 'tarefas'].indexOf(a[0]) < 0; }).map(function (a) { return item('aba', a[0], ic(a[1]), a[2], a[0] === 'prazos' && urgentes().length ? plural(urgentes().length, 'precisa de atenção', 'precisam de atenção') : ''); }).join('') + item('lixeira', '', ic('lixo'), 'Lixeira') + item('aba', 'conta', ic('conta'), 'Minha conta', D.eu.usuario) + '</section>';
}

var LICENCA = {
  ativa: ['Assinatura ativa', ''], vencida: ['Assinatura vencida', 'Todos continuam vendo e baixando. Para guardar novos documentos, renove.'],
  bloqueado: ['Assinatura suspensa', 'Todos continuam vendo e baixando. Fale com o desenvolvedor.']
};
function nomeLicenca(l) { return l.teste && l.situacao === 'ativa' ? 'Teste grátis' : l.teste && l.situacao === 'vencida' ? 'O teste grátis terminou' : LICENCA[l.situacao][0]; }
function avisoLicenca() {
  var l = D.licenca, dias = l.validade ? faltam(l) : 99, t = '';
  if (!l.pode) t = nomeLicenca(l);
  else if (admin() && (l.teste && aba === 'inicio' || dias <= 7)) t = (l.teste ? 'O teste grátis' : 'A assinatura') + (dias === 0 ? ' termina hoje' : ' termina em ' + plural(dias, 'dia', 'dias'));
  if (!t) return '';
  return admin() ? '<button class="aviso" data-a="licenca">' + ic('chave') + '<span>' + t + '</span></button>' : '<p class="aviso">' + ic('chave') + '<span>' + t + '. Avise o administrador.</span></p>';
}

/* ---------- pedidos por voz ou por escrito ---------- */
function vozLigada() { return D && D.empresa.voz === 'sim'; }
function ctxVoz() { return { hoje: hoje(), setores: D.setores, tipos: D.tiposDoc }; }
function nomeMes(m) { return Voz.MESES[Number(m.slice(5)) - 1] + ' de ' + m.slice(0, 4); }
var EXEMPLOS = ['Cadê o contrato do aluguel?', 'Notas fiscais deste mês', 'Quanto gastamos este mês?', 'O que vence esta semana?', 'O que tem para mim?', 'Guardar documento'];
function telaVoz(soEscrever) {
  var ouve = vozLigada() && Voz.tem, falou = false;
  var f = abrir(cab('O que você precisa?') + '<div class="falar">' + (vozLigada() ? '<button class="micro" data-mic aria-label="Falar">' + ic('microfone') + '</button>' : '') + '<p class="ouvido" data-t aria-live="polite">' + (ouve ? 'Toque no microfone e fale' : 'Escreva do seu jeito') + '</p></div><form class="pedido"><input name="p" autocomplete="off" aria-label="Escreva o pedido" placeholder="Ou escreva aqui"><button class="bt p" type="submit">Fazer</button><p class="erro" role="alert"></p></form><p class="sub">Exemplos:</p><div class="quebra">' + EXEMPLOS.map(function (e) { return '<button class="chip" data-ex>' + e + '</button>'; }).join('') + '</div>' +
    (vozLigada() ? '<label class="marcar" style="margin-top:10px"><input type="checkbox" data-alta' + (Memoria.ler('mudo') ? '' : ' checked') + '><span>Responder em voz alta quando eu falar</span></label><p class="sub">Quem transforma a voz em texto é o navegador, pela internet. O Lacrium não grava o som.</p>' : ''), { fechou: Voz.parar });
  var t = $('[data-t]', f), mic = $('[data-mic]', f), form = $('form', f), er = $('.erro', f), alta = $('[data-alta]', f);
  function fazer(frase) { var r = executar(frase); if (r.fica) { er.textContent = r.fala; if (falou && alta && alta.checked) Voz.falar(r.fala); return; } if (f.isConnected) fechar(f); if (r.depois) r.depois(); if (r.fala) { avisar(r.fala); if (falou && alta && alta.checked) Voz.falar(r.fala); } }
  function escutar() {
    er.textContent = ''; mic.classList.add('on'); t.textContent = 'Pode falar…';
    Voz.ouvir({ parcial: function (x) { t.textContent = x; }, erro: function (m) { er.textContent = m; t.textContent = 'Toque no microfone e fale'; }, acabou: function () { mic.classList.remove('on'); }, fim: function (x) { falou = true; t.textContent = x; form.elements.p.value = x; fazer(x); } });
  }
  if (mic) mic.onclick = function () { if (mic.classList.contains('on')) Voz.parar(); else escutar(); };
  if (alta) alta.onchange = function () { Memoria.gravar('mudo', alta.checked ? '' : '1'); };
  form.onsubmit = function (e) { e.preventDefault(); falou = false; er.textContent = ''; fazer(form.elements.p.value); };
  f.querySelectorAll('[data-ex]').forEach(function (b) { b.onclick = function () { falou = false; fazer(b.textContent); }; });
  if (ouve && !soEscrever) escutar(); else form.elements.p.focus();
}
/* Faz o pedido e devolve o que responder. Voz só procura, abre e mostra: apagar e aprovar são sempre na tela. */
function executar(frase) {
  var q = Voz.entender(frase, ctxVoz()), l, d;
  function tela(a) { return function () { TOQUES.aba(a); }; }
  if (q.acao === 'nada') return { fica: true, fala: 'Não entendi. Tente, por exemplo: notas fiscais deste mês.' };
  if (q.acao === 'proibido') return { fica: true, fala: 'Por segurança, apagar, aprovar e recusar só clicando na tela.' };
  if (q.acao === 'ajuda' || q.acao === 'duvidas') return { depois: function () { procuraDuvida = q.texto || ''; TOQUES.aba('duvidas'); } };
  if (q.acao === 'guardar') return guardaEm().length ? { depois: function () { telaGuardar(); } } : { fica: true, fala: 'Seu acesso é só para ver. Peça ao administrador.' };
  if (q.acao === 'tarefas') { l = paraMim().length; return { depois: tela('tarefas'), fala: l ? 'Você tem ' + plural(l, 'pedido esperando', 'pedidos esperando') + '.' : 'Nada esperando você.' }; }
  if (q.acao === 'ir') return q.tela === 'lixeira' ? { depois: telaLixeira } : q.tela === 'conta' || abas().some(function (a) { return a[0] === q.tela; }) ? { depois: tela(q.tela) } : { fica: true, fala: 'Essa tela é só do administrador.' };
  if (q.acao === 'prazos') {
    l = ativos().filter(function (x) { var n = x.validade ? faltam(x) : 9999; return q.quando === 'vencidos' ? n < 0 : n >= 0 && n <= { hoje: 0, semana: 7, mes: 30 }[q.quando]; }).length;
    return { depois: tela('prazos'), fala: { vencidos: l ? plural(l, 'documento vencido', 'documentos vencidos') + '.' : 'Nenhum documento vencido.', hoje: l ? plural(l, 'documento vence', 'documentos vencem') + ' hoje.' : 'Nada vence hoje.', semana: l ? plural(l, 'documento vence', 'documentos vencem') + ' em 7 dias.' : 'Nada vence nos próximos 7 dias.', mes: l ? plural(l, 'documento vence', 'documentos vencem') + ' em 30 dias.' : 'Nada vence nos próximos 30 dias.' }[q.quando] };
  }
  if (q.acao === 'protocolo') {
    l = ativos().filter(function (x) { return Number(x.protocolo.slice(5)) === q.n && (!q.ano || x.protocolo.slice(0, 4) === q.ano); }).sort(function (a, b) { return b.protocolo.localeCompare(a.protocolo); });
    return l.length ? { depois: function () { verDoc(l[0].id); }, fala: l[0].titulo } : { fica: true, fala: 'Não achei esse protocolo entre os documentos que você pode ver.' };
  }
  filtro = semFiltro(); filtro.setor = q.setor; filtro.tipo = q.tipo; filtro.mes = q.mes; filtro.ano = q.ano; filtro.texto = q.texto;
  l = filtrados();
  if (q.acao === 'ultimo' && l.length) { d = l[0]; return { depois: function () { filtro = semFiltro(); verDoc(d.id); }, fala: d.titulo }; }
  var soma = l.reduce(function (n, x) { return n + (x.valor || 0); }, 0);
  return { depois: function () { aba = 'docs'; limite = 60; desenhar(); scrollTo(0, 0); procurarDentro(); }, fala: !l.length ? q.texto && ativos().some(function (x) { return x.lido === 'sim'; }) ? 'Não achei pela ficha. Estou procurando dentro dos documentos.' : 'Não achei nenhum documento assim.' : q.acao === 'somar' ? plural(l.length, 'documento', 'documentos') + ', somando ' + dinheiro(soma) + '.' : 'Achei ' + plural(l.length, 'documento', 'documentos') + '.' };
}
/* Microfone nas caixas de texto: o que a pessoa fala entra no fim do que já está escrito. */
function ligarDitado(raiz) {
  if (!vozLigada() || !Voz.tem) return;
  raiz.querySelectorAll('textarea').forEach(function (a) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'bt peq ditar'; b.innerHTML = ic('microfone') + 'Ditar';
    a.insertAdjacentElement('afterend', b);
    b.onclick = function (e) {
      e.preventDefault();
      if (b.classList.contains('on')) return Voz.parar();
      b.classList.add('on');
      Voz.ouvir({ erro: function (m) { avisar(m, true); }, acabou: function () { b.classList.remove('on'); }, fim: function (t) { a.value = (a.value.trim() ? a.value.trim() + ' ' : '') + t.charAt(0).toUpperCase() + t.slice(1); } });
    };
  });
}

/* ---------- computador: pasta do scanner, arrastar, colar e atalhos ---------- */
var telaGrande = matchMedia('(min-width:1100px)');
function pc() { return telaGrande.matches; }
telaGrande.addEventListener('change', function () { if (D && window.MODO === 'app' && !pilha.length && aba !== 'empresa' && $('.casca', app)) desenhar(); });
var pastaScan = { h: null, estado: '', novos: [], hora: 0 };
function guardaLocal(modo, f) {
  return new Promise(function (ok, no) {
    var r = indexedDB.open('lacrium', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('k'); };
    r.onerror = function () { no(r.error); };
    r.onsuccess = function () { var t = r.result.transaction('k', modo), q = f(t.objectStore('k')); t.oncomplete = function () { r.result.close(); ok(q && q.result); }; t.onerror = function () { r.result.close(); no(t.error); }; };
  });
}
function podePasta() { return !!window.showDirectoryPicker && window.top === window && guardaEm().length > 0; }
function vistos() { try { return JSON.parse(localStorage.getItem('lacrium_scanner') || '[]'); } catch (e) { return []; } }
function marcarVisto(ch) { try { localStorage.setItem('lacrium_scanner', JSON.stringify(vistos().concat(ch).slice(-800))); } catch (e) { console.info('Sem memória no navegador'); } pastaScan.novos = pastaScan.novos.filter(function (x) { return x.chave !== ch; }); }
async function lembrarPasta() {
  if (!podePasta()) return;
  try {
    pastaScan.h = pastaScan.h || await guardaLocal('readonly', function (s) { return s.get('scanner'); });
    if (!pastaScan.h) return;
    pastaScan.estado = await pastaScan.h.queryPermission({ mode: 'read' }) === 'granted' ? 'ligada' : 'pausada';
    if (pastaScan.estado === 'ligada') await olharPasta(); else mostrarPasta();
  } catch (e) { console.info('Pasta do scanner fica para depois', e.message); }
}
async function olharPasta() {
  if (!D || !pastaScan.h || pastaScan.estado !== 'ligada' || document.hidden) return;
  var ja = {}, l = []; vistos().forEach(function (v) { ja[v] = true; });
  try {
    for await (var x of pastaScan.h.values()) {
      if (x.kind !== 'file' || D.tipos.indexOf(x.name.toLowerCase().split('.').pop()) < 0) continue;
      var a = await x.getFile(), ch = a.name + '|' + a.size + '|' + a.lastModified;
      if (!ja[ch] && a.size && Date.now() - a.lastModified > 3000) l.push({ chave: ch, a: a });       // espera o scanner terminar de gravar
    }
  } catch (e) { pastaScan.estado = 'pausada'; pastaScan.novos = []; return mostrarPasta(); }
  l.sort(function (p, q) { return q.a.lastModified - p.a.lastModified; });
  var antes = pastaScan.novos.map(function (n) { return n.chave; }).join(), agora = l.map(function (n) { return n.chave; }).join();
  pastaScan.novos = l;
  if (antes !== agora) mostrarPasta();
}
function mostrarPasta() { var e = $('[data-pasta]'); if (e) e.innerHTML = htmlPasta(); }
function htmlPasta() {
  if (!pastaScan.h) return '';
  if (pastaScan.estado === 'pausada') return '<button class="aviso az" data-a="pastaScanner">' + ic('scan') + '<span>Clique para continuar olhando a pasta do scanner</span></button>';
  var n = pastaScan.novos;
  return bloco('Pasta do scanner', n.length ? n.slice(0, 8).map(function (x, i) { return '<div class="item">' + ic('clipe') + '<span class="txt">' + esc(x.a.name) + '<small>' + quando(new Date(x.a.lastModified).toISOString()) + ' · ' + tamanho(x.a.size) + '</small></span><button class="bt peq p" data-a="pastaUm" data-id="' + i + '">Guardar</button><button class="ic" data-a="pastaIgnorar" data-id="' + i + '" aria-label="Não guardar ' + esc(x.a.name) + '">' + ic('fechar') + '</button></div>'; }).join('') + (n.length > 8 ? '<div class="item"><small>E mais ' + (n.length - 8) + '</small></div>' : '') : '<div class="item"><span class="txt"><small>Nenhum arquivo novo. O que o scanner salvar em “' + esc(pastaScan.h.name) + '” aparece aqui.</small></span></div>',
    (n.length > 1 ? '<button class="bt peq p" data-a="pastaTodos">Guardar os ' + n.length + '</button>' : '') + '<button class="bt peq" data-a="pastaDesligar">Desligar</button>');
}
async function pastaScanner() {
  try {
    if (!pastaScan.h) {
      if (!await confirmar('Ligar a pasta do scanner', 'Escolha a pasta do computador onde o scanner salva os arquivos. O app só lê essa pasta, enquanto estiver aberto. Funciona no Chrome e no Edge.', 'Escolher a pasta')) return;
      pastaScan.h = await window.showDirectoryPicker({ id: 'scanner', mode: 'read' });
      await guardaLocal('readwrite', function (s) { return s.put(pastaScan.h, 'scanner'); });
    } else if (await pastaScan.h.requestPermission({ mode: 'read' }) !== 'granted') return avisar('O navegador não liberou a pasta.', true);
    pastaScan.estado = 'ligada'; await olharPasta(); desenhar();
  } catch (e) { if (e.name !== 'AbortError') { console.warn(e); avisar('Não deu para abrir esta pasta. Escolha outra.', true); } }
}
function daPasta(l) { arquivosProntos(l.map(function (x) { x.a.chavePasta = x.chave; return x.a; })); }
setInterval(function () { olharPasta(); }, 15000);

/* Quantos arquivos quiser: soltar na janela ou colar com Ctrl+V. */
function podeSoltar() { return D && window.MODO === 'app' && $('.casca', app) && guardaEm().length && !$('.pin') && !$('.tampa') && (!pilha.length || pilha.length === 1 && topo().el.classList.contains('guardar')); }
function receberArquivos(l) { if (!l.length) return; if (!D.licenca.pode) return telaGuardar(); var ver = destino && pilha.length; fecharTudo(); if (!ver) destino = null; arquivosProntos(l); }
document.addEventListener('dragover', function (e) { if (podeSoltar() && Array.from(e.dataTransfer.types).indexOf('Files') >= 0) { e.preventDefault(); document.body.classList.add('soltar'); } });
document.addEventListener('dragleave', function (e) { if (!e.relatedTarget) document.body.classList.remove('soltar'); });
document.addEventListener('drop', function (e) { document.body.classList.remove('soltar'); if (!e.dataTransfer.files.length) return; e.preventDefault(); if (podeSoltar()) receberArquivos(Array.from(e.dataTransfer.files)); });
document.addEventListener('paste', function (e) { var l = Array.from(e.clipboardData ? e.clipboardData.files : []); if (l.length && podeSoltar()) { e.preventDefault(); receberArquivos(l); } });
document.addEventListener('keydown', function (e) {
  if (!D || window.MODO !== 'app' || !$('.casca', app) || pilha.length || $('.pin') || e.ctrlKey || e.altKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  var k = e.key.toLowerCase(), f = { '/': function () { $('#busca').focus(); }, n: guardaEm().length ? function () { telaGuardar(); } : null, f: function () { telaVoz(); }, '?': telaAtalhos }[k];
  if (f) { e.preventDefault(); f(); }
});
function telaAtalhos() { abrir(cab('Atalhos do teclado') + '<dl>' + [['/', 'Procurar'], ['N', 'Guardar documento'], ['F', 'Falar ou escrever um pedido'], ['Ctrl + V', 'Guardar uma imagem copiada'], ['Esc', 'Fechar a janela'], ['?', 'Ver esta lista']].map(function (x) { return linhaDl('<kbd>' + x[0] + '</kbd>', x[1]); }).join('') + '</dl><p class="sub" style="margin-top:12px">Também dá para arrastar arquivos do computador e soltar em qualquer lugar do app.</p>'); }
function letras() { document.documentElement.classList.toggle('grande', !!Memoria.ler('letras')); document.documentElement.dataset.tela = Memoria.ler('escura') ? 'escura' : 'clara'; }

/* ---------- início ---------- */
function htmlInicio() {
  var l = ativos(), mes = hoje().slice(0, 7), u = urgentes(), mim = paraMim(), novos = l.filter(function (d) { return d.criadoEm.slice(0, 7) === mes; }).length;
  function num(n, t, a, id, forte) { return '<button class="num' + (forte && n ? ' forte' : '') + '" data-a="' + a + '" data-id="' + id + '"><b>' + n.toLocaleString('pt-BR') + '</b><span>' + t + '</span></button>'; }
  var ultimos = l.slice().sort(function (a, b) { return b.criadoEm.localeCompare(a.criadoEm); }).slice(0, 6);
  var cont = D.setores.map(function (s) { return { s: s, n: l.filter(function (d) { return d.setorId === s.id; }).length }; }), max = Math.max.apply(null, cont.map(function (x) { return x.n; }).concat(1));
  var hora = new Date().getHours(), oi = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
  return titulo(oi + ', ' + esc(D.eu.nome.split(' ')[0])) + avisoLicenca() + boasVindas() + fazerAgora() + primeirosPassos(l) + '<div data-fila>' + htmlFila() + '</div><div data-pasta>' + htmlPasta() + '</div>' +
    '<div class="nums">' + num(l.length, l.length === 1 ? 'documento' : 'documentos', 'aba', 'docs') + num(novos, novos === 1 ? 'guardado neste mês' : 'guardados neste mês', 'aba', 'docs') + num(u.length, 'vencidos ou vencendo', 'aba', 'prazos', true) + num(mim.length, 'esperando você', 'aba', 'tarefas', true) + '</div>' +
    '<div class="colunas"><div>' + (mim.length ? '<h2 class="sec">Esperando você</h2><div class="lista">' + mim.slice(0, 4).map(cartaoTarefa).join('') + '</div>' : '') +
    '<h2 class="sec">Guardados por último</h2>' + (ultimos.length ? '<div class="lista">' + ultimos.map(function (d) { return linhaDoc(d); }).join('') + '</div>' : '<div class="vazio"><p>' + (guardaEm().length ? 'Fotografe um papel ou envie um arquivo para começar.' : 'Quando alguém guardar um documento nos seus setores, ele aparece aqui.') + '</p></div>') + '</div>' +
    '<div>' + (u.length ? '<h2 class="sec">Prazos próximos</h2><section class="bloco">' + u.sort(porValidade).slice(0, 5).map(function (d) { return '<button class="item" data-a="ver" data-id="' + esc(d.id) + '"><span class="txt"><b>' + esc(d.titulo) + '</b><small>' + selo(d) + '</small></span></button>'; }).join('') + '</section>' : '') +
    '<h2 class="sec">Por setor</h2><section class="bloco barras">' + cont.map(function (x) { return '<button data-a="soSetor" data-id="' + esc(x.s.id) + '"><span>' + esc(x.s.nome) + '</span><b>' + x.n + '</b><i style="--c:' + esc(x.s.cor) + ';width:' + Math.round(x.n / max * 100) + '%"></i></button>'; }).join('') + '</section></div></div>';
}
function boasVindas() {
  if (Memoria.ler('visto_' + D.eu.id) || admin() && !ativos().length) return '';
  return '<section class="bemvindo"><h2>Primeira vez aqui?</h2><ol>' + (guardaEm().length ? '<li><b>Guarde</b> um papel ou arquivo. O app lê e preenche a ficha, você só confere.</li>' : '') + '<li><b>Procure</b> por qualquer palavra, até as que estão escritas dentro do documento.</li><li><b>Fale</b>, se preferir: “cadê o contrato do aluguel?”</li></ol><button class="bt p peq" data-a="entendi">Entendi</button></section>';
}
/* As quatro coisas que todo mundo faz, em um clique. */
function fazerAgora() {
  var g = guardaEm().length > 0, aceita = D.tipos.map(function (t) { return '.' + t; }).join(',');
  function arq(icone, t, s, attrs) { return '<label class="agora d">' + ic(icone) + '<b>' + t + '</b><small>' + s + '</small><input type="file" ' + attrs + '></label>'; }
  function bt(icone, t, s, a, id) { return '<button class="agora" data-a="' + a + '" data-id="' + (id || '') + '">' + ic(icone) + '<b>' + t + '</b><small>' + s + '</small></button>'; }
  var l = [];
  if (g && !pc()) l.push(arq('scan', 'Escanear papel', 'Com a câmera', 'data-k="cam" accept="image/*" capture="environment"'));
  if (g) l.push(arq('clipe', 'Enviar arquivos', pc() ? 'Ou arraste para cá' : 'PDF, foto, nota fiscal', 'data-k="arq" accept="' + aceita + '" multiple'));
  if (pc() && podePasta() && !pastaScan.h) l.push(bt('scan', 'Ligar o scanner', 'O app pega o que ele salvar', 'pastaScanner'));
  l.push(bt('busca', 'Procurar', 'Nome, CNPJ ou palavra', 'irBusca'), bt('microfone', 'Falar', 'Peça do seu jeito', 'voz'));
  if (l.length < 4) l.push(bt('relogio', 'Ver prazos', 'O que vence logo', 'aba', 'prazos'));
  return '<div class="agoras">' + l.slice(0, 4).join('') + '</div>';
}
function porValidade(a, b) { return a.validade.localeCompare(b.validade); }
function primeirosPassos(l) {
  if (!admin() || l.length && D.usuarios.length > 1) return '';
  function p(ok, t, s, a, id) { return '<button class="item' + (ok ? ' feito' : '') + '" data-a="' + a + '" data-id="' + (id || '') + '"><span class="passo">' + (ok ? ic('certo') : '') + '</span><span class="txt">' + t + '<small>' + s + '</small></span>' + ic('seta') + '</button>'; }
  return bloco('Primeiros passos', p(!!D.empresa.logo, 'Deixe com a cara da empresa', 'Logomarca ou brasão, cor e nome', 'aba', 'empresa') + p(false, 'Confira os setores e os tipos', 'Já deixei uma lista pronta. Mude o que quiser', 'aba', 'estrutura') +
    p(D.usuarios.length > 1, 'Cadastre a equipe', 'Cada pessoa vê só os setores que você marcar', 'aba', 'usuarios') + p(l.length > 0, 'Guarde o primeiro documento', 'Pela câmera ou enviando um arquivo', 'guardar'));
}

/* ---------- documentos ---------- */
function filtrados() {
  var termos = semAcento(filtro.texto).split(/\s+/).filter(Boolean), dentro = achados.texto === filtro.texto ? achados.r : {};
  var l = ativos().filter(function (d) {
    if (filtro.setor && d.setorId !== filtro.setor || filtro.tipo && d.tipoId !== filtro.tipo || filtro.ano && (d.data || d.criadoEm).slice(0, 4) !== filtro.ano || filtro.mes && (d.data || d.criadoEm).slice(0, 7) !== filtro.mes) return false;
    if (filtro.so === 'fav' && !d.favorito || filtro.so === 'conf' && d.sigilo !== 'confidencial' || filtro.so === 'pess' && !d.pessoais) return false;
    if (!termos.length) return true;
    var t = semAcento([d.protocolo, d.titulo, d.numero, d.interessado, d.cpfCnpj, d.obs, d.local, setor(d.setorId).nome, setor(d.setorId).sigla, tipo(d.tipoId).nome, dataBr(d.data), d.valor !== null ? dinheiro(d.valor) : ''].join(' '));
    return termos.every(function (x, i) { var n = numeros(x); return t.indexOf(x) >= 0 || /^\d{4,}$/.test(n) && (d.cpfCnpj.indexOf(n) >= 0 || numeros(d.protocolo).indexOf(n) >= 0) || dentro[d.id] && dentro[d.id].tem[i]; });
  }), o = filtro.ordem, ord = {
    nome: function (a, b) { return a.titulo.localeCompare(b.titulo, 'pt-BR'); }, data: function (a, b) { return (b.data || '').localeCompare(a.data || ''); }, valor: function (a, b) { return (b.valor || 0) - (a.valor || 0); },
    protocolo: function (a, b) { return b.protocolo.localeCompare(a.protocolo); }, tipo: function (a, b) { return tipo(a.tipoId).nome.localeCompare(tipo(b.tipoId).nome, 'pt-BR'); }, setor: function (a, b) { return setor(a.setorId).nome.localeCompare(setor(b.setorId).nome, 'pt-BR'); },
    validade: function (a, b) { return (a.validade || '9').localeCompare(b.validade || '9'); }
  }[o];
  function recente(a, b) { return b.criadoEm.localeCompare(a.criadoEm); }
  l.sort(function (a, b) { return ord && ord(a, b) || recente(a, b); });
  return filtro.inv ? l.reverse() : l;
}
function ext(d) { return d.nomeArquivo.split('.').pop().toUpperCase(); }
function carimbo(p) { return '<span class="carimbo">' + esc(p) + '</span>'; }
function etqSetor(id) { var s = setor(id); return '<span class="etq" style="--c:' + esc(s.cor) + '">' + esc(s.nome) + '</span>'; }
function linhaDoc(d, acao) {
  var a = !acao && aba === 'docs' && filtro.texto && achados.texto === filtro.texto && achados.r[d.id];
  return '<button class="doc" data-a="' + (acao || 'ver') + '" data-id="' + esc(d.id) + '"><span class="mini" data-mini="' + esc(d.id) + '">' + (minis[d.id] ? '<img alt="" src="' + esc(minis[d.id]) + '">' : ext(d)) + '</span><span class="txt">' + carimbo(d.protocolo) +
    (d.sigilo === 'confidencial' ? '<span class="conf">' + ic('cadeado') + 'Confidencial</span>' : '') + '<b>' + esc(d.titulo) + '</b><small>' + esc([tipo(d.tipoId).nome, d.interessado].filter(Boolean).join(' · ')) + '</small>' + (d.validade && faltam(d) <= 30 ? selo(d) : '') + (a ? '<small class="trecho">' + esc(a.antes) + '<mark>' + esc(a.achado) + '</mark>' + esc(a.depois) + '</small>' : '') + '</span>' +
    '<span class="lat">' + etqSetor(d.setorId) + '<small>' + dataBr(d.data || d.criadoEm) + '</small>' + (d.valor !== null ? '<small class="val">' + dinheiro(d.valor) + '</small>' : '') + '</span>' + (d.favorito ? '<span class="estrela" role="img" aria-label="Favorito">' + ic('estrela') + '</span>' : '') + '</button>';
}
function opcoes(l, sel) { return l.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === sel ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
function porNome(l) { return l.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); }).map(function (x) { return [x.id, x.nome]; }); }
/* No computador, a lista é uma tabela; clicar no título da coluna ordena. */
function tabelaDocs(l) {
  function th(k, t, c) { var on = filtro.ordem === k; return '<th' + (c ? ' class="' + c + '"' : '') + (on ? ' aria-sort="' + (filtro.inv ? 'descending' : 'ascending') + '"' : '') + '><button data-a="ordenar" data-id="' + k + '">' + t + (on ? filtro.inv ? ' ▲' : ' ▼' : '') + '</button></th>'; }
  return '<div class="tabela"><table><thead><tr>' + th('protocolo', 'Protocolo') + th('nome', 'Documento') + th('tipo', 'Tipo') + th('setor', 'Setor') + th('data', 'Data') + th('valor', 'Valor', 'dir') + th('validade', 'Validade') + '</tr></thead><tbody>' + l.map(function (d) {
    var a = filtro.texto && achados.texto === filtro.texto && achados.r[d.id];
    return '<tr data-a="ver" data-id="' + esc(d.id) + '"><td>' + carimbo(d.protocolo) + '</td><td><button class="nomeDoc">' + esc(d.titulo) + '</button>' + (d.favorito ? ' <span class="estrela" role="img" aria-label="Favorito">' + ic('estrela') + '</span>' : '') + (d.sigilo === 'confidencial' ? '<span class="conf">' + ic('cadeado') + 'Confidencial</span>' : '') + (d.interessado && semAcento(d.titulo).indexOf(semAcento(d.interessado)) < 0 ? '<small>' + esc(d.interessado) + '</small>' : '') + (a ? '<small class="trecho">' + esc(a.antes) + '<mark>' + esc(a.achado) + '</mark>' + esc(a.depois) + '</small>' : '') + '</td><td>' + esc(tipo(d.tipoId).nome) + '</td><td>' + etqSetor(d.setorId) + '</td><td>' + dataBr(d.data || d.criadoEm) + '</td><td class="dir">' + (d.valor !== null ? dinheiro(d.valor) : '') + '</td><td>' + (d.validade ? faltam(d) <= 30 ? selo(d) : dataBr(d.validade) : '') + '</td></tr>';
  }).join('') + '</tbody></table></div>';
}
function htmlDocs() {
  var l = filtrados(), soma = 0, temValor = false, anos = {};
  l.forEach(function (d) { if (d.valor !== null) { soma += d.valor; temValor = true; } });
  ativos().forEach(function (d) { anos[(d.data || d.criadoEm).slice(0, 4)] = true; });
  function sel(k, nome, ops) { return '<select data-f="' + k + '" aria-label="' + nome + '"' + (filtro[k] ? ' class="on"' : '') + '><option value="">' + nome + '</option>' + ops + '</select>'; }
  function chip(id, t) { return '<button class="chip" data-a="so" data-id="' + id + '" aria-pressed="' + (filtro.so === id) + '">' + t + '</button>'; }
  var filtrou = filtro.texto || filtro.setor || filtro.tipo || filtro.ano || filtro.mes || filtro.so;
  return titulo('Documentos', '', l.length ? '<button class="bt peq" data-a="exportar">' + ic('baixar') + 'Lista em planilha</button>' : '') + avisoLicenca() +
    '<div class="filtros">' + sel('setor', 'Todos os setores', opcoes(porNome(D.setores), filtro.setor)) + sel('tipo', 'Todos os tipos', opcoes(porNome(D.tiposDoc), filtro.tipo)) + sel('ano', 'Todos os anos', opcoes(Object.keys(anos).sort().reverse().map(function (a) { return [a, a]; }), filtro.ano)) +
    '<select data-f="ordem" aria-label="Ordem" class="so-cel">' + opcoes([['recentes', 'Guardados por último'], ['data', 'Data do documento'], ['nome', 'De A a Z'], ['valor', 'Maior valor']], filtro.ordem) + '</select></div><div class="fila">' + (filtro.mes ? '<button class="chip" data-a="tirarMes" aria-pressed="true">' + nomeMes(filtro.mes) + ' ✕</button>' : '') + chip('fav', 'Favoritos') + chip('conf', 'Confidenciais') + chip('pess', 'Com dados pessoais') + (filtrou ? '<button class="chip" data-a="limpar">Limpar filtros</button>' : '') + '</div>' +
    '<div class="resumo"><span>' + plural(l.length, 'documento', 'documentos') + (achados.procurando ? ', procurando dentro dos textos…' : '') + '</span>' + (temValor ? '<span>Soma: ' + dinheiro(soma) + '</span>' : '') + '</div>' +
    (l.length ? (pc() ? tabelaDocs(l.slice(0, limite)) : '<div class="lista">' + l.slice(0, limite).map(function (d) { return linhaDoc(d); }).join('') + '</div>') + (l.length > limite ? '<p style="margin-top:18px"><button class="bt t" data-a="maisDocs">Mostrar mais ' + Math.min(60, l.length - limite) + '</button></p>' : '') :
      '<div class="vazio"><h2>' + (filtrou ? 'Nada encontrado' : 'Nenhum documento ainda') + '</h2><p>' + (filtrou ? 'Tente outra palavra ou limpe os filtros.' + (filtro.texto && porLer().length ? ' O app ainda não leu o texto de ' + plural(porLer().length, 'documento', 'documentos') + '.' : '') : 'Fotografe um papel ou envie um arquivo.') + '</p>' + (filtrou ? '' : guardaEm().length ? '<button class="bt p" data-a="guardar">' + ic('scan') + 'Guardar documento</button>' : '') + '</div>');
}
/* Planilha CSV que o Excel abre direto. O apóstrofo impede que um texto vire fórmula. */
function baixarCsv(nome, linhas) {
  var t = '\ufeff' + linhas.map(function (l) { return l.map(function (v) { v = String(v === null || v === undefined ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
  baixarBlob(new Blob([t], { type: 'text/csv' }), nome + ' ' + hoje() + '.csv');
}
function baixarBlob(b, nome) {
  var u = URL.createObjectURL(b), l = document.createElement('a');
  l.href = u; l.download = nome; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
}
/* Rascunho para a comissão ou o jurídico avaliar. Não é a listagem oficial do Conarq. */
function listaElim() {
  var l = guardaCumprida();
  baixarCsv('Lacrium - para avaliar eliminação', [['Protocolo', 'Código de classificação', 'Tipo', 'Documento', 'Setor', 'Data', 'Prazo de guarda (anos)', 'Prazo terminou em', 'Destino definido', 'Local do papel', 'Observação da avaliação']].concat(l.map(function (d) { var t = tipo(d.tipoId); return [d.protocolo, t.classe, t.nome, d.titulo, setor(d.setorId).nome, dataBr(d.data || d.criadoEm), t.guardaAnos, dataBr(guardaAte(d)), t.destino === 'eliminar' ? 'Pode ser eliminado' : 'Não definido', d.local, '']; })));
  avisar('Lista pronta para avaliação.');
}
function exportar() {
  var l = filtrados();
  baixarCsv('Lacrium - documentos', [['Protocolo', 'Nome', 'Setor', 'Tipo', 'Classificação', 'Número', 'Interessado', 'CPF ou CNPJ', 'Data', 'Validade', 'Valor', 'Sigilo', 'Dados pessoais', 'Origem', 'Local do papel', 'Guardar até', 'Versão', 'Páginas', 'Guardado por', 'Guardado em', 'Impressão digital (SHA-256)', 'Observação']].concat(l.map(function (d) {
    var t = tipo(d.tipoId), g = guardaAte(d);
    return [d.protocolo, d.titulo, setor(d.setorId).nome, t.nome, t.classe, d.numero, d.interessado, mostraDoc(d.cpfCnpj), dataBr(d.data), dataBr(d.validade), d.valor === null ? '' : d.valor.toFixed(2).replace('.', ','), d.sigilo === 'confidencial' ? 'Confidencial' : 'Normal', d.pessoais ? 'Sim' : 'Não', d.origem === 'digitalizado' ? 'Papel digitalizado' : 'Arquivo digital', d.local, g === 'permanente' ? 'Permanente' : dataBr(g), d.versao, d.paginas || '', d.criadoPor, quando(d.criadoEm), d.hash, d.obs];
  })));
  avisar(plural(l.length, 'documento na planilha.', 'documentos na planilha.'));
}

/* ---------- prazos ---------- */
function htmlPrazos() {
  var l = ativos().filter(function (d) { return d.validade; }).sort(porValidade), g = guardaCumprida();
  function grupo(t, s, x) { return x.length ? '<h2 class="sec">' + t + '</h2>' + (s ? '<p class="sub" style="margin:-6px 0 12px">' + s + '</p>' : '') + '<div class="lista">' + x.slice(0, 100).map(function (d) { return linhaDoc(d); }).join('') + '</div>' : ''; }
  var h = grupo('Vencidos', '', l.filter(function (d) { return faltam(d) < 0; })) + grupo('Nos próximos 30 dias', '', l.filter(function (d) { var n = faltam(d); return n >= 0 && n <= 30; })) + grupo('Mais para frente', '', l.filter(function (d) { return faltam(d) > 30; })) +
    (g.length ? grupo('Prazo de guarda cumprido', 'Já podem ser avaliados para eliminação. Nada é apagado sozinho.', g) + '<div class="quebra" style="margin-top:12px"><button class="bt peq" data-a="listaElim">' + ic('baixar') + 'Lista para avaliação</button><button class="bt peq" data-a="ajuda">' + ic('ajuda') + 'O que a lei diz</button></div>' : '');
  return titulo('Prazos', 'Validade de contratos, alvarás e certidões, e tempo de guarda') + (h || '<div class="vazio"><h2>Nenhum prazo anotado</h2><p>Ao guardar um contrato, alvará ou certidão, preencha a validade. O aviso aparece aqui 30 dias antes.</p></div>');
}

/* ---------- encaminhados ---------- */
var TAREFA = { ciencia: 'Para ciência', providencia: 'Para providência', aprovacao: 'Para aprovação' }, SITUACAO = { aberta: ['Aguardando', ''], feita: ['Respondido', 'ok'], aprovada: ['Aprovado', 'ok'], recusada: ['Recusado', 'v'], cancelada: ['Cancelado', 'n'] };
function cartaoTarefa(t) {
  var d = doc(t.docId), n = t.prazo && t.situacao === 'aberta' ? diasAte(t.prazo) : null, s = SITUACAO[t.situacao];
  return '<article class="tarefa"><div><span class="selo ' + (t.minha ? 'az' : s[1]) + '">' + (t.minha ? TAREFA[t.tipo] : s[0]) + '</span>' + (n !== null ? ' <span class="selo ' + (n < 0 ? 'v' : n <= 2 ? '' : 'n') + '">' + (n < 0 ? 'Atrasado' : n === 0 ? 'Até hoje' : 'Até ' + dataBr(t.prazo)) + '</span>' : '') + '</div><button class="link nome" data-a="ver" data-id="' + esc(t.docId) + '">' + (d ? esc(d.protocolo + ' ' + d.titulo) : 'Documento') + '</button><p class="sub">' + (t.minha ? 'De ' + esc(t.de) : TAREFA[t.tipo] + ', para ' + esc(t.para)) + ', ' + quando(t.criadoEm) + '</p>' + (t.mensagem ? '<p>' + esc(t.mensagem) + '</p>' : '') + (t.resposta ? '<p><b>Resposta:</b> ' + esc(t.resposta) + '</p>' : '') +
    (t.minha && t.situacao === 'aberta' ? '<div class="quebra"><button class="bt p peq" data-a="responder" data-id="' + esc(t.id) + '">' + (t.tipo === 'aprovacao' ? 'Aprovar ou recusar' : 'Responder') + '</button></div>' : t.enviada && t.situacao === 'aberta' ? '<div class="quebra"><button class="bt peq" data-a="cancelarTarefa" data-id="' + esc(t.id) + '">Cancelar pedido</button></div>' : '') + '</article>';
}
function htmlTarefas() {
  var m = paraMim(), e = D.tarefas.filter(function (t) { return t.enviada; }).sort(function (a, b) { return b.criadoEm.localeCompare(a.criadoEm); });
  return titulo('Encaminhados', 'Documentos enviados para ciência, providência ou aprovação') + '<h2 class="sec">Esperando você</h2>' + (m.length ? '<div class="lista">' + m.map(cartaoTarefa).join('') + '</div>' : '<p class="sub">Nada pendente.</p>') +
    '<h2 class="sec">Enviados por você</h2>' + (e.length ? '<div class="lista">' + e.map(cartaoTarefa).join('') + '</div>' : '<p class="sub">Abra um documento e toque em Encaminhar para pedir algo a um colega.</p>');
}
function trocaTarefa(n) { var i = D.tarefas.findIndex(function (t) { return t.id === n.id; }); if (i < 0) D.tarefas.push(n); else D.tarefas[i] = n; }
function telaResponder(id) {
  var t = D.tarefas.find(function (x) { return x.id === id; }), ap = t.tipo === 'aprovacao', d = doc(t.docId);
  var f = abrir(cab(ap ? 'Aprovar ou recusar' : 'Responder') + '<p style="margin-bottom:12px"><b>' + (d ? esc(d.protocolo + ' ' + d.titulo) : '') + '</b><br><span class="sub">Pedido de ' + esc(t.de) + (t.mensagem ? ': ' + esc(t.mensagem) : '') + '</span></p><form>' + (ap ? '<div class="escolha"><label><input type="radio" name="r" value="aprovada" required><span><b>Aprovar</b></span></label><label><input type="radio" name="r" value="recusada"><span><b>Recusar</b><small>Explique o motivo abaixo.</small></span></label></div>' : '') + '<label class="campo"><span>' + (ap ? 'Comentário' : 'Resposta') + '</span><textarea name="t" maxlength="500" placeholder="Opcional"></textarea></label><p class="erro" role="alert"></p><button class="bt p t" type="submit">' + (ap ? 'Registrar decisão' : 'Marcar como feito') + '</button></form>');
  ligarDitado(f);
  aoEnviar($('form', f), 'Enviando…', async function (c) { trocaTarefa(await chamar('responderTarefa', { id: id, resultado: ap ? c.r.value : '', resposta: c.t.value })); fecharTudo(); desenhar(); avisar(ap ? 'Decisão registrada.' : 'Resposta enviada.'); });
}
function telaEncaminhar(d, pessoas) {
  if (!pessoas.length) return avisar('Ninguém mais tem acesso a este documento. O administrador libera em Usuários.', true);
  var pid = novoId(), f = abrir(cab('Encaminhar') + '<p class="sub" style="margin-bottom:12px">' + esc(d.protocolo + ' ' + d.titulo) + '</p><form><label class="campo"><span>Para quem</span><select name="para" required><option value="">Escolha…</option>' + opcoes(pessoas.map(function (p) { return [p.id, p.nome + (p.cargo ? ' (' + p.cargo + ')' : '')]; }), '') + '</select><small>Aparece só quem já pode ver este documento.</small></label><label class="campo"><span>Pedido</span><select name="tipo">' + opcoes([['ciencia', 'Para ciência'], ['providencia', 'Para providência'], ['aprovacao', 'Para aprovar ou recusar']], 'ciencia') + '</select></label><label class="campo"><span>Mensagem</span><textarea name="msg" maxlength="500" placeholder="Opcional"></textarea></label>' + campo('Responder até', 'name="prazo" type="date" min="' + hoje() + '"') + '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Encaminhar</button></form>');
  ligarDitado(f);
  aoEnviar($('form', f), 'Enviando…', async function (c) { trocaTarefa(await chamar('encaminhar', { id: pid, docId: d.id, paraId: c.para.value, tipo: c.tipo.value, mensagem: c.msg.value, prazo: c.prazo.value })); fecharTudo(); desenhar(); verDoc(d.id); avisar('Encaminhado. A pessoa vê ao abrir o app.'); });
}

/* ---------- peças do scanner, do login e do PIN (as mesmas do Gaveta) ---------- */
function semAcento(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function novoId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  var b = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
}
function base64(blob) {
  return new Promise(function (ok, no) {
    var f = new FileReader();
    f.onload = function () { ok(String(f.result).split(',')[1] || ''); };
    f.onerror = function () { no(new Error('Não consegui ler o arquivo.')); };
    f.readAsDataURL(blob);
  });
}
function deBase64(b, mime) {
  var s = atob(b), a = new Uint8Array(s.length);
  for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
  return new Blob([a], { type: mime });
}
function b64url(b) { return btoa(String.fromCharCode.apply(null, new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function naConta(acao, d) {
  return servidor(acao, Memoria.ler('conta'), d).catch(function (e) {
    if (e.codigo === 'SESSAO') { clearInterval(vigia); Memoria.gravar('conta', ''); telaEntrar(e.message); }
    throw e;
  });
}
async function verConta(quieto) {
  if (!quieto) tampa('Conferindo…');
  try {
    var n = await naConta('situacao');
    if (n.situacao !== conta.situacao) { conta = n; telaConta(); } else if (!quieto) avisar('Ainda não foi liberado.');
  } catch (e) { if (!quieto) falhou(e); }
  if (!quieto) tampa();
}
async function escolherPasta(acesso) {
  if (!window.gapi) await new Promise(function (ok, no) {
    var s = document.createElement('script');
    s.src = 'https://apis.google.com/js/api.js'; s.onload = ok;
    s.onerror = function () { s.remove(); no(new Error('Não consegui abrir o seletor do Google. Use a opção Meu Drive.')); };
    document.head.appendChild(s);
  });
  await new Promise(function (ok) { gapi.load('picker', ok); });
  return new Promise(function (ok) {
    var P = google.picker;
    new P.PickerBuilder().setOAuthToken(acesso).setDeveloperKey(INFO.chaveApi).setAppId(INFO.clientId.split('-')[0]).setLocale('pt-BR').setTitle('Escolha onde criar a pasta do Lacrium')
      .addView(new P.DocsView(P.ViewId.FOLDERS).setSelectFolderEnabled(true).setIncludeFolders(true).setMimeTypes('application/vnd.google-apps.folder').setParent('root'))
      .setCallback(function (d) { if (d.action === P.Action.LOADED) tampa(); if (d.action === P.Action.PICKED) ok(d.docs[0].id); if (d.action === P.Action.CANCEL) ok(''); }).build().setVisible(true);
  });
}
function opcoesMeses(v) { return MESES.map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === v ? ' selected' : '') + '>' + m[1] + '</option>'; }).join(''); }
function aparelho() {
  var u = navigator.userAgent;
  var so = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'Aparelho';
  var nav = /SamsungBrowser/.test(u) ? 'Samsung Internet' : /Edg/.test(u) ? 'Edge' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'navegador';
  return so + ', ' + nav;
}
function tirarPin() {
  var t = $('.pin');
  if (!t) return;
  t.remove();
  Array.from(document.body.children).forEach(function (e) { e.inert = false; });
}
function telaPin() {
  if ($('.pin')) return;
  tampa();
  Array.from(document.body.children).forEach(function (e) { if (e.id !== 'avisos') e.inert = true; });
  var t = document.createElement('div');
  t.className = 'entrada pin';
  t.innerHTML = '<div>' + marca() + '<div class="cartao"><h2>Digite seu PIN</h2><form><label class="campo"><span>6 números</span><input name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" required></label><p class="erro" role="alert"></p><button class="bt p t" type="submit">Abrir</button></form><button class="bt t" data-senha>Esqueci o PIN</button></div></div>';
  document.body.appendChild(t);
  var form = $('form', t), c = form.elements.pin;
  c.focus();
  c.oninput = function () { c.value = c.value.replace(/\D/g, ''); if (c.value.length === 6) form.requestSubmit(); };
  $('[data-senha]', t).onclick = function () {
    if (scan && scan.paginas.length && !t.dataset.avisado) {
      t.dataset.avisado = '1';
      return avisar('Há páginas escaneadas que não foram guardadas. Toque de novo para descartar e sair.', true);
    }
    chamar('sair').catch(function () { console.info('Sessão encerrada só no aparelho'); });
    scan = null; esquecer(); telaEntrar();
  };
  aoEnviar(form, 'Conferindo…', async function () {
    try { await chamar('desbloquear', { pin: c.value }); }
    catch (e) { c.value = ''; if (e.codigo === 'SESSAO') { esquecer(); telaEntrar(e.message); return; } throw e; }
    tirarPin();
    if (!D) await carregar(); else lerPendentes();
  });
}
async function buscarMinis() {
  var ids = Array.from(document.querySelectorAll('[data-mini]'), function (e) { return e.dataset.mini; }).filter(function (i) { return !(i in minis) && !pedindo[i]; }).slice(0, 40);
  if (!ids.length) return;
  ids.forEach(function (i) { pedindo[i] = true; });
  try {
    var r = await chamar('miniaturas', { ids: ids });
    ids.forEach(function (i) { minis[i] = r[i] || ''; });
    document.querySelectorAll('[data-mini]').forEach(function (e) { if (r[e.dataset.mini] && !e.firstElementChild) e.innerHTML = '<img alt="" src="' + esc(r[e.dataset.mini]) + '">'; });
    buscarMinis();
  } catch (e) { console.info('Miniaturas ficam para depois'); }
  ids.forEach(function (i) { delete pedindo[i]; });
}
async function abrirPdf(blob) {
  var lib = await carregarPdfJs();
  return lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise;
}
async function pagPdf(pdf, n, larg) {
  var p = await pdf.getPage(n), v = p.getViewport({ scale: 1 }), c = document.createElement('canvas');
  v = p.getViewport({ scale: larg / v.width });
  c.width = Math.round(v.width); c.height = Math.round(v.height);
  await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
  return c;
}
async function pegarArquivo(d, versaoId, aoAndar) {
  var id = d.id + (versaoId || d.versao), a = cacheArq.find(function (x) { return x.id === id; });
  if (a) return a;
  var de = 0, partes = [], r;
  do {
    r = await chamar('abrirArquivo', { id: d.id, versaoId: versaoId || '', de: de });
    partes.push(deBase64(r.base64, r.mime)); de = r.proxima;
    if (aoAndar) aoAndar(de / r.total);
  } while (de < r.total);
  a = { id: id, blob: new Blob(partes, { type: r.mime }), nome: r.nome };
  cacheArq.unshift(a); cacheArq.length = Math.min(cacheArq.length, 6);
  return a;
}
async function porFotos(l, ajustar) {
  var sobra = 30 - scan.paginas.length, nova;
  if (l.length > sobra) { avisar('Até 30 páginas por documento.', true); l = l.slice(0, sobra); }
  for (var i = 0; i < l.length; i++) {
    tampa(l.length > 1 ? 'Preparando foto ' + (i + 1) + ' de ' + l.length + '…' : 'Procurando a folha na foto…');
    await respirar();
    try {
      nova = await Imagem.novaPagina(l[i]);
      if (!ajustar) await Imagem.processar(nova);
      if (!ajustar) scan.paginas.push(nova);
    } catch (e) { tampa(); avisar(e.message, true); nova = null; }
  }
  tampa();
  if (ajustar && nova) telaAjuste(nova, true); else if (scan.paginas.length) telaPaginas();
}
async function telaAjuste(p, nova) {
  var original = p.cantos.map(function (c) { return c.slice(); }), fotoAntes = p.foto;
  function desistir() { p.cantos = original; p.foto = fotoAntes; fechar(f); if (nova && scan && scan.paginas.length) telaPaginas(); }
  var f = abrir(cab('Ajuste os cantos', true) + '<p class="sub" style="margin:-6px 0 12px">' + (p.achou ? 'Achei a folha. Arraste os pontos se precisar.' : 'Arraste os pontos até os cantos da folha.') + '</p><div class="palco"><div class="quadro"></div></div><div class="barra" style="flex-wrap:wrap"><button class="bt peq" data-girar>' + ic('girar') + 'Girar</button><button class="bt peq" data-toda>' + ic('recorte') + 'Foto inteira</button><button class="bt p t" style="flex-basis:100%" data-ok>Usar esta página</button></div>', { cheia: true, tentar: desistir });
  var q = $('.quadro', f), palco = $('.palco', f), c, pol, alcas = [];
  var nomes = ['superior esquerdo', 'superior direito', 'inferior direito', 'inferior esquerdo'];
  function por() {
    var w = c.width, h = c.height;
    pol.setAttribute('points', p.cantos.map(function (a) { return a[0] * w + ',' + a[1] * h; }).join(' '));
    alcas.forEach(function (a, i) { a.style.left = p.cantos[i][0] * 100 + '%'; a.style.top = p.cantos[i][1] * 100 + '%'; });
  }
  function mover(i, x, y) {
    var antes = p.cantos[i];
    p.cantos[i] = [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
    if (!Imagem.convexo(p.cantos)) p.cantos[i] = antes;
    por();
  }
  async function montar() {
    var grande = await Imagem.paraTela(p.foto, 1400), k = Math.min((palco.clientWidth - 44) / grande.width, (palco.clientHeight - 44) / grande.height);
    c = document.createElement('canvas'); c.width = Math.max(1, Math.round(grande.width * k)); c.height = Math.max(1, Math.round(grande.height * k));
    c.getContext('2d').drawImage(grande, 0, 0, c.width, c.height);
    q.innerHTML = '<svg viewBox="0 0 ' + c.width + ' ' + c.height + '"><polygon/></svg>';
    q.insertBefore(c, q.firstChild); pol = $('polygon', q);
    alcas = nomes.map(function (n, i) {
      var a = document.createElement('button'), lupa = null, dx, dy;
      a.className = 'alca'; a.setAttribute('aria-label', 'Canto ' + n);
      a.onpointerdown = function (e) {
        e.preventDefault(); a.setPointerCapture(e.pointerId);
        var r = c.getBoundingClientRect(); dx = r.left + p.cantos[i][0] * r.width - e.clientX; dy = r.top + p.cantos[i][1] * r.height - e.clientY;
        lupa = document.createElement('canvas'); lupa.width = lupa.height = 224; lupa.className = 'lupa'; q.appendChild(lupa); ampliar();
      };
      a.onpointermove = function (e) {
        if (!lupa) return;
        var r = c.getBoundingClientRect(); mover(i, (e.clientX + dx - r.left) / r.width, (e.clientY + dy - r.top) / r.height); ampliar();
      };
      a.onpointerup = a.onpointercancel = function () { if (lupa) lupa.remove(); lupa = null; };
      a.onkeydown = function (e) {
        var s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (s) { e.preventDefault(); mover(i, p.cantos[i][0] + s[0] * .005, p.cantos[i][1] + s[1] * .005); }
      };
      function ampliar() {
        var g = lupa.getContext('2d'), x = p.cantos[i][0] * grande.width, y = p.cantos[i][1] * grande.height, t = Math.max(grande.width, grande.height) / 9;
        lupa.style[p.cantos[i][0] < .5 ? 'right' : 'left'] = '6px'; lupa.style[p.cantos[i][0] < .5 ? 'left' : 'right'] = 'auto';
        g.fillStyle = '#10171b'; g.fillRect(0, 0, 224, 224);
        g.drawImage(grande, x - t / 2, y - t / 2, t, t, 0, 0, 224, 224);
        g.strokeStyle = '#f4bd2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(112, 84); g.lineTo(112, 140); g.moveTo(84, 112); g.lineTo(140, 112); g.stroke();
      }
      q.appendChild(a);
      return a;
    });
    por();
  }
  $('[data-girar]', f).onclick = async function () { tampa('Girando…'); await respirar(); try { await Imagem.girar(p); await montar(); } catch (e) { avisar(e.message, true); } tampa(); };
  $('[data-toda]', f).onclick = function () { p.cantos = Imagem.INTEIRA.map(function (a) { return a.slice(); }); por(); };
  $('[data-ok]', f).onclick = async function () {
    tampa('Endireitando e limpando…'); await respirar();
    try {
      await Imagem.processar(p);
      if (nova) scan.paginas.push(p);
      fechar(f); telaPaginas();
    } catch (e) { avisar(e.message, true); }
    tampa();
  };
  p.cantos = p.cantos.map(function (a) { return a.slice(); });
  try { await montar(); } catch (e) { avisar(e.message, true); desistir(); }
}
function telaPaginas() {
  if (scan.tela) fechar(scan.tela);
  var P = scan.paginas, modo = P[P.length - 1].modo;
  var f = scan.tela = abrir(cab(plural(P.length, 'página', 'páginas'), true) + '<fieldset><legend>Aparência</legend><div class="quebra">' + [['cor', 'Colorido limpo'], ['pb', 'Preto e branco'], ['original', 'Foto original']].map(function (m) {
    return '<label class="chip"><input type="radio" name="modo" value="' + m[0] + '"' + (modo === m[0] ? ' checked' : '') + '>' + m[1] + '</label>';
  }).join('') + '</div></fieldset><div class="pags">' + P.map(function (p, i) {
    return '<div class="pag"><img alt="Página ' + (i + 1) + '" src="' + p.url + '"><div><button class="ic" data-p="ajustar" data-i="' + i + '" aria-label="Ajustar página ' + (i + 1) + '">' + ic('recorte') + '</button>' +
      (i ? '<button class="ic" data-p="antes" data-i="' + i + '" aria-label="Mover página ' + (i + 1) + ' para antes">' + ic('voltar') + '</button>' : '') + '<button class="ic" data-p="tirar" data-i="' + i + '" aria-label="Remover página ' + (i + 1) + '">' + ic('lixo') + '</button></div></div>';
  }).join('') + '</div><div class="barra"><label class="bt opcao" style="box-shadow:none;min-height:48px;padding:0 10px;gap:8px">' + ic('mais') + 'Página<input type="file" accept="image/*" capture="environment"></label><button class="bt p" data-ok>Continuar</button></div>', {
    cheia: true, tentar: async function () { if (await confirmar('Descartar o que escaneou?', 'As páginas ainda não foram guardadas.', 'Descartar', true)) largar(); }
  });
  f.addEventListener('change', async function (e) {
    if (e.target.type === 'file') { var l = Array.from(e.target.files); if (l.length) porFotos(l, true); return; }
    var antes = P.map(function (p) { return p.modo; });
    try {
      for (var i = 0; i < P.length; i++) { tampa('Aplicando na página ' + (i + 1) + '…'); await respirar(); P[i].modo = e.target.value; await Imagem.processar(P[i]); }
    } catch (x) { P.forEach(function (p, j) { p.modo = antes[j]; }); avisar(x.message, true); }
    tampa(); telaPaginas();
  });
  f.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-p]');
    if (!b) return;
    var i = Number(b.dataset.i);
    if (b.dataset.p === 'ajustar') return telaAjuste(P[i], false);
    if (b.dataset.p === 'antes') P.splice(i - 1, 0, P.splice(i, 1)[0]);
    else {
      if (!await confirmar('Remover a página ' + (i + 1) + '?', 'Ela sai deste documento.', 'Remover', true)) return;
      URL.revokeObjectURL(P.splice(i, 1)[0].url);
      if (!P.length) return largar();
    }
    telaPaginas();
  });
  $('[data-ok]', f).onclick = async function () {
    tampa('Montando o PDF…'); await respirar();
    try {
      var b = await Imagem.pdf(P);
      tampa();
      if (b.size > D.maxMB * 1048576) throw new Error('O PDF passou de ' + D.maxMB + ' MB. Divida em dois documentos.');
      entregar([{ id: novoId(), blob: b, nome: 'documento.pdf', paginas: P.length, mini: P[0].mini }], true);
    } catch (e) { tampa(); avisar(e.message, true); }
  };
}
function largar() {
  if (!scan) return;
  scan.paginas.forEach(function (p) { if (p.url) URL.revokeObjectURL(p.url); });
  var t = scan.tela; scan = null;
  if (t) fechar(t);
}
async function arquivosProntos(l) {
  var bons = [];
  tampa('Lendo os arquivos…'); await respirar();
  for (var i = 0; i < l.length; i++) {
    var a = l[i], ex = a.name.toLowerCase().split('.').pop();
    if (D.tipos.indexOf(ex) < 0) { avisar(a.name + ': tipo não aceito.', true); continue; }
    if (a.size > D.maxMB * 1048576) { avisar(a.name + ': passa de ' + D.maxMB + ' MB.', true); continue; }
    if (!a.size) { avisar(a.name + ': arquivo vazio.', true); continue; }
    var x = { id: novoId(), blob: a, nome: a.name, paginas: 0, mini: '', chavePasta: a.chavePasta || '' };
    try {
      if (/^(jpe?g|png|webp)$/.test(ex)) x.mini = Imagem.miniatura(await Imagem.paraTela(a, 800));
      if (ex === 'pdf') { var p = await abrirPdf(a); x.paginas = p.numPages; x.mini = Imagem.miniatura(await pagPdf(p, 1, 420)); p.destroy(); }
    } catch (e) { console.info('Sem miniatura', a.name); }
    bons.push(x);
  }
  tampa();
  if (bons.length) entregar(bons, false);
}
async function enviarArquivo(x, setorId) {
  var tam = D.parteMB * 1048576, total = x.blob.size;
  for (var de = 0; de < total; de += tam) {
    var p = { id: x.id, de: de, total: total, nomeArquivo: x.nome, setorId: setorId, base64: await base64(x.blob.slice(de, de + tam)) }, r;
    try { r = await chamar('enviarParte', p); }
    catch (e) { if (e.codigo !== 'REENVIAR') throw e; if (x.repetiu) { x.repetiu = false; throw e; } x.repetiu = true; await respirar(); return enviarArquivo(x, setorId); }
    andamento(Math.min(1, (de + tam) / total));
    if (r.pronto) break;
  }
  x.repetiu = false;
}
async function telaAparelhos() {
  var f = abrir(cab('Aparelhos conectados', true) + '<p class="sub" style="margin-bottom:14px">Não reconhece algum? Desconecte e troque sua senha.</p><div data-l class="abrindo"><span class="giro"></span></div>', { cheia: true }), l = $('[data-l]', f);
  try {
    var r = await chamar('aparelhos');
    l.className = 'bloco';
    l.innerHTML = r.map(function (x) { return '<div class="item">' + ic('celular') + '<span class="txt">' + esc(x.aparelho) + '<small>' + (x.atual ? 'Este aparelho' : 'Entrou em ' + quando(x.criadaEm)) + '</small></span>' + (x.atual ? '' : '<button class="bt peq x" data-d="' + esc(x.id) + '">Desconectar</button>') + '</div>'; }).join('');
    l.onclick = async function (e) {
      var b = e.target.closest('[data-d]');
      if (!b) return;
      b.disabled = true;
      try { await chamar('desconectarAparelho', { id: b.dataset.d }); b.closest('.item').remove(); avisar('Aparelho desconectado.'); } catch (x) { b.disabled = false; falhou(x); }
    };
  } catch (e) { l.innerHTML = '<p>' + esc(e.message) + '</p>'; }
}
function telaDefinirPin() {
  var f = abrir(cab('PIN para abrir o app') + '<p class="sub" style="margin-bottom:14px">O app pede o PIN sempre que for aberto ou ficar parado. Assim, quem pegar seu aparelho não vê os documentos.</p><form>' +
    campo('Sua senha', 'name="senha" type="password" autocomplete="current-password" required') + campo(D.eu.temPin ? 'PIN novo' : 'PIN', 'name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" pattern="[0-9]{6}" title="6 números"', '6 números. Evite 123456 e datas de nascimento.') +
    '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Salvar PIN</button>' + (D.eu.temPin ? '<button class="bt x t" type="button" data-off>Desligar o PIN</button>' : '') + '</form>');
  var c = $('form', f).elements;
  async function salvar(pin) {
    await chamar('definirPin', { senha: c.senha ? c.senha.value : '', pin: pin });
    D.eu.temPin = !!pin; fechar(f); desenhar(); avisar(pin ? 'PIN ligado.' : 'PIN desligado.');
  }
  aoEnviar($('form', f), 'Salvando…', async function () {
    if (!c.pin.value) throw new Error('Digite o PIN de 6 números.');
    await salvar(c.pin.value);
  });
  if (D.eu.temPin) $('[data-off]', f).onclick = async function () {
    var er = $('.erro', f);
    if (c.senha && !c.senha.value) { er.textContent = 'Digite sua senha para desligar o PIN.'; return; }
    tampa('Desligando…');
    try { await salvar(''); } catch (e) { er.textContent = e.message; }
    tampa();
  };
}
function manterFila(f) { var x = $('.fila'), s = x ? x.scrollLeft : 0; f(); x = $('.fila'); if (x) x.scrollLeft = s; }
var pdfPronto = null;
function carregarPdfJs() {
  if (!pdfPronto) pdfPronto = new Promise(function (ok, no) {
    var s = document.createElement('script');
    s.src = 'vendor/pdf.min.js';
    s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js'; ok(window.pdfjsLib); };
    s.onerror = function () { pdfPronto = null; s.remove(); no(new Error('visualizador')); };
    document.head.appendChild(s);
  });
  return pdfPronto;
}
var MESES = [[1, '1 mês'], [2, '2 meses'], [3, '3 meses'], [6, '6 meses'], [12, '12 meses']];

/* ---------- ver documento ---------- */
function linhaDl(t, v) { return v ? '<div><dt>' + t + '</dt><dd>' + v + '</dd></div>' : ''; }
function botaoItem(attr, icone, t, cls) { return '<button class="bt peq ' + (cls || '') + '" ' + attr + '>' + ic(icone) + t + '</button>'; }
async function mostrarArquivo(ver, blob, nome, url) {
  var semVer = '<div class="carrega"><b>Este tipo de arquivo não abre aqui dentro.</b>Use Baixar para abrir no seu aparelho.</div>';
  try {
    if (/^image\//.test(blob.type)) ver.innerHTML = '<img alt="' + esc(nome) + '" src="' + url + '">';
    else if (blob.type === 'application/pdf') {
      var pdf = await abrirPdf(blob), larg = Math.min(1500, Math.round(ver.clientWidth * Math.max(1.5, window.devicePixelRatio || 1))), max = Math.min(pdf.numPages, 25);
      for (var i = 1; i <= max && ver.isConnected; i++) {
        var c = await pagPdf(pdf, i, larg);
        c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Página ' + i);
        if (i === 1) ver.innerHTML = '';
        ver.appendChild(c);
      }
      if (pdf.numPages > max) ver.insertAdjacentHTML('beforeend', '<p class="sub">Mostrando ' + max + ' de ' + pdf.numPages + ' páginas. Baixe para ver todas.</p>');
      pdf.destroy();
    } else ver.innerHTML = semVer;
  } catch (e) { console.warn(e); ver.innerHTML = semVer; }
}
async function verDoc(id) {
  var d = doc(id), url = '', det = null;
  if (!d) return avisar('Este documento não está na sua lista. Atualize em Conta.', true);
  var s = setor(d.setorId), t = tipo(d.tipoId), n = s.nivel, g = guardaAte(d), fora = !!d.apagadoEm;
  var f = abrir(cab(d.titulo, true) + '<div class="ficha"><div class="ver"><div class="carrega"><span class="giro"></span><span>Trazendo o documento…</span></div></div><div class="dados"><div class="cabdoc">' + carimbo(d.protocolo) + etqSetor(d.setorId) + (d.sigilo === 'confidencial' ? '<span class="conf">' + ic('cadeado') + 'Confidencial</span>' : '') + '</div>' +
    '<div class="acoes">' + (podeBaixar(d) ? botaoItem('data-baixar disabled', 'baixar', 'Baixar', 'p') + botaoItem('data-enviar hidden', 'enviar', 'Enviar') : '') + (n >= 2 && !fora ? (pode('encaminhar') ? botaoItem('data-enc disabled', 'tarefa', 'Encaminhar') : '') + (pode('editar') ? botaoItem('data-a="editar" data-id="' + esc(id) + '"', 'lapis', 'Editar') + botaoItem('data-versao', 'versoes', 'Nova versão') : '') + (pode('link') && D.empresa.links === 'sim' && d.sigilo !== 'confidencial' ? botaoItem('data-link disabled', 'link', 'Link externo') : '') : '') + botaoItem('data-etq', 'imprimir', 'Etiqueta') + (n >= 3 && !fora && pode('apagar') ? botaoItem('data-a="apagar" data-id="' + esc(id) + '"', 'lixo', 'Apagar', 'x') : '') + '</div>' +
    '<dl>' + linhaDl('Tipo', esc(t.nome) + (t.classe ? '\n' + esc(t.classe) : '')) + linhaDl('Número', esc(d.numero)) + linhaDl('Interessado', esc(d.interessado)) + linhaDl('CPF ou CNPJ', esc(mostraDoc(d.cpfCnpj))) + linhaDl('Data', dataBr(d.data)) + linhaDl('Validade', selo(d)) + linhaDl('Valor', d.valor !== null ? dinheiro(d.valor) : '') + linhaDl('Observação', esc(d.obs)) +
    linhaDl('Papel original', esc(d.local)) + linhaDl('Guardar até', g === 'permanente' ? 'Guarda permanente' : dataBr(g)) + linhaDl('Dados pessoais', d.pessoais ? 'Contém (LGPD)' : '') + linhaDl('Arquivo', (d.origem === 'digitalizado' ? 'Papel digitalizado' : 'Arquivo digital') + '\n' + ext(d) + ', ' + tamanho(d.tamanho) + (d.paginas > 1 ? ', ' + d.paginas + ' páginas' : '')) +
    linhaDl('Guardado', quando(d.criadoEm) + (d.criadoPor ? '\npor ' + esc(d.criadoPor) : '')) + linhaDl('Busca no texto', { sim: 'Pronta', vazio: 'Não achei letras', falhou: 'Não consegui ler' }[d.lido] || 'Ainda não foi lido') + '</dl>' +
    (d.hash ? '<div class="digital"><small>Impressão digital do arquivo (SHA-256)</small><code>' + esc(d.hash) + '</code><button class="bt peq" data-conf>Conferir se o arquivo está intacto</button></div>' : '') +
    (n >= 2 && !fora && D.licenca.pode && /vazio|falhou/.test(d.lido) ? '<button class="bt t" data-reler>Tentar ler o texto de novo</button>' : '') + '<div data-det class="det"><span class="giro"></span></div></div></div>',
    { cheia: true, fechou: function () { if (url) URL.revokeObjectURL(url); } });
  f.classList.add('larga');
  var es = document.createElement('button');
  es.className = 'ic' + (d.favorito ? ' estrela' : ''); es.setAttribute('aria-label', 'Favorito'); es.setAttribute('aria-pressed', d.favorito); es.innerHTML = ic('estrela');
  es.onclick = function () {
    function por() { es.classList.toggle('estrela', d.favorito); es.setAttribute('aria-pressed', d.favorito); if (D) corpo(); }
    d.favorito = !d.favorito; por();
    chamar('favoritar', { id: id, favorito: d.favorito }).catch(function (e) { d.favorito = !d.favorito; por(); falhou(e); });
  };
  $('.cab', f).appendChild(es);
  function liga(q, fn) { var b = $(q, f); if (b) b.onclick = function () { fn(b); }; return b; }
  liga('[data-etq]', function () { imprimirEtiqueta(d); });
  liga('[data-versao]', function () { telaGuardar(d.id); });
  liga('[data-enc]', function () { telaEncaminhar(d, det.pessoas); });
  liga('[data-link]', function () { telaLink(d); });
  liga('[data-conf]', async function (b) {
    b.disabled = true; b.textContent = 'Conferindo…';
    try { var r = await chamar('conferirArquivo', { id: id }); b.outerHTML = '<p class="selo ' + (r.igual ? 'ok' : 'v') + '">' + (r.igual ? 'Intacto: igual ao que foi guardado' : 'Atenção: o arquivo foi alterado fora do app') + (r.naLixeira ? '. Está na lixeira do Google Drive.' : '') + '</p>'; }
    catch (e) { b.disabled = false; b.textContent = 'Conferir se o arquivo está intacto'; falhou(e); }
  });
  liga('[data-reler]', async function (b) {
    b.disabled = true; b.textContent = 'Lendo…';
    try {
      d.lido = (await chamar('lerTexto', { id: id, denovo: true })).lido;
      avisar(d.lido === 'sim' ? 'Texto lido. Já entra na busca.' : 'Não consegui ler. Escaneie de novo com mais luz.', d.lido !== 'sim');
      if (d.lido === 'sim') return b.remove();
    } catch (e) { falhou(e); }
    b.disabled = false; b.textContent = 'Tentar ler o texto de novo';
  });
  var ver = $('.ver', f), a;
  var espDet = chamar('detalhes', { id: id }).then(function (x) {
    det = x; if (!f.isConnected) return;
    var e = $('[data-enc]', f), k = $('[data-link]', f); if (e) e.disabled = false; if (k) k.disabled = false;
    detalhes(f, d, x);
  }).catch(function (e) { var q = $('[data-det]', f); if (q) q.innerHTML = '<p class="sub">' + esc(e.message) + '</p>'; });
  try { a = await pegarArquivo(d, '', function (v) { var y = $('.carrega', ver); if (y && v < 1) y.lastChild.textContent = 'Trazendo o documento… ' + Math.round(v * 100) + '%'; }); }
  catch (e) { ver.innerHTML = '<div class="carrega"><b>' + esc(e.message) + '</b></div>'; return; }
  if (!f.isConnected) return;
  url = URL.createObjectURL(a.blob);
  var bb = liga('[data-baixar]', function () { baixarBlob(a.blob, a.nome); avisar('Baixado: ' + a.nome); chamar('registrarDownload', { id: id }).catch(falhou); }), be = $('[data-enviar]', f), arq = new File([a.blob], a.nome, { type: a.blob.type });
  if (bb) bb.disabled = false;
  if (be && navigator.canShare && navigator.canShare({ files: [arq] })) {
    be.hidden = false;
    be.onclick = function () {
      navigator.share({ files: [arq], title: d.titulo }).then(function () { return chamar('registrarDownload', { id: id, compartilhou: true }); })
        .catch(function (e) { if (e.name !== 'AbortError') avisar('Este navegador não deixou enviar daqui. Use Baixar.', true); });
    };
  }
  await mostrarArquivo(ver, a.blob, d.titulo, url);
  await espDet;
}
function detalhes(f, d, x) {
  var q = $('[data-det]', f), h = '';
  function sec(t, l) { return l.length ? '<h3>' + t + '</h3><div class="bloco">' + l.join('') + '</div>' : ''; }
  h += sec('Encaminhamentos', x.tarefas.map(function (t) { var s = SITUACAO[t.situacao]; return '<div class="item"><span class="txt"><span class="selo ' + s[1] + '">' + s[0] + '</span> ' + esc(t.de) + ' para ' + esc(t.para) + '<small>' + TAREFA[t.tipo] + ', ' + quando(t.criadoEm) + (t.mensagem ? '\n' + esc(t.mensagem) : '') + (t.resposta ? '\nResposta: ' + esc(t.resposta) : '') + '</small></span>' + (t.minha && t.situacao === 'aberta' ? '<button class="bt peq p" data-resp="' + esc(t.id) + '">Responder</button>' : '') + '</div>'; }));
  h += sec('Links externos ativos', x.links.map(function (l) { return '<div class="item">' + ic('link') + '<span class="txt">Vale até ' + quando(l.expira) + '<small>' + (l.acessos ? 'Aberto ' + plural(l.acessos, 'vez', 'vezes') : 'Ainda não foi aberto') + '</small></span><button class="bt peq x" data-cl="' + esc(l.id) + '">Cancelar</button></div>'; }));
  h += sec('Versões anteriores', x.versoes.map(function (v) { return '<div class="item"><span class="txt">Versão ' + v.versao + '<small>Trocada em ' + quando(v.criadoEm) + ' por ' + esc(v.criadoPor) + '\n' + esc(v.motivo) + '</small></span>' + (podeBaixar(d) ? '<button class="bt peq" data-v="' + esc(v.id) + '">Baixar</button>' : '') + '</div>'; }));
  if (x.historico) h += '<details><summary>Histórico deste documento</summary>' + x.historico.map(linhaHist).join('') + '</details>';
  q.innerHTML = h; q.className = 'det';
  q.onclick = async function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.resp) { trocaTarefa(x.tarefas.find(function (t) { return t.id === b.dataset.resp; })); return telaResponder(b.dataset.resp); }
    b.disabled = true;
    try {
      if (b.dataset.v) { var a = await pegarArquivo(d, b.dataset.v); baixarBlob(a.blob, a.nome); avisar('Baixado: ' + a.nome); }
      if (b.dataset.cl) { await chamar('cancelarLink', { id: d.id, linkId: b.dataset.cl }); b.closest('.item').remove(); avisar('Link cancelado. Não abre mais.'); return; }
    } catch (er) { falhou(er); }
    b.disabled = false;
  };
}
function telaLink(d) {
  var f = abrir(cab('Link externo') + '<p class="sub" style="margin-bottom:14px">Para mandar a quem não tem usuário, como o contador. Quem tiver o link abre só este documento, até o prazo. Cada abertura fica no histórico.</p><form><label class="campo"><span>Vale por</span><select name="dias">' + opcoes([['1', '1 dia'], ['7', '7 dias'], ['30', '30 dias']], '7') + '</select></label>' + (d.pessoais ? '<p class="aviso">' + ic('cadeado') + '<span>Este documento tem dados pessoais. Envie só a quem precisa dele.</span></p>' : '') + '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Criar link</button></form>');
  aoEnviar($('form', f), 'Criando…', async function (c) {
    var r = await chamar('criarLink', { id: d.id, dias: Number(c.dias.value) }), l = linkApp() + '#l=' + r.link, m = D.empresa.nome + ' enviou um documento: ' + d.titulo + '\nAbra até ' + quando(r.expira) + ':\n' + l;
    $('form', f).outerHTML = '<div class="pilha"><p class="caixa">' + esc(l) + '</p><p class="sub">Copie agora: por segurança, o link não aparece de novo.</p><a class="bt p t" target="_blank" rel="noopener" href="' + esc('https://wa.me/?text=' + encodeURIComponent(m)) + '">Enviar pelo WhatsApp</a><button class="bt t" data-cp>Copiar link</button></div>';
    $('[data-cp]', f).onclick = function () { copiar(l); };
  });
}
/* Etiqueta para colar na pasta de papel: o QR Code abre o documento, para quem tem acesso. */
function imprimirEtiqueta(d) {
  var q = qrcode(0, 'M'), a = document.createElement('div');
  q.addData(linkApp() + '#d=' + d.id, 'Byte'); q.make();
  a.className = 'impressa';
  a.innerHTML = '<div>' + q.createSvgTag(3, 0) + '</div>' + (D.empresa.logo ? '<img class="lg" alt="" src="' + esc(D.empresa.logo) + '">' : '') + '<div><small>' + esc(D.empresa.nome) + '</small><strong>' + esc(d.protocolo) + '</strong><b>' + esc(d.titulo) + '</b><span>' + esc(setor(d.setorId).nome + ' · ' + tipo(d.tipoId).nome) + (d.data ? ' · ' + dataBr(d.data) : '') + '</span>' + (d.local ? '<span>Local: ' + esc(d.local) + '</span>' : '') + '</div>';
  document.body.appendChild(a); document.body.classList.add('imprimindo');
  function fim() { document.body.classList.remove('imprimindo'); a.remove(); window.removeEventListener('afterprint', fim); }
  window.addEventListener('afterprint', fim);
  window.print();
}

/* ---------- guardar ---------- */
function telaGuardar(docId) {
  destino = docId || null;
  if (!D.licenca.pode) return admin() ? telaLicenca() : avisar('A assinatura da empresa não está ativa. Avise o administrador.', true);
  var aceita = D.tipos.map(function (t) { return '.' + t; }).join(','), um = destino ? '' : ' multiple';
  function op(cls, icone, t, s, attrs) { return '<label class="opcao ' + cls + '"><span class="ic">' + ic(icone) + '</span><span><b>' + t + '</b><small>' + s + '</small></span><input type="file" ' + attrs + '></label>'; }
  var arqs = op(pc() ? 'd' : '', 'clipe', destino ? 'Enviar arquivo pronto' : 'Enviar arquivos', destino ? 'PDF, Word, Excel…' : 'PDF, XML de nota fiscal, Word, Excel… Vários de uma vez', 'data-k="arq" accept="' + aceita + '"' + um);
  var f = abrir(cab(destino ? 'Nova versão' : 'Guardar documento') + (destino ? '<p class="sub" style="margin-bottom:12px">A versão atual continua guardada, na lista de versões.</p>' : '') + '<div class="pilha">' + (pc() ? arqs : '') + op(pc() ? '' : 'd', 'scan', pc() ? 'Endireitar a foto de um papel' : 'Escanear com a câmera', 'A foto vira um PDF limpo e reto', 'data-k="cam" accept="image/*" capture="environment"') +
    op('', 'foto', 'Escanear fotos ou imagens', 'Cada imagem é uma página', 'data-k="gal" accept="image/*" multiple') +
    (pc() ? '' : arqs) + (window.LACRIUM.DEMO && !destino ? '<button class="opcao" data-exemplo><span class="ic">' + ic('estrela') + '</span><span><b>Usar um documento de exemplo</b><small>Só na demonstração: veja o app ler e preencher sozinho</small></span></button>' : '') + (pc() ? '<p class="sub">Ou arraste os arquivos e solte em qualquer lugar da tela.</p>' : '') + '</div>');
  f.classList.add('guardar');
  f.addEventListener('change', function (e) { var l = Array.from(e.target.files || []), k = e.target.dataset.k; if (l.length) { fechar(f); receber(l, k); } });
  var ex = $('[data-exemplo]', f);
  if (ex) ex.onclick = async function () { fechar(f); tampa('Preparando…'); var a = await window.LACRIUM.DEMO.exemplo(); tampa(); arquivosProntos([a]); };
}
function receber(l, k) {
  if (!l.length) return;
  if (k === 'arq') return arquivosProntos(l);
  scan = { paginas: [], tela: null };
  porFotos(l, k === 'cam');
}
async function sha256(blob) {
  if (!window.crypto || !crypto.subtle) return '';
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer())), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
}
/* Nota fiscal em XML: número, emitente, CNPJ, data e valor saem do próprio arquivo. */
async function lerNota(blob, nome) {
  if (!/\.xml$/i.test(nome)) return null;
  try {
    var x = new DOMParser().parseFromString(await blob.text(), 'text/xml'), v = function (pai, t) { var p = x.getElementsByTagNameNS('*', pai)[0], e = p && p.getElementsByTagNameNS('*', t)[0]; return e ? e.textContent.trim() : ''; };
    var n = { numero: v('ide', 'nNF'), interessado: v('emit', 'xNome'), cpfCnpj: v('emit', 'CNPJ') || v('emit', 'CPF'), data: (v('ide', 'dhEmi') || v('ide', 'dEmi')).slice(0, 10), valor: v('ICMSTot', 'vNF') };
    if (!n.numero || !n.interessado) return null;
    n.valor = n.valor ? Number(n.valor) : null; n.interessado = n.interessado.slice(0, 120); n.titulo = ('Nota fiscal ' + n.numero + ' - ' + n.interessado).slice(0, 160);
    return n;
  } catch (e) { console.info('XML comum'); return null; }
}
/* O scanner e o envio de arquivos terminam aqui: documento novo ou nova versão. */
async function entregar(itens, veioDoScan) {
  tampa('Conferindo…');
  for (var i = 0; i < itens.length; i++) { itens[i].hash = await sha256(itens[i].blob); itens[i].nota = await lerNota(itens[i].blob, itens[i].nome); }
  tampa();
  if (destino) return telaVersao(itens[0], veioDoScan);
  itens = await semRepetidos(itens);
  if (!itens.length) return;
  if (itens.length < 2 || itens.every(function (x) { return x.nota; })) return telaFicha(itens, veioDoScan);
  var f = abrir(cab(itens.length + ' arquivos') + '<div class="pilha"><button class="opcao d" data-um><span class="ic">' + ic('certo') + '</span><span><b>Um por um</b><small>O app lê e preenche cada ficha; você confere</small></span></button><button class="opcao" data-todos><span class="ic">' + ic('versoes') + '</span><span><b>Mesma ficha para todos</b><small>Mais rápido, quando são do mesmo setor e tipo</small></span></button></div>');
  $('[data-um]', f).onclick = function () { fechar(f); umPorUm(itens); };
  $('[data-todos]', f).onclick = function () { fechar(f); telaFicha(itens, veioDoScan); };
}
/* O mesmo arquivo não entra duas vezes: compara a impressão digital com a lista, com a fila e com os outros escolhidos agora. */
async function semRepetidos(itens) {
  var vistos = {}, fora = [], bons = [];
  itens.forEach(function (x) {
    var d = x.hash && ativos().find(function (y) { return y.hash === x.hash; }), f = x.hash && minhaFila().some(function (l) { return l.itens.some(function (y) { return y.hash === x.hash; }); });
    if (d || f || x.hash && vistos[x.hash]) fora.push({ x: x, d: d, f: f }); else bons.push(x);
    if (x.hash) vistos[x.hash] = true;
  });
  if (!fora.length) return itens;
  fora.forEach(function (o) { if (o.d && o.x.chavePasta) marcarVisto(o.x.chavePasta); });
  if (itens.length > 1) {
    await confirmar(plural(fora.length, 'arquivo repetido', 'arquivos repetidos'), 'Já estavam guardados ou foram escolhidos duas vezes, e ficaram de fora: ' + fora.slice(0, 5).map(function (o) { return o.d ? o.d.protocolo + ' ' + o.d.titulo : o.x.nome; }).join('; ') + (fora.length > 5 ? '…' : '') + '.', bons.length ? 'Continuar com ' + (bons.length === 1 ? 'o outro' : 'os outros ' + bons.length) : 'Entendi');
    return bons;
  }
  var o = fora[0];
  if (!o.d) { avisar('Este arquivo já está em Início, esperando ser guardado.', true); return []; }
  return new Promise(function (ok) {
    var r = [], outra = guardaEm().some(function (s) { return s.nivel >= 3; });
    var f = abrir('<div class="pilha"><h2>Este arquivo já está guardado</h2><p>' + esc(o.d.protocolo + ' ' + o.d.titulo) + '<br><span class="sub">' + esc(setor(o.d.setorId).nome) + (o.d.criadoPor ? ', por ' + esc(o.d.criadoPor) : '') + ', em ' + dataBr(o.d.criadoEm.slice(0, 10)) + '</span></p><button class="bt p t" data-vj>Ver o que já está guardado</button>' + (outra ? '<button class="bt t" data-sim>Guardar outra cópia</button>' : '') + '<button class="bt t" data-a="fechar">Cancelar</button></div>', { fechou: function () { ok(r); } });
    $('[data-vj]', f).onclick = function () { fechar(f); verDoc(o.d.id); };
    if (outra) $('[data-sim]', f).onclick = function () { o.x.mesmoAssim = true; r = [o.x]; fechar(f); };
  });
}
function telaVersao(x, veioDoScan) {
  var d = doc(destino), f = abrir(cab('Nova versão') + '<p style="margin-bottom:12px"><b>' + esc(d.protocolo + ' ' + d.titulo) + '</b><br><span class="sub">Vai virar a versão ' + (d.versao + 1) + '</span></p><form>' + campo('O que mudou?', 'name="motivo" maxlength="200" required placeholder="Ex.: assinado pelas duas partes"') + '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Guardar nova versão</button></form>');
  aoEnviar($('form', f), 'Guardando…', async function (c) {
    tampa('Guardando a nova versão…');
    try {
      await enviarArquivo(x, d.setorId);
      var n = await chamar('novaVersao', { id: d.id, envio: x.id, motivo: c.motivo.value, hash: x.hash, paginas: x.paginas, miniatura: x.mini });
      if (!D) return;
      n.criadoPor = d.criadoPor; Object.assign(d, n); minis[d.id] = x.mini;
    } finally { tampa(); }
    if (veioDoScan) largar();
    fecharTudo(); desenhar(); verDoc(d.id); avisar('Nova versão guardada.'); lerPendentes();
  });
}
/* Ficha: serve para guardar e para editar. */
function htmlFicha(d, varios) {
  var pessoas = {}; D.documentos.forEach(function (x) { if (x.interessado) pessoas[x.interessado] = x.cpfCnpj; });
  var ss = guardaEm();
  return '<div class="grade"><label class="campo"><span>Tipo do documento</span><select name="tipo" required><option value="">Escolha…</option>' + opcoes(porNome(D.tiposDoc), d.tipoId) + '</select></label><label class="campo"><span>Setor</span><select name="setor" required><option value="">Escolha…</option>' + opcoes(porNome(ss), d.setorId) + '</select></label>' +
    (varios ? '' : campo('De quem é ou para quem é', 'name="interessado" maxlength="120" autocomplete="off" list="interessados" placeholder="Fornecedor, cliente, servidor…" value="' + esc(d.interessado) + '"') + campo('Número', 'name="numero" maxlength="60" autocomplete="off" placeholder="Do contrato, nota, ofício…" value="' + esc(d.numero) + '"')) + '</div><datalist id="interessados">' + Object.keys(pessoas).slice(0, 500).map(function (p) { return '<option value="' + esc(p) + '">'; }).join('') + '</datalist>' +
    (varios ? '' : campo('Nome do documento', 'name="titulo" maxlength="160" value="' + esc(d.titulo) + '" placeholder="Ex.: Contrato 12 - Limpeza do prédio"', d.id ? '' : 'Pode deixar em branco: monto com o tipo, o número e de quem é.')) +
    '<div class="grade tres">' + campo('Data', 'name="data" type="date" value="' + esc(d.data) + '"') + campo('Vence em', 'name="validade" type="date" value="' + esc(d.validade) + '"') + (varios ? '' : campo('Valor (R$)', 'name="valor" inputmode="decimal" value="' + (d.valor === null ? '' : Number(d.valor).toFixed(2).replace('.', ',')) + '"')) + '</div>' +
    '<label class="marcar"><input type="checkbox" name="conf"' + (d.sigilo === 'confidencial' ? ' checked' : '') + '><span>Confidencial<small>Só quem cuida do setor, o administrador, o auditor e você veem</small></span></label>' +
    '<details class="mais"' + (d.cpfCnpj || d.local || d.obs || d.pessoais ? ' open' : '') + '><summary>Mais detalhes (opcional)</summary><div class="pilha">' + (varios ? '' : campo('CPF ou CNPJ', 'name="cpfCnpj" maxlength="18" autocomplete="off" value="' + esc(mostraDoc(d.cpfCnpj)) + '"')) + campo('Onde está o papel', 'name="local" maxlength="120" autocomplete="off" placeholder="Ex.: Sala 3, armário 2, caixa 14" value="' + esc(d.local) + '"') +
    '<label class="campo"><span>Observação</span><textarea name="obs" maxlength="2000">' + esc(d.obs) + '</textarea></label><label class="marcar"><input type="checkbox" name="pess"' + (d.pessoais ? ' checked' : '') + '><span>Contém dados pessoais<small>Ajuda a empresa a cumprir a LGPD</small></span></label></div></details><p class="aviso" data-par hidden role="status"></p><p class="erro" role="alert"></p>';
}
/* Avisa já na digitação quando existe outro documento com o mesmo tipo e número, da mesma pessoa. O servidor confere de novo ao guardar. */
function igualavel(v) { return semAcento(v).replace(/[^a-z0-9]+/g, ' ').trim(); }
function ligarParecido(form, id) {
  var c = form.elements, e = $('[data-par]', form);
  form.parecido = function () {
    var n = c.numero && igualavel(c.numero.value), i = c.interessado && igualavel(c.interessado.value), k = c.cpfCnpj && numeros(c.cpfCnpj.value).toUpperCase(), ano = c.data.value.slice(0, 4);
    var d = n && c.tipo.value && ativos().find(function (x) { return x.id !== id && x.tipoId === c.tipo.value && igualavel(x.numero) === n && !(ano && x.data && x.data.slice(0, 4) !== ano) && (k && x.cpfCnpj ? x.cpfCnpj === k : igualavel(x.interessado) === i); });
    e.hidden = !d; if (d) e.innerHTML = ic('alerta') + '<span>Parece repetido: já existe <b>' + esc(d.protocolo + ' ' + d.titulo) + '</b>, com o mesmo tipo e número.</span>';
  };
  form.addEventListener('input', form.parecido); form.addEventListener('change', form.parecido); form.parecido();
}
function lerFicha(c, origem) {
  if (!c.setor.value) throw new Error('Escolha o setor.');
  if (!c.tipo.value) throw new Error('Escolha o tipo do documento.');
  var n = c.numero ? c.numero.value.trim() : '', i = c.interessado ? c.interessado.value.trim() : '';
  return {
    titulo: c.titulo ? c.titulo.value.trim() || tipo(c.tipo.value).nome + (n ? ' ' + n : '') + (i ? ' - ' + i : '') + (!n && !i && c.data.value ? ' ' + dataBr(c.data.value) : '') : '', setorId: c.setor.value, tipoId: c.tipo.value, numero: n, interessado: i, cpfCnpj: c.cpfCnpj ? c.cpfCnpj.value : '',
    data: c.data.value, validade: c.validade.value, valor: c.valor ? lerValor(c.valor.value) : null, local: c.local.value, obs: c.obs.value, sigilo: c.conf.checked ? 'confidencial' : 'normal', pessoais: c.pess.checked, origem: origem
  };
}
function telaFicha(itens, veioDoScan, op) {
  op = op || {};
  var l = op.rascunho || { id: novoId(), u: D.eu.id, em: new Date().toISOString(), itens: itens, varios: itens.length > 1, scan: !!veioDoScan, campos: null, dados: null, fila: false, erro: '' };
  l.aberta = true;
  var varios = l.varios, sem = function (n) { return n.replace(/\.[^.]+$/, ''); }, ss = guardaEm(), nota = !varios && itens[0].nota, x0 = itens[0], salvo = false, url = '';
  var tn = D.tiposDoc.find(function (t) { return semAcento(t.nome) === 'nota fiscal'; }), espera = 0, todasNotas = itens.every(function (x) { return x.nota; }), nomeRuim = /^(scan|img|image|digitaliza|documento|doc|whatsapp|foto|cam|novo|sem.?t[ií]tulo|print|captura|screenshot)|^[\d\s_\-.()]+$/i.test(sem(x0.nome));
  var d = Object.assign({ titulo: veioDoScan || varios || nomeRuim ? '' : sem(x0.nome), setorId: ss.some(function (s) { return s.id === filtro.setor; }) ? filtro.setor : ss.length === 1 ? ss[0].id : '', tipoId: todasNotas && tn ? tn.id : filtro.tipo, numero: '', interessado: '', cpfCnpj: '', data: varios ? '' : hoje(), validade: '', valor: null, local: '', obs: '', sigilo: 'normal', pessoais: false }, nota || {});
  var lado = !varios && pc() && /^(application\/pdf|image\/)/.test(x0.blob.type);
  var corpoF = (nota ? '<p class="aviso az">' + ic('certo') + '<span>Li a nota fiscal e preenchi os dados. Confira.</span></p>' : varios ? '<p class="sub" style="margin-bottom:14px">' + (todasNotas ? 'Número, emitente, data e valor saem de cada nota.' : 'Cada um fica com o nome do próprio arquivo. O que você escolher aqui vale para todos.') + '</p>' : '<p class="aviso az" data-lendo hidden role="status"></p>') +
    (!varios && vozLigada() ? '<button type="button" class="bt t" data-fala>' + ic('microfone') + 'Preencher falando</button>' : '') + '<form>' + htmlFicha(d, varios) + '<div class="' + (op.total ? 'par' : '') + '">' + (op.total ? '<button class="bt" type="button" data-pular>Pular este</button>' : '') + '<button class="bt p t" type="submit">Guardar</button></div></form>';
  var f = abrir(cab((varios ? 'Guardar ' + itens.length + ' arquivos' : 'Sobre este documento') + (op.total ? ' (' + op.pos + ' de ' + op.total + ')' : '')) + (lado ? '<div class="ficha"><div class="ver"></div><div class="dados">' + corpoF + '</div></div>' : corpoF), { cheia: lado, fechou: function () {
    Voz.parar(); if (url) URL.revokeObjectURL(url); clearTimeout(espera); l.aberta = false;
    if (!salvo && D) tirarFila(l);
    mostrarFila();
    if (!salvo && x0.subindo) x0.subindo.catch(function () { return null; }).then(function () { return servidor('descartarEnvio', token, { id: x0.id }); }).catch(function () { console.info('Rascunho fica na pasta'); });
  } });
  f.classList.add(lado ? 'larga' : 'media');
  var form = $('form', f), c0 = form.elements;
  if (lado) { url = URL.createObjectURL(x0.blob); mostrarArquivo($('.ver', f), x0.blob, x0.nome, url); }
  if (!varios) { if (!nota) c0.data.dataset.auto = '1'; ligarSugestoes(form); }
  if (nota) palpite(form);
  ligarDitado(form);
  var bf = $('[data-fala]', f); if (bf) bf.onclick = function () { telaFalarFicha(form); };
  var bp = $('[data-pular]', f); if (bp) bp.onclick = function () { if (x0.chavePasta) marcarVisto(x0.chavePasta); fechar(f); op.depois(); };
  /* Cada mudança na ficha vai para a memória do computador: se a luz ou a internet cair, ela volta na tela Início. */
  function anotar() {
    l.campos = {}; Array.from(c0).forEach(function (e) { if (e.name) l.campos[e.name] = e.type === 'checkbox' ? e.checked : e.value; });
    l.nome = varios ? plural(itens.length, 'arquivo', 'arquivos') : c0.titulo.value.trim() || [c0.tipo.value && tipo(c0.tipo.value).nome, c0.numero.value.trim(), c0.interessado.value.trim()].filter(Boolean).join(' ') || x0.nome;
    return gravarFila(l);
  }
  if (l.campos) { Object.keys(l.campos).forEach(function (k) { var e = c0[k]; if (!e) return; if (e.type === 'checkbox') e.checked = l.campos[k]; else e.value = l.campos[k]; }); if (l.erro) $('.erro', form).textContent = l.erro; }
  if (!varios) ligarParecido(form, '');
  ['input', 'change', 'click'].forEach(function (ev) { form.addEventListener(ev, function () { clearTimeout(espera); espera = setTimeout(anotar, 500); }); });
  anotar();
  if (!varios && !nota && !op.rascunho) adiantar(x0, form, d.setorId || ss[0].id, $('[data-lendo]', f)).then(function () { if (!salvo && form.isConnected) anotar(); });
  aoEnviar(form, 'Guardando…', async function (c) {
    var total = itens.length, novo, naFila = false;
    clearTimeout(espera);
    l.dados = lerFicha(c, l.scan || itens[0].chavePasta ? 'digitalizado' : 'digital'); l.erro = '';
    try { novo = await guardarLote(l, tampa); }
    catch (e) {
      if (e.codigo !== 'REDE') { if (!D) { salvo = true; l.aberta = false; } throw e; }
      naFila = true; await anotar(); l.fila = true; x0.subindo = null; await gravarFila(l);
    } finally { tampa(); }
    salvo = true; if (!naFila) tirarFila(l);
    fechar(f); if (l.scan) largar();
    if (naFila) { avisar(Fila.disco ? 'Sem internet. Está guardado neste computador e vai sozinho quando ela voltar.' : 'Sem internet. Deixe o app aberto: vai sozinho quando ela voltar.', !Fila.disco); if (op.depois) { desenhar(); return op.depois(); } aba = 'inicio'; desenhar(); return scrollTo(0, 0); }
    if (op.depois) { avisar('Guardado: ' + novo.protocolo); desenhar(); return op.depois(); }
    aba = 'docs'; filtro = semFiltro(); desenhar(); scrollTo(0, 0);
    if (total > 1) avisar(total + ' documentos guardados.'); else telaProtocolo(novo);
    lerPendentes();
  });
}
/* Vários arquivos, uma ficha para cada, com o documento ao lado. */
function umPorUm(itens) {
  var i = 0, total = itens.length;
  (function proximo() {
    if (!D) return;
    if (i >= total) { aba = 'docs'; filtro = semFiltro(); desenhar(); lerPendentes(); return avisar('Fim da fila.'); }
    var x = itens[i++]; telaFicha([x], false, { pos: i, total: total, depois: proximo });
  })();
}

/* ---------- preencher sozinho ---------- */
var CAMPO = { setorId: ['setor', 'setor'], tipoId: ['tipo', 'tipo'], numero: ['numero', 'número'], interessado: ['interessado', 'de quem é'], cpfCnpj: ['cpfCnpj', 'CPF ou CNPJ'], data: ['data', 'data'], validade: ['validade', 'validade'], valor: ['valor', 'valor'], local: ['local', 'local do papel'], obs: ['obs', 'observação'] };
function ligarSugestoes(form) { form.addEventListener('input', function (e) { e.target.classList.remove('sug'); delete e.target.dataset.auto; }); }
/* Só mexe em campo vazio, a não ser quando a própria pessoa falou (mandou = true). Devolve o que preencheu. */
function preencher(form, r, mandou) {
  var c = form.elements, feitos = [];
  Object.keys(CAMPO).forEach(function (k) {
    var e = c[CAMPO[k][0]], v = r[k]; if (!e || v === undefined || v === null || v === '') return;
    if (!mandou && e.value && !e.dataset.auto) return;
    v = k === 'valor' ? Number(v).toFixed(2).replace('.', ',') : k === 'cpfCnpj' ? mostraDoc(v) : String(v);
    if (e.tagName === 'SELECT' && !Array.from(e.options).some(function (o) { return o.value === v; })) return;
    e.value = v; e.classList.add('sug'); delete e.dataset.auto; feitos.push(CAMPO[k][1]);
  });
  if (r.confidencial) { c.conf.checked = true; feitos.push('confidencial'); }
  if (c.local && (c.local.value || c.obs.value || c.cpfCnpj.value)) $('details', form).open = true;
  feitos = feitos.concat(palpite(form));
  if (form.parecido) form.parecido();
  return feitos;
}
/* Aprende com o que a empresa já guardou: mesmo CNPJ ou interessado, mesmo setor e tipo de antes. */
function palpite(form) {
  var c = form.elements, n = numeros(c.cpfCnpj.value), i = semAcento(c.interessado.value).trim(), feitos = [];
  if (!n && !i) return feitos;
  var l = D.documentos.filter(function (d) { return n && d.cpfCnpj === n || i && semAcento(d.interessado) === i; });
  if (!l.length) return feitos;
  function comum(k) { var q = {}, m = ''; l.forEach(function (d) { if (d[k]) { q[d[k]] = (q[d[k]] || 0) + 1; if (!m || q[d[k]] > q[m]) m = d[k]; } }); return m; }
  [['interessado', 'interessado'], ['cpfCnpj', 'cpfCnpj'], ['setor', 'setorId'], ['tipo', 'tipoId']].forEach(function (p) {
    var e = c[p[0]], v = comum(p[1]); if (e.value || !v) return;
    if (p[0] === 'setor' && setor(v).nivel < 2) return;
    e.value = p[0] === 'cpfCnpj' ? mostraDoc(v) : v; e.classList.add('sug'); feitos.push(CAMPO[p[1]][1]);
  });
  return feitos;
}
function juntar(l) { l = l.filter(function (x, i) { return l.indexOf(x) === i; }); return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]; }
/* Enquanto a pessoa olha a ficha, o arquivo já sobe e o Google lê o texto. */
async function adiantar(x, form, setorId, est) {
  if (!/\.(pdf|jpe?g|png|webp|docx?|odt)$/i.test(x.nome)) return;
  est.hidden = false; est.innerHTML = '<span class="giro"></span><span>Lendo o documento para preencher. Pode ir adiantando.</span>';
  function diz(t) { if (est.isConnected) { est.innerHTML = ic(t[0]) + '<span>' + t[1] + '</span>'; } }
  try {
    x.subindo = enviarArquivo(x, setorId).then(function () { x.enviado = true; });
    await x.subindo;
    var r = await servidor('lerAntes', token, { id: x.id });
    if (!form.isConnected) return;
    var p = r ? preencher(form, r) : [];
    diz(p.length ? ['certo', 'Preenchi ' + juntar(p) + '. <b>Confira</b> antes de guardar.'] : ['lapis', 'Não achei dados para preencher. Complete a ficha.']);
  } catch (e) { console.info('Leitura não veio:', e.message); diz(['lapis', e.codigo === 'REDE' ? 'Sem internet para ler o documento. Complete a ficha e clique em Guardar: ele vai quando ela voltar.' : 'Não consegui ler. Complete a ficha.']); }
}
function telaFalarFicha(form) {
  var f = abrir(cab('Preencher falando') + '<div class="falar"><button class="micro" data-mic aria-label="Falar">' + ic('microfone') + '</button><p class="ouvido" data-t aria-live="polite">Diga tudo de uma vez</p></div><p class="sub">Exemplo: “Contrato número 7 da Imobiliária Horizonte, valor 3.200 reais, vence em 25 de janeiro, setor administrativo”.</p><form class="pedido"><input name="p" autocomplete="off" aria-label="Escreva os dados" placeholder="Ou escreva aqui"><button class="bt p" type="submit">Usar</button><p class="erro" role="alert"></p></form>', { fechou: Voz.parar });
  var t = $('[data-t]', f), mic = $('[data-mic]', f), er = $('.erro', f), g = $('form', f);
  function usar(frase) { var p = preencher(form, Voz.ficha(frase, ctxVoz()), true); if (!p.length) { er.textContent = 'Não achei dados nessa frase. Tente como no exemplo.'; return; } fechar(f); avisar('Preenchi ' + juntar(p) + '. Confira.'); }
  function escutar() { er.textContent = ''; mic.classList.add('on'); t.textContent = 'Pode falar…'; Voz.ouvir({ parcial: function (x) { t.textContent = x; }, erro: function (m) { er.textContent = m; t.textContent = 'Toque no microfone e fale'; }, acabou: function () { mic.classList.remove('on'); }, fim: function (x) { g.elements.p.value = x; t.textContent = x; usar(x); } }); }
  mic.onclick = function () { if (mic.classList.contains('on')) Voz.parar(); else escutar(); };
  g.onsubmit = function (e) { e.preventDefault(); er.textContent = ''; usar(g.elements.p.value); };
  if (Voz.tem) escutar(); else g.elements.p.focus();
}
function telaProtocolo(d) {
  var f = abrir('<div class="pilha feito"><p class="sub">Documento guardado com o protocolo</p><div class="carimbao">' + esc(d.protocolo) + '</div><p><b>' + esc(d.titulo) + '</b></p><button class="bt p t" data-a="fechar">Pronto</button><div class="par"><button class="bt" data-etq>' + ic('imprimir') + 'Etiqueta</button><button class="bt" data-outro>' + ic('scan') + 'Guardar outro</button></div></div>');
  $('[data-etq]', f).onclick = function () { imprimirEtiqueta(d); };
  $('[data-outro]', f).onclick = function () { fechar(f); telaGuardar(); };
}
function telaEditar(id) {
  var d = doc(id), f = abrir(cab('Editar ' + d.protocolo) + '<form>' + htmlFicha(d, false) + '<button class="bt p t" type="submit">Salvar</button></form>');
  f.classList.add('media'); ligarDitado(f); ligarParecido($('form', f), id);
  aoEnviar($('form', f), 'Salvando…', async function (c) {
    var n = await chamar('editarDocumento', Object.assign(lerFicha(c, d.origem), { id: id }));
    n.criadoPor = d.criadoPor; Object.assign(d, n);
    fecharTudo(); desenhar(); verDoc(id); avisar('Alterações salvas.');
  });
}

/* ---------- usuários ---------- */
var PERFIS = { admin: 'Administrador', auditor: 'Auditor', usuario: 'Usuário' }, NIVEL = { ver: 'Só vê', guardar: 'Vê e guarda', cuidar: 'Cuida do setor' };
function htmlUsuarios() {
  var l = D.usuarios.slice().sort(function (a, b) { return b.ativo - a.ativo || a.nome.localeCompare(b.nome, 'pt-BR'); }), lim = D.licenca.limiteUsuarios, at = l.filter(function (u) { return u.ativo; }).length;
  return titulo('Usuários', plural(at, 'ativo', 'ativos') + (lim ? ' de ' + lim + ' no plano' : ''), '<button class="bt p peq" data-a="usuarioForm" data-id="">' + ic('mais') + 'Novo usuário</button>') + (admin() && l.filter(function (u) { return u.ativo && u.perfil === 'admin'; }).length < 2 ? '<section class="aviso espera">' + ic('escudo') + '<span><b>Só há um administrador</b><br>Crie outro de reserva. Se você esquecer a senha ou sair, a empresa não fica parada.</span><button class="bt p peq" data-a="novoAdmin">Criar administrador</button></section>' : '') + '<section class="bloco">' + l.map(function (u) {
    var ac = Object.keys(u.acessos).map(function (k) { return setor(k).sigla || setor(k).nome; }).join(', ');
    var dif = u.perfil === 'usuario' ? PRIV.filter(function (p) { return u.pode[p[0]] !== p[3]; }).length : 0;
    return '<div class="item pessoa"><span class="bola"' + (u.ativo ? '' : ' style="opacity:.4"') + '>' + esc(u.nome.charAt(0).toUpperCase()) + '</span><span class="txt">' + esc(u.nome + (u.cargo ? ', ' + u.cargo : '')) + '<small>' + esc(u.usuario + ' · ' + (!u.ativo ? 'Acesso bloqueado' : u.perfil === 'usuario' ? ac || 'sem setor' : PERFIS[u.perfil]) + (dif ? ' · ' + plural(dif, 'privilégio mudado', 'privilégios mudados') : '') + (u.temDuas ? ' · duas etapas' : '')) + '</small></span><span class="acoes2"><button class="bt peq" data-a="usuarioForm" data-id="' + esc(u.id) + '">' + ic('lapis') + 'Editar</button>' + (u.id === D.eu.id ? '' : '<button class="bt peq" data-a="privilegios" data-id="' + esc(u.id) + '">' + ic('chave') + 'Privilégios</button>') + '</span></div>';
  }).join('') + (l.length ? '' : '<div class="vazio"><p>Aqui aparecem as pessoas que você pode cadastrar.</p></div>') + '</section><section class="bloco">' + item('convidar', '', ic('enviar'), 'Código da empresa: ' + D.empresa.codigo, 'Mandar o link de entrada para a equipe') + '</section>';
}
/* chave, nome, explicação, padrão (o mesmo do servidor), grupo */
var PRIV = [
  ['baixar', 'Baixar e imprimir', 'Em setor onde só vê, também depende da regra da tela Empresa', true, 0],
  ['editar', 'Editar e trocar o arquivo', 'Precisa de Vê e guarda, ou mais, no setor', true, 0],
  ['encaminhar', 'Encaminhar para outra pessoa', 'Precisa de Vê e guarda, ou mais, no setor', true, 0],
  ['link', 'Criar link para gente de fora', 'Precisa de Vê e guarda, ou mais, no setor', true, 0],
  ['apagar', 'Apagar e restaurar', 'Manda para a lixeira. Precisa cuidar do setor', true, 0],
  ['eliminar', 'Eliminar de vez', 'Tira da lixeira para sempre, depois do prazo de guarda. Precisa cuidar do setor', false, 1],
  ['historico', 'Ver o histórico da empresa', 'Mostra o que todos fizeram, com o nome dos documentos, até os confidenciais', false, 1],
  ['usuarios', 'Cadastrar e editar usuários', 'Só de quem tem os mesmos acessos ou menos. Não cria administrador nem muda privilégios', false, 1],
  ['setores', 'Criar e editar setores e tipos', 'Muda também o prazo de guarda dos documentos', false, 1]
];
function telaUsuario(id, modo) {
  var u = D.usuarios.find(function (x) { return x.id === id; }) || { id: '', nome: '', usuario: '', cargo: '', email: '', perfil: modo === 'admin' ? 'admin' : 'usuario', acessos: {}, pode: {}, ativo: true }, eu = id === D.eu.id, chefe = admin(), min = D.empresa.minSenha;
  var f = abrir(cab(modo === 'priv' ? 'Privilégios de ' + u.nome : id ? 'Editar usuário' : modo === 'admin' ? 'Novo administrador' : 'Novo usuário') + '<form autocomplete="off"><div class="grade">' + campo('Nome', 'name="nome" maxlength="60" required value="' + esc(u.nome) + '"') + campo('Cargo ou função', 'name="cargo" maxlength="60" placeholder="Opcional" value="' + esc(u.cargo) + '"') + '</div>' +
    campo('Usuário para entrar', 'name="usuario" autocapitalize="none" spellcheck="false" autocomplete="off" required value="' + esc(u.usuario) + '"', 'Pode ser um e-mail ou um nome curto, sem espaço nem acento. Não precisa ser Gmail.') + campo('E-mail para avisos', 'name="email" type="email" autocomplete="off" placeholder="Opcional" value="' + esc(u.email) + '"', 'Recebe um resumo por dia com prazos e pedidos, só quando houver.') +
    (eu ? '' : campo(id ? 'Nova senha provisória' : 'Senha provisória', 'name="senha" autocomplete="off" autocapitalize="none" spellcheck="false" minlength="' + min + '"' + (id ? '' : ' required'), (id ? 'Deixe em branco para manter a atual.' : 'O app pede uma senha nova no primeiro acesso.') + ' Pelo menos ' + min + ' caracteres.')) +
    (eu ? '' : (chefe ? '<fieldset data-perfil><legend>Perfil</legend><div class="escolha">' + [['usuario', 'Usuário', 'Vê só os setores que você escolher'], ['auditor', 'Auditor', 'Vê tudo e o histórico, sem mudar nada. Bom para controle interno'], ['admin', 'Administrador', 'Vê tudo e cuida de usuários, setores e regras']].map(function (p) { return '<label><input type="radio" name="perfil" value="' + p[0] + '"' + (u.perfil === p[0] ? ' checked' : '') + '><span><b>' + p[1] + '</b><small>' + p[2] + '</small></span></label>'; }).join('') + '</div></fieldset>' : '') +
      '<fieldset data-ac><legend>Acesso em cada setor</legend><div class="acessos">' + D.setores.map(function (s) { return '<label><span>' + etqSetor(s.id) + '</span><select data-s="' + esc(s.id) + '" aria-label="Acesso em ' + esc(s.nome) + '">' + opcoes([['', 'Não vê'], ['ver', 'Só vê'], ['guardar', 'Vê e guarda'], ['cuidar', 'Cuida: também apaga e vê os confidenciais']].slice(0, s.nivel + 1), u.acessos[s.id] || '') + '</select></label>'; }).join('') + '</div></fieldset>') +
    (chefe ? '<fieldset data-priv><legend>Privilégios</legend><p class="aviso az" data-nota hidden></p>' + ['Nos setores dele', 'Da empresa toda'].map(function (g, i) { return '<h4>' + g + '</h4><div class="privs">' + PRIV.filter(function (p) { return p[4] === i; }).map(function (p) { return '<label class="marcar"><input type="checkbox" data-p="' + p[0] + '"' + ((id && u.perfil === 'usuario' ? u.pode[p[0]] : p[3]) ? ' checked' : '') + '><span>' + p[1] + '<small>' + p[2] + '</small></span></label>'; }).join('') + '</div>'; }).join('') +'</fieldset>' : '') +
    (id && !eu ? '<label class="marcar"><input type="checkbox" name="ativo"' + (u.ativo ? ' checked' : '') + '><span>Acesso liberado<small>Desmarque quando a pessoa sair da empresa. Ela é desconectada na hora</small></span></label>' + (u.temDuas ? '<label class="marcar"><input type="checkbox" name="zerar"><span>Desligar as duas etapas<small>Quando a pessoa perdeu o celular</small></span></label>' : '') : '') +
    '<p class="erro" role="alert"></p><button class="bt p t" type="submit">Salvar</button></form>');
  f.classList.add('media');
  var form = $('form', f), ac = $('[data-ac]', f);
  var pv = $('[data-priv]', f), qual = function () { return eu ? D.eu.perfil : chefe ? form.elements.perfil.value : 'usuario'; };
  /* Administrador e auditor têm acesso fixo: as opções aparecem marcadas e travadas, com o motivo. */
  var antes = null;
  function mostra() {
    var q = qual(), livre = q === 'usuario', cx = pv ? Array.from(pv.querySelectorAll('[data-p]')) : [];
    if (ac) ac.style.display = livre ? '' : 'none';
    if (!pv) return;
    if (livre && antes) { cx.forEach(function (e) { e.checked = antes[e.dataset.p]; }); antes = null; }
    if (!livre) {
      if (!antes) { antes = {}; cx.forEach(function (e) { antes[e.dataset.p] = e.checked; }); }
      cx.forEach(function (e) { e.checked = q === 'admin' || e.dataset.p === 'baixar' || e.dataset.p === 'historico'; });
    }
    cx.forEach(function (e) { e.disabled = !livre; });
    var n = $('[data-nota]', pv); n.hidden = livre;
    n.innerHTML = ic('chave') + '<span>' + (eu ? 'Este é o seu cadastro. Você é administrador e já pode tudo. Para mudar os privilégios de outra pessoa, volte à lista e abra o cadastro dela.' : q === 'admin' ? 'O administrador já pode tudo. Para escolher o que esta pessoa pode fazer, mude o perfil para Usuário.' : 'O auditor vê tudo e não muda nada. Para escolher o que esta pessoa pode fazer, mude o perfil para Usuário.') + '</span>';
  }
  form.addEventListener('change', mostra); mostra();
  /* Só os acessos: os dados do cadastro ficam escondidos, sem mudar. */
  if (modo === 'priv') Array.from(form.children).forEach(function (e) { if (e.matches('.grade, .campo')) e.style.display = 'none'; });
  aoEnviar(form, 'Salvando…', async function (c) {
    var a = {}; form.querySelectorAll('[data-s]').forEach(function (s) { if (s.value) a[s.dataset.s] = s.value; });
    var n = await comCerteza(function (x) { return chamar('salvarUsuario', x); }, { id: u.id, nome: c.nome.value, cargo: c.cargo.value, email: c.email.value, usuario: c.usuario.value, senha: c.senha ? c.senha.value : '', perfil: qual(), acessos: a, pode: pv ? Array.from(form.querySelectorAll('[data-p]')).reduce(function (o, e) { o[e.dataset.p] = e.checked; return o; }, {}) : undefined, ativo: c.ativo ? c.ativo.checked : true, zerarDuas: !!(c.zerar && c.zerar.checked) });
    if (id) Object.assign(u, n); else D.usuarios.push(n);
    if (eu) { D.eu.nome = n.nome; D.eu.usuario = n.usuario; D.eu.cargo = n.cargo; }
    var senha = c.senha ? c.senha.value : '';
    fechar(f); desenhar(); avisar('Usuário salvo.');
    if (senha) telaConvite(n, senha);
  });
}
function telaConvite(u, senha) {
  var m = (u ? 'Olá, ' + u.nome.split(' ')[0] + '! Seu acesso ao ' + D.empresa.sistema + ' (' + D.empresa.nome + ')' : 'Olá! Os documentos da ' + D.empresa.nome) + (u ? ' está pronto.' : ' agora ficam no ' + D.empresa.sistema + '.') + '\n\nAbra: ' + linkApp() + '#e=' + D.empresa.codigo + '\nCódigo da empresa: ' + D.empresa.codigo + (u ? '\nUsuário: ' + u.usuario + '\nSenha provisória: ' + senha + '\n\nO app vai pedir para você criar a sua senha.' : '\n\nEntre com o usuário e a senha que você recebeu.');
  var f = abrir(cab(u ? 'Enviar o acesso' : 'Convidar a equipe') + '<div class="pilha"><p class="sub">' + (u ? 'Mande agora: por segurança, a senha provisória não aparece de novo.' : 'O link já abre com o código preenchido.') + '</p><p class="caixa">' + esc(m) + '</p><a class="bt p t" target="_blank" rel="noopener" href="' + esc('https://wa.me/?text=' + encodeURIComponent(m)) + '">Enviar pelo WhatsApp</a><button class="bt t" data-cp>Copiar</button></div>');
  $('[data-cp]', f).onclick = function () { copiar(m); };
}

/* ---------- setores e tipos ---------- */
function textoGuarda(t) { return t.destino === 'permanente' ? 'Guarda permanente' : t.guardaAnos ? 'Guardar por ' + plural(t.guardaAnos, 'ano', 'anos') + (t.destino === 'eliminar' ? ', depois eliminar' : '') : 'Prazo de guarda não definido'; }
function htmlEstrutura() {
  function bt(a, t) { return '<button class="bt peq" data-a="' + a + '" data-id="">' + ic('mais') + t + '</button>'; }
  function qtd(k, id) { return ativos().filter(function (d) { return d[k] === id; }).length; }
  return titulo('Setores e tipos', 'Setor diz de quem é o documento. Tipo diz o que ele é e por quanto tempo guardar.') + '<div class="colunas meio"><div>' + bloco('Setores', setoresTodos().map(function (s) { return item('setorForm', s.id, '<span class="bola" style="--c:' + esc(s.cor) + '">' + esc((s.sigla || s.nome).slice(0, 4)) + '</span>', s.nome, plural(qtd('setorId', s.id), 'documento', 'documentos')); }).join(''), bt('setorForm', 'Setor')) + '</div><div>' +
    bloco('Tipos de documento', D.tiposDoc.map(function (t) { return item('tipoForm', t.id, ic('etiqueta'), t.nome, (t.classe ? t.classe + ' · ' : '') + textoGuarda(t)); }).join(''), bt('tipoForm', 'Tipo')) + '</div></div>';
}
async function excluir(f, acao, id, t, s, depois) {
  if (!await confirmar(t, s, 'Excluir', true)) return;
  tampa('Excluindo…');
  try { await chamar(acao, { id: id }); depois(); fechar(f); desenhar(); avisar('Excluído.'); } catch (e) { falhou(e); }
  tampa();
}
function telaSetor(id) {
  var s = setoresTodos().find(function (x) { return x.id === id; }) || { id: '', nome: '', sigla: '', cor: D.cores[setoresTodos().length % D.cores.length] };
  var f = abrir(cab(id ? 'Editar setor' : 'Novo setor') + '<form>' + campo('Nome', 'name="nome" maxlength="60" required value="' + esc(s.nome) + '"') + campo('Sigla', 'name="sigla" maxlength="6" autocapitalize="characters" placeholder="Ex.: RH" value="' + esc(s.sigla) + '"') +
    '<fieldset><legend>Cor</legend><div class="quebra">' + D.cores.map(function (c, i) { return '<label class="chip" style="--c:' + c + '"><input type="radio" name="cor" value="' + c + '" aria-label="Cor ' + (i + 1) + '"' + (c === s.cor ? ' checked' : '') + '><i style="width:22px;height:22px"></i></label>'; }).join('') + '</div></fieldset><p class="erro" role="alert"></p><button class="bt p t" type="submit">Salvar</button>' + (id ? '<button class="bt x t" type="button" data-ex>Excluir setor</button>' : '') + '</form>');
  aoEnviar($('form', f), 'Salvando…', async function (c) { var n = await chamar('salvarSetor', { id: s.id, nome: c.nome.value, sigla: c.sigla.value, cor: c.cor.value }); if (id) { Object.assign(s, n); Object.assign(setor(id), n); } else setoresTodos().push(n); fechar(f); desenhar(); avisar('Setor salvo.'); });
  if (id) $('[data-ex]', f).onclick = function () { excluir(f, 'excluirSetor', id, 'Excluir ' + s.nome + '?', 'Só é possível se não houver documentos nele.', function () { D.setores = D.setores.filter(function (x) { return x.id !== id; }); if (D.todosSetores) D.todosSetores = D.todosSetores.filter(function (x) { return x.id !== id; }); D.usuarios.forEach(function (u) { delete u.acessos[id]; }); }); };
}
function telaTipo(id) {
  var t = D.tiposDoc.find(function (x) { return x.id === id; }) || { id: '', nome: '', classe: '', guardaAnos: 0, destino: '' };
  var f = abrir(cab(id ? 'Editar tipo' : 'Novo tipo de documento') + '<form>' + campo('Nome', 'name="nome" maxlength="60" required value="' + esc(t.nome) + '"') + campo('Código de classificação', 'name="classe" maxlength="30" placeholder="Opcional" value="' + esc(t.classe) + '"', 'Para quem usa plano de classificação, como os órgãos públicos.') +
    '<label class="campo"><span>Depois do prazo</span><select name="destino">' + opcoes([['', 'Ainda não definido'], ['eliminar', 'Pode ser eliminado'], ['permanente', 'Guardar para sempre']], t.destino) + '</select></label><div data-anos>' + campo('Guardar por quantos anos', 'name="anos" type="number" inputmode="numeric" min="0" max="100" value="' + t.guardaAnos + '"', '0 é sem prazo. Conta da data do documento. Confirme o prazo certo com o contador, o jurídico ou a tabela de temporalidade do órgão.') + '</div><p class="erro" role="alert"></p><button class="bt p t" type="submit">Salvar</button>' + (id ? '<button class="bt x t" type="button" data-ex>Excluir tipo</button>' : '') + '</form>');
  var c0 = $('form', f).elements; function mostra() { $('[data-anos]', f).hidden = c0.destino.value === 'permanente'; } c0.destino.onchange = mostra; mostra();
  aoEnviar($('form', f), 'Salvando…', async function (c) { var n = await chamar('salvarTipo', { id: t.id, nome: c.nome.value, classe: c.classe.value, guardaAnos: c.anos.value, destino: c.destino.value }); if (id) Object.assign(t, n); else D.tiposDoc.push(n); fechar(f); desenhar(); avisar('Tipo salvo.'); });
  if (id) $('[data-ex]', f).onclick = function () { excluir(f, 'excluirTipo', id, 'Excluir ' + t.nome + '?', 'Só é possível se nenhum documento usar este tipo.', function () { D.tiposDoc = D.tiposDoc.filter(function (x) { return x.id !== id; }); }); };
}

/* ---------- empresa ---------- */
var logoNovo = null, CORES_CASA = ['#2a62c4', '#0f766e', '#17663f', '#b3261e', '#c2410c', '#7e22ce', '#be185d', '#334155'];
function htmlEmpresa() {
  var e = D.empresa, propria = e.cor && CORES_CASA.indexOf(e.cor) < 0; logoNovo = null;
  function m(k, t, s) { return '<label class="marcar"><input type="checkbox" name="' + k + '"' + (e[k] === 'sim' ? ' checked' : '') + '><span>' + t + '<small>' + s + '</small></span></label>'; }
  return titulo('Empresa') + '<div class="codigo"><small>Código da empresa</small><b>' + esc(e.codigo) + '</b><button class="bt peq" data-a="convidar">Enviar à equipe</button></div><form class="cx"><h2>Aparência</h2><p class="sub">Toda a equipe vê assim, já na tela de entrada.</p>' +
    '<div class="logo"><label class="bt peq opcaoarq">' + ic('foto') + 'Escolher logomarca ou brasão<input type="file" accept="image/png,image/jpeg" data-lg></label><button type="button" class="bt peq x" data-semlogo' + (e.logo ? '' : ' hidden') + '>Tirar</button></div>' +
    '<fieldset><legend>Cor</legend><div class="cores">' + CORES_CASA.map(function (c, i) { return '<label style="--c:' + c + '"><input type="radio" name="paleta" value="' + c + '" aria-label="Cor ' + (i + 1) + '"' + ((e.cor || CORES_CASA[0]) === c ? ' checked' : '') + '>' + ic('certo') + '</label>'; }).join('') + '<span class="sub">ou outra:</span><input type="color" name="livre" aria-label="Escolher outra cor" value="' + esc(e.cor || CORES_CASA[0]) + '"></div><small class="sub" data-dcor>' + (propria ? 'Usando a cor escolhida por vocês.' : '') + '</small></fieldset>' +
    '<fieldset><legend>Imagem de fundo da tela de entrada</legend><div class="logo"><label class="bt peq opcaoarq">' + ic('foto') + 'Trocar a imagem<input type="file" accept="image/png,image/jpeg,image/webp" data-fd></label><button type="button" class="bt peq x" data-semfundo' + (e.fundo ? '' : ' hidden') + '>Voltar para a do app</button></div><label class="campo" data-forca' + (e.fundo ? '' : ' hidden') + '><span>Mais transparente ou mais forte</span><input type="range" name="forca" min="10" max="70" step="5" value="' + esc(e.forca || 35) + '"></label></fieldset>' +
    '<div class="grade">' + campo('Nome da empresa', 'name="nome" maxlength="60" required value="' + esc(e.nome) + '"') + campo('Nome do sistema', 'name="sistema" maxlength="30" placeholder="Lacrium" value="' + esc(e.sistema) + '"', 'Ex.: Arquivo Digital, Protocolo. Em branco, fica Lacrium.') + '</div>' + campo('Recado na tela de entrada', 'name="recado" maxlength="160" placeholder="Ex.: Dúvidas? Fale com a TI, ramal 12" value="' + esc(e.recado) + '"', 'Opcional. Não escreva senhas aqui: aparece antes de entrar.') +
    '<div><p class="sub" style="margin-bottom:6px">Vai ficar assim:</p><div class="amostra arte" data-amostra></div></div>' +
    '<h2>Dados</h2><div class="grade">' + campo('Razão social ou nome completo', 'name="razao" maxlength="120" value="' + esc(e.razao) + '"') + campo('CNPJ', 'name="cnpj" maxlength="18" value="' + esc(mostraDoc(e.cnpj)) + '"') + '</div><label class="campo"><span>Tipo de organização</span><select name="tipo">' + opcoes(ORGANIZACOES, e.tipo) + '</select></label>' +
    '<h2>Regras de segurança</h2><label class="campo"><span>Verificação em duas etapas</span><select name="duas">' + opcoes([['nao', 'Cada um decide'], ['admin', 'Obrigatória para administradores'], ['todos', 'Obrigatória para todos']], e.duas) + '</select></label><label class="campo"><span>Tamanho mínimo da senha</span><select name="minSenha">' + opcoes([['8', '8 caracteres'], ['10', '10 caracteres'], ['12', '12 caracteres'], ['14', '14 caracteres']], e.minSenha) + '</select><small>Vale para as próximas senhas.</small></label>' +
    '<fieldset>' + m('manter', 'Deixar manter conectado', 'Desligado, todos entram com senha a cada 12 horas') + m('links', 'Permitir links externos', 'Para mandar um documento a quem não tem usuário') + m('baixar', 'Mostrar o botão Baixar a quem só vê', 'Desligado, dificulta a cópia, mas não impede fotos da tela') + m('avisos', 'Mandar avisos por e-mail', 'Uma vez por dia, com prazos e pedidos, para quem tem e-mail no cadastro') + m('voz', 'Permitir comando de voz', 'O som é transformado em texto pelo serviço do navegador, como Google, Microsoft ou Apple') + '</fieldset><p class="erro" role="alert"></p><button class="bt p t" type="submit">Salvar</button></form>';
}
/* A cor mais presente do logotipo, sem contar branco, preto e cinza. */
function corDoLogo(c) {
  var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, g = {}, m = null;
  for (var i = 0; i < d.length; i += 16) {
    var a = Math.max(d[i], d[i + 1], d[i + 2]), b = Math.min(d[i], d[i + 1], d[i + 2]);
    if (d[i + 3] < 200 || a - b < 50) continue;
    var k = [d[i] >> 5, d[i + 1] >> 5, d[i + 2] >> 5].join(), x = g[k] = g[k] || { n: 0, s: [0, 0, 0] };
    x.n++; for (var j = 0; j < 3; j++) x.s[j] += d[i + j];
    if (!m || x.n > m.n) m = x;
  }
  return m && m.n > 15 ? hex(m.s.map(function (v) { return v / m.n; })) : '';
}
function ligarEmpresa() {
  var f = $('#corpo form'), e = D.empresa, c = f.elements, cor = e.cor, tira = $('[data-semlogo]', f), dica = $('[data-dcor]', f);
  function logo() { return logoNovo === null ? e.logo : logoNovo; }
  function mostrar() { $('[data-amostra]', f).innerHTML = marca({ nome: c.nome.value || 'Nome da empresa', logo: logo(), sistema: c.sistema.value.trim() || 'Lacrium' }) + '<i>Entrar</i>'; tira.hidden = !logo(); }
  function usar(nova, texto) { cor = nova; dica.textContent = texto || ''; Array.from(c.paleta).forEach(function (r) { r.checked = r.value === nova; }); c.livre.value = nova; pintar(nova); mostrar(); }
  /* undefined: não mexeu; vazio: volta para a do app */
  var fundo, atual = '', caixa = $('[data-amostra]', f);
  function verFundo() { var tem = fundo === undefined ? e.fundo : fundo; porFundo(caixa, fundo === undefined ? atual : fundo, c.forca.value); $('[data-semfundo]', f).hidden = !tem; $('[data-forca]', f).hidden = !tem; }
  verFundo(); lerFundo(e.codigo, e.fundo).then(function (i) { atual = i; if (f.isConnected && fundo === undefined) verFundo(); });
  c.forca.addEventListener('input', verFundo);
  $('[data-semfundo]', f).onclick = function () { fundo = ''; verFundo(); };
  $('[data-fd]', f).onchange = async function (ev) {
    var a = ev.target.files[0]; ev.target.value = ''; if (!a) return;
    try {
      var im = await createImageBitmap(a), t = 1400, q = .8, u;
      do {
        var k = Math.min(1, t / Math.max(im.width, im.height)), tl = document.createElement('canvas'), g = tl.getContext('2d');
        tl.width = Math.round(im.width * k); tl.height = Math.round(im.height * k); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, tl.width, tl.height);
        u = tl.toDataURL('image/webp', q);                                    // guarda a transparência do PNG
        if (u.indexOf('data:image/webp') !== 0) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--papel').trim() || '#ffffff'; g.fillRect(0, 0, tl.width, tl.height); u = tl.toDataURL('image/jpeg', q); }
        if (q > .5) q -= .1; else t = Math.round(t * .85);
      } while (u.length > 134000 && t > 300);
      if (u.length > 134000) throw new Error('grande');
      fundo = u; verFundo(); avisar('Veja na amostra e clique em Salvar.');
    } catch (x) { console.warn(x); avisar('Não consegui abrir esta imagem. Use PNG ou JPG.', true); }
  };
  mostrar();
  f.addEventListener('input', function (ev) { if (ev.target.name === 'livre') usar(ev.target.value.toLowerCase(), 'Usando a cor escolhida por vocês.'); else if (ev.target.name === 'paleta') usar(ev.target.value); else mostrar(); });
  $('[data-lg]', f).onchange = async function (ev) {
    var a = ev.target.files[0]; if (!a) return;
    try {
      var im = await createImageBitmap(a), t = 320, u, tela;
      do {
        var k = Math.min(1, t / Math.max(im.width, im.height)); tela = document.createElement('canvas');
        tela.width = Math.max(1, Math.round(im.width * k)); tela.height = Math.max(1, Math.round(im.height * k));
        var g = tela.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, tela.width, tela.height);
        u = tela.toDataURL('image/png'); t = Math.round(t * .8);
      } while (u.length > 44000 && t > 150);
      var achada = corDoLogo(tela);
      if (u.length > 44000) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, tela.width, tela.height); u = tela.toDataURL('image/jpeg', .85); }
      logoNovo = u;
      if (achada && !e.cor) usar(achada, 'Peguei esta cor do logotipo. Troque se quiser.'); else mostrar();
    } catch (x) { console.warn(x); avisar('Não consegui abrir esta imagem. Use PNG ou JPG.', true); }
    ev.target.value = '';
  };
  tira.onclick = function () { logoNovo = ''; mostrar(); };
  aoEnviar(f, 'Salvando…', async function () {
    var n = await chamar('salvarEmpresa', { nome: c.nome.value, cnpj: c.cnpj.value, razao: c.razao.value, tipo: c.tipo.value, logo: logo(), cor: cor, fundo: fundo, forca: c.forca.value, sistema: c.sistema.value, recado: c.recado.value, duas: c.duas.value, minSenha: c.minSenha.value, manter: c.manter.checked, links: c.links.checked, baixar: c.baixar.checked, voz: c.voz.checked, avisos: c.avisos.checked });
    D.empresa = n; vestirEmpresa(); desenhar(); avisar('Dados salvos.');
    if (n.duas !== 'nao' && !D.eu.temDuas) telaDuas();
  });
}

/* ---------- histórico ---------- */
var hist = { itens: [], antes: 0, busca: '' };
function htmlHistorico() { return titulo('Histórico', 'Quem entrou, abriu, baixou, mudou e eliminou', '<button class="bt peq" data-a="exportarHist">' + ic('baixar') + 'Tudo em planilha</button>') + '<label class="busca solta">' + ic('busca') + '<input id="bh" type="search" placeholder="Filtrar por pessoa, ação ou protocolo" aria-label="Filtrar histórico"></label><div data-h class="abrindo"><span class="giro"></span></div>'; }
function linhaHist(h) { return '<div class="item"><span class="txt"><b>' + esc(h.usuario) + '</b> ' + esc(/^.[A-Z]/.test(h.acao) ? h.acao : h.acao.charAt(0).toLowerCase() + h.acao.slice(1)) + (h.detalhe ? ': ' + esc(h.detalhe) : '') + '<small>' + quando(h.quando) + (h.aparelho ? ' · ' + esc(h.aparelho) : '') + '</small></span></div>'; }
async function verHistorico() {
  hist = { itens: [], antes: 0, busca: '' };
  $('#bh').oninput = function (e) { hist.busca = semAcento(e.target.value); porHist(); };
  await maisHist();
}
function porHist() {
  var h = $('[data-h]'); if (!h) return;
  var l = hist.itens.filter(function (x) { return !hist.busca || semAcento([x.usuario, x.acao, x.detalhe, quando(x.quando)].join(' ')).indexOf(hist.busca) >= 0; });
  h.className = ''; h.innerHTML = (l.length ? '<section class="bloco">' + l.map(linhaHist).join('') + '</section>' : '<div class="vazio"><p>Nada com essa palavra nos ' + hist.itens.length + ' registros carregados.</p></div>') + (hist.antes ? '<button class="bt t" data-a="maisHist">Carregar mais antigos</button>' : '');
}
async function maisHist() {
  try { var r = await chamar('historico', { antes: hist.antes }); hist.itens = hist.itens.concat(r.itens); hist.antes = r.antes; porHist(); }
  catch (e) { var h = $('[data-h]'); if (h) h.innerHTML = '<p>' + esc(e.message) + '</p>'; }
}
async function exportarHist() {
  var l = [], antes = 0;
  tampa('Juntando o histórico…');
  try {
    do { var r = await chamar('historico', { antes: antes }); l = l.concat(r.itens); antes = r.antes; if ($('.tampa b')) $('.tampa b').textContent = 'Juntando o histórico… ' + l.length; } while (antes);
    baixarCsv('Lacrium - histórico', [['Quando', 'Pessoa', 'Ação', 'Detalhe', 'Aparelho']].concat(l.map(function (h) { return [quando(h.quando), h.usuario, h.acao, h.detalhe, h.aparelho]; })));
  } catch (e) { falhou(e); }
  tampa();
}

/* ---------- conta ---------- */
function htmlConta() {
  var lx = D.documentos.length - ativos().length;
  return titulo('Minha conta') + '<section class="bloco"><div class="item"><span class="bola">' + esc(D.eu.nome.charAt(0).toUpperCase()) + '</span><span class="txt"><b>' + esc(D.eu.nome) + '</b><small>' + esc(D.eu.usuario) + ' · ' + PERFIS[D.eu.perfil] + (D.eu.cargo ? ' · ' + esc(D.eu.cargo) : '') + '</small></span></div>' +
    (D.eu.perfil === 'usuario' ? '<div class="item"><span class="txt"><small>Seus setores</small>' + D.setores.map(function (s) { return etqSetor(s.id) + ' ' + ['', 'só vê', 'vê e guarda', 'cuida'][s.nivel]; }).join('<br>') + '</span></div>' : '') + '</section><h2 class="sec">Segurança</h2><section class="bloco">' +
    item('duas', '', ic('painel'), 'Verificação em duas etapas', D.eu.temDuas ? 'Ligada' : 'Desligada. Recomendo ligar') + item('pin', '', ic('cadeado'), 'PIN para abrir o app', D.eu.temPin ? 'Ligado' : 'Desligado') + item('senha', '', ic('chave'), 'Trocar minha senha') + item('aparelhos', '', ic('celular'), 'Aparelhos conectados') + '</section><h2 class="sec">App</h2><section class="bloco">' +
    (admin() ? item('licenca', '', ic('dinheiro'), 'Assinatura', nomeLicenca(D.licenca) + (D.licenca.situacao === 'ativa' && D.licenca.validade ? ' até ' + dataBr(D.licenca.validade) : '')) : '') + item('lixeira', '', ic('lixo'), 'Lixeira', plural(lx, 'documento', 'documentos')) + (Instalar.instalado() ? '' : item('instalar', '', ic('baixar'), 'Instalar no celular', 'Põe o ícone junto dos seus apps')) + item('letras', '', ic('lapis'), 'Letras maiores', Memoria.ler('letras') ? 'Ligado' : 'Desligado') + item('escura', '', ic('lua'), 'Tela escura', Memoria.ler('escura') ? 'Ligada' : 'Desligada') + (pc() ? item('atalhos', '', ic('menu'), 'Atalhos do teclado') : '') + item('ajuda', '', ic('ajuda'), 'Dúvidas, leis e como usar') + item('atualizar', '', ic('girar'), 'Atualizar a lista') + item('sair', '', ic('sair'), 'Sair deste aparelho') + '</section><div class="sub creditos"><p>Lacrium ' + esc(D.versao) + '</p>' + creditos() + botaoPainel() + '</div>';
}
function telaSenha() {
  var f = abrir(cab('Trocar minha senha') + '<form>' + CAMPOS_SENHA + '<button class="bt p t" type="submit">Salvar senha nova</button></form>');
  aoEnviar($('form', f), 'Salvando…', async function (c) { await trocar(c); fechar(f); avisar('Senha trocada. Seus outros aparelhos foram desconectados.'); });
}
function telaLicenca() {
  var l = D.licenca, c = l.contato;
  var f = abrir(cab('Assinatura') + '<div class="pilha"><h3>' + nomeLicenca(l) + '</h3>' + (LICENCA[l.situacao][1] ? '<p class="sub">' + LICENCA[l.situacao][1] + '</p>' : '') + '<dl>' + linhaDl('Válida até', l.validade ? dataBr(l.validade) : 'Sem vencimento') + linhaDl('Usuários', l.limiteUsuarios ? 'até ' + l.limiteUsuarios : 'sem limite') + '</dl></div>' +
    (l.validade ? '<form style="margin:20px 0 10px"><label class="campo"><span>' + (l.teste ? 'Quero assinar por' : 'Quero renovar por') + '</span><select name="interesse">' + opcoesMeses(12) + '</select></label><p class="erro" role="alert"></p><button class="bt p t" type="submit">Enviar pedido</button></form>' : '') +
    '<div class="pilha"><a class="bt t" target="_blank" rel="noopener" href="' + esc(linkZap(c.whatsapp, 'Olá! Sou ' + D.eu.nome + ', da ' + D.empresa.nome + ', e quero falar sobre a assinatura do Lacrium.')) + '">Falar com ' + esc(c.nome) + '</a><button class="bt t" data-c>Conferir agora</button></div>');
  if (l.validade) aoEnviar($('form', f), 'Enviando…', async function (e) { await chamar('assinar', { interesse: e.interesse.value }); fechar(f); avisar('Pedido enviado. ' + c.nome + ' vai falar com você.'); });
  var b = $('[data-c]', f);
  b.onclick = async function () { b.disabled = true; try { D.licenca = await chamar('conferirLicenca'); fechar(f); desenhar(); avisar(nomeLicenca(D.licenca) + (D.licenca.validade ? ' até ' + dataBr(D.licenca.validade) : '') + '.'); } catch (e) { b.disabled = false; falhou(e); } };
}
function telaLixeira() {
  var l = D.documentos.filter(function (d) { return d.apagadoEm; }).sort(function (a, b) { return b.apagadoEm.localeCompare(a.apagadoEm); });
  abrir(cab('Lixeira', true) + (l.length ? '<p class="sub" style="margin-bottom:16px">Nada é eliminado sozinho. Toque em um documento para restaurar' + (pode('eliminar') ? ' ou eliminar' : '') + '.</p><div class="lista">' + l.map(function (d) { return linhaDoc(d, 'daLixeira'); }).join('') + '</div>' : '<div class="vazio"><h2>Lixeira vazia</h2></div>'), { cheia: true });
  buscarMinis();
}
function telaDaLixeira(id) {
  var d = doc(id), g = guardaAte(d), presa = g === 'permanente' || g && g >= hoje();
  var f = abrir(cab(d.protocolo) + '<div class="pilha"><p><b>' + esc(d.titulo) + '</b></p><p class="sub">Foi para a lixeira em ' + quando(d.apagadoEm) + (g ? '. ' + (g === 'permanente' ? 'Guarda permanente' : 'Guardar até ' + dataBr(g)) : '') + '</p>' + (setor(d.setorId).nivel >= 3 && pode('apagar') ? '<button class="bt p t" data-r>Restaurar</button>' : '') + (pode('eliminar') && setor(d.setorId).nivel >= 3 ? presa ? '<p class="aviso">' + ic('relogio') + '<span>Não pode ser eliminado: ' + (g === 'permanente' ? 'o tipo é de guarda permanente.' : 'o prazo de guarda ainda não acabou.') + '</span></p>' : '<form>' + '<div class="aviso"><span><b>Antes de eliminar</b><br>' + (D.empresa.tipo === 'publico' ? 'Documento público só pode ser eliminado com autorização, depois da avaliação da comissão, do edital e do prazo. Destruir documento público sem isso pode ser crime.' : 'Confira se já passou o prazo de guarda e se não há processo, fiscalização ou pedido em aberto.') + ' <button type="button" class="link" data-leis>O que a lei diz</button></span></div>' + campo('Motivo da eliminação', 'name="motivo" maxlength="200" required placeholder="Ex.: prazo de guarda cumprido"', 'Fica no histórico. O arquivo ainda costuma passar 30 dias na lixeira do Google Drive.') + (D.empresa.tipo === 'publico' ? campo('Autorização (edital ou termo)', 'name="autorizacao" maxlength="100" required placeholder="Ex.: Edital 02/2026"') : '') + '<label class="marcar"><input type="checkbox" name="ciente" required><span>Conferi e assumo esta decisão pela empresa</span></label>' + '<p class="erro" role="alert"></p><button class="bt px t" type="submit">Eliminar de vez</button></form>' : '') + '</div>');
  async function depois(msg) { fecharTudo(); desenhar(); telaLixeira(); avisar(msg); }
  var r = $('[data-r]', f);
  if (r) r.onclick = async function () { tampa('Restaurando…'); try { await chamar('restaurarDocumento', { id: id }); d.apagadoEm = ''; depois('Documento restaurado.'); } catch (e) { falhou(e); } tampa(); };
  var le = $('[data-leis]', f); if (le) le.onclick = function () { fecharTudo(); procuraDuvida = ''; TOQUES.aba('duvidas'); };
  if ($('form', f)) aoEnviar($('form', f), 'Eliminando…', async function (c) { await chamar('eliminarDocumento', { id: id, motivo: c.motivo.value, autorizacao: c.autorizacao ? c.autorizacao.value : '' }); D.documentos = D.documentos.filter(function (x) { return x.id !== id; }); depois('Documento eliminado.'); });
}
function telaAjuda() { TOQUES.aba('duvidas'); }
var procuraDuvida = '';
function htmlDuvidas() {
  var t = semAcento(procuraDuvida).trim().split(/\s+/).filter(Boolean), pub = D.empresa.tipo === 'publico';
  var g = Duvidas.grupos(D.maxMB).map(function (x) { return { t: x.t, i: x.i.filter(function (q) { var s = semAcento(q.p + ' ' + q.r + ' ' + x.t); return t.every(function (w) { return s.indexOf(w) >= 0; }); }) }; }).filter(function (x) { return x.i.length; });
  if (pub) g.sort(function (a, b) { return (b.t === 'Órgãos públicos') - (a.t === 'Órgãos públicos'); });
  return (g.length ? g.map(function (x) { return '<h2 class="sec">' + x.t + '</h2><div class="pilha">' + x.i.map(function (q) { return '<details' + (t.length && g.length < 3 && x.i.length < 3 ? ' open' : '') + '><summary>' + esc(q.p) + '</summary><p>' + esc(q.r) + '</p>' + (q.f && q.f.length ? '<p class="fontes">Fonte: ' + q.f.map(function (k) { return '<a class="link" target="_blank" rel="noopener" href="' + Duvidas.LEIS[k][1] + '">' + Duvidas.LEIS[k][0] + '</a>'; }).join(', ') + '</p>' : '') + '</details>'; }).join('') + '</div>'; }).join('') : '<div class="vazio"><p>Não achei essa dúvida. Fale com o administrador da sua empresa.</p></div>');
}
function telaDuvidas() {
  return titulo('Dúvidas e leis', 'O que saber antes de apagar, enviar ou jogar o papel fora') + '<p class="aviso">' + ic('ajuda') + '<span>Isto é informação geral, não é parecer jurídico. As leis mudam: textos conferidos em ' + Duvidas.CONFERIDO + '. Na dúvida, pergunte ao contador ou ao jurídico.</span></p><label class="busca solta">' + ic('busca') + '<input id="bd" type="search" placeholder="Ex.: jogar fora, nota fiscal, LGPD" aria-label="Procurar uma dúvida" value="' + esc(procuraDuvida) + '"></label><div data-duv>' + htmlDuvidas() + '</div>';
}

/* ---------- link externo: quem recebe vê só este documento ---------- */
async function telaPublica(link) {
  moldura('<div class="carrega"><span class="giro"></span></div>');
  var de = 0, partes = [], r, p;
  try { do { p = await servidor('verLink', '', { link: link, de: de }); if (!r) r = p; partes.push(deBase64(p.base64, p.mime)); de = p.proxima; } while (de < p.total); }
  catch (e) { return moldura('<h2>Não abriu</h2><p>' + esc(e.message) + '</p>'); }
  var b = new Blob(partes, { type: r.mime }), url = URL.createObjectURL(b);
  vestir(r.casa);
  moldura('<p class="sub">Enviado por ' + esc(r.empresa) + ', disponível até ' + quando(r.expira) + '</p><h2>' + esc(r.titulo) + '</h2><button class="bt p t" data-b>' + ic('baixar') + 'Baixar</button><div class="ver"></div>', true);
  $('[data-b]', app).onclick = function () { baixarBlob(b, r.nome); };
  $('.instalar', app).remove(); mostrarArquivo($('.ver', app), b, r.titulo, url);
}

/* ---------- toques ---------- */
function abrirPainel() { clearInterval(vigia); fecharTudo(); Painel.abrir(function (motivo) {
  window.MODO = 'app';
  if (motivo) { Memoria.gravar('painel', ''); avisar(motivo, true); }
  if (D) desenhar(); else comecar();
}); }
var TOQUES = {
  google: irAoGoogle, registrar: function () { telaRegistrar(); }, voltarEntrada: function () { telaEntrar(); }, verConta: function () { verConta(); }, outroPedido: telaPedido,
  outraConta: function () { clearInterval(vigia); Memoria.gravar('conta', ''); Memoria.gravar('painel', ''); telaEntrar(); }, painel: abrirPainel, instalar: Instalar.abrir, convidar: function () { telaConvite(); },
  fechar: tentarFechar, guardar: function () { telaGuardar(); }, ver: verDoc, editar: telaEditar, usuarioForm: telaUsuario, privilegios: function (id) { telaUsuario(id, 'priv'); }, novoAdmin: function () { telaUsuario('', 'admin'); }, setorForm: telaSetor, tipoForm: telaTipo, exportar: exportar, exportarHist: exportarHist,
  listaElim: listaElim,
  maisHist: function () { maisHist(); }, pin: telaDefinirPin, duas: telaDuas, aparelhos: telaAparelhos, licenca: telaLicenca, senha: telaSenha, lixeira: telaLixeira, daLixeira: telaDaLixeira, ajuda: telaAjuda, responder: telaResponder,
  filaAbrir: function (id) { var l = Fila.l.find(function (x) { return x.id === id; }); if (l) telaFicha(l.itens, l.scan, { rascunho: l }); },
  filaTirar: async function (id) { var l = Fila.l.find(function (x) { return x.id === id; }); if (!l || !await confirmar('Descartar este documento?', 'O que você digitou e o arquivo que estava esperando saem deste computador.', 'Descartar', true)) return; tirarFila(l); mostrarFila(); },
  aba: function (id) { if (aba === 'empresa') pintar(D.empresa.cor); aba = id; if (id !== 'docs') { filtro.texto = ''; achados = { texto: '', r: {}, procurando: false }; } desenhar(); scrollTo(0, 0); },
  soSetor: function (id) { filtro = semFiltro(); filtro.setor = id; aba = 'docs'; desenhar(); scrollTo(0, 0); },
  ordenar: function (id) { if (filtro.ordem === id) filtro.inv = !filtro.inv; else { filtro.ordem = id; filtro.inv = false; } corpo(); },
  tirarMes: function () { filtro.mes = ''; corpo(); }, voz: function () { telaVoz(); }, atalhos: telaAtalhos, irBusca: function () { $('#busca').focus(); scrollTo(0, 0); },
  pastaScanner: pastaScanner, pastaUm: function (i) { daPasta([pastaScan.novos[i]]); }, pastaTodos: function () { daPasta(pastaScan.novos.slice(0, 30)); }, pastaIgnorar: function (i) { marcarVisto(pastaScan.novos[i].chave); mostrarPasta(); },
  pastaDesligar: async function () { pastaScan = { h: null, estado: '', novos: [], hora: 0 }; try { await guardaLocal('readwrite', function (s) { return s.delete('scanner'); }); } catch (e) { console.info('Pasta já esquecida'); } desenhar(); },
  escura: function () { Memoria.gravar('escura', Memoria.ler('escura') ? '' : '1'); letras(); desenhar(); },
  letras: function () { Memoria.gravar('letras', Memoria.ler('letras') ? '' : '1'); letras(); desenhar(); }, entendi: function () { Memoria.gravar('visto_' + D.eu.id, '1'); corpo(); },
  so: function (id) { filtro.so = filtro.so === id ? '' : id; limite = 60; manterFila(corpo); },
  maisDocs: function () { limite += 60; corpo(); },
  limpar: function () { filtro = semFiltro(); procurarDentro(); desenhar(); },
  cancelarTarefa: async function (id) {
    if (!await confirmar('Cancelar o pedido?', 'A pessoa deixa de ver este pedido.', 'Cancelar pedido', true)) return;
    try { await chamar('cancelarTarefa', { id: id }); D.tarefas = D.tarefas.filter(function (t) { return t.id !== id; }); desenhar(); avisar('Pedido cancelado.'); } catch (e) { falhou(e); }
  },
  apagar: async function (id) {
    var d = doc(id);
    if (!await confirmar('Mandar para a lixeira?', d.protocolo + ' ' + d.titulo + '. Dá para restaurar depois.', 'Mandar para a lixeira', true)) return;
    tampa('Apagando…');
    try { await chamar('apagarDocumento', { id: id }); d.apagadoEm = new Date().toISOString(); fecharTudo(); desenhar(); avisar('Documento na lixeira.'); } catch (e) { falhou(e); }
    tampa();
  },
  atualizar: async function () { tampa('Atualizando…'); try { await carregar(); avisar('Lista atualizada.'); } catch (e) { falhou(e); } tampa(); },
  sair: async function () {
    if (!await confirmar('Sair deste aparelho?', (minhaFila().length ? 'Há ' + plural(minhaFila().length, 'documento que ainda não foi guardado', 'documentos que ainda não foram guardados') + '. Fica neste computador e continua quando você entrar de novo. ' : '') + 'Você vai precisar do usuário e da senha para entrar.', 'Sair')) return;
    tampa('Saindo…');
    try { await chamar('sair'); } catch (e) { console.info('Sessão encerrada só no aparelho'); }
    esquecer(); Memoria.gravar('painel', ''); tampa(); telaEntrar();
  }
};
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-a]');
  if (window.MODO !== 'painel' && b && TOQUES[b.dataset.a]) TOQUES[b.dataset.a](b.dataset.id);
});
document.addEventListener('change', function (e) {
  var k = e.target.dataset && e.target.dataset.f;
  if (k) { filtro[k] = e.target.value; if (k === 'ordem') filtro.inv = false; if (k === 'ano') filtro.mes = ''; limite = 60; manterFila(corpo); }
  var q = e.target.dataset && e.target.dataset.k;
  if (q && e.target.closest('#corpo')) { var l = Array.from(e.target.files || []); e.target.value = ''; destino = null; if (!D.licenca.pode) return telaGuardar(); receber(l, q); }
});

/* Saiu do app por mais de 5 minutos: pede o PIN ao voltar. */
var saiuEm = 0;
document.addEventListener('visibilitychange', function () {
  if (document.hidden) { saiuEm = Date.now(); return; }
  if (D && D.eu.temPin && saiuEm && Date.now() - saiuEm > 3e5) telaPin(); else lerPendentes();
});

/* ---------- começo ---------- */
async function comecar() {
  letras();
  var q = new URLSearchParams(location.search), h = location.hash, e = h.match(/^#e=([A-Za-z0-9]{4,12})$/), l = h.match(/^#l=([\w.-]{50,120})$/), d = h.match(/^#d=([\w-]{20,50})$/);
  try {
    if (!window.LACRIUM || !window.LACRIUM.SERVIDOR && !window.LACRIUM.DEMO) return moldura('<h2>Falta publicar o servidor</h2><p>Dê dois cliques em <b>PUBLICAR</b>, na pasta do projeto, para ligar este site ao servidor.</p>');
    if (l) { history.replaceState(null, '', linkApp()); return await telaPublica(l[1]); }
    if (q.get('state') && (q.get('code') || q.get('error'))) { try { INFO = await servidor('estado', ''); return await voltaDoGoogle(q); } catch (x) { return telaRegistrar(x.message); } }
    if (e) { if (Memoria.ler('empresa') !== e[1].toUpperCase()) guardarFachada(null); Memoria.gravar('empresa', e[1].toUpperCase()); }
    if (d) abrirDepois = d[1];
    if (e || d) history.replaceState(null, '', linkApp());
    token = Memoria.ler('token');
    if (token) {
      try { return await carregar(true); }
      catch (x) { if (['TROCAR_SENHA', 'PIN', 'LIGAR_DUAS'].indexOf(x.codigo) >= 0) return; if (x.codigo === 'GOOGLE') return telaRegistrar(x.message); if (x.codigo !== 'SESSAO') throw x; return; }
    }
    if (Memoria.ler('conta')) { try { conta = await naConta('situacao'); return telaConta(); } catch (x) { if (x.codigo === 'SESSAO') return; throw x; } }
    telaEntrar();
    INFO = await servidor('estado', '');
    if (!INFO.instalado) return moldura('<h2>Falta instalar</h2><p>No Apps Script do servidor, execute a função <b>instalar</b> uma vez. Depois atualize esta página.</p>');
    if (!INFO.configurado) return telaConfigurar();
  } catch (x) {
    var deNovo = function () { if (!$('[data-de-novo]', app)) return; $('[data-de-novo]', app).click(); };
    if (x.codigo === 'REDE') { window.addEventListener('online', deNovo, { once: true }); setTimeout(deNovo, 15000); }
    moldura('<h2>' + (x.codigo === 'REDE' ? 'Sem internet' : 'Não abriu') + '</h2><p>' + (x.codigo === 'REDE' ? 'Assim que ela voltar, o app abre sozinho.' : esc(x.message)) + '</p><button class="bt p t" data-de-novo>Tentar de novo</button>');
    $('[data-de-novo]', app).onclick = function () { app.innerHTML = '<div class="abrindo"><span class="giro"></span></div>'; comecar(); };
  }
}
window.LACRIUM_INICIAR = comecar;
if (!window.LACRIUM.DEMO) comecar();
})();
