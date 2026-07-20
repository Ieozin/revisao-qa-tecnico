describe('Login - Sauce Demo', () => {

  it('Deve exibir erro com senha inválida', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('leonardo123')
    cy.get('[data-test="password"]').type('senha123')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')
  })

  it('Deve conseguir logar com sucesso', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="inventory-container"]').should('be.visible')
  })

})