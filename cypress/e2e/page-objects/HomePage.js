class HomePage{
    slider(x,y){
        cy.get('[tabtitle="Temperature"] circle')
        .invoke('attr','cx',x)
        .invoke('attr','cy',y)
        .click()
    }

}
export const homepage = new HomePage()