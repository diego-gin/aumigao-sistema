-- Define os valores permitidos para o sexo do animal.
CREATE TYPE animal_sex AS ENUM ('M', 'F');

-- Cria a tabela de animais.
CREATE TABLE animals (

    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(20) NOT NULL,

    species VARCHAR(50) NOT NULL,

    breed VARCHAR(40),

    age INTEGER NOT NULL,

    sex animal_sex NOT NULL,

    description VARCHAR(500),

    status VARCHAR(30) NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT ck_animals_age CHECK (age BETWEEN 0 AND 20)
);