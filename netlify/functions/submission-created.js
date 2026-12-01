/*
 * Aviso no WhatsApp a cada mensagem recebida pelos formulários do site.
 *
 * O Netlify roda esta função sozinho sempre que chega um envio válido
 * (o nome do arquivo "submission-created" é o que faz isso acontecer).
 *
 * Usa o CallMeBot (gratuito, para uso pessoal). Precisa de duas variáveis
 * de ambiente no Netlify (veja o LEIA-ME):
 *   WHATSAPP_AVISO_NUMERO  -> número que recebe o aviso, com + e DDI. Ex.: +5551999998888
 *   WHATSAPP_AVISO_APIKEY  -> chave que o CallMeBot envia no WhatsApp
 *
 * Se as variáveis não existirem, a função não faz nada (o e-mail do
 * Netlify continua funcionando normalmente).
 */
const ROTULOS = {
  servico: 'Serviço', assunto: 'Assunto', nome: 'Nome', email: 'E-mail',
  empresa: 'Empresa', telefone: 'WhatsApp', msg: 'Mensagem', mensagem: 'Mensagem'
};
const ORDEM = ['servico', 'assunto', 'nome', 'email', 'empresa', 'telefone', 'msg', 'mensagem'];
const TITULOS = {contato: '📩 Nova mensagem pelo site', solicitacao: '🧾 Novo pedido de serviço (Área do cliente)'};

function montarTexto(formulario, dados) {
  const linhas = [TITULOS[formulario] || `📩 Novo envio: ${formulario}`, ''];
  for (const campo of ORDEM) {
    const valor = String(dados[campo] || '').trim();
    if (!valor) continue;
    if (campo === 'msg' || campo === 'mensagem') linhas.push('', `${ROTULOS[campo]}:`, valor);
    else linhas.push(`${ROTULOS[campo]}: ${valor}`);
  }
  const texto = linhas.join('\n');
  return texto.length > 1500 ? texto.slice(0, 1490) + '…' : texto;
}

exports.handler = async (event) => {
  const numero = process.env.WHATSAPP_AVISO_NUMERO;
  const apikey = process.env.WHATSAPP_AVISO_APIKEY;
  if (!numero || !apikey) return {statusCode: 200, body: 'Aviso por WhatsApp não configurado.'};

  let payload;
  try { payload = JSON.parse(event.body).payload; } catch { return {statusCode: 200, body: 'Envio inválido.'}; }
  const formulario = payload.form_name || '';
  const dados = payload.data || {};
  if (!TITULOS[formulario]) return {statusCode: 200, body: 'Formulário sem aviso.'};

  const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(numero)
    + '&apikey=' + encodeURIComponent(apikey)
    + '&text=' + encodeURIComponent(montarTexto(formulario, dados));
  try {
    const res = await fetch(url, {signal: AbortSignal.timeout(8000)});
    console.log('CallMeBot respondeu', res.status);
  } catch (erro) {
    console.log('Não foi possível enviar o aviso no WhatsApp:', erro.message);
  }
  /* Sempre 200: um problema no aviso nunca impede o envio de ser registrado */
  return {statusCode: 200, body: 'ok'};
};

exports.montarTexto = montarTexto; // usado nos testes
