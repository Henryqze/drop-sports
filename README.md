# DROP SPORTS 🏊‍♂️🚴‍♂️🏃‍♂️

### Plataforma de Treinamento e Consultoria Esportiva

**Status:** Frontend V1 concluído | Backend em planejamento e desenvolvimento

## 📌 Sobre o projeto

O **Drop Sports** é um projeto comercial desenvolvido para um profissional de Educação Física, com o objetivo de apresentar seus serviços, modalidades esportivas e consultorias em uma plataforma moderna, responsiva e preparada para futuras integrações.

O projeto começou como um site institucional, mas foi planejado para evoluir para uma plataforma de gerenciamento esportivo, com autenticação, acompanhamento de alunos, administração de conteúdo e funcionalidades de gamificação.

Além da entrega ao cliente, o desenvolvimento representa uma oportunidade de aplicar conhecimentos de Engenharia de Software em um projeto real, envolvendo arquitetura, desenvolvimento frontend, APIs REST, persistência de dados e segurança.

## 🛠️ Tecnologias

**Frontend — implementado**
- React
- JavaScript
- Vite
- HTML5 e CSS3
- React Router
- Lucide React

**Backend — planejado**
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- API REST
- Maven

**Ferramentas**
- IntelliJ IDEA
- Git e GitHub
- Figma

## ✅ Funcionalidades implementadas

- Interface responsiva para dispositivos móveis, tablets e desktops.
- Página inicial com apresentação da marca.
- Apresentação das modalidades esportivas.
- Página de consultorias e serviços.
- Apresentação do profissional.
- Galeria de fotografias com transição automática na Home.
- Navegação entre páginas.
- Seção de perguntas frequentes com interação.
- Direcionamento para contato.

## 🚀 Roadmap do backend

As seguintes funcionalidades estão planejadas e ainda não devem ser consideradas implementadas:

- [ ] Criar a API REST com Java e Spring Boot.
- [ ] Configurar o banco de dados PostgreSQL.
- [ ] Implementar cadastro e autenticação de usuários.
- [ ] Criar permissões para administrador e alunos.
- [ ] Desenvolver painel administrativo.
- [ ] Implementar upload e gerenciamento de fotografias.
- [ ] Registrar interessados nos serviços esportivos.
- [ ] Desenvolver controle de alunos ativos.
- [ ] Criar dashboard administrativo.
- [ ] Estruturar histórico de treinos e sistema de pontuação.
- [ ] Integrar frontend e backend.
- [ ] Realizar testes e preparar a publicação em produção.

## 🏗️ Arquitetura planejada

O projeto seguirá uma arquitetura com separação entre frontend e backend.

**Frontend (React):** responsável pela interface, navegação e comunicação com a API.

**Backend (Spring Boot):** responsável pelas regras de negócio, autenticação, gerenciamento de usuários, alunos e informações da plataforma.

**Banco de dados (PostgreSQL):** responsável pela persistência dos dados.

**Armazenamento de imagens:** entrega de fotografias públicas pelo Cloudinary, com os Public IDs definidos na configuração do frontend.

Essa organização permitirá expandir o sistema com novas páginas e funcionalidades.

## 📁 Estrutura atual do frontend

```text
src/
├── assets/
├── components/
│   ├── Cards.jsx
│   └── Layout.jsx
├── data/
│   ├── content.js
│   └── fotos.js
├── pages/
│   ├── Home.jsx
│   ├── Treinos.jsx
│   ├── Consultorias.jsx
│   ├── Galeria.jsx
│   ├── NosConheca.jsx
│   └── Contato.jsx
├── main.jsx
└── styles.css
```

## 💻 Executando localmente

**Pré-requisitos:** Node.js e npm instalados.

Clone o repositório:

```bash
git clone https://github.com/Henryqze/drop-sports.git
```

Entre na pasta do projeto:

```bash
cd drop-sports
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço local informado pelo Vite, normalmente:

`http://localhost:5173/`

### Variáveis de ambiente

O arquivo `.env.example` apresenta as configurações previstas para o projeto.

Para criar um arquivo local de configuração, copie o exemplo para `.env` e ajuste os valores necessários.

A integração com a API Spring Boot ainda está planejada.

## Fotos no Cloudinary

O catálogo padrão usa as imagens públicas da conta `trbbisdp`, incluindo o favicon, e funciona com a configuração padrão do Vite. Para trocar a conta ou as fotos, use as variáveis opcionais listadas em `.env.example`. Informe o identificador da imagem que aparece na URL de entrega, incluindo a pasta quando ela fizer parte do ID.

| Variável | Imagem |
| --- | --- |
| `VITE_CLOUDINARY_HOME_ID` | Foto institucional na página inicial |
| `VITE_CLOUDINARY_TRAINER_ID` | Foto do treinador em Nos conheça |
| `VITE_CLOUDINARY_NUTRITION_PROFILE_ID` | Retrato da nutricionista |
| `VITE_CLOUDINARY_NUTRITION_PREMIUM_ID` | Foto da seção Planos Premium |
| `VITE_CLOUDINARY_GALLERY_IDS` | IDs separados por vírgulas, na ordem da Galeria e do carrossel da Home |

Execute `npm run build` após alterar a configuração. A Galeria e o carrossel da Home consomem a lista exportada em `src/data/fotos.js`. Uma futura integração REST pode alimentar as duas interfaces com o mesmo formato de item, com `key` para a identificação e `publicId` para a entrega da foto pelo Cloudinary.

As variáveis `VITE_*` ficam visíveis no frontend publicado. Use somente o cloud name e os Public IDs. Guarde as credenciais da conta fora dessas variáveis.

### Vercel

Selecione o diretório que contém `package.json` como raiz do projeto na Vercel e use o preset Vite. O comando de build é `npm run build`, com saída em `dist`. O arquivo `vercel.json` permite abrir ou recarregar rotas internas, como `/nutricao`, diretamente.

## 📈 Evolução do projeto

O Drop Sports está sendo desenvolvido de maneira incremental, com foco na entrega de funcionalidades utilizáveis e na possibilidade de expansão.

O frontend constitui a primeira etapa. As próximas fases envolverão a implementação das regras de negócio, persistência de dados, autenticação e integração entre os serviços.

## 👨‍💻 Desenvolvedor

**Pedro Henryque Souza de Medeiros**

Estudante de Engenharia de Software, com foco em desenvolvimento backend utilizando Java e Spring Boot.

GitHub: [@Henryqze](https://github.com/Henryqze)

---

**Drop Sports — Ciência aplicada ao movimento. Evolução construída com propósito.**
