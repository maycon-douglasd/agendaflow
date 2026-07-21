# AgendaFlow

Sistema web de gerenciamento de agendamentos desenvolvido para facilitar o agendamento de serviços e o gerenciamento de atendimentos por meio de um painel administrativo.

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
- Mensagens de sucesso e erro utilizando componente personalizado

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

O projeto está organizado utilizando componentização, separação entre área pública e administrativa e integração com o Firebase.

### Principais diretórios

- **src/components** → Componentes reutilizáveis da interface
- **src/pages** → Páginas da aplicação
- **src/routes** → Gerenciamento das rotas
- **src/services** → Serviços e integração com o Firebase
- **src/styles** → Estilos globais da aplicação

---

# Inteligência Artificial no Desenvolvimento

Durante o desenvolvimento foi utilizada a ferramenta **ChatGPT (OpenAI)** como apoio para:

- planejamento da arquitetura;
- revisão de código;
- documentação;
- discussão de soluções técnicas;
- sugestões de boas práticas.

A Inteligência Artificial foi utilizada apenas como ferramenta de apoio. Todas as decisões de arquitetura, implementação, testes, validações e organização do projeto foram realizadas pelo autor.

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

# Credenciais de Teste

Para facilitar a avaliação do projeto, utilize as credenciais abaixo:

**E-mail**

```text
admin@agendaflow.com
```

**Senha**

```text
123456
```

> Caso prefira utilizar outro usuário, basta criar uma nova conta através do Firebase Authentication.

---

# Decisões Técnicas

Durante o desenvolvimento foram adotadas as seguintes práticas:

- utilização do React com Vite para maior desempenho;
- separação entre área pública e administrativa;
- componentização da interface;
- utilização de CSS Modules para isolamento dos estilos;
- Firebase Authentication para autenticação;
- Cloud Firestore para armazenamento dos dados;
- React Router DOM para gerenciamento das rotas;
- reutilização de componentes para reduzir duplicação de código;
- foco em simplicidade, organização e facilidade de manutenção.

---

# Responsividade

A aplicação foi desenvolvida para funcionar corretamente em diferentes tamanhos de tela, incluindo computadores, tablets e dispositivos móveis.

---

# Autor

Desenvolvido por **Maycon Douglas**

GitHub:
https://github.com/maycon-douglasd
