describe('TC10 - Verify Subscription in Home Page', () => {

  it('should verify subscription section and subscribe successfully', () => {

    // 1-2
    cy.visit('https://automationexercise.com');

    // 3 - Verify home page loaded
    cy.contains('Home', { timeout: 10000 })
      .should('be.visible');

    // 4 - Scroll to footer
    cy.scrollTo('bottom');

    // 5 - Verify SUBSCRIPTION text
    cy.contains('Subscription', { timeout: 15000 })
      .should('be.visible');

    // 6 - Enter email and click arrow
    const randomEmail = `sub${Date.now()}@mail.com`;

    cy.get('#susbscribe_email')
      .type(randomEmail);

    cy.get('#subscribe')
      .click();

    // 7 - Verify success message
    cy.contains('You have been successfully subscribed!', { timeout: 15000 })
      .should('be.visible');

  });

});
