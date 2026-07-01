describe('Testes E2E - Agenda de Contatos', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve adicionar o contato Francisco', () => {
    cy.get('input[placeholder="Nome"]').type('Francisco');
    cy.get('input[placeholder="Telefone"]').type('123456789');
    cy.get('input[placeholder="E-mail"]').type('francisco@example.com');
    cy.contains('button', 'Adicionar').click();
    
    cy.contains('Francisco').should('exist');
    cy.contains('123456789').should('exist');
    cy.contains('francisco@example.com').should('exist');
  });

  it('Deve adicionar o contato Tulio', () => {
    cy.get('input[placeholder="Nome"]').type('Tulio');
    cy.get('input[placeholder="Telefone"]').type('987654321');
    cy.get('input[placeholder="E-mail"]').type('tulio@example.com');

    cy.contains('button', 'Adicionar').click();
    cy.contains('Tulio').should('exist');
    cy.contains('tulio@example.com').should('exist');
  });

  it('Deve adicionar o contato Joyce', () => {
    cy.get('input[placeholder="Nome"]').type('Joyce');
    cy.get('input[placeholder="Telefone"]').type('111222333');
    cy.get('input[placeholder="E-mail"]').type('joyce@example.com');

    cy.contains('button', 'Adicionar').click();  
    cy.contains('Joyce').should('exist');
    cy.contains('joyce@example.com').should('exist');
  });

  it('Deve adicionar o contato Priscila', () => {
    cy.get('input[placeholder="Nome"]').type('Priscila');
    cy.get('input[placeholder="Telefone"]').type('444555666');
    cy.get('input[placeholder="E-mail"]').type('priscila@example.com');

    cy.contains('button', 'Adicionar').click();
    cy.contains('Priscila').should('exist');
    cy.contains('priscila@example.com').should('exist');
  });

  it('Deve editar o segundo contato na lista', () => {
    cy.get(':nth-child(2) > .sc-gueYoa > .edit').click();
    cy.get('input[placeholder="Nome"]').clear().type('Cruzeiro');
    cy.get('input[placeholder="E-mail"]').clear().type('cruzeiro@example.com');
    cy.get('input[placeholder="Telefone"]').clear().type('1234567890');

    cy.contains('button', 'Salvar').click(); 
    cy.contains('Cruzeiro').should('exist');
    cy.contains('cruzeiro@example.com').should('exist');
    cy.contains('1234567890').should('exist');
  });

  it('Deve remover o quinto contato na lista', () => {
    cy.on('window:confirm', () => true);
    cy.get(':nth-child(5) > .sc-gueYoa > .delete').click();
    cy.contains('Nome do Contato').should('not.exist'); 
  });

});