const { finalizarPedido } = require('./pedido');

describe('finalizarPedido - testes de integração', () => {

  test('pedido com valor menor que R$200 não recebe desconto', () => {
    const produtos = [{ preco: 50, quantidade: 2 }]; git 

    expect(resultado.total).toBe(100);
    expect(resultado.totalComDesconto).toBe(100);
  });

  test('pedido com valor exatamente R$200 recebe desconto', () => {
    const produtos = [{ preco: 100, quantidade: 2 }]; 
    const resultado = finalizarPedido(produtos);

    expect(resultado.total).toBe(200);
    expect(resultado.totalComDesconto).toBe(180); 
  });

  test('pedido com valor maior que R$200 recebe desconto', () => {
    const produtos = [{ preco: 150, quantidade: 2 }]; 
    const resultado = finalizarPedido(produtos);

    expect(resultado.total).toBe(300);
    expect(resultado.totalComDesconto).toBe(270); 
  });

  test('calcula corretamente o valor total sem desconto', () => {
    const produtos = [
      { preco: 20, quantidade: 3 }, 
      { preco: 10, quantidade: 5 }  
    ];
    const resultado = finalizarPedido(produtos);

    expect(resultado.total).toBe(110);
  });

  test('calcula corretamente o valor final com desconto', () => {
    const produtos = [
      { preco: 100, quantidade: 3 } 
    ];
    const resultado = finalizarPedido(produtos);

    expect(resultado.totalComDesconto).toBe(270); 
  });

  test('pedido com mais de um produto calcula total e desconto corretamente', () => {
    const produtos = [
      { preco: 80, quantidade: 2 }, 
      { preco: 50, quantidade: 1 }  
    ]; // total = 210
    const resultado = finalizarPedido(produtos);

    expect(resultado.total).toBe(210);
    expect(resultado.totalComDesconto).toBe(189); 
  });

 
  test('pedido com 3 produtos diferentes e quantidades diferentes calcula valor final correto', () => {
    const produtos = [
      { preco: 30, quantidade: 4 }, 
      { preco: 15, quantidade: 6 }, 
      { preco: 25, quantidade: 2 }  
    ]; 
    const resultado = finalizarPedido(produtos);

    expect(resultado.total).toBe(260);
    expect(resultado.totalComDesconto).toBe(234); 
  });

});