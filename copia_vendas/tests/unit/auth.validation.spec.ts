import { login } from '../../back/src/controllers/auth.controller'
import { createMockResponse } from '../utils/mockResponse'

describe('Auth controller - validações (unit)', () => {
  it('deve retornar 400 quando username ou password ausentes', async () => {
    const req: any = { body: { username: '', password: '' } }
    const res = createMockResponse()
    await login(req, res)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ detail: expect.any(String) }))
  })
})
