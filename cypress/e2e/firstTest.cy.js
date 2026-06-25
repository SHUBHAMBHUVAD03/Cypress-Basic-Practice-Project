/// <reference types="cypress" />



describe('Test sute1', () => {
    beforeEach('Open application page', () => {
        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()
    })

    it("Hello world 2", () => {
        cy.get('[id="inputEmail1"]')
        cy.get('#inputPassword2')
    })

    it('Cypress locator methods', () => {
        // there are three type of loator method in the cypress 
        //1. get() method use to find element web page globally
        //2. find() method use to find only a child element
        //3. contains() method



    })

    it('Cypress parent locator', () => {
        cy.get('#inputEmail1').parents('form').find('button')
        cy.get('#inputEmail1').parentsUntil('nb-card-body').find('button')
    })

    it('Cypress chain command', () => {
        cy.get('#inputEmail1')
            .parents('form')
            .find('button')
            .click()

        cy.get('#inputEmail1')
            .parents('form')
            .find('nb-radio')
            .first()
            .should('contain.text', 'Option 1')
    })

    it('locators Reuse', () => {
        // cy.get('#inputEmail1').as('input1') // By using the as() method
        // cy.get('@input1')
        //     .parents('form')
        //     .find('button')
        //     .click()

        // cy.get('@input1')
        //     .parents('form')
        //     .find('nb-radio')
        //     .first()
        //     .should('contain.text', 'Option 1')

        cy.get('#inputEmail1').then(input2 => {
            cy.wrap(input2)
                .parents('form')
                .find('button')
                .click()
        })

    })

    it('Extreating values', function () {
        // By using the JQuery method
        cy.get('[for="exampleInputEmail1"]').then(name => {
            const text1 = name.text()
            console.log(text1)
        })

        // Using the invoke method 
        cy.get('[for="exampleInputEmail1"]').invoke('text').then(name2 => {
            console.log(name2)
        })
        cy.get('[for="exampleInputEmail1"]').should('contain', 'Email address')

        // Using the invoke + Alise method means by using as() method
        cy.get('[for="exampleInputEmail1"]').invoke('text').as('name3')
        console.log('name3')

        // Using the invoke to get the attribute value print in the console
        cy.get('#exampleInputEmail1').invoke('attr', 'class').then(className => {
            console.log(className)
        })

        // For invoking the input field value 
        cy.get('#exampleInputEmail1').type('shubham@gmail.com')
        cy.get('#exampleInputEmail1').invoke('prop', 'value').then(value1 => {
            console.log(value1)
        })
    })

    it('Assertion in cypress', function () {
        // by using the contains method
        cy.get('[for="exampleInputEmail1"]').should('contain', 'Email address')
        cy.get('[for="exampleInputEmail1"]').then(name => {
            expect(name).to.contain('Email address')
        })

        // By using the have.text method 
        cy.get('[for="exampleInputEmail1"]').should('have.text', 'Email address')
        cy.get('[for="exampleInputEmail1"]').then(name => {
            expect(name).to.have.text('Email address')
        })

        // If the variable alresy have a text then there is no need to use a have text
        cy.get('[for="exampleInputEmail1"]').invoke('text').then(name2 => {
            console.log(name2)
            expect(name2).to.equal('Email address')
            cy.wrap(name2).should('equal', 'Email address')
        })
        // go to the Cypress doc to find the all available assertions
    })

    it('Cypress timeOut', function () {
        cy.get('[title="Modal & Overlays"]').click()
        cy.get('[title="Dialog"]').click()

        // without time out using the default timeOut that is 4000ms
        cy.contains('Open with delay 3 seconds').click()
        cy.get('nb-dialog-container nb-card-header').should('have.text', 'Friendly reminder')
        cy.get('nb-card-footer [class="appearance-filled size-medium shape-rectangle status-basic nb-transition"]').click()

        // With timeOut of a 11000ms
        cy.contains('Open with delay 10 seconds').click()
        cy.get('nb-dialog-container nb-card-header', { timeout: 11000 }).should('have.text', 'Friendly reminder')
        cy.get('nb-card-footer [class="appearance-filled size-medium shape-rectangle status-basic nb-transition"]').click()


    })

})

