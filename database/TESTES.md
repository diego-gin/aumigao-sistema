# Resultado da validação

Executado em PostgreSQL 18.6 local, em cluster descartável e separado do banco do grupo.

- Aplicação do schema em uma base vazia: passou.
- Reaplicação do mesmo schema: passou (sem recriar tabelas existentes).
- Inspeção do schema: 2 tabelas, 23 colunas, 5 índices e 2 triggers.
- Inserção válida, valores padrão e campos opcionais: passou.
- Atualização automática de updated_at nas duas tabelas: passou.
- Rejeição de e-mail duplicado ignorando maiúsculas e minúsculas, role inválida e nome vazio: passou.
- Rejeição de idade negativa, enums inválidos e array de imagens vazio, nulo ou com elemento NULL: passou.
- Fluxo AVAILABLE → PENDING → ADOPTED mantendo o animal e representação de booleanos: passou.
- Rollback dos dados fictícios: passou; zero linhas em ambas as tabelas após teste.

O cluster de teste foi encerrado e removido. Não foram acessados nem modificados o banco aumigao em uso nem os bancos de outros trabalhos.

Resultado: testes executados com sucesso. Esses testes verificam regras do banco, não substituem testes do backend e frontend.
