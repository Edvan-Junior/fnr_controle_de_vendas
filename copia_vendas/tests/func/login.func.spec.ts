import request from 'supertest'
import app from '../../back/src/app'
import prisma from '../../back/src/config/prisma'
import bcrypt from 'bcryptjs'

describe('Funcionais - Login', () => {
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
  })

  it('login com credenciais válidas retorna token', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send('username=admin@vendas.com&password=admin123')
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('access_token')
  })

  it('login com senha incorreta retorna 401', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send('username=admin@vendas.com&password=wrong')
    expect(res.status).toBe(401)
  })

  it('login com email não cadastrado retorna 401', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send('username=naoexiste@email.com&password=admin123')
    expect(res.status).toBe(401)
  })
})
