package br.org.ong.backend.dto;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import br.org.ong.backend.model.Sex;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

class AnimalDTOTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    // Inicializa o validador antes dos testes.
    @BeforeAll
    static void inicializar() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    // Libera os recursos após os testes.
    @AfterAll
    static void finalizar() {
        factory.close();
    }

    // Cria um animal com dados válidos.
    private AnimalDTO criarAnimal() {
        AnimalDTO animal = new AnimalDTO();

        animal.setName("Thor");
        animal.setSpecies("Cachorro");
        animal.setBreed("Sem raça definida");
        animal.setAge(3);
        animal.setSex(Sex.M);
        animal.setDescription("Animal dócil");
        animal.setStatus("Disponível");

        return animal;
    }

    // Verifica se um campo específico possui erro.
    private boolean possuiErro(AnimalDTO animal, String campo) {
        return validator.validate(animal).stream().anyMatch(erro -> erro.
        		getPropertyPath().toString().equals(campo));
    }

    @Test
    void deveAceitarAnimalValido() {
        assertTrue(validator.validate(criarAnimal()).isEmpty());
    }

    @Test
    void deveRejeitarNomeVazio() {
        AnimalDTO animal = criarAnimal();
        animal.setName("");

        assertTrue(possuiErro(animal, "name"));
    }

    @Test
    void deveRejeitarIdadeNegativa() {
        AnimalDTO animal = criarAnimal();
        animal.setAge(-1);

        assertTrue(possuiErro(animal, "age"));
    }

    @Test
    void deveRejeitarIdadeNula() {
        AnimalDTO animal = criarAnimal();
        animal.setAge(null);

        assertTrue(possuiErro(animal, "age"));
    }

    @Test
    void deveRejeitarIdadeAcimaDoLimite() {
        AnimalDTO animal = criarAnimal();
        animal.setAge(21);

        assertTrue(possuiErro(animal, "age"));
    }

    @Test
    void deveAceitarLimitesDeIdade() {
        AnimalDTO animal = criarAnimal();

        animal.setAge(0);
        assertTrue(validator.validate(animal).isEmpty());

        animal.setAge(20);
        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveAceitarSexoFeminino() {
        AnimalDTO animal = criarAnimal();
        animal.setSex(Sex.F);

        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveRejeitarSexoNulo() {
        AnimalDTO animal = criarAnimal();
        animal.setSex(null);

        assertTrue(possuiErro(animal, "sex"));
    }

    @Test
    void deveAceitarDescricaoCom500Caracteres() {
        AnimalDTO animal = criarAnimal();
        animal.setDescription("A".repeat(500));

        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveRejeitarDescricaoCom501Caracteres() {
        AnimalDTO animal = criarAnimal();
        animal.setDescription("A".repeat(501));

        assertTrue(possuiErro(animal, "description"));
    }

    @Test
    void deveAceitarDescricaoNula() {
        AnimalDTO animal = criarAnimal();
        animal.setDescription(null);

        assertTrue(validator.validate(animal).isEmpty());
    }
}