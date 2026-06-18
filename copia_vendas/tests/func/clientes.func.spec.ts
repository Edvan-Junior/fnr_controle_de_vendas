import request from 'supertest'
import app from '../../back/src/app'
import prisma from '../../back/src/config/prisma'
import bcrypt from 'bcryptjs'

describe('Funcionais - Clientes', () => {
  let token = ''
  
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
  })

  it('cadastro de cliente com dados válidos persiste e aparece na listagem', async () => {
    const unique = Date.now()
    const payload = {
      nome: 'Cliente Teste',
      cpfCnpj: String(unique),
      responsavel: 'Resp',
      telefone: '999999999',
      email: `cli${unique}@test.com`,
      endereco: 'Rua X',
    }
    
    const create = await request(app)
      .post('/clientes')
      .set('Authorization', `Bearer ${token}`)
      .send(payload)
    
    expect(create.status).toBe(201)
    expect(create.body).toHaveProperty('id')

    const list = await request(app)
      .get('/clientes')
      .set('Authorization', `Bearer ${token}`)
    
    const found = list.body.find(
      (c: any) => c.email === payload.email || c.cpfCnpj === payload.cpfCnpj
    )
    expect(found).toBeDefined()
    expect(found.nome).toBe(payload.nome)
  })

  it('tentativa de cadastro com CPF duplicado retorna 400', async () => {
    const unique = Date.now()
    const cpfCnpj = String(unique)
    const payload = {
      nome: 'Cliente Único',
      cpfCnpj,
      responsavel: 'Resp',
      telefone: '999999999',
      email: `unique${unique}@test.com`,
      endereco: 'Rua Y',
    }

    // Primeira criação (deve passar)
    const first = await request(app)
      .post('/clientes')
      .set('Authorization', `Bearer ${token}`)
      .send(payload)
    expect(first.status).toBe(201)

    // Segunda criação com mesmo CPF (deve falhar)
    const duplicate = await request(app)
      .post('/clientes')
      .set('Authorization', `Bearer ${token}`)
      .send({ ...payload, email: `dup${unique}@test.com` })
    expect(duplicate.status).toBe(400)
  })
})
