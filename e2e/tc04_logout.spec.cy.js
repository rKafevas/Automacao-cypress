describe('TC04 - Logout User', () => {
  it('should login and logout successfully', () => {

    const randomEmail = `user${Date.now()}@mail.com`;
    const userPassword = "senha123";
    const userName = "Teste QA";

    // -------------------------------
    // ✨ PARTE 1 — REGISTRAR USUÁRIO
    // -------------------------------
    
    cy.visit('https://automationexercise.com');

    cy.contains('Home', { timeout: 10000 }).should('be.visible');

    cy.contains('Signup / Login').click();

    cy.contains('New User Signup!').should('be.visible');

    cy.get('[data-qa="signup-name"]').type(userName);
    cy.get('[data-qa="signup-email"]').type(randomEmail);
    cy.get('[data-qa="signup-button"]').click();

    // Página de criação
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

    // Confirma que está logado
    cy.contains('Logged in as', { timeout: 10000 }).should('be.visible');


    // -------------------------------
    // ✨ PARTE 2 — FAZER LOGOUT
    // -------------------------------

    cy.contains('Logout').click();

    // -------------------------------
    // ✨ PARTE 3 — VALIDAR LOGIN PAGE
    // -------------------------------

    cy.contains('Login to your account', { timeout: 10000 }).should('be.visible');
    
    // Também pode validar pela URL:
    cy.url().should('include', '/login');

  });
});
