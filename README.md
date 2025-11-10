# Prova CI - Lucas Roberto Miranda Nascimento

[![CI Pipeline](https://github.com/LucasRbnc/prova-ci-Lucas-Roberto-Miranda-Nascimento/actions/workflows/ci.yml/badge.svg)](https://github.com/LucasRbnc/prova-ci-Lucas-Roberto-Miranda-Nascimento/actions/workflows/ci.yml)

## 📋 Descrição

Este projeto foi desenvolvido como parte da avaliação de Integração Contínua (CI), demonstrando a configuração e uso do GitHub Actions para automatizar testes e validações de código.

O projeto consiste em uma aplicação Node.js simples com funções de calculadora e utilitários, com foco principal no pipeline de CI/CD.

## 🎯 Objetivos da Avaliação

- ✅ Configurar um pipeline de CI com GitHub Actions
- ✅ Automatizar execução de testes
- ✅ Validar builds automaticamente
- ✅ Demonstrar boas práticas de desenvolvimento

## 🚀 Tecnologias Utilizadas

- **Node.js**: Runtime JavaScript
- **Jest**: Framework de testes unitários
- **GitHub Actions**: Ferramenta de CI/CD

## 📁 Estrutura do Projeto

```
prova-ci-Lucas-Roberto-Miranda-Nascimento/
├── .github/
│   └── workflows/
│       └── ci.yml              # Configuração do pipeline CI
├── src/
│   ├── calculator.js           # Classe calculadora
│   ├── utils.js                # Funções utilitárias
│   └── index.js                # Arquivo principal
├── __tests__/
│   ├── calculator.test.js      # Testes da calculadora
│   └── utils.test.js           # Testes dos utilitários
├── package.json                # Dependências e scripts
└── README.md                   # Documentação
```

## 🔧 Como Rodar Localmente

### Pré-requisitos

- Node.js (versão 18.x ou superior)
- npm (gerenciador de pacotes)

### Passo a Passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/LucasRbnc/prova-ci-Lucas-Roberto-Miranda-Nascimento.git
   cd prova-ci-Lucas-Roberto-Miranda-Nascimento
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute os testes**
   ```bash
   npm test
   ```

4. **Execute os testes com cobertura**
   ```bash
   npm run test:coverage
   ```

5. **Execute o projeto**
   ```bash
   npm start
   ```

6. **Execute os testes em modo watch (desenvolvimento)**
   ```bash
   npm run test:watch
   ```

## 🔄 Pipeline de CI/CD

### Funcionamento do Pipeline

O pipeline está configurado no arquivo `.github/workflows/ci.yml` e é executado automaticamente nas seguintes situações:

- ✅ **Push na branch `main`**: Toda vez que código é enviado para a branch principal
- ✅ **Pull Request para `main`**: Quando um PR é aberto visando a branch principal

### Etapas do Pipeline

1. **Checkout do código**: Clona o repositório
2. **Configuração do Node.js**: Prepara o ambiente com Node.js (versões 18.x e 20.x)
3. **Instalação de dependências**: Executa `npm ci` para instalar pacotes
4. **Execução de testes**: Roda `npm test` para validar o código
5. **Geração de cobertura**: Cria relatório de cobertura dos testes
6. **Upload de artefatos**: Armazena relatórios de cobertura
7. **Verificação do build**: Testa a execução do projeto

### Matriz de Testes

O pipeline testa o projeto em **múltiplas versões** do Node.js:
- Node.js 18.x
- Node.js 20.x

Isso garante compatibilidade entre diferentes versões.

### Status do Pipeline

O status da última execução pode ser visualizado através do badge no topo deste README ou na aba **Actions** do repositório.

- ✅ **Success**: Todos os testes passaram
- ❌ **Failed**: Algum teste falhou ou ocorreu erro no build

## 📊 Testes Implementados

### Calculator (calculator.test.js)
- ✅ Testes de adição (números positivos, negativos e zero)
- ✅ Testes de subtração (números positivos, negativos e iguais)
- ✅ Testes de multiplicação (números positivos, negativos e zero)
- ✅ Testes de divisão (números positivos, negativos e divisão por zero)

### Utils (utils.test.js)
- ✅ Testes de número par/ímpar (positivos, negativos e zero)
- ✅ Testes de números primos (primos, não primos e negativos)
- ✅ Testes de fatorial (números positivos e negativos)

## 📝 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm test` | Executa todos os testes |
| `npm run test:watch` | Executa testes em modo watch |
| `npm run test:coverage` | Gera relatório de cobertura |
| `npm start` | Executa o projeto |

## 🎓 Critérios de Avaliação Atendidos

- ✅ **Configuração correta do YAML**: Arquivo `ci.yml` configurado adequadamente
- ✅ **Execução automática**: Pipeline acionado em push e pull request
- ✅ **Testes bem-sucedidos**: Todos os testes passando
- ✅ **Organização do projeto**: Estrutura clara e scripts configurados no `package.json`
- ✅ **Documentação**: README completo com instruções claras

## 🐛 Simulando Falhas

Para testar o comportamento do pipeline quando há falhas, você pode:

1. Modificar um teste para falhar propositalmente
2. Fazer commit e push
3. Observar o status "failed" no GitHub Actions

Exemplo:
```javascript
// Em calculator.test.js
test('deve somar dois números positivos corretamente', () => {
  expect(calculator.add(5, 3)).toBe(9); // ❌ Falha proposital (deveria ser 8)
});
```

## 👤 Autor

**Lucas Roberto Miranda Nascimento**

## 📄 Licença

Este projeto está sob a licença MIT.

---

💡 **Dica**: Para ver o histórico completo de execuções do pipeline, acesse a aba **Actions** do repositório no GitHub.
