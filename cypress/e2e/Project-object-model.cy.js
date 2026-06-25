/// <reference types="cypress" />

const { formFillingMethod } = require("./page-objects/Form-Layout-page")
const { homepage } = require("./page-objects/HomePage")
const { navigateTo } = require("./page-objects/Navigation")

describe('Test suit 1', function(){
    it('Test1', function(){
        cy.visit('/')
        navigateTo.datePickerPage()
        navigateTo.formLayoutPage()
        navigateTo.toolTipPage()
        navigateTo.tostrPage()
    })

    it('FillingForms', function(){
        cy.visit('/')   
        navigateTo.formLayoutPage()
        formFillingMethod.FormFillingInput('shubhambhuvad70282@gmail.com','1234567','1')

    })

    it.only('slider-HomePage', function(){
        cy.openWebPage()
        homepage.slider('56','24')
    })
})