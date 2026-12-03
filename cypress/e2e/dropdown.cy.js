describe("Dynamic Dropdown", () => {
    it("should select an option from the dropdown", () => {
        cy.visit("https://google.com/");
        cy.get('[name="q"]').type('cypress automation')

        cy.wait(3000)

        cy.get('div.wM6W7d>span').should('have.length', 12)
        cy.get('div.wM6W7d>span').each(($el, index, $list) => {
            if ($el.text() == 'cypress automation tutorial') 
                {
                    cy.wrap($el).click();
                }   
        })      
        
         cy.get('[name="q"]').should('have.value', 'cypress automation tutorial')
    })
})
