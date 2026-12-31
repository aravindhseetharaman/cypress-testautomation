class MySecondPage{
    assertIsOpen(){
          cy.url().should('include','/secure');
    }
}
export const mySecondPage = new MySecondPage();