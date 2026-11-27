# Horizonte Agência de Viagens — Landing page

Landing page estática (HTML, CSS e JavaScript puros) da **Horizonte Agência de Viagens**, Montes Claros - MG.
Sem backend, banco de dados, login ou painel: tudo roda no navegador e os botões levam direto ao WhatsApp.

## Rodar localmente
Abra `index.html` no navegador. Ou, com um servidor local:

```bash
python3 -m http.server 8000   # depois acesse http://localhost:8000
```

## Publicar no GitHub Pages
1. Crie o repositório e envie estes arquivos para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Landing page Horizonte Agência de Viagens"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   git push -u origin main
   ```
2. No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
3. O site fica em `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`.

> Ao publicar com domínio próprio, troque (ou adicione) no `<head>` do `index.html` uma tag
> `<meta property="og:image" content="https://SEU-DOMINIO/assets/img/logo-original.jpg">` para a prévia em redes sociais.

## Como alterar preços e informações → `js/dados.js`
Cada destino tem um bloco marcado `▼▼▼ PREÇOS DESTE PACOTE ▼▼▼`:

```js
promocao: "",             // etiqueta na caixa de preço (ex.: "BLACK NOVEMBER")
parcelas: 10,             // "em até 10x"
condicaoPagamento: "sem juros",
precoPorPessoa: 1390,     // "a partir de R$ 1.390,00 por pessoa"  (ou "1.390,00")
valorParcela: "",         // opcional: mostra "10x sem juros de R$ ..."
precoVista: "",           // opcional: mostra "ou R$ ... à vista"
```
No mesmo bloco: `etiquetaFoto`, `dataIda`, `dataVolta`, `outrasDatas`, `dataCotacao`, `origem`, `complementoNome`.
Campo vazio não aparece. Sem preço, o card mostra "Consulte o valor". O site não calcula nada: exibe o que está escrito.
Depois de editar, faça `git commit` e `git push` para atualizar o site.

Também em `js/dados.js`: telefone e links, mensagens do WhatsApp, avaliações, feedbacks (prints) e perguntas frequentes.

## Escolha do local de embarque
- **Montes Claros - MG:** os pacotes aparecem normalmente.
- **Outros locais de embarque:** os pacotes ficam ocultos e aparece um aviso destacado com o botão
  "Consultar valores de outros embarques" (mensagem em `CONFIG.mensagemOutrosEmbarques`).
- `CONFIG.exigirEmbarqueParaVerPacotes`: `true` = pacotes só aparecem após a escolha do embarque.

## Feedbacks em imagens
Coloque as imagens em `assets/img/feedbacks/` e liste-as em `FEEDBACKS` (`js/dados.js`). Lista vazia = seção oculta.

## Estrutura
```
index.html
css/style.css
js/dados.js        ← conteúdo editável (preços, textos, avaliações, FAQ)
js/app.js          ← comportamento (carrosséis, filtros, embarque, WhatsApp)
assets/img/        ← logo, favicon e fotos dos destinos (pasta por destino)
DESIGN.md          ← paleta, tipografia e componentes
```

## Créditos técnicos
Fontes: Marcellus e Figtree (Google Fonts). Ícones em SVG inline. Sem dependências ou etapa de build.
