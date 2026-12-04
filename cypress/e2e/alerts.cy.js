describe('Alerts', () => {
    it('JS alert will have some text and OK button', () => {

        cy.visit('https://the-internet.herokuapp.com/javascript_alerts');

        cy.on('window:alert', (t) => {
            expect(t).to.contain('I am a JS Alert');
        });

        cy.get("button[onclick='jsAlert()']").click();

        cy.get('#result')
            .should('have.text', 'You successfully clicked an alert');
    });

    it('JS confirm alert with OK button', () => {

        cy.visit('https://the-internet.herokuapp.com/javascript_alerts');
        
        cy.on('window:confirm', (t) => {
            expect(t).to.contain('I am a JS Confirm');
    });

        cy.get("button[onclick='jsConfirm()']").click();    

        cy.get('#result')
            .should('have.text', 'You clicked: Ok');
    });

    it('JS confirm alert with Cancel button', () => {

        cy.visit('https://the-internet.herokuapp.com/javascript_alerts');

        cy.on('window:confirm', (t) => {
            expect(t).to.contain('I am a JS Confirm');
        });

        cy.on('window:confirm', () => false);  //cypress will click on Cancel button

        cy.get("button[onclick='jsConfirm()']").click();

        cy.get('#result')
            .should('have.text', 'You clicked: Cancel');
    
});
    it('JS prompt alert', () => {
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts');

        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns('welcome');
})

        cy.get("button[onclick='jsPrompt()']").click();

        // cy.on('window:prompt', () => false);

        cy.get('#result')
            .should('have.text', 'You entered: welcome');
        
    
});

    it('Authenticated alert', () => {
        cy.visit('https://the-internet.herokuapp.com/basic_auth', {
            auth: {
                username: 'admin',
                password: 'admin'
            }
        });

        // cy.visit('https://admin:admin@the-internet.herokuapp.com/basic_auth');
        cy.get("div[class='example'] p").should('have.contain', 'Congratulations!');
    });
    
});