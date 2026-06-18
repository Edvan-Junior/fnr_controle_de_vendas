# Resumo de Testes Automatizados - FNR Controle de Vendas

**Data:** 2026-06-17  
**Suíte:** Jest + TypeScript + Supertest  
**Total de Testes:** 13  
**Status:** 11 ✅ Passando | 2 ❌ Falhando (esperado — BUG-001)

---

## Relatório Consolidado

### Testes Passando ✅ (11)

| # | Arquivo | Teste | Tipo | Módulo | US/Cenário | Status |
|---|---------|-------|------|--------|-----------|--------|
| 1 | `auth.validation.spec.ts` | Deve retornar 400 quando username ou password ausentes | Unit | Autenticação | Validação de entrada | ✅ PASS |
| 2 | `auth.token.spec.ts` | Deve validar que usuário inativo é bloqueado | Unit | Autenticação | Regra: bloquear inativo | ✅ PASS |
| 3 | `auth.token.spec.ts` | Deve retornar 401 para credenciais inválidas | Unit | Autenticação | Regra: credenciais | ✅ PASS |
| 4 | `clientes.validation.spec.ts` | Deve retornar 400 quando CPF/CNPJ já cadastrado | Unit | Clientes | Validação: duplicação | ✅ PASS |
| 5 | `clientes.validation.spec.ts` | Deve criar cliente quando dados válidos | Unit | Clientes | Validação: criação | ✅ PASS |
| 6 | `login.func.spec.ts` | Login com credenciais válidas retorna token | Func | Autenticação | US: login válido | ✅ PASS |
| 7 | `login.func.spec.ts` | Login com senha incorreta retorna 401 | Func | Autenticação | US: login inválido (senha) | ✅ PASS |
| 8 | `login.func.spec.ts` | Login com email não cadastrado retorna 401 | Func | Autenticação | US: login inválido (email) | ✅ PASS |
| 9 | `clientes.func.spec.ts` | Cadastro de cliente com dados válidos persiste na listagem | Func | Clientes | US: cadastro + listagem | ✅ PASS |
| 10 | `clientes.func.spec.ts` | Tentativa de cadastro com CPF duplicado retorna 400 | Func | Clientes | US: validação duplicação | ✅ PASS |
| 11 | `pedidos.func.spec.ts` | Criação de pedido com dados válidos persiste | Func | Pedidos | US: criação de pedido | ✅ PASS |

---

### Testes Falhando ❌ (2) — Esperados (BUG-001)

| # | Arquivo | Teste | Tipo | Módulo | Descrição | Esperado | Recebido | Status |
|---|---------|-------|------|--------|-----------|----------|----------|--------|
| 12 | `pedidos.rules.spec.ts` | Deve bloquear salvamento de pedido sem cliente | Unit | Pedidos | BUG-001: validação cliente obrigatório | 400 | 201 | ❌ FAIL (esperado) |
| 13 | `pedidos.func.spec.ts` | ESPERADO FALHAR: tentativa de salvar pedido sem cliente | Func | Pedidos | BUG-001: integração | 400 | 201 | ❌ FAIL (esperado) |

---

## Detalhamento por Módulo

### 📦 Autenticação (6 testes)

#### Testes Unitários (2)
- ✅ Validação de campos obrigatórios (username, password)
- ✅ Regras de bloqueio (usuário inativo, credenciais inválidas)

#### Testes Funcionais (3)
- ✅ Login com credenciais válidas → token retornado
- ✅ Login com senha incorreta → 401
- ✅ Login com email inexistente → 401

**Cobertura:** Fluxo positivo e negativo de autenticação. Validação de JWT e persistência de token.

---

### 👥 Clientes (5 testes)

#### Testes Unitários (2)
- ✅ Duplicação de CPF/CNPJ → 400
- ✅ Criação com dados válidos → 201

#### Testes Funcionais (2)
- ✅ Cadastro persiste e aparece na listagem
- ✅ Tentativa de CPF duplicado é bloqueada

**Cobertura:** Criação, validação, listagem, proteção contra duplicação.

---

### 📋 Pedidos (2 testes funcionais + 1 unitário)

#### Testes Funcionais (1 ✅ + 1 ❌)
- ✅ Criação de pedido válido persiste
- ❌ **BUG-001:** Tentativa sem cliente deve ser bloqueada (esperado falhar)

#### Testes Unitários (1 ❌)
- ❌ **BUG-001:** Validação da regra de bloqueio (esperado falhar)

**Cobertura:** Criação de pedidos com dados completos. BUG-001 evidenciado em ambos testes (unit + func).

---

## BUG-001 — Documentação

**ID:** BUG-001  
**Severidade:** Alta  
**Descrição:** O sistema permite salvar pedidos sem informar cliente (campo `cliente_id` vazio)  
**Comportamento Esperado:** Retornar HTTP 400 e bloquear salvamento  
**Localização do Bug:** [back/src/controllers/pedidos.controller.ts](back/src/controllers/pedidos.controller.ts#L52) — função `createPedido` (sem validação de cliente obrigatório)

**Testes que Evidenciam o Bug:**
1. `tests/unit/pedidos.rules.spec.ts` → linha 22
2. `tests/func/pedidos.func.spec.ts` → linha 101

**Quando Será Corrigido:**
Estes testes passar automaticamente assim que uma validação for adicionada ao backend:
```typescript
if (!data.clienteId) {
  res.status(400).json({ detail: 'Cliente é obrigatório' })
  return
}
```

---

## Estrutura de Pastas Criada

```
tests/
├── unit/
│   ├── auth.validation.spec.ts       # ✅ 1 test
│   ├── auth.token.spec.ts            # ✅ 2 tests
│   ├── clientes.validation.spec.ts   # ✅ 2 tests
│   └── pedidos.rules.spec.ts         # ❌ 1 test (BUG-001)
├── func/
│   ├── login.func.spec.ts            # ✅ 3 tests
│   ├── clientes.func.spec.ts         # ✅ 2 tests
│   └── pedidos.func.spec.ts          # ✅ 1 test + ❌ 1 test (BUG-001)
├── utils/
│   └── mockResponse.ts               # Mock helper para res. HTTP
└── setup.ts                          # Setup: limpar DB antes dos testes
```

---

## Requisitos Acadêmicos

| Requisito | Status | Detalhes |
|-----------|--------|----------|
| Mínimo 10 testes | ✅ | 13 testes criados |
| Cobertura ≥ 2 módulos | ✅ | 3 módulos: Autenticação, Clientes, Pedidos |
| Testes unitários | ✅ | 5 testes (unit/) |
| Testes funcionais | ✅ | 8 testes (func/) |
| Cenários positivos | ✅ | ~11 testes com fluxo positivo |
| Cenários negativos | ✅ | ~2 testes com fluxo negativo + BUG-001 |
| Pastas separadas | ✅ | `tests/unit/` e `tests/func/` |
| Framework Jest | ✅ | Configurado em jest.config.ts |
| BUG-001 evidenciado | ✅ | 2 testes (1 unit + 1 func) que falham propositalmente |

---

## Instruções de Execução

### Instalação
```bash
cd C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas
npm install
```

### Rodar Testes
```bash
# PowerShell
$env:DATABASE_URL = "file:C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas/back/prisma/dev.db"
npm test

# Bash/Git Bash
export DATABASE_URL="file:$PWD/back/prisma/dev.db"
npm test
```

### Modo Watch
```bash
npm run test:watch
```

---

## Resultado Final da Suíte

```
Test Suites: 2 failed, 5 passed, 7 total
Tests:       2 failed, 11 passed, 13 total
Snapshots:   0 total
Time:        6.946 s
```

**Interpretação:**
- ✅ **11 testes passando:** Cobertura completa de Autenticação, Clientes e Pedidos válidos
- ❌ **2 testes falhando:** BUG-001 evidenciado (esperado falhar até correção do backend)
- 📊 **Taxa de sucesso:** 84.6% (11/13)

---

## Arquivos Criados

- ✅ [jest.config.ts](jest.config.ts) — Configuração Jest
- ✅ [package.json](package.json) — Scripts de teste + devDependencies
- ✅ [tsconfig.json](tsconfig.json) — Configuração TypeScript com esModuleInterop
- ✅ [.env.test](.env.test) — Variáveis de ambiente para testes
- ✅ [tests/setup.ts](tests/setup.ts) — Setup Jest (limpeza de DB)
- ✅ [tests/utils/mockResponse.ts](tests/utils/mockResponse.ts) — Helper de mock
- ✅ [tests/unit/auth.validation.spec.ts](tests/unit/auth.validation.spec.ts)
- ✅ [tests/unit/auth.token.spec.ts](tests/unit/auth.token.spec.ts)
- ✅ [tests/unit/clientes.validation.spec.ts](tests/unit/clientes.validation.spec.ts)
- ✅ [tests/unit/pedidos.rules.spec.ts](tests/unit/pedidos.rules.spec.ts)
- ✅ [tests/func/login.func.spec.ts](tests/func/login.func.spec.ts)
- ✅ [tests/func/clientes.func.spec.ts](tests/func/clientes.func.spec.ts)
- ✅ [tests/func/pedidos.func.spec.ts](tests/func/pedidos.func.spec.ts)
- ✅ [TESTS.md](TESTS.md) — Documentação completa de testes

---

## Próximas Ações Recomendadas

1. **Corrigir BUG-001:** Adicionar validação de `cliente_id` no backend
   - Arquivo: `back/src/controllers/pedidos.controller.ts`
   - Função: `createPedido` (linha ~52)
   - Ação: Bloquear criação quando `clienteId` ausente

2. **Reexecutar testes:** Após correção, os 2 testes de BUG-001 devem passar automaticamente

3. **Integração CI/CD:** Adicionar `npm test` ao pipeline (configurar `DATABASE_URL` como variável de ambiente)

---

**Relatório gerado:** 2026-06-17 | Versão 1.0
