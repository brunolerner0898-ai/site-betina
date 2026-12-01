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
| `content/site.json` | Todos os textos do site (editados pelo painel) |
| `privado/materiais.json` | Lista de materiais exclusivos (editada pelo painel) |
| `privado/arquivos/` | Arquivos exclusivos. **Ninguém acessa direto**, só pela área do cliente |
| `netlify/functions/materiais.js` | Código no servidor que confere o login antes de entregar os materiais |
| `netlify.toml` | Configuração do Netlify (bloqueia a pasta `privado`) |
| `emails/` | Modelos dos e-mails em português (confirmação, nova senha, convite) |
| `admin/` | Painel de administrador |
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

Como qualquer pessoa pode se cadastrar, é preciso garantir que **só a Betina** entre no painel `/admin`:

1. Em **Identity → Services → Git Gateway → Edit settings**, preencha o campo **Roles** com `admin` e salve
2. Vá na aba **Identity** do projeto e clique em **Invite users**. Coloque o e-mail da Betina
3. Depois que ela aceitar o convite (Passo 6), clique no nome dela na lista de usuários → **Edit settings** → em **Roles**, escreva `admin` → **Save**

Sem o passo 1, um cliente cadastrado conseguiria editar o site.

**Teste:** crie uma conta de cliente com outro e-mail e tente entrar em `/admin`. Ela **não** deve conseguir salvar nada.

## Passo 5: E-mails em português

Em **Identity → Emails**, edite cada modelo e preencha o **Path to template**:

| Modelo | Assunto sugerido | Path to template |
|---|---|---|
| Invitation | Você foi convidado(a) | `/emails/convite.html` |
| Confirmation | Confirme seu e-mail | `/emails/confirmacao.html` |
| Recovery | Crie uma nova senha | `/emails/recuperacao.html` |

## Passo 6: A Betina aceita o convite

1. Ela recebe o e-mail de convite e clica em **Aceitar convite**
2. Cria a senha na tela que abre
3. Você coloca o papel `admin` nela (Passo 4, item 3)
4. Ela acessa `/admin`, faz login com o mesmo e-mail e senha, e pronto

---

## Como funciona para o cliente

1. Clica em **Área do cliente** no menu do site
2. Em **Criar conta**, preenche nome, e-mail e senha
3. Recebe um e-mail e clica em **Confirmar e-mail**
4. Já cai logado na área do cliente, com os materiais para baixar
5. Se esquecer a senha, usa **Esqueci minha senha** e recebe um link por e-mail

O cliente também pode trocar a senha e sair da conta. Quem não está logado não consegue ver a lista nem baixar os arquivos.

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

1. Acesse `/admin` e faça login
2. Clique em **Site** e depois em **Conteúdo do site**
3. Edite as seções (Topo, Sobre, Serviços, Trajetória, Contato...) e clique em **Publicar**

## Ainda falta preencher (pelo painel)

- [ ] Foto (Sobre → Foto)
- [ ] E-mail e WhatsApp reais (Contato)
- [ ] LinkedIn e Instagram (Contato). Se ficarem vazios, não aparecem no site
- [ ] Números reais (Sobre → Números). Se apagar todos, a parte some
- [ ] Períodos da trajetória
- [ ] Materiais reais da área do cliente

---

## Testar no computador (opcional)

Clicar duas vezes no `index.html` não funciona, porque o navegador bloqueia a leitura dos arquivos de dados. Use a extensão **Live Server** do VS Code ou rode `python -m http.server` nesta pasta.

**O cadastro, o login e os materiais só funcionam com o site publicado no Netlify.** Se quiser testar tudo no computador, instale o Netlify CLI (`npm install -g netlify-cli`) e rode `netlify dev`.

## Domínio próprio (opcional)

Registre `betinabackes.com.br` no https://registro.br (cerca de R$ 40 por ano) e adicione no Netlify em **Domain management → Add a domain**.
