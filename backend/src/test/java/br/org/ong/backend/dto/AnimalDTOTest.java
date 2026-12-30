package br.org.ong.backend.dto;

import java.util.Collections;
import java.util.List;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import br.org.ong.backend.model.enums.Sex;
import br.org.ong.backend.model.enums.Species;
import br.org.ong.backend.model.enums.AnimalSize;
import br.org.ong.backend.model.enums.AnimalStatus;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;

import static org.junit.jupiter.api.Assertions.*;

// Testes unitários das regras de validação do AnimalDTO.
class AnimalDTOTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    // Inicializa o validador uma única vez antes da execução dos testes.
    @BeforeAll
    static void inicializar() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    // Libera os recursos utilizados pelo validador após os testes.
    @AfterAll
    static void finalizar() {
        factory.close();
    }

    // Cria um animal com dados válidos para utilização nos cenários de teste.
    private AnimalDTO criarAnimal() {
        AnimalDTO animal = new AnimalDTO();

        animal.setName("Thor");
        animal.setSpecies(Species.DOG);
        animal.setBreed("Sem raça definida");
        animal.setAgeMonths(36);
        animal.setSex(Sex.MALE);
        animal.setSize(AnimalSize.MEDIUM);
        animal.setDescription("Animal dócil");
        animal.setImageUrls(
            List.of("https://example.com/thor.jpg")
        );
        animal.setNeutered(true);
        animal.setVaccinated(true);
        animal.setStatus(AnimalStatus.AVAILABLE);

        return animal;
    }

    // Verifica se um campo ou elemento da lista possui erro de validação.
    private boolean possuiErro(AnimalDTO animal, String campo) {
        return validator.validate(animal).stream()
            .anyMatch(erro -> {
                String caminho = erro.getPropertyPath().toString();

                return caminho.equals(campo)
                    || caminho.startsWith(campo + "[");
            });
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
    void deveValidarLimiteDoNome() {
        AnimalDTO animal = criarAnimal();

        animal.setName("A".repeat(20));
        assertTrue(validator.validate(animal).isEmpty());

        animal.setName("A".repeat(21));
        assertTrue(possuiErro(animal, "name"));
    }

    @Test
    void deveRejeitarEspecieNula() {
        AnimalDTO animal = criarAnimal();
        animal.setSpecies(null);

        assertTrue(possuiErro(animal, "species"));
    }

    @Test
    void deveValidarLimiteDaRaca() {
        AnimalDTO animal = criarAnimal();

        animal.setBreed("A".repeat(40));
        assertTrue(validator.validate(animal).isEmpty());

        animal.setBreed("A".repeat(41));
        assertTrue(possuiErro(animal, "breed"));
    }

    @Test
    void deveRejeitarIdadeNegativa() {
        AnimalDTO animal = criarAnimal();
        animal.setAgeMonths(-1);

        assertTrue(possuiErro(animal, "ageMonths"));
    }

    @Test
    void deveRejeitarIdadeNula() {
        AnimalDTO animal = criarAnimal();
        animal.setAgeMonths(null);

        assertTrue(possuiErro(animal, "ageMonths"));
    }

    @Test
    void deveRejeitarIdadeAcimaDoLimite() {
        AnimalDTO animal = criarAnimal();
        animal.setAgeMonths(241);

        assertTrue(possuiErro(animal, "ageMonths"));
    }

    @Test
    void deveAceitarLimitesDeIdade() {
        AnimalDTO animal = criarAnimal();

        animal.setAgeMonths(0);
        assertTrue(validator.validate(animal).isEmpty());

        animal.setAgeMonths(240);
        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveAceitarSexoFeminino() {
        AnimalDTO animal = criarAnimal();
        animal.setSex(Sex.FEMALE);

        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveRejeitarSexoNulo() {
        AnimalDTO animal = criarAnimal();
        animal.setSex(null);

        assertTrue(possuiErro(animal, "sex"));
    }

    @Test
    void deveRejeitarPorteNulo() {
        AnimalDTO animal = criarAnimal();
        animal.setSize(null);

        assertTrue(possuiErro(animal, "size"));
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
    void deveRejeitarDescricaoNula() {
        AnimalDTO animal = criarAnimal();
        animal.setDescription(null);

        assertTrue(possuiErro(animal, "description"));
    }

    @Test
    void deveRejeitarListaDeImagensNula() {
        AnimalDTO animal = criarAnimal();
        animal.setImageUrls(null);

        assertTrue(possuiErro(animal, "imageUrls"));
    }

    @Test
    void deveRejeitarListaDeImagensVazia() {
        AnimalDTO animal = criarAnimal();
        animal.setImageUrls(List.of());

        assertTrue(possuiErro(animal, "imageUrls"));
    }

    @Test
    void deveRejeitarImagemVazia() {
        AnimalDTO animal = criarAnimal();
        animal.setImageUrls(List.of(""));

        assertTrue(possuiErro(animal, "imageUrls"));
    }

    @Test
    void deveRejeitarImagemNula() {
        AnimalDTO animal = criarAnimal();

        // Utiliza singletonList porque List.of não permite elementos nulos.
        animal.setImageUrls(Collections.singletonList(null));

        assertTrue(possuiErro(animal, "imageUrls"));
    }

    @Test
    void deveAceitarMultiplasImagens() {
        AnimalDTO animal = criarAnimal();
        animal.setImageUrls(List.of(
            "https://example.com/imagem1.jpg",
            "https://example.com/imagem2.jpg"
        ));

        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveAceitarCamposOpcionaisNulos() {
        AnimalDTO animal = criarAnimal();

        animal.setBreed(null);
        animal.setVaccinated(null);
        animal.setNeutered(null);
        animal.setSpecialNeeds(null);

        assertTrue(validator.validate(animal).isEmpty());
    }

    @Test
    void deveRejeitarStatusNulo() {
        AnimalDTO animal = criarAnimal();
        animal.setStatus(null);

        assertTrue(possuiErro(animal, "status"));
    }
}