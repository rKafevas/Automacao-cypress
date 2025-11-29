describe('TC09 - Search Product', () => {

  it('should search for a product and display results', () => {

    // 1-2
    cy.visit('https://automationexercise.com');

    // 3 - Home page visible
    cy.contains('Home', { timeout: 10000 })
      .should('be.visible');

    // 4 - Products page
    cy.contains('Products', { timeout: 15000 })
      .scrollIntoView()
      .click({ force: true });

    // 5 - Verify ALL PRODUCTS page opened
    cy.contains('All Products', { timeout: 15000 })
      .should('be.visible');

    // 6 - Enter product name and search
    cy.get('#search_product').type('Dress');
    cy.get('#submit_search').click();

    // 7 - Validate SEARCHED PRODUCTS title
    cy.contains('Searched Products', { timeout: 15000 })
      .should('be.visible');

    // 8 - Validate that results exist
    cy.get('.features_items .col-sm-4')
      .should('have.length.greaterThan', 0);

  });

});
