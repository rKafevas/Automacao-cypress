describe('TC01 - Register User Automatically', () => {
  it('should register a user and save credentials', () => {

    const randomEmail = `user${Date.now()}@mail.com`;
    const userPassword = "senha123";
    const userName = "Teste QA";

    // 1-2
    cy.visit('https://automationexercise.com');

    cy.contains('Home', { timeout: 10000 }).should('be.visible');

    // 4
    cy.contains('Signup / Login').click();

    // 5
    cy.contains('New User Signup!').should('be.visible');

    // 6
    cy.get('[data-qa="signup-name"]').type(userName);
    cy.get('[data-qa="signup-email"]').type(randomEmail);

    // 7
    cy.get('[data-qa="signup-button"]').click();

    // 8 — garante que a página carregou
    cy.url().should('include', '/signup');
    cy.get('#id_gender1').should('be.visible');

    // 9
    cy.get('#id_gender1').check();
    cy.get('#password').type(userPassword);
    cy.get('#days').select('10');
    cy.get('#months').select('June');
    cy.get('#years').select('1998');

    cy.get('#newsletter').check();
    cy.get('#optin').check();

    // 12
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

    // 13
    cy.get('[data-qa="create-account"]').click();

    // 14
    cy.contains('Account Created!').should('be.visible');

    // 15
    cy.get('[data-qa="continue-button"]').click();

    cy.visit('https://automationexercise.com');

    // 16
    cy.contains('Logged in as', { timeout: 10000 }).should('be.visible');

    // 🔥 SALVA O USUÁRIO PARA O TC02
    cy.writeFile('cypress/fixtures/users.json', {
      email: randomEmail,
      password: userPassword,
      name: userName
    });

    // 17-18
    cy.contains('Delete Account').click();
    cy.contains('Account Deleted!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });
});
