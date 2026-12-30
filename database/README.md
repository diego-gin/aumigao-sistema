# Aumigão | Banco de dados (PostgreSQL)

Entrega independente da camada de dados do MVP. Não depende do Maven, Java, Spring Boot ou do frontend. O schema corresponde ao alinhamento do grupo e é o mesmo que foi validado com o backend independente.

## Arquivos

- `schema.sql`: versão inicial do banco, com tabelas, restrições, índices e triggers.
- `verify.sql`: consulta a estrutura instalada, sem ler os dados pessoais da tabela users.
- `tests/schema_test.sql`: testes de integridade em uma base descartável. Usa dados fictícios e faz rollback.
- `INTEGRACAO.md`: contrato para o responsável pelo backend e divisão de responsabilidades.
- `.gitignore`: evita versionar credenciais e dumps locais.

## Modelo relacional

O MVP tem duas tabelas independentes. Não há cadastro de adotantes, solicitação de adoção ou FK entre usuário e animal no escopo atual.

```mermaid
erDiagram
    USERS {
        BIGINT id PK
        VARCHAR name
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR role
        BOOLEAN active
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    ANIMALS {
        BIGINT id PK
        VARCHAR name
        VARCHAR species
        VARCHAR breed
        VARCHAR sex
        INTEGER age_months
        VARCHAR size
        TEXT description
        TEXT_ARRAY image_urls
        BOOLEAN neutered
        BOOLEAN vaccinated
        TEXT special_needs
        VARCHAR status
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
```

| Tabela | Função |
|---|---|
| `users` | Administradores do sistema. E-mail único, inclusive ignorando maiúsculas/minúsculas. A senha é armazenada exclusivamente como hash criado pelo backend. |
| `animals` | Animais do catálogo e do painel administrativo. Validação de campos obrigatórios, idade não negativa, enums e pelo menos uma imagem. |

Valores aceitos: species (DOG, CAT, OTHER), sex (MALE, FEMALE), size (SMALL, MEDIUM, LARGE), status (AVAILABLE, PENDING, ADOPTED), role (ADMIN). Os campos neutered e vaccinated são opcionais: NULL significa desconhecido; false significa não. A primeira URL do array é a imagem de capa. As datas são geradas pelo banco; updated_at é atualizado por trigger.

## Criar e executar no pgAdmin

1. No PostgreSQL, crie uma role de login chamada `aumigao`, com senha forte definida localmente e sem privilégios de superusuário, criação de outros usuários ou bases.
2. Crie uma base exclusiva chamada `aumigao`, de propriedade dessa role. Se já criou ambas, não repita.
3. Conecte-se à base `aumigao` como a role `aumigao`. Abra Query Tool, carregue o arquivo `schema.sql` e execute. Não use a base de outro projeto.
4. Atualize Tables e execute `verify.sql` para conferir as tabelas users e animals, seus campos, índices e triggers.
5. Não cadastre uma conta ou uma senha real no SQL. O backend deverá fornecer um processo seguro de criação de administrador.

Alternativa pelo terminal, dentro desta pasta (ajuste o caminho do psql ao instalar):

```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U aumigao -d aumigao -W -v ON_ERROR_STOP=1 -f .\schema.sql
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U aumigao -d aumigao -W -v ON_ERROR_STOP=1 -f .\verify.sql
```

O psql solicita a senha de forma interativa. Não a coloque na linha de comando, no README nem em commits.

## Testar sem risco ao banco real

Use outra base PostgreSQL vazia e descartável e uma role de teste. Aplique `schema.sql` duas vezes (não deve duplicar tabelas nem apagar dados). Execute `tests/schema_test.sql` com `-v ON_ERROR_STOP=1` para verificar restrições, unicidade, campos opcionais, array de imagens, valores padrão e timestamps. O teste usa uma transação com rollback; as sequências de identidade podem avançar, portanto não execute no banco de produção ou compartilhado.

## Versionamento e segurança

O schema v1 é idempotente para a inicialização: é possível reaplicá-lo sem recriar tabelas já existentes. Não é uma ferramenta de migração: se o modelo mudar depois, crie scripts versionados de migração (por exemplo com Flyway, alinhado com o responsável pelo backend) e teste em uma cópia. Nunca use DROP TABLE ou reset do banco compartilhado como forma de atualizar o schema.

Inclua no Git somente schema, verificações, testes fictícios e documentação. Duplicar o schema em vários lugares cria risco de divergência: combine com a equipe uma única fonte de verdade. Dumps reais (.backup ou .dump), relatórios com dados usuários, variáveis de ambiente e credenciais não devem ir para o GitHub. Não exponha o PostgreSQL publicamente nem permita conexões superusuário pelo backend.

Testado com PostgreSQL 18.6. A sintaxe CREATE OR REPLACE TRIGGER exige PostgreSQL 14 ou posterior.
