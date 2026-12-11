
# ♡ LoveStory — Eternize seu amor

## 📖 Sobre o projeto

O LoveStory é uma aplicação web desenvolvida com
o objetivo de permitir a criação de páginas
românticas personalizadas de maneira simples,
gratuita e interativa.

O usuário pode registrar sua história de amor,
adicionar uma declaração especial, escolher uma
música e gerar um QR Code para compartilhar
a página com a pessoa amada.

O projeto foi desenvolvido para fins acadêmicos,
aplicando conhecimentos de desenvolvimento web,
programação e experiência do usuário.

## 🌐 Acesse o projeto

https://brunoporto01.github.io/nosso-amor/

## ✨ Funcionalidades

- Criação de páginas românticas personalizadas.
- Cadastro dos nomes do casal.
- Definição da data de início do relacionamento.
- Contador de relacionamento em tempo real.
- Declaração de amor personalizada.
- Integração com Spotify.
- Pré-visualização em tempo real.
- Quatro temas personalizados.
- Geração de link compartilhável.
- Geração automática de QR Code.
- Download do QR Code em formato PNG.
- Compartilhamento pelo WhatsApp.
- Layout responsivo para computadores e celulares.
- Criação gratuita e sem necessidade de cadastro.

## 🎨 Temas disponíveis

- Rosé
- Noturno
- Vermelho
- Dourado

## 💻 Tecnologias utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript
- QRCode.js
- Spotify Embed
- Base64URL
- GitHub Pages

### Backend experimental

Durante o desenvolvimento acadêmico, também foi
implementada uma versão com backend utilizando:

- Node.js
- Express.js
- SQLite
- Multer
- Sharp
- Helmet
- Express Rate Limit
- CORS
- Dotenv

Essa implementação permitiu explorar conceitos de
API REST, banco de dados, armazenamento de imagens,
validação de informações e segurança de aplicações.

A versão publicada utiliza uma arquitetura estática,
não dependendo da execução do backend.

## ⚙️ Como funciona

1. O usuário preenche o formulário de personalização.
2. O JavaScript valida as informações fornecidas.
3. Os dados são convertidos para o formato JSON.
4. As informações são codificadas em Base64URL.
5. Um link personalizado é gerado.
6. O sistema transforma o link em um QR Code.
7. Ao acessar o link ou escanear o QR Code,
   o navegador decodifica as informações e
   apresenta a página personalizada.

## 🏗️ Arquitetura da versão publicada

Usuário
    ↓
Formulário de personalização
    ↓
Validação das informações
    ↓
Conversão para JSON
    ↓
Codificação Base64URL
    ↓
Geração do link e QR Code
    ↓
Decodificação das informações
    ↓
Exibição da página personalizada

## 📂 Estrutura do projeto

    nosso-amor/
    ├── index.html
    ├── style.css
    ├── criar.html
    ├── criar.js
    ├── casal.html
    ├── casal.css
    ├── casal.js
    ├── sucesso.html
    ├── sucesso.css
    ├── sucesso.js
    ├── config.js
    ├── README.md
    └── backend/
        ├── server.js
        ├── database.js
        ├── upload.js
        ├── package.json
        └── .gitignore

## 🚀 Como executar

### Versão online

Acesse:

https://brunoporto01.github.io/nosso-amor/

### Versão local

1. Clone ou baixe o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo index.html com o Live Server.
4. Utilize normalmente as funcionalidades do site.

A versão estática não necessita de Node.js,
banco de dados ou instalação de dependências.

## 🔒 Privacidade e segurança

A versão publicada não armazena as histórias
em um banco de dados próprio.

As informações são codificadas no fragmento
do link personalizado.

Base64URL é uma técnica de codificação,
não sendo uma forma de criptografia.

Qualquer pessoa que possuir o link poderá
visualizar as informações da história.

Por esse motivo, não é recomendado inserir
informações pessoais confidenciais.

## 📌 Limitações da versão acadêmica

- Declarações limitadas a 300 caracteres.
- Limite de tamanho do link para geração do QR Code.
- Ausência de upload de fotos na versão publicada.
- Dependência de serviços externos para Spotify
  e carregamento da biblioteca QRCode.js.
- Ausência de autenticação de usuários.
- Ausência de banco de dados na versão publicada.
- Não é possível revogar um link já compartilhado.

## 🧪 Testes realizados

- [x] Carregamento do formulário.
- [x] Pré-visualização em tempo real.
- [x] Contador de caracteres.
- [x] Contador de relacionamento.
- [x] Personalização dos quatro temas.
- [x] Criação de história sem backend.
- [x] Carregamento da página de sucesso.
- [x] Geração de QR Code.
- [x] Download do QR Code.
- [x] Cópia do link.
- [x] Compartilhamento pelo WhatsApp.
- [x] Exibição da página personalizada.
- [x] Integração com Spotify.
- [x] Carregamento após atualização da página.
- [ ] Validação pública em diferentes dispositivos.

Resultado dos testes locais: 14 de 14 aprovados.

## 🔮 Melhorias futuras

- Upload de fotografias.
- Galeria de imagens personalizada.
- Cadastro e autenticação de usuários.
- Edição de histórias criadas.
- Armazenamento em banco de dados online.
- Geração de links mais curtos.
- Novos temas e animações.
- Personalização avançada do QR Code.

## 🎓 Objetivos acadêmicos

- Aplicar conhecimentos de HTML, CSS e JavaScript.
- Desenvolver interfaces responsivas.
- Trabalhar com manipulação do DOM.
- Implementar validação de formulários.
- Compreender codificação e decodificação de dados.
- Explorar integração com serviços externos.
- Compreender conceitos de frontend e backend.
- Utilizar Git e GitHub para versionamento.
- Realizar publicação de aplicações web.

---

Desenvolvido para fins acadêmicos.

♡ LoveStory — Toda história de amor merece
ser eternizada.
