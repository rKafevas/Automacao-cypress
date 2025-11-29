describe('TC02 - Login User with correct email and password', () => {
  it('should register, login and delete the user', () => {

    const randomEmail = `user${Date.now()}@mail.com`;
    const userPassword = "senha123";
    const userName = "Teste QA";

    // -------------------------------
    // ✨ PARTE 1 — REGISTRAR O USUÁRIO
    // -------------------------------

    cy.visit('https://automationexercise.com');

    cy.contains('Home', { timeout: 10000 }).should('be.visible');

    cy.contains('Signup / Login').click();

    cy.contains('New User Signup!').should('be.visible');

    cy.get('[data-qa="signup-name"]').type(userName);
    cy.get('[data-qa="signup-email"]').type(randomEmail);

    cy.get('[data-qa="signup-button"]').click();

    // Garante que entrou na página de criação
    cy.url().should('include', '/signup');
    cy.get('#id_gender1').should('be.visible');

    cy.get('#id_gender1').check();
    cy.get('#password').type(userPassword);
    cy.get('#days').select('10');
    cy.get('#months').select('June');
    cy.get('#years').select('1998');

    cy.get('#newsletter').check();
    cy.get('#optin').check();

    cy.get('#first_name').type('Nome');
    cy.get('#last_name').type('Sobrenome');
    cy.get('#company').type('Empresa X');
    cy.get('#address1').type('Rua Teste 123');
    cy.get('#address2').type('Apto 99');
    cy.get('#country').select('Canada');
    cy.get('#state').type('Ontario');
    cy.get('#city').type('Toronto');
    cy.get('#zipcode').type('12345000');
    cy.get('#mobile_number').type('11999998888');

    cy.get('[data-qa="create-account"]').click();

    cy.contains('Account Created!').should('be.visible');

    cy.get('[data-qa="continue-button"]').click();

    cy.contains('Logged in as').should('be.visible');

    // -------------------------------
    // ✨ PARTE 2 — LOGIN COM O USUÁRIO
    // -------------------------------

    cy.contains('Logout').click();

    cy.contains('Login to your account').should('be.visible');

    // 6 – login com dados corretos
    cy.get('[data-qa="login-email"]').type(randomEmail);
    cy.get('[data-qa="login-password"]').type(userPassword);

    cy.get('[data-qa="login-button"]').click();

    // 8 – verificar login
    cy.contains('Logged in as', { timeout: 15000 }).should('be.visible');

    // -----------------------------------
    // ✨ PARTE 3 — DELETAR A CONTA
    // -----------------------------------

    cy.contains('Delete Account').click();

    cy.contains('Account Deleted!', { timeout: 15000 }).should('be.visible');

    cy.get('[data-qa="continue-button"]').click();
  });
});
