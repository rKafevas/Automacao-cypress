# 🧪 Testes Automatizados com Cypress -- AutomationExercise

Este repositório contém um conjunto completo de testes automatizados
desenvolvidos em **Cypress**, utilizando como base o site
**https://automationexercise.com**, uma plataforma pública destinada ao
treinamento de automação web.

Os testes cobrem fluxos essenciais de um e-commerce, incluindo cadastro,
login, busca, contato, carrinho, checkout e outros cenários exigidos
pela disciplina.

O grupo é composto por:

Lucas Natan de Arruda Cavalcante 01695047
Davi Carlos da Silva Oliveira 01706558
Washington Oliveira Alves 01542797
Adriel Rubem Oliveira de Brito 01698489
Kauê Felipe de Vasconcelos - 01755410
Pedro Victor dos Santos Silva - 01693960

------------------------------------------------------------------------

## 📂 Estrutura do Projeto

    Projeto-Cypress/
     ├── cypress/
     │   ├── e2e/
     │   │   ├── tc01_*.spec.cy.js
     │   │   ├── tc02_*.spec.cy.js
     │   │   ├── ...
     │   │   ├── tc15_pedido.spec.cy.js
     │   │   └── ...
     │   ├── fixtures/
     │   │   ├── user.json
     │   │   ├── teste.txt
     │   │   └── ...
     │   ├── support/
     │   │   ├── commands.js
     │   │   └── e2e.js
     │   └── downloads/
     ├── cypress.config.js
     ├── package.json
     └── README.md

------------------------------------------------------------------------

## 🚀 Tecnologias utilizadas

-   **Node.js**
-   **Cypress 12+**
-   **JavaScript**
-   **Mocha / Chai**

------------------------------------------------------------------------

## 🧷 Pré-requisitos

Antes de rodar o projeto, instale:

-   Node.js (versão 14+)
-   NPM ou Yarn

------------------------------------------------------------------------

## 📥 Instalação

Clone o repositório:

``` bash
git clone https://github.com/seu-usuario/seu-repositorio.git
cd seu-repositorio
```

Instale as dependências:

``` bash
npm install
```

------------------------------------------------------------------------

## ▶ Como executar os testes

### **Abrir interface visual do Cypress**

``` bash
npx cypress open
```

### **Executar todos os testes no modo headless**

``` bash
npx cypress run
```

------------------------------------------------------------------------

## 📝 Casos de Teste Implementados

-   TC05 -- Register User with existing email\
-   TC06 -- Contact Us Form\
-   TC08 -- Verify All Products and Product Details\
-   TC09 -- Search Product\
-   TC10 -- Verify Subscription in Home Page\
-   TC15 -- Place Order: Register before Checkout

------------------------------------------------------------------------

## ✨ Boas práticas aplicadas

-   Uso de locators estáveis\
-   Separação de fixtures\
-   Timeout customizado\
-   Estrutura padronizada

------------------------------------------------------------------------

## 👨‍🏫 Sobre o projeto

Projeto acadêmico de **Testes Automatizados / Qualidade de Software**
usando Cypress.

------------------------------------------------------------------------

## 📄 Licença

Este projeto é livre para uso acadêmico e estudo.
