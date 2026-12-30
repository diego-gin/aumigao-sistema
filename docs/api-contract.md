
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

| Método |  Endpoint   | Acesso  |
|--------|-------------|-------- |
| GET    | /api/health | Público |

### 3.2. Animais

| Método |      Endpoint     |     Operação     | Acesso  |
|--------|-------------------|------------------|---------|
| GET    | /api/animals      | Listar animais   | Público |
| GET    | /api/animals/{id} | Consultar animal | Público |
| POST   | /api/animals      | Cadastrar animal | Admin   |
| PUT    | /api/animals/{id} | Atualizar animal | Admin   |
| DELETE | /api/animals/{id} | Excluir animal   | Admin   |

### 3.3. Autenticação

| Método |     Endpoint     |         Operação              |
|--------|------------------|-------------------------------|
| POST   | /api/auth/login  | Autenticar administrador      |
| POST   | /api/auth/logout | Encerrar sessão               |
| GET    | /api/auth/me     | Consultar usuário autenticado |

## 4. Estrutura dos dados de animais

### 4.1. Dados de entrada

Exemplo de JSON para cadastro e atualização:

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

|    Campo     |     Tipo     | Obrigatório |           Regra               |
|--------------|--------------|-------------|-------------------------------|
| name         | String       |    Sim      | Máximo de 20 caracteres       |
| species      | Enum         |    Sim      | DOG, CAT ou OTHER             |
| breed        | String       |    Não      | Máximo de 40 caracteres       |
| ageMonths    | Integer      |    Sim      | De 0 a 240 meses              |
| sex          | Enum         |    Sim      | MALE ou FEMALE                |
| size         | Enum         |    Sim      | SMALL, MEDIUM ou LARGE        |
| description  | String       |    Sim      | Máximo de 500 caracteres      |
| imageUrls    | List<String> |    Sim      | Pelo menos uma imagem         |
| neutered     | Boolean      |    Não      | true, false ou null           |
| vaccinated   | Boolean      |    Não      | true, false ou null           |
| specialNeeds | String       |    Não      | Necessidades especiais        |
| status       | Enum         |    Sim      | AVAILABLE, PENDING ou ADOPTED |

### 4.3. Valores permitidos

|  Campo  |          Valores            |
|---------|-----------------------------|
| species | DOG, CAT, OTHER             |
| sex     | MALE, FEMALE                |
| size    | SMALL, MEDIUM, LARGE        |
| status  | AVAILABLE, PENDING, ADOPTED |

### 4.4. Regras de negócio

- A idade é representada em meses.
- A primeira imagem da lista será utilizada como capa.
- A lista de imagens não pode estar vazia.
- Os elementos da lista de imagens não podem ser nulos ou vazios.
- Valores nulos em vacinação e castração representam informações desconhecidas.
- Animais adotados devem permanecer registrados no sistema.
- O limite de idade de 240 meses deverá ser confirmado com a equipe.

### 4.5. Dados de saída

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

Os campos id, createdAt e updatedAt são gerados e gerenciados pelo sistema.

As datas seguem o formato ISO 8601.

## 5. Códigos HTTP previstos

| Código | Significado |
|--------|-------------|
| 200    | Operação realizada com sucesso  |
| 201    | Registro criado                 |
| 204    | Operação concluída sem conteúdo |
| 400    | Dados inválidos                 |
| 401    | Usuário não autenticado         |
| 403    | Acesso não autorizado           |
| 404    | Registro não encontrado         |
| 409    | Conflito com regras de negócio  |
| 500    | Erro interno do servidor        |

## 6. Tratamento de erros

### 6.1. HTTP 400 - Dados inválidos

```json
{
    "name": "O nome é obrigatório",
    "ageMonths": "A idade não pode ser negativa"
}
```

### 6.2. HTTP 400 - JSON ou valores inválidos

```json
{
    "message": "JSON inválido ou valores incompatíveis com os campos"
}
```

### 6.3. HTTP 404 - Animal não encontrado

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
- [x] DTO de animais atualizado
- [x] Enums alinhados ao MVP
- [x] Validação de dados
- [x] Tratamento de exceções
- [x] Testes unitários do DTO
- [x] Configuração do Swagger
- [ ] Entidade Animal
- [ ] Repository
- [ ] Service
- [ ] Controller
- [ ] CRUD de animais
- [ ] Integração com PostgreSQL
- [ ] Autenticação administrativa
- [ ] Autorização
- [ ] Testes integrados

## 9. Definições pendentes

- Confirmar o tipo definitivo dos identificadores.
- Confirmar o limite de idade dos animais.
- Validar a integração do campo image_urls com Hibernate.
- Definir o comportamento de exclusão de animais adotados.
- Definir os contratos JSON de autenticação.
- Validar os contratos com as equipes de frontend e banco de dados.