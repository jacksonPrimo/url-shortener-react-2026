# Shortlink Application - Frontend

Este é o projeto frontend para o Dashboard de Gerenciamento de Links (Encurtador de URLs), desenvolvido como parte de um teste técnico.

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as ferramentas mais modernas do ecossistema React:

-   **[React 19](https://react.dev/)**: Biblioteca principal para construção da interface.
-   **[Vite](https://vitejs.dev/)**: Ferramenta de build extremamente rápida.
-   **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática para JavaScript, garantindo maior segurança e facilidade na manutenção do código.
-   **[Tailwind CSS (v4)](https://tailwindcss.com/)**: Framework utility-first para estilização de interface ágil e responsiva.
-   **[React Router DOM (v7)](https://reactrouter.com/)**: Gerenciamento de rotas e navegação da aplicação (SPA).
-   **[React Hook Form](https://react-hook-form.com/)** junto com **[Zod](https://zod.dev/)**: Para criação de formulários performáticos com validação rigorosa de esquemas de dados.
-   **[Axios](https://axios-http.com/)**: Cliente HTTP para comunicação com a API backend.
-   **[Recharts](https://recharts.org/)**: Biblioteca para renderização de gráficos estruturados, utilizada para visualizar as estatísticas de cliques nos links.
-   **[React Toastify](https://fkhadra.github.io/react-toastify/)**: Notificações em formato de toast para excelente feedback visual ao usuário.
-   **[Heroicons](https://heroicons.com/)**: Conjunto de ícones elegantes disponibilizado pela equipe do Tailwind.

## 📁 Estrutura do Projeto

A estrutura principal do código dentro de `src/` está organizada da seguinte forma:

```text
src/
├── assets/          # Arquivos estáticos e imagens
├── components/      # Componentes reutilizáveis (UI) da aplicação
├── lib/             # Utilitários e configurações globais (ex: instância do dev/Axios)
├── pages/           # Organização do layout pelas páginas principais 
│   ├── auth/        # Telas de Autenticação (Login e Registro)
│   ├── dashboard/   # Página principal do sistema (Dashboard com Tabela e Gráficos)
│   └── redirect/    # Lógica de redirecionamento de link encurtado
├── services/        # Configuração e integração das rotas de consumo com a API
├── App.tsx          # Ponto central de roteamento da aplicação
└── main.tsx         # Ponto de entrada ("Entrypoint") central do arquivo React
```

## 🛠️ Como Executar

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado na sua máquina (versão recomendada: LTS mais recente).

### Passo a passo

1. **Instale as dependências:**
Na raiz do projeto frontend, execute para instalar os pacotes necessários:
```bash
npm install
```

2. **Configuração de Variáveis de Ambiente:**
Crie um arquivo `.env` na raiz do projeto (mesma pasta deste arquivo README) baseado em um eventual arquivo `.env.example`, preenchendo a variável da API:
```env
VITE_API_BASE_URL=http://localhost:3000
```
*(Altere a porta caso a sua API backend esteja rodando de forma diferente, respeitando o formato definido no serviço de frontend).*

3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

4. **Acesse a aplicação:**
O script iniciará o servidor Vite (normalmente rodando em `http://localhost:5173/`). Abra este endereço em seu navegador e o site começará a ser recarregado com o desenvolvimento.

## ✍️ Scripts Disponíveis

No diretório do projeto local, você pode executar:

-   `npm run dev`: Executa a aplicação em ambiente de desenvolvimento habilitando Hot Module Replacement (HMR).
-   `npm run build`: Compila o TypeScript e gera os arquivos finais estáticos na pasta de lançamento `dist` por meio do Vite build.
-   `npm run lint`: Inspeciona o código base de acordo com os padrões definidos pelo ESLint.
-   `npm run preview`: Inicia de forma local para teste e visualização dos arquivos minificados gerados dentro da pasta `dist`.

## 🛡️ Principais Funcionalidades Visuais Construídas

- **Autenticação Segura:** Formulários consolidados de Login e Cadastro para acesso de conta.
- **Painel de Controle:** Visualização ampla e gerencialmente acessível de URLs curtas e de toda a integração.
- **Paginação:** Lógica de interface de listagem para de facilitar controle dos links, em especial se o número de itens for estendido.
- **Criação Rápida de Encurtador:** Modal simples na estrutura do App que valida se todo o formato está seguro no padrão de criação via Zod.
- **Métricas Visuais:** Visão gerencial mostrando a performance do clique via gráficos usando a composição avançada do Recharts.
