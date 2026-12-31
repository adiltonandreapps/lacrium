/* Lacrium - voz e pedidos escritos. Desenvolvido por Adilton Andre (adiltonandre@gmail.com). (c) 2026 Todos os direitos reservados.
   Entende frases do dia a dia por regras simples, dentro do aparelho. Nunca apaga, aprova nem envia nada: só procura, abre e preenche.
   Quem transforma o som em texto é o navegador (no Chrome e no Edge, um serviço do Google ou da Microsoft; no Safari, da Apple). */
var Voz = (function () {
  'use strict';
  var MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[“”"'!?;:()]/g, ' ').replace(/[.,](?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim(); }
  function d2(n) { return ('0' + n).slice(-2); }
  function valida(a, m, d) { var x = new Date(Date.UTC(a, m - 1, d)); return x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? a + '-' + d2(m) + '-' + d2(d) : ''; }
  function soma(iso, n) { return new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function mesAntes(iso, n) { var a = Number(iso.slice(0, 4)), m = Number(iso.slice(5, 7)) - 1 - n; return new Date(Date.UTC(a, m, 1)).toISOString().slice(0, 7); }

  /* "notas fiscais" acha "Nota fiscal"; "certidões" acha "Certidão". */
  function plural(p) {
    if (/ao$/.test(p)) return p.slice(0, -2) + '(?:ao|oes|aes|aos)';
    if (/[aeou]l$/.test(p)) return p.slice(0, -1) + '(?:l|is)';
    if (/m$/.test(p)) return p.slice(0, -1) + '(?:m|ns)';
    if (/[rz]$/.test(p)) return p + '(?:es)?';
    return /s$/.test(p) ? p : p + 's?';
  }
  function regra(nome) { return new RegExp('(^| )(' + norm(nome).split(' ').map(function (p) { return p.length < 3 ? p : plural(p.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')); }).join(' ') + ')(?= |$)'); }
  /* O nome mais comprido ganha: "Contrato social" antes de "Contrato". */
  function achar(frase, lista, apelidos) {
    var melhor = null;
    lista.forEach(function (x) {
      if (norm(x.nome) === 'outros') return;
      [x.nome].concat(apelidos ? apelidos(x) : []).forEach(function (n) {
        var m = n && frase.match(regra(n));
        if (m && (!melhor || m[2].length > melhor.t.length)) melhor = { x: x, t: m[2] };
      });
    });
    return melhor;
  }
  function apelidosSetor(s) {
    var p = norm(s.nome).split(' ')[0], l = p.length >= 5 && p !== 'setor' ? [p] : [];
    return s.sigla && s.sigla.length > 1 && !/^(com|sem|dos|das|por|que)$/i.test(s.sigla) ? l.concat(s.sigla) : l;
  }
  function apelidosTipo(t) { var n = norm(t.nome); return n === 'nota fiscal' ? ['nota', 'nf', 'nfe', 'danfe'] : n === 'comprovante de pagamento' ? ['comprovante'] : n === 'alvara ou licenca' ? ['alvara', 'licenca'] : n === 'folha de pagamento' ? ['holerite', 'contracheque'] : []; }

  /* Datas em qualquer lugar da frase, com a posição. Sem ano, usa o do momento. */
  function datas(f, hoje) {
    var l = [], ano = Number(hoje.slice(0, 4)), m, r = /(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{4}|\d{2}))?(?!\d)|(\d{1,2}|primeiro)(?:o|º)? de (janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: (?:de|do) (\d{4}))?|\b(hoje|amanha|ontem)\b/g;
    while ((m = r.exec(f))) {
      var iso = m[7] ? soma(hoje, { hoje: 0, amanha: 1, ontem: -1 }[m[7]]) : m[5] ? valida(Number(m[6]) || ano, MESES.indexOf(m[5]) + 1, m[4] === 'primeiro' ? 1 : Number(m[4])) : valida(m[3] ? Number(m[3].length === 2 ? '20' + m[3] : m[3]) : ano, Number(m[2]), Number(m[1]));
      if (iso) l.push({ iso: iso, em: m.index, t: m[0], semAno: !(m[3] || m[6] || m[7]) });
    }
    return l;
  }
  function numero(t) {
    t = t.replace(/\s/g, '');
    if (t.indexOf(',') >= 0) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    return Math.round(Number(t) * 100) / 100;
  }
  function valor(f) {
    var m = f.match(/(?:r\$ ?)(\d[\d.]*(?:,\d{1,2})?)( mil)?/) || f.match(/(\d[\d.]*(?:,\d{1,2})?)( mil)?(?: e \w+)? (?:reais|real)\b/) || f.match(/\bvalor(?: total)?(?: de| e)? (\d[\d.]*(?:,\d{1,2})?)( mil)?/);
    if (!m) return null;
    var v = numero(m[1]) * (m[2] ? 1000 : 1), c = f.slice(m.index + m[0].length).match(/^ e (\d{1,2}) centavos/);
    return isFinite(v) ? { v: Math.round((v + (c ? Number(c[1]) / 100 : 0)) * 100) / 100, t: m[0] + (c ? c[0] : '') } : null;
  }
  function periodo(f, hoje) {
    var m;
    if (/\b(este|esse|neste|nesse|deste|desse) mes\b/.test(f)) return { mes: hoje.slice(0, 7), t: /\b(este|esse|neste|nesse|deste|desse) mes\b/ };
    if (/\bmes passado\b/.test(f)) return { mes: mesAntes(hoje, 1), t: /\bmes passado\b/ };
    if (/\b(este|esse|neste|nesse|deste|desse) ano\b/.test(f)) return { ano: hoje.slice(0, 4), t: /\b(este|esse|neste|nesse|deste|desse) ano\b/ };
    if (/\bano passado\b/.test(f)) return { ano: String(Number(hoje.slice(0, 4)) - 1), t: /\bano passado\b/ };
    if ((m = f.match(new RegExp('\\b(' + MESES.join('|') + ')(?: (?:de|do) (20\\d\\d))?\\b')))) {
      var n = MESES.indexOf(m[1]) + 1, a = Number(m[2]) || Number(hoje.slice(0, 4)) - (n > Number(hoje.slice(5, 7)) ? 1 : 0);   // sem ano: o mais recente que já passou
      return { mes: a + '-' + d2(n), t: m[0] };
    }
    if ((m = f.match(/\b(20[0-4]\d)\b/))) return { ano: m[1], t: m[1] };
    return null;
  }
  var SOBRA = /(^| )(por favor|eu|quero|queria|preciso|gostaria|pode|poderia|voce|me|mim|ver|veja|mostra|mostre|mostrar|acha|ache|achar|encontra|encontre|encontrar|procura|procure|procurar|busca|busque|buscar|pesquisa|pesquise|pesquisar|abre|abra|abrir|cade|onde|esta|estao|ta|tem|qual|quais|que|foi|sao|os|as|o|a|um|uma|uns|umas|de|do|da|dos|das|no|na|nos|nas|em|com|para|pra|pro|e|la|ai|ali|aquele|aquela|esse|essa|este|todos|todas|tudo|documento|documentos|papel|papeis|arquivo|arquivos|setor|tipo|empresa|fornecedor|cliente|guardado|guardados|quanto|deu|soma|somar|total|valor|gastei|gastamos|pagamos|paguei|ultimo|ultima|ultimos|ultimas|recente|recentes|mais)(?= |$)/g;

  /* ctx: { hoje, setores, tipos }. Devolve { acao, ... }. */
  function entender(frase, ctx) {
    var f = norm(frase), m, r;
    if (!f) return { acao: 'nada' };
    if ((m = f.match(/\b(20\d\d) ?(?:\/|barra) ?(\d{1,6})\b/))) return { acao: 'protocolo', ano: m[1], n: Number(m[2]) };
    if ((m = f.match(/\bprotocolo (?:numero )?(\d{1,6})\b/))) return { acao: 'protocolo', ano: '', n: Number(m[1]) };
    if (/\bduvidas?\b|\blgpd\b|\bjogar\b.*\bfora\b|\bdescartar\b/.test(f)) return { acao: 'duvidas', texto: /lgpd/.test(f) ? 'lgpd' : /jogar|descartar/.test(f) ? 'jogar fora' : '' };
    if (/^(ajuda|me ajuda|socorro|como (?:usa|usar|funciona).*|o que (?:voce|eu) (?:faz|posso).*)$/.test(f)) return { acao: 'ajuda' };
    if (/\b(apagar?|apague|excluir?|exclua|eliminar?|elimine|deletar?|delete|aprovar?|aprove|recusar?|recuse)\b/.test(f) && !/\b(para|pra|falta|tenho)\b.*\baprovar\b|\blixeira\b/.test(f)) return { acao: 'proibido' };
    if (/\b(guardar|guarde|guarda|escanear|escaneie|escaneia|digitalizar|digitalize|digitaliza|fotografar|anexar|anexe|novo documento|enviar (?:um )?arquivo|cadastrar documento)\b/.test(f) && !/\bprazo de guarda\b/.test(f)) return { acao: 'guardar' };
    if (/\b(pendencias?|pendentes?|encaminhados?|esperando|tarefas?|falta aprovar|(?:para|pra) (?:mim|eu)|preciso (?:aprovar|responder))\b/.test(f)) return { acao: 'tarefas' };
    if (/\b(vence|vencem|vencer|vencendo|vencid[oa]s?|venceu|venceram|prazos?|validades?)\b/.test(f)) return { acao: 'prazos', quando: /vencid|venceu|venceram/.test(f) ? 'vencidos' : /\bhoje\b/.test(f) ? 'hoje' : /\bsemana\b/.test(f) ? 'semana' : 'mes' };
    if ((m = f.match(/\b(?:ir|vai|va|abrir|abre|abra|mostrar|mostra|mostre|tela|menu)\b.*?\b(inicio|usuarios?|setores|tipos de documento|historico|minha conta|conta|lixeira|dados da empresa|encaminhados|documentos)$/))) {
      r = { inicio: 'inicio', usuario: 'usuarios', usuarios: 'usuarios', setores: 'estrutura', 'tipos de documento': 'estrutura', historico: 'historico', 'minha conta': 'conta', lixeira: 'lixeira', 'dados da empresa': 'empresa', encaminhados: 'tarefas', documentos: 'docs' };
      if (m[1] === 'conta' ? /\bminha\b|(?:ir|vai|tela)/.test(f) && !/\bconta de\b/.test(f) && (r.conta = 'conta') : r[m[1]]) return { acao: 'ir', tela: r[m[1]] };
    }
    var q = { acao: /\b(quanto|soma|somar|gastei|gastamos|valor total|total (?:de|das|dos|em))\b/.test(f) ? 'somar' : /\bultim[oa]\b/.test(f) ? 'ultimo' : 'buscar', setor: '', tipo: '', mes: '', ano: '', texto: '' }, s = ' ' + f + ' ';
    var p = periodo(f, ctx.hoje); if (p) { q.mes = p.mes || ''; q.ano = p.ano || ''; s = s.replace(p.t, ' '); }
    var t = achar(s.replace(/\s+/g, ' ').trim(), ctx.tipos, apelidosTipo); if (t) { q.tipo = t.x.id; s = s.replace(' ' + t.t + ' ', ' '); }
    var x = achar(s.replace(/\s+/g, ' ').trim(), ctx.setores, apelidosSetor); if (x) { q.setor = x.x.id; s = s.replace(new RegExp(' (?:(?:do|da|no|na) )?(?:setor )?(?:de |do |da )?' + x.t + ' '), ' '); }
    for (var i = 0; i < 3; i++) s = (' ' + s.trim() + ' ').replace(SOBRA, ' ').replace(/\s+/g, ' ');
    q.texto = s.trim();
    if (q.acao === 'buscar' && !q.texto && !q.tipo && !q.setor && !q.mes && !q.ano) return { acao: 'nada' };
    return q;
  }

  /* Ficha falada: "Contrato número 7 da Imobiliária Horizonte, valor 3.200 reais, vence em 25 de janeiro, setor administrativo". */
  function ficha(frase, ctx) {
    var f = norm(frase), r = {}, resto = String(frase || '').replace(/\s+/g, ' ').trim(), m;
    var ds = datas(f, ctx.hoje), v = valor(f);
    ds.forEach(function (d) {
      var antes = f.slice(Math.max(0, d.em - 28), d.em);
      if (!r.validade && /(venc\w*|vale\w*|valid\w*|ate)(?: o)?(?: dia| em| ate| no dia| ate o dia| ate dia)* ?$/.test(antes)) { r.validade = d.iso; if (d.semAno && r.validade < ctx.hoje) r.validade = (Number(d.iso.slice(0, 4)) + 1) + d.iso.slice(4); }
      else if (!r.data) r.data = d.iso;
    });
    if (v) r.valor = v.v;
    var t = achar(f, ctx.tipos, apelidosTipo), s = f.match(/\bsetor (?:de |do |da )?(.+)$/), x = achar(s ? s[1] : f, ctx.setores, apelidosSetor);
    if (t) r.tipoId = t.x.id;
    if (x) r.setorId = x.x.id;
    if ((m = f.match(/\b(?:numero|n[ºo°.]{0,2}) ?((?:\d[\d.\-\/]*\d|\d)[a-z]?)\b/)) || t && (m = f.match(new RegExp(t.t + ' (\\d[\\d.\\-\\/]*)(?= |$)')))) r.numero = m[1];
    if (/\bconfidencia(l|is)\b|\bsigilos[oa]\b/.test(f)) r.confidencial = true;
    if ((m = resto.match(/(?:observa[çc][ãa]o|obs)[:,]?\s+(.+)$/i))) { r.obs = m[1]; resto = resto.slice(0, m.index); }
    if ((m = resto.match(/(?:est[áa] n[ao]|guardad[oa] n[ao]|local)\s+((?:sala|arm[áa]rio|caixa|gaveta|estante|prateleira|cofre|pasta)[^,]*(?:,\s*(?:sala|arm[áa]rio|caixa|gaveta|estante|prateleira|cofre|pasta)[^,]*)*)/i))) { r.local = m[1].trim(); resto = resto.replace(m[0], ''); }
    /* Interessado: depois de "fornecedor/cliente/empresa" ou um "da/do" seguido de nome, até a próxima informação. */
    var fim = '(?=,|\\.\\s|\\.$|$|\\s+(?:n[úu]mero|valor|no valor|de r|r(?=\\$)|com valor|data|do dia|de \\d+|dia|vence|vencendo|vencimento|v[áa]lid|validade|at[ée]|setor|para o setor|no setor|confidencial|de hoje|de ontem|observa|local|est[áa] n)\\b)';
    m = resto.match(new RegExp('\\b(?:fornecedor|fornecedora|cliente|interessad[oa]|empresa|servidor|servidora|funcion[áa]ri[oa]|em nome de|com a|com o)\\s+(?:d[aoe]\\s+)?(.{2,80}?)' + fim, 'i')) || resto.match(new RegExp('\\b(?:d[aoe]|para a|para o)\\s+((?!setor|m[êe]s|dia|valor|pagamento|imposto|funcion|licita|lei\\b)[A-Za-zÀ-ÿ0-9].{1,80}?)' + fim, 'i'));
    if (m) {
      var nome = m[1].trim().replace(/^(empresa|fornecedor|cliente) /i, ''), nn = norm(nome);
      if (nome.length > 2 && !(x && regra(x.x.nome).test(nn)) && !(t && nn === t.t) && !MESES.some(function (k) { return nn.indexOf(k) === 0; }) && !/^\d+$/.test(nn)) r.interessado = nome.charAt(0).toUpperCase() + nome.slice(1);
    }
    return r;
  }

  /* ---------- microfone ---------- */
  var Rec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition), ativo = null;
  var ERROS = { 'not-allowed': 'O navegador não liberou o microfone. Toque no cadeado, ao lado do endereço, e permita. Ou escreva o pedido.', 'service-not-allowed': 'O navegador não liberou a voz aqui. Escreva o pedido.', 'audio-capture': 'Não achei um microfone neste aparelho. Escreva o pedido.', network: 'O serviço de voz do navegador não respondeu. Tente de novo ou escreva.', 'no-speech': 'Não ouvi nada. Toque no microfone e fale.' };
  function parar() { if (ativo) { var a = ativo; ativo = null; try { a.abort(); } catch (e) { console.info('Microfone já parado'); } } }
  /* op: { parcial(texto), fim(texto), erro(mensagem), acabou() } */
  function ouvir(op) {
    parar();
    if (!Rec) { op.erro('Este navegador não entende voz. Use o Chrome ou o Edge, ou escreva o pedido.'); return op.acabou && op.acabou(); }
    var r = ativo = new Rec(), final = '', falhou = false;
    r.lang = 'pt-BR'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    r.onresult = function (e) { var t = ''; final = ''; for (var i = 0; i < e.results.length; i++) { t += e.results[i][0].transcript; if (e.results[i].isFinal) final += e.results[i][0].transcript; } if (op.parcial) op.parcial(t); };
    r.onerror = function (e) { falhou = true; if (e.error !== 'aborted') op.erro(ERROS[e.error] || 'Não deu para ouvir. Tente de novo ou escreva.'); };
    r.onend = function () { var meu = ativo === r; if (meu) ativo = null; if (op.acabou) op.acabou(); if (meu && final.trim()) op.fim(final.trim()); else if (meu && !falhou) op.erro(ERROS['no-speech']); };
    try { r.start(); } catch (e) { ativo = null; op.erro(ERROS['service-not-allowed']); if (op.acabou) op.acabou(); }
  }
  function falar(t) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().filter(function (x) { return /^pt[-_]BR/i.test(x.lang); })[0];
    u.lang = 'pt-BR'; if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  return { entender: entender, ficha: ficha, ouvir: ouvir, parar: parar, falar: falar, tem: !!Rec, MESES: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'] };
})();
if (typeof module !== 'undefined') module.exports = Voz;
