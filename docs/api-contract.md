# Contrato da API - Aumigão

## 1. Informações gerais

- Projeto: Aumigão
- Versão da API: 1.0.0
- Backend: Java 21 + Spring Boot
- Banco de dados: PostgreSQL
- Comunicação: REST
- Formato dos dados: JSON, exceto o formulário de login
- Autenticação: Sessão administrativa

## 2. Endereços locais

- URL base: http://localhost:8080
- Swagger: /swagger-ui/index.html
- OpenAPI: /v3/api-docs

## 3. Endpoints

### 3.1. Disponibilidade da API

| Método | Endpoint    | Acesso  |
|--------|-------------|---------|
| GET    | /api/health | Público |

### 3.2. Animais

| Método | Endpoint          | Operação         | Acesso  |
|--------|-------------------|------------------|---------|
| GET    | /api/animals      | Listar animais   | Público |
| GET    | /api/animals/{id} | Consultar animal | Público |
| POST   | /api/animals      | Cadastrar animal | Admin   |
| PUT    | /api/animals/{id} | Atualizar animal | Admin   |
| DELETE | /api/animals/{id} | Excluir animal   | Admin   |

### 3.3. Autenticação

| Método | Endpoint         | Operação                      | Acesso  |
|--------|------------------|-------------------------------|---------|
| GET    | /api/auth/csrf   | Obter token CSRF              | Público |
| POST   | /api/auth/login  | Autenticar administrador      | Público |
| GET    | /api/auth/me     | Consultar usuário autenticado | Admin   |
| POST   | /api/auth/logout | Encerrar sessão               | Público |

As operações de login e logout exigem um token CSRF válido.

## 4. Estrutura dos dados de animais

### 4.1. Dados de entrada

Content-Type: application/json

```json
{
    "name": "Thor",
    "species": "DOG",
    "breed": "Labrador",
    "ageMonths": 36,
    "sex": "MALE",
    "size": "LARGE",
    "description": "Animal dócil",
    "imageUrls": [
        "https://example.com/thor1.jpg",
        "https://example.com/thor2.jpg"
    ],
    "neutered": true,
    "vaccinated": null,
    "specialNeeds": null,
    "status": "AVAILABLE"
}
```

### 4.2. Validações

| Campo        | Tipo           | Obrigatório | Regra                              |
|--------------|----------------|-------------|------------------------------------|
| name         | String         | Sim         | Não vazio; até 20 caracteres       |
| species      | Enum           | Sim         | DOG, CAT ou OTHER                  |
| breed        | String         | Não         | Até 40 caracteres                  |
| ageMonths    | Integer        | Sim         | De 0 a 240 meses                   |
| sex          | Enum           | Sim         | MALE ou FEMALE                     |
| size         | Enum           | Sim         | SMALL, MEDIUM ou LARGE             |
| description  | String         | Sim         | Não vazia; até 500 caracteres      |
| imageUrls    | `List<String>` | Sim         | Pelo menos uma imagem              |
| neutered     | Boolean        | Não         | true, false ou null                |
| vaccinated   | Boolean        | Não         | true, false ou null                |
| specialNeeds | String         | Não         | Necessidades especiais             |
| status       | Enum           | Sim         | AVAILABLE, PENDING ou ADOPTED      |

### 4.3. Regras de negócio

- A idade é representada em meses.
- A primeira imagem da lista representa a capa.
- A ordem das imagens é preservada.
- A lista de imagens não pode estar vazia ou ser nula.
- Os elementos da lista não podem ser nulos, vazios ou compostos apenas por espaços.
- A API armazena as URLs das imagens, sem realizar upload ou verificar sua disponibilidade.
- Null representa informação desconhecida sobre vacinação ou castração.
- Animais com status atual ADOPTED não podem ser excluídos.
- Os animais são listados em ordem crescente de ID, independentemente do status.
- A atualização de um animal exige o envio dos campos obrigatórios.
- Campos opcionais omitidos durante uma atualização são tratados como nulos.
- Atualizações inválidas não devem modificar os dados existentes.
- Atualizações e exclusões utilizam bloqueio de escrita durante a transação.
- O cadastro bem-sucedido retorna HTTP 201 e o header Location.
- A atualização bem-sucedida retorna HTTP 200.
- A exclusão bem-sucedida retorna HTTP 204, sem conteúdo.

### 4.4. Dados de saída

```json
{
    "id": 1,
    "name": "Thor",
    "species": "DOG",
    "breed": "Labrador",
    "ageMonths": 36,
    "sex": "MALE",
    "size": "LARGE",
    "description": "Animal dócil",
    "imageUrls": [
        "https://example.com/thor1.jpg",
        "https://example.com/thor2.jpg"
    ],
    "neutered": true,
    "vaccinated": null,
    "specialNeeds": null,
    "status": "AVAILABLE",
    "createdAt": "2026-12-29T18:00:00Z",
    "updatedAt": "2026-12-29T18:00:00Z"
}
```

O ID e os timestamps são gerados pelo banco de dados.

As datas seguem o formato ISO 8601, com informação de fuso horário.

O campo createdAt é preservado durante as atualizações, enquanto updatedAt é atualizado automaticamente pelo banco.

## 5. Autenticação

### 5.1. Obter token CSRF

GET /api/auth/csrf

Retorno esperado: HTTP 200.

Exemplo de resposta:

```json
{
    "headerName": "X-CSRF-TOKEN",
    "parameterName": "_csrf",
    "token": "<token-gerado>"
}
```

O cliente deve manter o cookie de sessão associado ao token recebido.

### 5.2. Login

POST /api/auth/login

Content-Type: application/x-www-form-urlencoded

| Campo    | Obrigatório |
|----------|-------------|
| email    | Sim         |
| password | Sim         |

Enviar o token CSRF no header X-CSRF-TOKEN e manter o cookie da sessão.

O login bem-sucedido retorna HTTP 204, sem conteúdo, e estabelece uma sessão autenticada.

O identificador da sessão é alterado após o login para evitar ataques de fixação de sessão.

Credenciais inválidas ou contas desabilitadas retornam HTTP 401.

Após o login, deve ser obtido um novo token CSRF.

### 5.3. Consultar usuário autenticado

GET /api/auth/me

Retorno esperado: HTTP 200.

```json
{
    "id": 1,
    "name": "Administrador",
    "email": "admin@example.com",
    "role": "ADMIN",
    "active": true
}
```

O hash da senha não é retornado pela API.

### 5.4. Logout

POST /api/auth/logout

Enviar o token CSRF e o cookie da sessão.

Retorno esperado: HTTP 204.

A operação invalida a sessão, remove a autenticação e expira o cookie JSESSIONID.

Antes de realizar um novo login, deve ser obtido um novo token CSRF.

### 5.5. Fluxo de autenticação

1. Obter o token CSRF.
2. Manter o cookie da sessão.
3. Realizar o login.
4. Manter o novo identificador da sessão.
5. Obter um novo token CSRF.
6. Realizar as operações administrativas.
7. Encerrar a sessão pelo logout.

O frontend deverá enviar as credenciais de sessão nas requisições autenticadas e o token CSRF nas requisições que modificam dados.

Quando frontend e backend estiverem em origens distintas, o envio das credenciais deverá respeitar as configurações de CORS e dos cookies.

## 6. Códigos HTTP

| Código | Significado                           |
|--------|---------------------------------------|
| 200    | Operação realizada com sucesso        |
| 201    | Registro criado                       |
| 204    | Operação concluída sem conteúdo       |
| 400    | Dados inválidos ou JSON malformado    |
| 401    | Autenticação necessária ou inválida   |
| 403    | Acesso negado ou token CSRF inválido  |
| 404    | Registro não encontrado               |
| 409    | Conflito com regra de negócio         |
| 429    | Limite de tentativas excedido         |
| 500    | Erro interno do servidor              |

O código HTTP 429 é acompanhado do header Retry-After: 60.

Origens não autorizadas pela configuração CORS também podem receber HTTP 403.

## 7. Tratamento de erros

### 7.1. Falha de validação

```json
{
    "name": "O nome é obrigatório"
}
```

### 7.2. Animal inexistente

```json
{
    "message": "Animal não encontrado com o ID: 999"
}
```

### 7.3. Tentativa de exclusão de animal adotado

```json
{
    "message": "Não é possível excluir o animal adotado com o ID: 1"
}
```

### 7.4. Credenciais inválidas

```json
{
    "message": "Credenciais inválidas"
}
```

### 7.5. Autenticação necessária

```json
{
    "message": "Autenticação necessária"
}
```

### 7.6. Acesso negado

```json
{
    "message": "Acesso negado"
}
```

### 7.7. Limite de tentativas de login

```json
{
    "message": "excesso tentativas de login. Tente novamente em um minuto."
}
```

Respostas produzidas pelo filtro CORS podem utilizar um formato diferente dos erros JSON apresentados acima.

## 8. Segurança

- Spring Security.
- Hash de senhas com BCrypt e fator de custo 12.
- Autenticação baseada em sessões.
- Cookie de sessão HttpOnly.
- Cookie de sessão SameSite=Lax.
- Cookie Secure configurável para utilização com HTTPS.
- Expiração após 10 minutos de inatividade.
- Alteração do identificador de sessão após a autenticação.
- Proteção CSRF.
- Controle de acesso por permissão ADMIN.
- Bloqueio de autenticação de usuários inativos.
- Limite de 10 tentativas por conta por minuto.
- Limite de 30 tentativas por IP por minuto.
- Contabilização de tentativas de login bem-sucedidas e malsucedidas que chegam ao filtro de limitação.
- Controle de tentativas em memória por instância.
- Reinicialização dos contadores ao reiniciar a aplicação.
- Configuração de CORS por variável de ambiente.
- Envio de credenciais de sessão permitido para origens autorizadas.
- Sem cadastro público de usuários.

## 9. Variáveis de ambiente

| Variável               | Finalidade                           |
|------------------------|--------------------------------------|
| DB_URL                 | URL JDBC do PostgreSQL               |
| DB_USERNAME            | Usuário do banco                     |
| DB_PASSWORD            | Senha do banco                       |
| SESSION_COOKIE_SECURE  | Habilitar cookie seguro com HTTPS    |
| CORS_ALLOWED_ORIGINS   | Origens autorizadas do frontend      |

As credenciais reais não devem ser versionadas.

As variáveis DB_URL, DB_USERNAME e DB_PASSWORD são obrigatórias para a conexão com o PostgreSQL.

A variável SESSION_COOKIE_SECURE possui valor padrão false e deve ser habilitada em ambientes com HTTPS.

A variável CORS_ALLOWED_ORIGINS permite configurar múltiplas origens autorizadas, separadas por vírgula. Por padrão, nenhuma origem externa é autorizada.

O Hibernate utiliza ddl-auto=validate para validar a estrutura do banco de dados sem modificar as tabelas.

A execução automática de scripts SQL pelo Spring Boot está desabilitada.

## 10. Situação da implementação

- [x] Estrutura Spring Boot
- [x] Endpoint de disponibilidade
- [x] DTOs e enums
- [x] Validação de dados
- [x] Tratamento de exceções
- [x] Testes unitários do DTO
- [x] Swagger
- [x] Entidades JPA
- [x] Repositories
- [x] Mapper
- [x] Services
- [x] Controllers
- [x] CRUD de animais
- [x] Integração com PostgreSQL
- [x] Autenticação administrativa
- [x] Autorização
- [x] Proteção CSRF
- [x] Gerenciamento de sessões
- [x] Limitação de tentativas por conta
- [x] Limitação de tentativas por IP
- [x] Testes unitários do AnimalService
- [x] Testes unitários do AnimalMapper
- [x] Testes unitários do AdminUserDetailsService
- [x] Execução conjunta dos 45 testes JUnit
- [x] Validação das 121 requisições Postman
- [x] Validação funcional do backend
- [ ] Validação de CORS com a origem real do frontend

Os testes de concorrência no PostgreSQL e de expiração real
da sessão não foram executados nesta rodada.