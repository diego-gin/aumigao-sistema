
# Contrato da API - Aumigão

## 1. Informações gerais

- Projeto: Aumigão
- Versão da API: 1.0.0
- Backend: Java 21 + Spring Boot
- Banco de dados: PostgreSQL
- Comunicação: REST
- Formato dos dados: JSON

## 2. Endereços locais

- URL base: http://localhost:8080
- Swagger: /swagger-ui/index.html
- OpenAPI: /v3/api-docs

## 3. Endpoints

### 3.1. Disponibilidade da API

| Método |  Endpoint  |  Acesso |
|--------|------------|---------|
|   GET  |/api/health | Público |

### 3.2. Animais

| Método |    Endpoint       |     Operação     | Acesso  |
|--------|-------------------|------------------|---------|
|   GET  | /api/animals      | Listar animais   | Público |
|   GET  | /api/animals/{id} | Consultar animal | Público |
|   POST | /api/animals      | Cadastrar animal | Admin   |
|   PUT  | /api/animals/{id} | Atualizar animal | Admin   |
| DELETE | /api/animals/{id} | Excluir anima    | Admin   |

### 3.3. Autenticação

|  Método  |    Endpoint      |         Operação             |
|----------|------------------|------------------------------|
|   POST   | /api/auth/login  | Autenticar administrador     |
|   POST   | /api/auth/logout | Encerrar sessão              |
|   GET    | /api/auth/me     | Consultar usuário autenticado|

## 4. Estrutura dos dados de animais

### 4.1. Dados de entradaa

Exemplo de JSON para cadastro e atualização:

```json
{
    "name": "Thor",
    "species": "Cachorro",
    "breed": "Sem raça definida",
    "age": 3,
    "sex": "M",
    "description": "Animal dócil",
    "status": "Disponível"
}
```

### 4.2. Validações atuais

|    Campo    |  Tipo   | Obrigatório |         Regra            |
|-------------|---------|-------------|--------------------------|
| name        | String  |    Sim      | Máximo de 20 caracteres  |
| species     | String  |    Sim      | Máximo de 50 caracteres  |
| breed       | String  |    Não      | Máximo de 40 caracteres  |
| age         | Integer |    Sim      | De 0 a 20 anos           |
| sex         | Enum    |    Sim      | M ou F                   |
| description | String  |    Não      | Máximo de 500 caracteres |
| status      | String  |    Sim      | Máximo de 30 caracteres  |

- A idade é informada em anos.
- A idade zero representa animais com menos de um ano.
- M representa Macho.
- F representa Fêmea.
- Espécie e status são campos de texto livre.
- Nome, espécie e status não podem estar vazios
  ou conter apenas espaços.
- Raça e descrição são opcionais.

### 4.3. Dados de saída propostos

```json
{
    "id": 1,
    "name": "Thor",
    "species": "Cachorro",
    "breed": "Sem raça definida",
    "age": 3,
    "sex": "Macho",
    "description": "Animal dócil",
    "status": "Disponível",
    "createdAt": "2026-12-25T18:00:00",
    "updatedAt": "2026-12-25T18:00:00"
}
```

Os campos id, createdAt e updatedAt serão
gerenciados pelo backend..

## 5. Códigos HTTP previstos

| Código |          Significado           |
|--------|--------------------------------|
|  200   | Operação realizada com sucesso |
|  201   | Registro criado                |
|  204   | Operação concluída sem conteúdo| 
|  400   | Dados inválidos                |
|  401   | Usuário não autenticado        | 
|  403   | Acesso não autorizado          |
|  404   | Registro não encontrado        | 
|  500   | Erro interno do servidor       | 

## 6. Tratamento de erros de validação

Exemplo de resposta HTTP 400

```json
{
    "name": "O nome é obrigatório",
    "age": "A idade não pode ser negativa"
}
```

Exemplo de resposta HTTP 400 para JSON inválido ou valores incompatíveis com os tipos esperados:

```json
{
    "message": "JSON inválido ou valores incompatíveis com os campos"
}
```

Resposta HTTP 404 prevista para consultas, atualizações ou exclusões de animais inexistentes:

```json
{
    "message": "Animal não encontrado com o ID: 999"
}
```

## 7. Segurança

- Autenticação administrativa.
- Senhas armazenadas utilizando hash seguro.
- Sessões protegidas.
- Limitação de tentativas de login.
- Controle de acesso pelo backend.
- Sem cadastro público de usuários nesta fase.
- Credenciais configuradas por variáveis de ambiente.

## 8. Situação da implementação

- [x] Configuração do Spring Boot
- [x] Endpoint de disponibilidade
- [x] DTO de animais
- [x] Validação de dados
- [x] Tratamento de erros de validação
- [x] Testes unitários do DTO
- [x] Configuração do Swagger
- [ ] Integração com PostgreSQL
- [ ] CRUD de animais
- [ ] Autenticação administrativa
- [ ] Autorização
- [ ] Testes integrados

## 9. Definições pendentes

- Confirmar os campos obrigatórios.
- Alinhar os tipos Java com os tipos PostgreSQL.
- Confirmar o formato das datas e o fuso horário.
- Definir os contratos JSON de autenticação.
- Definir as configurações de sessão e segurança.
- Validar os contratos com a equipe de frontend e banco de dados.
