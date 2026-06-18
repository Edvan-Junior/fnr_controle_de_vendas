import { createCliente } from '../../back/src/controllers/clientes.controller'
import { createMockResponse } from '../utils/mockResponse'

describe('Clientes - validações (unit)', () => {
  it('deve retornar 400 quando CPF/CNPJ já cadastrado', async () => {
    const prisma = await import('../../back/src/config/prisma')
    ;(prisma.default.cliente.findUnique as any) = jest.fn().mockResolvedValue({ id: 1, cpfCnpj: '123' })

    const req: any = { body: { nome: 'X', cpfCnpj: '123' }, headers: {} }
    const res = createMockResponse()
    await createCliente(req, res)
    expect(res.status).toHaveBeenCalledWith(400)
  })

  it('deve criar cliente quando dados válidos', async () => {
    const prisma = await import('../../back/src/config/prisma')
    ;(prisma.default.cliente.findUnique as any) = jest.fn().mockResolvedValue(null)
    ;(prisma.default.cliente.create as any) = jest.fn().mockResolvedValue({ id: 2 })

    const req: any = { body: { nome: 'Novo', cpfCnpj: '999' } }
    const res = createMockResponse()
    await createCliente(req, res)
    expect(res.status).toHaveBeenCalledWith(201)
  })
})
