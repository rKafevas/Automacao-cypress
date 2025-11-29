describe('TC15 - Place Order: Register Before Checkout', () => {

  it('should complete an order after registering', () => {

    const randomEmail = `user${Date.now()}@mail.com`;
    const password = "senha123";
    const username = "Teste QA";

    // 1-2: Abrir site
    cy.visit('https://automationexercise.com');

    // 3: Verificar home
    cy.contains('Home', { timeout: 10000 }).should('be.visible');

    // 4: Ir para Signup/Login
    cy.contains('Signup / Login').click();

    // 5: Criar conta
    cy.get('[data-qa="signup-name"]').type(username);
    cy.get('[data-qa="signup-email"]').type(randomEmail);
    cy.get('[data-qa="signup-button"]').click();

    // Verifica página de cadastro
    cy.url().should('include', '/signup');
    cy.get('#password').should('be.visible');

    cy.get('#id_gender1').check();
    cy.get('#password').type(password);
    cy.get('#days').select('10');
    cy.get('#months').select('June');
    cy.get('#years').select('1998');
    cy.get('#first_name').type('Nome');
    cy.get('#last_name').type('Sobrenome');
    cy.get('#company').type('Empresa X');
    cy.get('#address1').type('Rua Teste 123');
    cy.get('#address2').type('Apto 12');
    cy.get('#country').select('Canada');
    cy.get('#state').type('Ontario');
    cy.get('#city').type('Toronto');
    cy.get('#zipcode').type('12345000');
    cy.get('#mobile_number').type('11999998888');

    cy.get('[data-qa="create-account"]').click();

    // 6: Conta criada
    cy.contains('Account Created!', { timeout: 15000 }).should('be.visible');
    cy.get('[data-qa="continue-button"]').click();

    // Algumas vezes o site redireciona para /, então reforçamos:
    cy.visit('https://automationexercise.com');

    // 7: Logado
    cy.contains(`Logged in as ${username}`, { timeout: 15000 })
      .should('be.visible');

    // -----------------------------------------------------
    // 🔥 8-10: Adicionar produtos ao carrinho (VERSÃO ESTÁVEL)
    // -----------------------------------------------------

    cy.contains('Products').click();

    // Aguarda os produtos
    cy.get('.features_items .product-image-wrapper', { timeout: 15000 })
      .should('have.length.at.least', 2);

    // ► Primeiro produto
    cy.get('.features_items .product-image-wrapper')
      .first()
      .trigger('mouseover');

    cy.get('.features_items .product-image-wrapper')
      .first()
      .contains('Add to cart')
      .click();

    cy.contains('Continue Shopping').click();

    // ► Segundo produto
    cy.get('.features_items .product-image-wrapper')
      .eq(1)
      .trigger('mouseover');

    cy.get('.features_items .product-image-wrapper')
      .eq(1)
      .contains('Add to cart')
      .click();

    // Vai para o carrinho
    cy.contains('View Cart').click();

    // 10: Verificar página do carrinho
    cy.contains('Shopping Cart', { timeout: 10000 }).should('be.visible');

    // 11: Proceed To Checkout
    cy.contains('Proceed To Checkout').click();

    // 12: Verificar detalhes
    cy.contains('Address Details', { timeout: 15000 }).should('be.visible');
    cy.contains('Review Your Order').should('be.visible');

    // 13: Comentário
    cy.get('textarea[name="message"]').type('Pedido realizado por Cypress.');

    cy.contains('Place Order').click();

    // 14: Preencher pagamento
    cy.get('[data-qa="name-on-card"]').type('Teste QA');
    cy.get('[data-qa="card-number"]').type('4111111111111111');
    cy.get('[data-qa="cvc"]').type('123');
    cy.get('[data-qa="expiry-month"]').type('12');
    cy.get('[data-qa="expiry-year"]').type('2030');

    // 15: Confirmar compra
    cy.contains('Pay and Confirm Order').click();

    // 16: Verificar mensagem de sucesso
    cy.contains('Congratulations! Your order has been confirmed!', { timeout: 15000 })
      .should('be.visible');

    // 17: Deletar Conta
    cy.contains('Delete Account').click();

    // 18: Verificar exclusão
    cy.contains('Account Deleted!', { timeout: 15000 }).should('be.visible');
    cy.get('[data-qa="continue-button"]').click();

  });

});
