#!/bin/bash
# Script para executar testes com DATABASE_URL pré-configurado
# Uso: bash run-tests.sh

cd "$(dirname "$0")" || exit 1

export DATABASE_URL="file:./back/prisma/dev.db"

echo "🚀 Executando testes automatizados..."
echo "📦 Database: $DATABASE_URL"
echo ""

npm test "$@"
