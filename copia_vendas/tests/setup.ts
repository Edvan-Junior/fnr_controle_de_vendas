// Jest setup — executado antes de todos os testes
import prisma from '../back/src/config/prisma'

beforeAll(async () => {
  // Limpar dados de teste antes de toda suite
  try {
    await prisma.pedidoProduto.deleteMany({})
    await prisma.pedido.deleteMany({})
    await prisma.cliente.deleteMany({})
    await prisma.produto.deleteMany({})
    await prisma.categoria.deleteMany({})
    await prisma.usuario.deleteMany({})
    await prisma.vendedor.deleteMany({})
  } catch (e) {
    console.log('Setup cleanup completed or skipped')
  }
})

afterAll(async () => {
  await prisma.$disconnect()
})
