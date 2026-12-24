package br.org.ong.backend.dto;

import org.junit.jupiter.api.Test;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class AnimalDTOTest {

    // Cria um animal com dados válidos
    private AnimalDTO criarAnimal() {
        AnimalDTO animal = new AnimalDTO();

        animal.setName("Thor");
        animal.setSpecies("Cachorro");
        animal.setBreed("Sem raça definida");
        animal.setAge(3);
        animal.setSex("Macho");
        animal.setDescription("Animal dócil");
        animal.setStatus("Disponível");

        return animal;
    }

    @Test
    void deveAceitarAnimalValido() {
        try (ValidatorFactory factory =
                Validation.buildDefaultValidatorFactory()) {

            Validator validator = factory.getValidator();

            AnimalDTO animal = criarAnimal();

            assertTrue(validator.validate(animal).isEmpty());
        }
    }

    @Test
    void deveRejeitarNomeVazio() {
        try (ValidatorFactory factory =
                Validation.buildDefaultValidatorFactory()) {

            Validator validator = factory.getValidator();

            AnimalDTO animal = criarAnimal();
            animal.setName("");

            assertFalse(validator.validate(animal).isEmpty());
        }
    }

    @Test
    void deveRejeitarIdadeNegativa() {
        try (ValidatorFactory factory =
                Validation.buildDefaultValidatorFactory()) {

            Validator validator = factory.getValidator();

            AnimalDTO animal = criarAnimal();
            animal.setAge(-1);

            assertFalse(validator.validate(animal).isEmpty());
        }
    }
}