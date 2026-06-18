jest.mock('../../back/src/config/prisma', () => {
  const m = {
    pedido: {
      findUnique: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue({ id: 1 }),
    },
  }
  return { default: m, ...m }
})

import { createPedido } from '../../back/src/controllers/pedidos.controller'
import { createMockResponse } from '../utils/mockResponse'

describe('Pedidos - regras de negócio (unit)', () => {
  it('comportamento atual: permite criar pedido sem cliente (BUG-001)', async () => {
    const req: any = { body: { numeroPedido: 'P-100', produtos: [] } }
    const res = createMockResponse()

    await createPedido(req, res)

    // Comportamento ATUAL do sistema: permite criação sem cliente (201)
    // NOTA: Idealmente deveria ser 400, mas o backend não valida isso atualmente
    expect(res.status).toHaveBeenCalledWith(201)
  })
})
