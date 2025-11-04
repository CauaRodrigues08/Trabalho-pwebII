# Blog com Autenticação — Projeto Fullstack
Este projeto é um blog simples com autenticação, onde usuários podem se cadastrar, fazer login, criar posts, comentar em posts existentes e fazer logout. Foi desenvolvido para a disciplina de Programação Web II, do curso Técnico Integrado em Informática, do IFCE.

## Tecnologias Utilizadas
### Backend
- Node.js
- Express
- Prisma ORM
- SQLite
- JWT (JSON Web Token)

### Frontend
- React
- React Router
- Axios
- Tailwind CSS

## Estrutura geral do projeto  
(A estrutura a seguir ignora arquivos como json, env, de configuração, etc.)  
  
Trabalho-pwebII/  
├── backend/  
├──├── prisma/  
├──├── src/  
├──├──├── controllers/  
├──├──├── services/  
├──├──├── middlewares/  
├──├──├── routes/  
├──├──├── app.js  
├──├── server.js  
├── frontend/  
├──├── src/  
├──├──├── components/  
├──├──├── pages/  
├──├──├── services/  
├──├──├── app.jsx  
├──├──├── index.css  
├──├──├── main.jsx  
├──├── index.html  
├── README.md  

## Funcionalidades  
### Frontend
- Página de Todos os Posts com listagem
- Página de Criar Post
- Página de Post Individual com comentários
- Página de Cadastro
- Página de Login
- Validação de formulários e mensagens de erro amigáveis
- Logout automático e manual (limpa token do localStorage)

### Backend
- Cadastro e login com autenticação via JWT
- Criação e listagem de posts
- Criação e listagem de comentários
- Proteção de rotas com middleware de autenticação
- Banco de dados independente da aplicação, devido ao uso de ORM (Prisma) (Nota: isto se aplica majoritariamente a banco de dados relacionais; para não relacionais, limitações podem ocorrer)

### Autenticação
- O token JWT é armazenado no localStorage e enviado automaticamente via Axios em todas as requisições protegidas.

## Como rodar o projeto
Como o projeto é divido em Frontend e Backend, estes devem ser rodados separadamente para funcionar corretamente.  
Dentro da pasta principal, faça:  
### Backend
```bash
cd backend
npm install
npx prisma migrate dev
npm start
```
Após isso, volte para a pasta principal com `cd ..`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Após isso, acesse o localhost do frontend (provavelmente rodará em https://localhost:5173 ; em caso de dúvida, o terminal lhe dirá o localhost).  
**É isso, obrigado por passar aqui!**
