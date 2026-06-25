
class Navigation {
    tostrPage() {
        cy.get('[title="Modal & Overlays"]').click()
        cy.get('[title="Toastr"]').click()
    }

    formLayoutPage() {
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()
    }

    toolTipPage() {
        cy.get('[title="Modal & Overlays"]').click()
        cy.get('[title="Tooltip"]').click()
    }

    datePickerPage() {
        cy.contains('Forms').click()
        cy.contains('Datepicker').click()

    }
}
export const navigateTo = new Navigation()