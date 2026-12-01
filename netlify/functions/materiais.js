/*
 * Função que entrega os materiais exclusivos.
 * Só responde para quem está logado (o Netlify confere o token do Identity
 * e coloca o usuário em context.clientContext.user).
 *
 *   GET /.netlify/functions/materiais                -> lista de materiais
 *   GET /.netlify/functions/materiais?arquivo=x.pdf  -> baixa o arquivo
 *
 * Os arquivos ficam em privado/arquivos/ e a pasta privado/ é bloqueada
 * para acesso direto pelo netlify.toml.
 */
const fs = require('fs');
const path = require('path');

const LIMITE_BYTES = 4.5 * 1024 * 1024; // limite de resposta das funções do Netlify (~6 MB em base64)

const TIPOS = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.zip': 'application/zip',
  '.txt': 'text/plain; charset=utf-8',
};

// Encontra a pasta onde o Netlify colocou os arquivos incluídos na função
function acharRaiz() {
  const candidatos = [
    process.env.LAMBDA_TASK_ROOT,
    process.cwd(),
    path.resolve(__dirname, '..', '..'),
    __dirname,
  ].filter(Boolean);
  return candidatos.find(r => fs.existsSync(path.join(r, 'privado', 'materiais.json'))) || null;
}

function json(status, dados) {
  return {
    statusCode: status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store' },
    body: JSON.stringify(dados),
  };
}

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'GET') return json(405, { erro: 'Método não permitido.' });

  const usuario = context.clientContext && context.clientContext.user;
  if (!usuario) return json(401, { erro: 'Faça login para acessar os materiais.' });

  const raiz = acharRaiz();
  if (!raiz) return json(500, { erro: 'Lista de materiais não encontrada.' });

  let dados;
  try {
    dados = JSON.parse(fs.readFileSync(path.join(raiz, 'privado', 'materiais.json'), 'utf8'));
  } catch {
    return json(500, { erro: 'Lista de materiais inválida.' });
  }
  const lista = (dados.lista || []).filter(m => m && m.titulo && m.publicado !== false);

  const pedido = event.queryStringParameters && event.queryStringParameters.arquivo;

  // 1) Lista de materiais
  if (!pedido) {
    lista.sort((a, b) => String(b.data || '').localeCompare(String(a.data || '')));
    return json(200, {
      materiais: lista.map(m => ({
        titulo: m.titulo,
        descricao: m.descricao || '',
        categoria: m.categoria || '',
        data: m.data || '',
        arquivo: m.arquivo ? path.basename(m.arquivo) : null,
        link: m.arquivo ? null : (m.link || null),
      })),
    });
  }

  // 2) Download de um arquivo (só se ele estiver na lista publicada)
  const nome = path.basename(pedido);
  const permitido = lista.some(m => m.arquivo && path.basename(m.arquivo) === nome);
  if (!permitido) return json(404, { erro: 'Arquivo não encontrado.' });

  const caminho = path.join(raiz, 'privado', 'arquivos', nome);
  if (!fs.existsSync(caminho)) return json(404, { erro: 'Arquivo não encontrado.' });

  const conteudo = fs.readFileSync(caminho);
  if (conteudo.length > LIMITE_BYTES) {
    return json(413, { erro: 'Arquivo grande demais. Use um link externo para arquivos acima de 4 MB.' });
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': TIPOS[path.extname(nome).toLowerCase()] || 'application/octet-stream',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(nome)}`,
      'Cache-Control': 'private, no-store',
    },
    body: conteudo.toString('base64'),
    isBase64Encoded: true,
  };
};
