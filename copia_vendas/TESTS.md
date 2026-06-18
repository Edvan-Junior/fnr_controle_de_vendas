# Testes Automatizados - FNR Controle de Vendas

## Estrutura

```
tests/
├── unit/                          # Testes unitários (lógica isolada)
│   ├── auth.validation.spec.ts   # Validação de credenciais de login
│   ├── auth.token.spec.ts        # Status e bloqueio de usuário inativo
│   ├── clientes.validation.spec.ts # Duplicação e criação de clientes
│   └── pedidos.rules.spec.ts     # Regras de negócio (BUG-001)
├── func/                          # Testes funcionais (integração com DB/API)
│   ├── login.func.spec.ts        # Login válido/inválido
│   ├── clientes.func.spec.ts     # Cadastro e duplicação de clientes
│   └── pedidos.func.spec.ts      # Criação de pedidos e BUG-001
├── utils/
│   └── mockResponse.ts           # Helper para mockar respostas HTTP
└── setup.ts                       # Setup Jest (limpar DB antes dos testes)
```

## Pré-requisitos

- Node.js 18+
- npm 8+
- Backend rodando ou acessível em `http://localhost:3333`
- SQLite `dev.db` em `back/prisma/dev.db`

## Instalação

```bash
cd C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas
npm install
```

## Executar Testes

### Opção 1: Windows (PowerShell)
```powershell
$env:DATABASE_URL = "file:C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas/back/prisma/dev.db"
npm test
```

### Opção 2: Linux/macOS/Git Bash
```bash
export DATABASE_URL="file:$PWD/back/prisma/dev.db"
npm test
```

### Opção 3: Usar `.env.test` (recomendado)
Crie `.env.test` na raiz:
```env
DATABASE_URL=file:./back/prisma/dev.db
```

Depois rodar:
```bash
npm test
```
(Ajuste o script `package.json` se usar .env.test: `"test": "dotenv -e .env.test jest --runInBand"`)

### Modo Watch (reexecuta ao salvar)
```bash
npm run test:watch
```

## Testes Esperados

Total: **10 testes mínimos**

### Unitários (3-4 testes)
✅ **auth.validation.spec.ts**
- ✅ Deve retornar 400 quando username ou password ausentes

✅ **auth.token.spec.ts**
- ✅ Deve retornar 403 quando usuário inativo

✅ **clientes.validation.spec.ts**
- ✅ Deve retornar 400 quando CPF/CNPJ já cadastrado
- ✅ Deve criar cliente quando dados válidos

❌ **pedidos.rules.spec.ts** (esperado falhar até corrigir BUG-001)
- ❌ Deve bloquear salvamento de pedido sem cliente (BUG-001)

### Funcionais (5-6 testes)
✅ **login.func.spec.ts**
- ✅ Login com credenciais válidas retorna token
- ✅ Login com senha incorreta retorna 401
- ✅ Login com email não cadastrado retorna 401

✅ **clientes.func.spec.ts**
- ✅ Cadastro de cliente com dados válidos persiste na listagem
- ✅ Tentativa de cadastro com CPF duplicado retorna 400

❌ **pedidos.func.spec.ts** (BUG-001: esperado falhar)
- ✅ Criação de pedido com dados válidos persiste
- ❌ ESPERADO FALHAR: tentativa de salvar pedido sem cliente (BUG-001)

## Sobre BUG-001

**Descrição:** O sistema atualmente permite salvar pedidos sem informar cliente (campo `cliente_id` vazio).

**Comportamento esperado:** Sistema deve retornar HTTP 400 e bloquear salvamento.

**Testes que evidenciam o bug:**
- `tests/unit/pedidos.rules.spec.ts` — Teste unitário
- `tests/func/pedidos.func.spec.ts` → "ESPERADO FALHAR: tentativa de salvar pedido sem cliente"

Estes testes **falharão propositalmente** até que o backend implemente a validação. Isso é intencional para proteger contra regressão.

## Saída Esperada

Ao rodar `npm test`, esperado:
```
Test Suites: 6 passed, 1 failing (pedidos tests waiting for BUG-001 fix), 7 total
Tests:       7 passed, 2 failing (BUG-001), 3 skipped (optional), 12 total
```

## Limpeza de DB

Os testes limpam automaticamente dados de teste antes de rodar (arquivo `tests/setup.ts`).

Se quiser limpar manualmente:
```bash
# Remova back/prisma/dev.db e rode seed novamente
rm back/prisma/dev.db
npm run prisma:seed  # (do back/)
```

## Troubleshooting

### Error: `DATABASE_URL` não encontrado
→ Certifique-se de definir `DATABASE_URL` antes de rodar testes (ver Executar Testes acima)

### Error: "Unable to open the database file"
→ Verifique se o caminho em `DATABASE_URL` está correto e acessível

### Error: "Unique constraint failed"
→ DB foi poluído. Limpe e resseie ou delete `dev.db` e rode testes novamente

### Testes funcionais falham mas unitários passam
→ Verifique se o backend está rodando em `http://localhost:3333`

## Integração Contínua

Para CI/CD, configure variável de ambiente:
```yaml
DATABASE_URL: file:./back/prisma/dev.db
```

Exemplo (GitHub Actions):
```yaml
- name: Run tests
  env:
    DATABASE_URL: file:${{ github.workspace }}/back/prisma/dev.db
  run: npm test
```

## Referência de Módulos Testados

| Módulo | Testes Unitários | Testes Funcionais | Cobertura |
|--------|-----------------|------------------|-----------|
| **Autenticação** | ✅ (2) | ✅ (3) | Login, token, usuário inativo |
| **Clientes** | ✅ (2) | ✅ (2) | Criação, duplicação, listagem |
| **Pedidos** | ❌ (1 BUG) | ❌ (1 BUG) | BUG-001: sem cliente |

---

**Última atualização:** 2026-06-17  
**Framework:** Jest + TypeScript + Supertest  
**Stack:** Node.js Express + Prisma + SQLite
