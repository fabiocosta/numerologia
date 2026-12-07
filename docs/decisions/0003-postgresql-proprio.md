# 0003. PostgreSQL exclusivo

- Status: Aceita
- Data: 2026-12-06

## Contexto

O produto pede repositório e banco independentes. Não deve reutilizar banco de outro projeto nem assumir Supabase.

## Decisão

O banco previsto é PostgreSQL, descrito em `docker-compose.yml`:

- imagem `postgres:17`
- projeto Compose, banco, usuário e volume: `numerologia`
- porta publicada no host: `5433`
- senha apenas de desenvolvimento local

O nome do projeto Compose evita que o volume herde o nome da pasta de trabalho.

Nenhum cliente SQL foi instalado. A aplicação não abre conexão nesta etapa.

## Consequências

Subir o Compose cria um volume novo, separado de outros projetos. A escolha entre SQL direto e uma biblioteca de acesso continua pendente, e precede a primeira migração.

A senha do Compose não serve para produção.
