# Contrato de integração | Database e Backend

A camada de dados é PostgreSQL. O backend deve consumir o schema deste diretório. A interface e as APIs ficam sob responsabilidade dos outros integrantes.

## Configuração

| Variável do backend | Dados de Exemplo                         |
|---|------------------------------------------|
| DB_URL | jdbc:postgresql://localhost:5432/aumigao |
| DB_USERNAME | aumigao                                  |
| DB_PASSWORD | definido no ambiente local |

O mapeamento deve usar os nomes em inglês do SQL. IDs são BIGINT, datas TIMESTAMPTZ, enums persistidos como strings. `neutered` e `vaccinated` devem usar Boolean anulável, e não boolean primitivo.

Exemplo proposto para Hibernate (deve ser validado pelo Backend):

```java
@JdbcTypeCode(SqlTypes.ARRAY)
@Column(name = "image_urls", columnDefinition = "text[]", nullable = false)
private String[] imageUrls;
```

O backend valida também URLs não vazias e admissíveis, autenticação, autorização e dados de entrada. O banco reforça a integridade com NOT NULL, CHECK e UNIQUE. Não enviar password_hash em respostas da API e nunca armazenar senha em texto puro.

Animais adotados devem permanecer no banco com status ADOPTED; o catálogo público filtra apenas AVAILABLE. O endpoint DELETE não deve ser usado para representar adoção. As regras de remoção de registros adotados deve ser acordada com o grupo; o schema não bloqueia o DELETE administrativo.

## Inicialização

Escolham um único mecanismo de inicialização. Opção 1: executar o schema externo e usar Hibernate `ddl-auto=validate`, com `spring.sql.init.mode=never`. Opção 2: o backend inclui a versão acordada como migração (ou schema.sql), Hibernate valida depois. Não use `ddl-auto=create-drop` em uma base compartilhada. Hibernate valida as entidades mapeadas, mas não substitui os testes de todas as restrições.

## Git

Criar uma branch própria a partir da branch de desenvolvimento definida pelo grupo (ex.: `feature/database`). Adicionar apenas os arquivos desta entrega em uma pasta `database/` ou conforme a estrutura combinada. Não sobrescrever o POM nem código dos colegas. Executar testes e abrir PR para a branch acordada. Não publicar hashes, senhas ou arquivos .env.

## Compatibilidade e alterações

O MVP usa somente users e animals, sem relação de chave estrangeira. Qualquer novo requisito (por exemplo, autor do cadastro ou controle de solicitações) deve ser alinhado antes de alterar o modelo. Para mudanças futuras, prefira migrações incrementais, numeradas e revisadas.
