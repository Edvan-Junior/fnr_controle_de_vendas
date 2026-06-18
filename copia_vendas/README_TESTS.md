# 🧪 Testes Automatizados - Solução Completa

## ✅ O que foi entregue

- **13 testes automatizados** (11 ✅ passando | 2 ❌ esperados falhar — BUG-001)
- **Organização em pastas:** `tests/unit/` e `tests/func/`
- **Cobertura:** Autenticação, Clientes, Pedidos
- **Setup automático:** Limpeza de DB antes dos testes
- **Documentação completa:** [TESTS.md](TESTS.md) e [TESTS_SUMMARY.md](TESTS_SUMMARY.md)

---

## 🚀 Como Executar (3 opções)

### Opção 1: Git Bash / WSL / Linux / macOS
```bash
cd C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas

# Instalar (primeira vez)
npm install

# Rodar testes
bash run-tests.sh
```

### Opção 2: PowerShell (Windows)
```powershell
cd C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas

# Instalar (primeira vez)
npm install

# Rodar testes
$env:DATABASE_URL = "file:./back/prisma/dev.db"
npm test
```

### Opção 3: Direto no npm (qualquer terminal)
```bash
# Configurar antes (uma única vez)
cd C:/Users/User/OneDrive/Documentos/Vscode/fnr_controle_de_vendas/copia_vendas

# Arquivo .env.test já existe, então:
npm install
npm test
```

---

## 📊 Resultados Esperados

Ao rodar `npm test`, você verá:

```
Test Suites: 2 failed, 5 passed, 7 total
Tests:       2 failed, 11 passed, 13 total
✅ 11 testes passando
❌ 2 testes falhando (BUG-001 - esperado)
```

**O que está passando:**
- ✅ 3 testes de autenticação (login válido/inválido)
- ✅ 2 testes de validação de clientes (duplicação)
- ✅ 2 testes funcionais de clientes (cadastro + listagem)
- ✅ 1 teste de criação de pedido válido
- ✅ 2 testes unitários de validação (auth + clientes)

**O que está falhando (esperado):**
- ❌ 2 testes de BUG-001 (pedido sem cliente) — voltarão a passar assim que o backend bloquear pedidos sem cliente

---

## 📁 Arquivos Criados

```
├── jest.config.ts              # Configuração Jest
├── tsconfig.json               # TypeScript config
├── package.json                # Dependências + scripts
├── .env.test                   # Variáveis de ambiente
├── run-tests.sh                # Script de execução
├── TESTS.md                    # Documentação completa
├── TESTS_SUMMARY.md            # Resumo com rastreabilidade
└── tests/
    ├── setup.ts                # Limpeza de DB automática
    ├── utils/
    │   └── mockResponse.ts     # Mock helper
    ├── unit/
    │   ├── auth.validation.spec.ts
    │   ├── auth.token.spec.ts
    │   ├── clientes.validation.spec.ts
    │   └── pedidos.rules.spec.ts
    └── func/
        ├── login.func.spec.ts
        ├── clientes.func.spec.ts
        └── pedidos.func.spec.ts
```

---

## 🐛 Sobre BUG-001

**O que é:** Sistema permite salvar pedidos sem informar cliente.

**Onde é testado:**
1. `tests/unit/pedidos.rules.spec.ts` — Teste unitário
2. `tests/func/pedidos.func.spec.ts` — Teste funcional

**Resultado esperado após corrigir o backend:** Ambos os testes passarão automaticamente.

---

## 🔍 Modo Watch (desenvolvimento)

Para reexecutar testes automaticamente ao salvar arquivos:

```bash
npm run test:watch
```

---

## 📋 Requisitos Acadêmicos Atendidos

✅ Mínimo 10 testes → **13 testes**  
✅ 2+ módulos cobertos → **3 módulos (Auth, Clientes, Pedidos)**  
✅ Testes unitários → **5 testes**  
✅ Testes funcionais → **8 testes**  
✅ Cenários positivos e negativos → **Cobertos**  
✅ Pastas separadas (unit/func) → **Implementado**  
✅ BUG-001 evidenciado → **2 testes específicos**  

---

## 💡 Próximas Ações

1. **Instalar e rodar:**
   ```bash
   npm install
   npm test
   ```

2. **Verificar saída:** Deve ter 11 testes ✅ e 2 ❌ (BUG-001)

3. **Documentação:** Abra [TESTS_SUMMARY.md](TESTS_SUMMARY.md) para rastreabilidade completa

4. **Corrigir BUG-001 (opcional):**
   - Edite: `back/src/controllers/pedidos.controller.ts` (função `createPedido`)
   - Adicione validação: `if (!data.clienteId) return res.status(400).json(...)`
   - Reexecute testes: todos devem passar

---

**📞 Dúvidas?**
- [TESTS.md](TESTS.md) — Guia detalhado
- [TESTS_SUMMARY.md](TESTS_SUMMARY.md) — Rastreabilidade de cada teste

✨ **Suíte pronta para usar!**
