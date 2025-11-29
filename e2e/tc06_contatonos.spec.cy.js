// TC06 - Contact Us Form
describe('TC06 - Contact Us Form', () => {

  it('Should submit Contact Us form successfully', () => {

    // 1. Visit Website
    cy.visit('https://automationexercise.com');

    // 2. Confirm homepage loaded
    cy.get('a[href="/"]', { timeout: 15000 }).should('be.visible');

    // 3. Click Contact Us via stable selector
    cy.get('a[href="/contact_us"]', { timeout: 15000 })
      .scrollIntoView()
      .click({ force: true });

    // 4. Verify GET IN TOUCH
    cy.contains('Get In Touch', { timeout: 15000 })
      .should('be.visible');

    // 5. Fill contact form
    cy.get('[data-qa="name"]').type('Kauê Teste');
    cy.get('[data-qa="email"]').type('kaue@example.com');
    cy.get('[data-qa="subject"]').type('Assunto Cypress');
    cy.get('[data-qa="message"]').type('Mensagem automática via Cypress.');

    // 6. Upload file
    cy.get('input[type="file"]').selectFile('cypress/fixtures/teste.txt');

    // 7. Submit
    cy.get('[data-qa="submit-button"]').click({ force: true });

    // 8. Accept alert
    cy.on('window:alert', (msg) => {
      expect(msg).to.include('Press OK to proceed!');
    });

    // 9. Verify success message
    cy.contains(
      'Success! Your details have been submitted successfully.',
      { timeout: 15000 }
    ).should('be.visible');

    // 10. Click Home button
    cy.get('#form-section a.btn.btn-success').click({ force: true });

    // 11. Verify returned to homepage
    cy.url().should('eq', 'https://automationexercise.com/');
  });

});
