# Site da Betina Backes: como colocar no ar

Tudo aqui é **grátis**. Você vai usar duas contas:
- **GitHub**: guarda os arquivos do site
- **Netlify**: deixa o site no ar e cuida do login (dos clientes e do painel)

Depois de pronto:
- Site: `https://NOME-QUE-VOCE-ESCOLHER.netlify.app`
- Área do cliente (cadastro e login): `.../conta.html` (ou `.../entrar` e `.../cadastro`)
- Painel de administrador: `.../admin`

---

## O que tem nesta pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site |
| `conta.html` | Cadastro, login, recuperação de senha e área do cliente |
| `privacidade.html` | Política de Privacidade (LGPD) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Ícone do site na aba do navegador e no celular |
| `og.jpg` | Imagem que aparece quando o link é compartilhado no WhatsApp |
| `content/*.json` | Os textos do site, um arquivo por seção (topo, sobre, serviços...), editados pelo painel |
| `conteudo.js` | Junta os arquivos de texto e entrega para as páginas |
| `content/aparencia.json` | Cores, fontes, cantos e seções visíveis (editados pelo painel) |
| `tema.js` | Aplica a aparência em todas as páginas |
| `privado/materiais.json` | Lista de materiais exclusivos (editada pelo painel) |
| `privado/arquivos/` | Arquivos exclusivos. **Ninguém acessa direto**, só pela área do cliente |
| `netlify/functions/materiais.js` | Código no servidor que confere o login antes de entregar os materiais |
| `netlify.toml` | Configuração do Netlify (bloqueia a pasta `privado`) |
| `emails/` | Modelos dos e-mails em português (confirmação, nova senha, convite) |
| `admin/` | Painel de administrador (configuração, visual, prévia ao vivo e ajuda) |
| `images/uploads/` | Fotos enviadas pelo painel |

---

## Passo 1: Colocar os arquivos no GitHub

1. Crie uma conta em https://github.com
2. Clique em **+** (canto superior direito) e depois em **New repository**
3. Nome: `site-betina`. Pode ser **Public** ou **Private**. Clique em **Create repository**
4. Clique em **uploading an existing file**
5. Abra esta pasta no computador, **selecione tudo o que está dentro dela** e arraste para a página
6. Clique em **Commit changes**

Confira se aparecem as pastas `admin`, `content`, `emails`, `images`, `netlify` e `privado`, e os arquivos `index.html`, `conta.html` e `netlify.toml`.

> **Se você já tinha enviado a versão anterior:** envie todos os arquivos de novo pelo mesmo caminho (Add file → Upload files) e confirme a substituição. O Netlify atualiza sozinho.

## Passo 2: Publicar no Netlify

1. Crie uma conta em https://www.netlify.com com **Sign up with GitHub**
2. Clique em **Add new project** e depois em **Import an existing project**, escolha **GitHub** e o repositório `site-betina`
3. Deixe os campos de build como vierem (o `netlify.toml` já configura tudo) e clique em **Deploy**
4. Para trocar o endereço: **Project configuration → Change project name**

## Passo 3: Ligar o login

No Netlify, dentro do projeto, vá em **Project configuration → Identity**:

1. Clique em **Enable Identity**
2. **Registration preferences → Open**. Assim qualquer pessoa pode criar conta de cliente
3. **Autoconfirm:** deixe **desligado**. Assim o cliente precisa confirmar o e-mail
4. **Services → Git Gateway → Enable Git Gateway**

## Passo 4: ⚠️ Proteger o painel (obrigatório)

Como qualquer pessoa pode criar conta de cliente, é preciso garantir que **só quem tem o papel `admin`** consiga editar o site:

1. No Netlify, abra o projeto, use **Find a setting** e procure **Git Gateway**
2. Ative o Git Gateway (**Enable**), se ainda não estiver ativo
3. Em **Edit settings** do Git Gateway, preencha o campo **Roles** com `admin` e salve

Sem o item 3, qualquer cliente cadastrado conseguiria editar o site.

## Passo 5: E-mails em português

Em **Identity → Emails**, edite cada modelo e preencha o **Path to template**:

| Modelo | Assunto sugerido | Path to template |
|---|---|---|
| Invitation | Você foi convidado(a) | `/emails/convite.html` |
| Confirmation | Confirme seu e-mail | `/emails/confirmacao.html` |
| Recovery | Crie uma nova senha | `/emails/recuperacao.html` |

## Passo 6: Dar acesso de administradora para a Betina

1. A Betina cria uma conta normal pela **Área do cliente** do site, com o e-mail dela, e confirma pelo e-mail que recebe
2. No Netlify, abra **Users and sign-in** (ou **Identity**) e depois a lista de **usuários**
3. Clique no e-mail da Betina, depois em **Edit settings**, escreva `admin` em **Roles** e salve
4. Pronto: ela entra em `https://betinabackes.netlify.app/admin`, clica em **Login with Netlify Identity** e usa o mesmo e-mail e senha

Quando ela entrar na Área do cliente, também aparece o botão **Painel de administração** no menu.

**Teste de segurança:** entre em `/admin` com uma conta que **não** tem o papel `admin`. Ela deve conseguir fazer login, mas **não** deve conseguir abrir nem salvar o conteúdo.

## Passo 7: Receber as mensagens do formulário

O site tem dois formulários, ambos pelo **Netlify Forms** (grátis, não gasta créditos):
- **contato**: o formulário "Fale comigo" da página principal
- **solicitacao**: os pedidos de serviço feitos pelos clientes dentro da área do cliente

1. No Netlify, abra o projeto, use **Find a setting** e procure **Forms**
2. Se aparecer **Enable form detection** (ativar detecção de formulários), clique
3. **Importante:** depois de ativar, faça um novo envio dos arquivos no GitHub (ou, no Netlify, **Deploys → Trigger deploy**). O Netlify só reconhece o formulário num deploy feito depois de ativar
4. Em **Forms → Form notifications** (notificações), adicione uma notificação por **e-mail** com o e-mail da Betina. Escolha **Any form** (qualquer formulário) para receber os dois tipos

**Teste:** envie uma mensagem pelo site. Ela deve aparecer em **Forms** no Netlify e chegar no e-mail da Betina.

## Passo 7b: Receber as mensagens no e-mail

1. No Netlify, abra **Forms** e clique em **Forms settings** (ou **Form notifications**)
2. **Add notification → Email notification**
3. **Event:** New form submission · **Email to notify:** o e-mail da Betina · **Form:** Any form (qualquer formulário)
4. Salve. Os e-mails chegam de `formresponses@netlify.com`. Na primeira vez, confira a caixa de **spam** e marque como "não é spam"

## Passo 7c: Receber um aviso no WhatsApp (opcional, grátis)

O site já tem uma função que manda um aviso no WhatsApp a cada mensagem ou pedido recebido, usando o **CallMeBot** (gratuito para uso pessoal).

**1. Pegar a chave do CallMeBot (no celular que vai receber os avisos)**
1. Abra https://www.callmebot.com/blog/free-api-whatsapp-messages/ e veja o **número atual do robô** (ele muda às vezes)
2. Salve esse número nos contatos do celular
3. Mande para ele, pelo WhatsApp, a mensagem: `I allow callmebot to send me messages`
4. Em alguns minutos chega a resposta com a sua **APIKEY** (um número). Se não chegar em 2 minutos, tente de novo no dia seguinte

**2. Colocar no Netlify**
1. No projeto, use **Find a setting** e procure **Environment variables**
2. Crie a variável `WHATSAPP_AVISO_NUMERO` com o número que recebe os avisos, com + e DDI. Ex.: `+5551999998888`
3. Crie a variável `WHATSAPP_AVISO_APIKEY` com a chave recebida
4. **Publique de novo** (Deploys → Trigger deploy, ou envie os arquivos pelo GitHub). As variáveis só passam a valer depois de uma nova publicação

**3. Testar:** envie uma mensagem pelo site. O aviso chega no WhatsApp em alguns segundos.

Observação: o CallMeBot é um serviço gratuito e não oficial. Se ele falhar, o envio do formulário continua funcionando e o e-mail continua chegando.

## Passo 8: Conferir a prévia no WhatsApp

A imagem de prévia está configurada para o endereço **betinabackes.netlify.app**. Se o endereço do site for outro (ou quando tiver domínio próprio), troque `betinabackes.netlify.app` pelo endereço novo nas linhas `og:url` e `og:image` do `index.html`.

Para testar, mande o link do site para você mesmo no WhatsApp. Deve aparecer um cartão bordô com o título.

---

## Como funciona para o cliente

1. Clica em **Área do cliente** no menu do site
2. Em **Criar conta**, preenche nome, e-mail e senha
3. Recebe um e-mail e clica em **Confirmar e-mail**
4. Já cai logado na área do cliente, com os materiais para baixar
5. Se esquecer a senha, usa **Esqueci minha senha** e recebe um link por e-mail

Dentro da área do cliente ele encontra:
- **Início:** boas-vindas, atalhos, materiais recentes e como funciona um projeto
- **Serviços:** todos os serviços do site, cada um com o botão **Solicitar este serviço**. O pedido chega para a Betina com nome, e-mail, empresa, WhatsApp e a descrição do projeto
- **Materiais:** busca e download dos materiais exclusivos
- **Minha conta:** editar o nome, trocar a senha e pedir a exclusão da conta

Os serviços que aparecem na área do cliente são os mesmos cadastrados no painel, em **Site → Serviços**. Quem não está logado não consegue ver a lista nem baixar os arquivos.

## Como publicar materiais (para a Betina)

1. Entre em `/admin`
2. Vá em **Área do cliente → Materiais exclusivos**
3. Clique em **Adicionar** e preencha título, descrição, categoria e data, e envie o **Arquivo**
   - Arquivos de até **4 MB**. Para arquivos maiores, deixe o arquivo vazio e cole um **Link externo** (ex.: Google Drive)
   - Desmarque **Publicado** para esconder um material sem apagar
4. Clique em **Publicar**. Em cerca de 1 minuto o material aparece para os clientes

Há um material de exemplo (um checklist) só para testar. Apague-o quando colocar os materiais reais.

## Ver quem se cadastrou

No Netlify, na aba **Identity** do projeto, aparecem todos os usuários. Lá dá para apagar contas ou reenviar convites.

---

## Como editar o site (para a Betina)

Acesse `https://betinabackes.netlify.app/admin` e entre com seu e-mail e senha. No canto inferior esquerdo há o botão **Ajuda**, com um guia rápido.

O menu da esquerda tem:
- **📝 Página inicial:** os textos, seção por seção, na ordem do site (1. Topo, 2. Sobre com a foto, 3. Etapas, 4. Serviços, 5. Como funciona, 6. Simulador, 7. Trajetória, 8. Perguntas frequentes)
- **📞 Contato e WhatsApp:** e-mail, número do WhatsApp, saudação do chat e redes sociais
- **🎨 Aparência:** estilo do site (Padrão, Azul, Verde, Grafite ou Personalizado) e quais seções aparecem
- **🔒 Área do cliente:** materiais exclusivos
- **⚙️ Google e compartilhamento:** título da aba e descrição para o Google

**Prévia ao vivo:** ao abrir qualquer seção, o site aparece à direita e muda enquanto você digita. Use os botões **Computador** e **Celular** para ver os dois tamanhos.

**Para publicar:** clique em **Publicar** e depois em **Publicar agora**. O site atualiza em cerca de 1 minuto.

**Para voltar ao visual original:** Aparência → Estilo do site → **Padrão (bordô e dourado)** → Publicar.

**Dica:** cada publicação gasta créditos do Netlify. Faça várias alterações e publique tudo de uma vez.

## Ainda falta preencher (pelo painel)

- [ ] Foto profissional (Sobre → Foto)
- [ ] E-mail e WhatsApp reais (Contato). O botão flutuante do WhatsApp usa esse número
- [ ] LinkedIn e Instagram (Contato). Se ficarem vazios, não aparecem no site
- [ ] Registro profissional (CREA ou CRQ). Pode entrar como uma linha nova no rótulo (Rótulo → Informações)
- [ ] **A Betina revisar** os textos de "Como funciona" e "Perguntas frequentes"
- [ ] Números reais, se ela quiser (Sobre → Números). Hoje está vazio, então a parte não aparece
- [ ] Ano de formatura (Trajetória)
- [ ] Materiais reais da área do cliente

## Créditos do Netlify

O plano grátis tem **300 créditos por mês** e cada publicação (deploy) gasta **15 créditos**, ou seja, cerca de **20 publicações por mês**. Cada envio de arquivos pelo GitHub e cada clique em **Publicar** no painel conta como uma publicação. Vale juntar várias alterações e publicar de uma vez.

---

## Testar no computador (opcional)

Clicar duas vezes no `index.html` não funciona, porque o navegador bloqueia a leitura dos arquivos de dados. Use a extensão **Live Server** do VS Code ou rode `python -m http.server` nesta pasta.

**O cadastro, o login e os materiais só funcionam com o site publicado no Netlify.** Se quiser testar tudo no computador, instale o Netlify CLI (`npm install -g netlify-cli`) e rode `netlify dev`.

## Domínio próprio (opcional)

Registre `betinabackes.com.br` no https://registro.br (cerca de R$ 40 por ano) e adicione no Netlify em **Domain management → Add a domain**.
