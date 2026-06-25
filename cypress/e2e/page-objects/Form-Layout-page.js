
class FormLayoutPage {
    FormFillingInput(email, password, optionIndex){
        cy.get('[id="inputEmail1"]').type(email)
        cy.get('[id="inputPassword2"]').type(password)
        cy.get('[type="radio"]').eq(optionIndex).check({force:true})
        cy.get('[type="submit"]').click
    }
}

export const formFillingMethod = new FormLayoutPage()