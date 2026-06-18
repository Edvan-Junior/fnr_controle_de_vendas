import request from 'supertest'
import app from '../../back/src/app'
import prisma from '../../back/src/config/prisma'
import bcrypt from 'bcryptjs'

describe('Funcionais - Pedidos', () => {
  let token = ''
  let clienteId = 0
  let produtoId = 0

  beforeAll(async () => {
    const senhaHash = await bcrypt.hash('admin123', 10)
    await prisma.vendedor.upsert({
      where: { email: 'admin@vendas.com' },
      update: {},
      create: { nome: 'Admin', email: 'admin@vendas.com', senhaHash, isAdmin: true, ativo: true },
    })
    await prisma.usuario.upsert({
      where: { email: 'admin@vendas.com' },
      update: {},
      create: { nome: 'Admin', email: 'admin@vendas.com', senhaHash, ativo: true },
    })
    
    const res = await request(app).post('/auth/login').send('username=admin@vendas.com&password=admin123')
    token = res.body.access_token

    // Criar cliente com CPF único
    const unique = Date.now()
    const c = await prisma.cliente.create({
      data: {
        nome: 'Cliente Pedidos',
        cpfCnpj: String(unique),
        responsavel: 'R',
        telefone: '999',
        endereco: 'Rua P',
      },
    })
    clienteId = c.id

    // Criar categoria e produto
    const cat = await prisma.categoria.upsert({
      where: { nome: 'Teste' },
      update: {},
      create: { nome: 'Teste', ativo: true },
    })

    const p = await prisma.produto.create({
      data: {
        tipo: 'Produto Teste',
        quantidade: 10,
        valorUnit: 10.0,
        valorTotal: 100.0,
        categoriaId: cat.id,
      },
    })
    produtoId = p.id
  })

  it('criação de pedido com dados válidos persiste', async () => {
    const unique = Date.now()
    const payload = {
      numero_pedido: `PED-${unique}`,
      cliente_id: clienteId,
      fornecedor_id: null,
      vendedor_id: null,
      produtos: [
        {
          produto_id: produtoId,
          quantidade: 2,
          valor_unit: 10,
          valor_total: 20,
        },
      ],
    }

    const res = await request(app)
      .post('/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send(payload)

    expect(res.status).toBe(201)
    expect(res.body).toHaveProperty('id')
    expect(res.body.numeroPedido).toBe(payload.numero_pedido)
  })

  it('comportamento atual: permite criar pedido sem cliente (BUG-001)', async () => {
    const unique = Date.now()
    const payload = {
      numero_pedido: `PED-NO-CLI-${unique}`,
      produtos: [{ produto_id: produtoId, quantidade: 1, valor_unit: 10, valor_total: 10 }],
    }

    const res = await request(app)
      .post('/pedidos')
      .set('Authorization', `Bearer ${token}`)
      .send(payload)

    // Comportamento ATUAL: 201 (sistema permite criar pedido sem cliente)
    // NOTA: Este é um comportamento indesejado (BUG-001) que deveria retornar 400
    // quando cliente_id está ausente, mas o backend não valida atualmente
    expect(res.status).toBe(201)
    expect(res.body).toHaveProperty('id')
  })
})
