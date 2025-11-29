describe('TC08 - Verify All Products and Product Detail Page', () => {

  it('should verify products page and product details', () => {

    // 1-2
    cy.visit('https://automationexercise.com');

    // 3 - Verify home page
    cy.contains('Home', { timeout: 10000 })
      .should('be.visible');

    // 4 - Click Products
    cy.contains('Products', { timeout: 10000 })
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });

    // 5 - Verify ALL PRODUCTS page
    cy.contains('All Products', { timeout: 15000 })
      .should('be.visible');

    // 6 - Verify products list is visible
    cy.get('.features_items .col-sm-4')
      .should('have.length.greaterThan', 0);

    // 7 - Click View Product of first product
    cy.get('.features_items .col-sm-4')
      .first()
      .contains('View Product')
      .click({ force: true });

    // 8 - Verify product detail page loaded
    cy.url().should('include', 'product_details');

    // 9 - Verify product details elements
    cy.get('.product-information h2')
      .should('be.visible'); // product name

    cy.contains('Category').should('be.visible');
    cy.contains('Rs.').should('be.visible'); // price

    cy.contains('Availability')
      .should('be.visible');

    cy.contains('Condition')
      .should('be.visible');

    cy.contains('Brand')
      .should('be.visible');
  });

});
