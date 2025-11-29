
describe('TC03 - Login User with incorrect email and password', () => {
  it('should show error message when credentials are incorrect', () => {
    
    // 1-2
    cy.visit('https://automationexercise.com');

    // 3
    cy.contains('Home', { timeout: 10000 }).should('be.visible');

    // 4
    cy.contains('Signup / Login').click();

    // 5
    cy.contains('Login to your account', { timeout: 10000 })
      .should('be.visible');

    // 6 — Inserir email e senha incorretos
    cy.get('[data-qa="login-email"]').type(`email_inexistente${Date.now()}@mail.com`);
    cy.get('[data-qa="login-password"]').type('senhaErrada123');

    // 7 — Botão de login
    cy.get('[data-qa="login-button"]').click();

    // 8 — Verificar a mensagem de erro
    cy.contains('Your email or password is incorrect!', { timeout: 10000 })
      .should('be.visible');
  });
});
