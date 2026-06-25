/// <reference types="cypress" />

describe('Test suit 1', function () {
    beforeEach('basic web page get', function () {
        cy.visit('/')

    })

    it('radio button handling', function () {
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()
        cy.get('nb-radio-group nb-radio').find('[type="radio"]').then(allRadioButton => {
            cy.wrap(allRadioButton).eq(0).check({ force: true }).should('be.checked')
            cy.wrap(allRadioButton).eq(1).check({ force: true }).should('be.checked')
            cy.wrap(allRadioButton).eq(0).should('not.be.checked')
            cy.wrap(allRadioButton).eq(2).should('be.disabled')

        })
    })

    it('checkbox handling', function () {
        cy.get('[title="Modal & Overlays"]').click()
        cy.get('[title="Toastr"]').click()

        cy.get('[class="col-md-6 col-sm-12"] div').find('[type="checkbox"]').then(allCheckBoxes => {
            cy.wrap(allCheckBoxes).eq(1).check({ force: true })
            cy.wrap(allCheckBoxes).uncheck({ force: true }).should('not.be.checked')
            cy.wrap(allCheckBoxes).check({ force: true })

        })
    })

    it('Handle the costome and native dropdown', function () {
        cy.get('[title="Modal & Overlays"]').click()
        cy.get('[title="Toastr"]').click()

        cy.contains('div', 'Toast type:').find('select').select('info').should('have.value', 'info')
        cy.contains('div', 'Position:').find('nb-select').click()
        cy.contains('bottom-right').click()
        cy.contains('div', 'Position:').find('nb-select').click().should('contain.text', 'bottom-right')

        // to select the dropdown each element in it

        cy.contains('div', 'Position:').find('nb-select').then(allDropDown => {
            cy.wrap(allDropDown).click()
            cy.get('.option-list nb-option').each((option, index, list) => {
                cy.wrap(option).click()
                if (index < list.length - 1)
                    cy.wrap(allDropDown).click()
            })
        })


    })

    it('Handle the toolTip', function () {
        cy.get('[title="Modal & Overlays"]').click()
        cy.get('[title="Tooltip"]').click()

        cy.contains('button', 'Top').trigger('mouseenter')
        cy.get('nb-tooltip').should('have.text', 'This is a tooltip')
    })

    it('Alert handling ', function () {
        cy.get('[title="Tables & Data"]').click()
        cy.get('[title="Smart Table"]').click()


        cy.window().then(win => {
            cy.stub(win, 'confirm').as('Alert').returns(true)

            cy.get('[class="nb-trash"]').first().click()
            cy.get('@Alert').should('be.calledWith', 'Are you sure you want to delete?')

        })
    })

    it('Table Handling', function () {
        cy.get('[title="Tables & Data"]').click()
        cy.get('[title="Smart Table"]').click()

        //1.
        // first we need to enter in the table row then we need to perform the ask in the row by using the then funtion 
        cy.get('tbody').contains('tr', 'Sparrow').then(tableRow => {
            cy.wrap(tableRow).find('.nb-edit').click()
            cy.wrap(tableRow).find('[placeholder="Age"]').clear().type('40')
            cy.wrap(tableRow).find('.nb-checkmark').click()
            cy.wrap(tableRow).find('td').last().should('have.text', '40')
        })

        // 2. How to find by the index
        cy.get('.nb-plus').click()
        cy.get('thead tr').eq('2').then(tableRow2 => {
            cy.wrap(tableRow2).find('[placeholder="First Name"]').type('shubham')
            cy.wrap(tableRow2).find('[placeholder="Last Name"]').type('Bhuvad')
            cy.wrap(tableRow2).find('[placeholder="Username"]').type('shubham123')
            cy.wrap(tableRow2).find('[placeholder="E-mail"]').type('shubhambhuvad@gmail.com')
            cy.wrap(tableRow2).find('[placeholder="Age"]').type('24')
            cy.wrap(tableRow2).find('.nb-checkmark').click()
        })
    })

    it('google automation', function () {
        cy.visit('https://www.google.com/')
        cy.get('[aria-label="Search"]').clear().type('cypress atomation')

        cy.get('[jsname="aajZCb"]')
            .find('li')
            .should('be.visible')
            .first()
            .click()
    })

    it('Date handling', function () {
        cy.contains('Forms').click()
        cy.contains('Datepicker').click()


        let date = new Date()
        let futureDate = date.getDate() + 5

        let fullLengthMonth = date.toLocaleDateString('en-US', { month: 'long' })
        let shortLengthMonth = date.toLocaleDateString('en-US', { month: 'short' })
        let fullYear = date.getFullYear()
        let assertValue = `${shortLengthMonth} ${futureDate}, ${fullYear}`


        cy.get('[placeholder="Form Picker"]').then(calender => {
            cy.wrap(calender).click()
            cy.get('.day-cell').not('.bounding-month').contains(futureDate).click()
            cy.wrap(calender).should('have.value', assertValue)
        })
    })


    it('Slider', function () {
        cy.get('[tabtitle="Temperature"] circle')
        .invoke('attr','cx','117.31')
        .invoke('attr','cy','13.3504484307248')
        .click()
       
    })

    it.only('Handling the drag and drop events', function(){
        cy.contains('Extra Components').click()
        cy.contains('Drag & Drop').click()

        cy.get('#todo-list div').first().trigger('dragstart')
        cy.get('#drop-list').trigger('drop')

    })


})