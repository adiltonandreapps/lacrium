/* Lacrium - dúvidas e leis. Desenvolvido por Adilton Andre (adiltonandre@gmail.com). (c) 2026 Todos os direitos reservados.
   Textos conferidos nas fontes oficiais em 31/12/2026. Lei muda: ao revisar, atualize CONFERIDO. p: pergunta; r: resposta; f: fontes. */
var Duvidas = (function () {
  var CONFERIDO = '31/12/2026';
  var L = {
    decreto: ['Decreto 10.278/2020', 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10278.htm'], digital: ['Lei 12.682/2012, art. 2º-A', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12682.htm'],
    arquivos: ['Lei 8.159/1991, arts. 7º a 10 e 25', 'https://www.planalto.gov.br/ccivil_03/leis/l8159.htm'], ctn: ['Código Tributário, arts. 173, 174 e 195', 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm'],
    lgpd: ['LGPD, Lei 13.709/2018', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'], penal: ['Código Penal, art. 314', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
    conarq: ['Resoluções 40/2014 e 44/2020 do Conarq', 'https://www.gov.br/conarq/pt-br']
  };
  function grupos(max) { return [
    { t: 'Jogar fora ou apagar', i: [
      { p: 'Digitalizei. Posso jogar o papel fora?', r: 'Não só por ter digitalizado aqui. A lei aceita a cópia digital no lugar do papel, mas faz exigências. Para valer perante órgãos públicos, o decreto pede assinatura com certificado ICP-Brasil, padrões de imagem e outros dados. O Lacrium anota boa parte desses dados, mas não assina com certificado nem gera PDF/A. Papel de valor histórico tem de ser preservado. Antes de descartar, pergunte ao contador ou ao jurídico.', f: ['decreto', 'digital'] },
      { p: 'Quanto tempo preciso guardar cada documento?', r: 'Depende do documento. Para impostos, a lei manda guardar os livros e comprovantes até acabar o prazo de cobrança. Em geral são 5 anos, mas a contagem nem sempre começa na data da nota e pode ser interrompida. Documentos de funcionários, de previdência, de saúde e contratos têm regras próprias, algumas bem mais longas. Peça a lista de prazos ao contador e preencha em Setores e tipos.', f: ['ctn'] },
      { p: 'O app apaga alguma coisa sozinho?', r: 'Não. Quando o prazo de guarda termina, o documento aparece em Prazos para ser avaliado. Para eliminar, ele vai antes para a Lixeira, e só o administrador elimina, escrevendo o motivo. O registro fica no histórico. O app não deixa eliminar antes do prazo que a empresa definiu.', f: [] },
      { p: 'Eliminei por engano. Tem volta?', r: 'Da Lixeira do Lacrium, sim: toque em Restaurar. Depois de eliminado, o arquivo ainda costuma ficar 30 dias na lixeira do Google Drive da empresa. Quem cuida daquele Gmail pode recuperar o arquivo lá, mas a ficha não volta.', f: [] },
      { p: 'Há processo na Justiça ou fiscalização. Posso eliminar?', r: 'Não elimine nada ligado ao caso, mesmo com o prazo vencido, até o jurídico liberar.', f: [] }
    ] },
    { t: 'Órgãos públicos', i: [
      { p: 'Somos prefeitura, câmara ou autarquia. Podemos eliminar documentos?', r: 'Só com autorização da instituição arquivística pública da sua esfera. Pelas regras do Conarq, uma comissão de avaliação analisa com base na tabela de temporalidade, faz a listagem, o órgão publica um edital e, depois da eliminação, registra um termo. Entre a publicação do edital e a eliminação, o prazo é do 30º ao 45º dia, se ninguém se opuser. Confira também as normas do seu estado e município.', f: ['arquivos', 'conarq'] },
      { p: 'O que acontece se alguém destruir documento público?', r: 'A lei prevê responsabilidade penal, civil e administrativa para quem destruir documento de guarda permanente ou de interesse público. O Código Penal também pune o servidor que extravia, esconde ou inutiliza documento que guarda por causa do cargo: 1 a 4 anos de reclusão, se não for crime mais grave.', f: ['arquivos', 'penal'] },
      { p: 'O Lacrium substitui o processo eletrônico do órgão?', r: 'Não. Ele organiza, protocola e encaminha documentos dentro do órgão. Não faz publicação oficial, atendimento ao cidadão nem assinatura com certificado digital.', f: [] }
    ] },
    { t: 'Dados pessoais (LGPD)', i: [
      { p: 'Que cuidados tomar com dados pessoais?', r: 'Guarde só o necessário e dê acesso só a quem precisa. Ao guardar, marque Contém dados pessoais e, se for o caso, Confidencial. A empresa é a responsável pelos dados e precisa protegê-los.', f: ['lgpd'] },
      { p: 'Alguém pediu para ver ou apagar os dados dele. E agora?', r: 'A pessoa tem direito de pedir acesso e correção, e em alguns casos a eliminação. Mas a empresa pode manter o que a lei manda guardar. Encaminhe o pedido para quem cuida da LGPD na empresa e registre a resposta. Procure pelo nome ou CPF para achar tudo.', f: ['lgpd'] },
      { p: 'Um documento foi parar com a pessoa errada. O que faço?', r: 'Cancele o link externo ou o acesso na hora e avise quem cuida da LGPD. Se houver risco importante para as pessoas, a empresa precisa comunicar a autoridade nacional (ANPD) e os envolvidos. O histórico mostra quem abriu.', f: ['lgpd'] }
    ] },
    { t: 'Aprovação e assinatura', i: [
      { p: 'O “Aprovar” do app vale como assinatura?', r: 'Não conte com isso. Ele registra quem aprovou, quando e qual versão. Serve para o controle interno. Contratos e documentos que exigem assinatura devem ser assinados no papel ou com assinatura eletrônica adequada, e depois guardados aqui.', f: [] },
      { p: 'Para que serve a impressão digital do arquivo?', r: 'É um código calculado a partir do arquivo. Se alguém mudar qualquer coisa, o código muda. Em um documento, use Conferir se o arquivo está intacto. Ajuda a mostrar que o arquivo não mudou desde que entrou no app, mas não prova quem é o autor.', f: [] }
    ] },
    { t: 'Como usar', i: [
      { p: 'Como guardar pelo computador?', r: 'Clique em Enviar arquivos, ou arraste e solte na tela. Com vários, escolha Um por um para conferir cada ficha com o documento ao lado. No XML de nota fiscal, os dados vêm do próprio arquivo. Cada arquivo pode ter até ' + max + ' MB.' },
      { p: 'Como usar o scanner da empresa?', r: 'No Chrome ou no Edge, clique em Ligar o scanner e escolha a pasta onde ele salva. Os arquivos novos aparecem no Início, prontos para guardar. O navegador pode pedir a permissão de novo quando você reabrir o app.' },
      { p: 'Como guardar um papel pelo celular?', r: 'Toque em Escanear papel. Ponha a folha sobre um fundo escuro, com boa luz, e fotografe de cima. Arraste os pontos se precisar. Para mais folhas, toque em Página.' },
      { p: 'O app preenche a ficha sozinho?', r: 'Ele lê o texto e sugere o que encontrar. Os campos sugeridos ficam com fundo amarelo. A leitura pode errar, principalmente em papel amassado ou foto escura: confira antes de guardar.' },
      { p: 'Como pedir falando?', r: 'Clique em Falar e peça do seu jeito: cadê o contrato do aluguel, quanto gastamos este mês, o que vence esta semana, abrir protocolo 12. Também dá para escrever. Por segurança, a voz não apaga nem aprova nada. Funciona melhor no Chrome e no Edge.' },
      { p: 'Como achar um documento?', r: 'Digite na busca o protocolo, o nome, o CNPJ ou uma palavra escrita dentro do documento. Letra de mão e foto borrada podem não ser lidas.' },
      { p: 'Quem vê o quê?', r: 'Cada usuário tem um acesso em cada setor: não vê, só vê, vê e guarda, ou cuida. Documento confidencial aparece só para quem cuida do setor, o administrador, o auditor e quem guardou.' },
      { p: 'Como pedir aprovação ou avisar um colega?', r: 'Abra o documento e clique em Encaminhar. A pessoa vê o pedido em Encaminhados e responde. Quem tem e-mail no cadastro recebe um resumo no dia seguinte.' },
      { p: 'Como trocar por um arquivo mais novo?', r: 'Abra o documento e clique em Nova versão. As anteriores continuam guardadas.' },
      { p: 'Como mandar para quem não tem usuário?', r: 'Abra o documento e clique em Link externo. O link vale 1, 7 ou 30 dias e pode ser cancelado.' },
      { p: 'Como achar o papel original?', r: 'Preencha Onde está o papel. Em Etiqueta, imprima o protocolo com QR Code e cole na pasta.' },
      { p: 'Esqueci a senha ou perdi o celular.', r: 'Peça ao administrador uma senha provisória. Se perdeu o celular, entre por outro aparelho, abra Conta, Aparelhos conectados e desconecte o perdido. Se usava duas etapas, o administrador desliga para você.' },
      { p: 'A internet caiu enquanto eu digitava. Perdi tudo?', r: 'Não. Continue preenchendo e clique em Guardar. O documento fica neste computador, em Início, e vai sozinho quando a internet voltar, com o app aberto. Para abrir ou procurar dentro de um documento, é preciso ter internet.', f: [] },
      { p: 'E se eu guardar o mesmo documento duas vezes?', r: 'O app compara os arquivos e não deixa repetir sem querer. Se for outra cópia do mesmo papel, escaneada de novo, ele avisa quando o tipo, o número e a pessoa são iguais. Sem o número na ficha, não dá para comparar: por isso, preencha.', f: [] },
      { p: 'Onde ficam os arquivos?', r: 'No Google Drive do Gmail da empresa, em pastas por setor. Não ficam criptografados pelo app: quem entra nesse Gmail abre os arquivos direto. Guarde bem essa senha, com verificação em duas etapas. Não apague nem edite a planilha de dados. O app precisa de internet.' }
    ] }
  ]; }
  return { CONFERIDO: CONFERIDO, LEIS: L, grupos: grupos };
})();
if (typeof module !== 'undefined') module.exports = Duvidas;
