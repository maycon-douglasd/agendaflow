
# AgendaFlow

Sistema web de gerenciamento de agendamentos desenvolvido para facilitar a marcação de serviços e o gerenciamento de atendimentos por meio de um painel administrativo.

O projeto foi desenvolvido com foco em organização, responsividade, experiência do usuário e boas práticas de desenvolvimento Front-end.

---

# Demonstração

**Repositório GitHub**

https://github.com/maycon-douglasd/agendaflow

**Aplicação em produção**

https://agendaflow-alpha.vercel.app

---

# Funcionalidades

## Área Pública

- Página inicial
- Login administrativo
- Agendamento de serviços
- Validação de campos
- Bloqueio de horários já ocupados
- Mensagens de sucesso e erro por meio de componente personalizado

## Área Administrativa

- Dashboard com indicadores
- Listagem de agendamentos
- Alteração do status dos atendimentos
- Cadastro automático de clientes
- Histórico de atendimentos por cliente

---

# Tecnologias Utilizadas

- React
- Vite
- JavaScript (ES6+)
- React Router DOM
- Firebase Authentication
- Cloud Firestore
- CSS Modules
- Git
- GitHub

---

# Arquitetura

O projeto utiliza componentização e separação entre as áreas pública e administrativa, além de integração com os serviços do Firebase.

### Principais diretórios

- **src/components** → Componentes reutilizáveis da interface
- **src/pages** → Páginas da aplicação
- **src/routes** → Gerenciamento das rotas
- **src/services** → Serviços e integração com o Firebase
- **src/styles** → Estilos globais da aplicação

---

# Inteligência Artificial no Desenvolvimento

Durante o desenvolvimento, o ChatGPT (OpenAI) foi utilizado como ferramenta de apoio em atividades como:

- Planejamento da arquitetura
- Revisão de código
- Documentação
- Discussão de soluções técnicas
- Sugestões de boas práticas

A implementação, as decisões técnicas, os testes, as validações e a organização do projeto foram conduzidos pelo autor, utilizando a inteligência artificial como apoio ao processo de desenvolvimento.

---

# Como Executar o Projeto

## Clonar o repositório

```bash
git clone https://github.com/maycon-douglasd/agendaflow.git
```

## Entrar na pasta

```bash
cd agendaflow
```

## Instalar as dependências

```bash
npm install
```

## Executar em modo de desenvolvimento

```bash
npm run dev
```

## Gerar a build de produção

```bash
npm run build
```

## Executar a versão de produção

```bash
npm run preview
```

---

# Acesso à Área Administrativa

A autenticação da aplicação utiliza o Firebase Authentication.

Para acessar a área administrativa, é necessário utilizar uma conta cadastrada e configurada no Firebase Authentication.

**Importante:** não publique senhas, credenciais de usuários ou informações privadas no repositório.

---

# Decisões Técnicas

Durante o desenvolvimento, foram adotadas as seguintes práticas:

- Utilização do React com Vite para estruturação da aplicação.
- Separação entre área pública e administrativa.
- Componentização da interface.
- CSS Modules para isolamento dos estilos.
- Firebase Authentication para autenticação de usuários.
- Cloud Firestore para armazenamento dos dados.
- React Router DOM para gerenciamento das rotas.
- Reutilização de componentes para reduzir duplicação de código.
- Organização do projeto com foco em manutenção e evolução.

---

# Responsividade

A aplicação foi desenvolvida para se adaptar a diferentes tamanhos de tela, incluindo computadores, tablets e dispositivos móveis.

---

# Autor

Desenvolvido por **Maycon Douglas**

**GitHub:**

https://github.com/maycon-douglasd
