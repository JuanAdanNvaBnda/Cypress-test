describe('Compra en Amazon', () => { // Test name
  it('Busca producto y lo agrega al carrito', () => { // Test case
    
    // Visitar Amazon
    cy.visit('https://www.amazon.com.mx/')

    // Aceptar cookies si aparecen
    cy.get('body').then(($body) => {
      if ($body.find('input[name="accept"]').length > 0) {
        cy.get('input[name="accept"]').click()
      }
    })

    // Buscar producto
    cy.get('#twotabsearchtextbox').type('Juegos Playstation 5{enter}')

    // Esperar resultados
    cy.wait(3000)

    // Buscar el juego llamado "Silent Hill F"
    cy.get('[data-component-type="s-search-result"]').each(($el) => {
      if ($el.text().includes('Silent Hill F')) {
        cy.wrap($el).click()
        return false // Detener el loop
      }
    })


    // Click en el primer resultado
    //cy.get('[data-component-type="s-search-result"]')
    //  .first()
    //  .click()

    // Esperar que cargue
    cy.wait(3000)

    // Click en añadir al carrito
    cy.get('#add-to-cart-button').click()

  })
})