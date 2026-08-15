const { finalizarPedido } = require('./pedido');

describe('finalizarPedido', () => {
  test('sem desconto (total < 200)', () => {
    const resultado = finalizarPedido([{ preco: 50, quantidade: 2 }]); // 100
    expect(resultado.total).toBe(100);
    expect(resultado.totalComDesconto).toBe(100);
  });

  test('com desconto (total = 200)', () => {
    const resultado = finalizarPedido([{ preco: 100, quantidade: 2 }]); // 200
    expect(resultado.total).toBe(200);
    expect(resultado.totalComDesconto).toBe(180);
  });

  test('com desconto (total > 200)', () => {
    const resultado = finalizarPedido([{ preco: 150, quantidade: 2 }]); // 300
    expect(resultado.total).toBe(300);
    expect(resultado.totalComDesconto).toBe(270);
  });

  test('múltiplos produtos', () => {
    const resultado = finalizarPedido([
      { preco: 80, quantidade: 2 }, // 160
      { preco: 50, quantidade: 1 }  // 50
    ]); // total = 210
    expect(resultado.total).toBe(210);
    expect(resultado.totalComDesconto).toBe(189);
  });

  test('desafio extra: 3 produtos diferentes', () => {
    const resultado = finalizarPedido([
      { preco: 30, quantidade: 4 }, // 120
      { preco: 15, quantidade: 6 }, // 90
      { preco: 25, quantidade: 2 }  // 50
    ]); // total = 260
    expect(resultado.total).toBe(260);
    expect(resultado.totalComDesconto).toBe(234);
  });
});