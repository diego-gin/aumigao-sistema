package br.org.ong.backend.mapper;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

import br.org.ong.backend.dto.AnimalDTO;
import br.org.ong.backend.dto.AnimalResponseDTO;
import br.org.ong.backend.model.Animal;
import br.org.ong.backend.model.enums.AnimalSize;
import br.org.ong.backend.model.enums.AnimalStatus;
import br.org.ong.backend.model.enums.Sex;
import br.org.ong.backend.model.enums.Species;

import static org.junit.jupiter.api.Assertions.*;

class AnimalMapperTest {

    private final AnimalMapper animalMapper = new AnimalMapper();

    // Cria um DTO com todos os campos preenchidos.
    private AnimalDTO criarDTO() {

        AnimalDTO dto = new AnimalDTO();

        dto.setName("Thor");
        dto.setSpecies(Species.DOG);
        dto.setBreed("SRD");
        dto.setAgeMonths(36);
        dto.setSex(Sex.MALE);
        dto.setSize(AnimalSize.MEDIUM);
        dto.setDescription("Animal docil");

        dto.setImageUrls(new ArrayList<>(List.of(
                "https://example.com/thor1.jpg",
                "https://example.com/thor2.jpg"
        )));

        dto.setNeutered(true);
        dto.setVaccinated(true);
        dto.setSpecialNeeds("Alimentacao especial");
        dto.setStatus(AnimalStatus.AVAILABLE);

        return dto;
    }

    // Verifica a correspondencia entre os campos do DTO e da entidade.
    private void verificarCampos(AnimalDTO dto, Animal animal) {

        assertAll(
                () -> assertEquals(dto.getName(), animal.getName()),
                () -> assertEquals(dto.getSpecies(), animal.getSpecies()),
                () -> assertEquals(dto.getBreed(), animal.getBreed()),
                () -> assertEquals(dto.getAgeMonths(), animal.getAgeMonths()),
                () -> assertEquals(dto.getSex(), animal.getSex()),
                () -> assertEquals(dto.getSize(), animal.getSize()),
                () -> assertEquals(dto.getDescription(), animal.getDescription()),
                () -> assertEquals(dto.getImageUrls(), animal.getImageUrls()),
                () -> assertEquals(dto.getNeutered(), animal.getNeutered()),
                () -> assertEquals(dto.getVaccinated(), animal.getVaccinated()),
                () -> assertEquals(dto.getSpecialNeeds(), animal.getSpecialNeeds()),
                () -> assertEquals(dto.getStatus(), animal.getStatus())
        );
    }

    @Test
    void deveConverterDTOParaEntidade() {

        AnimalDTO dto = criarDTO();

        Animal animal = animalMapper.toEntity(dto);

        verificarCampos(dto, animal);

        // O ID e os timestamps sao gerados pelo banco.
        assertNull(animal.getId());
        assertNull(animal.getCreatedAt());
        assertNull(animal.getUpdatedAt());
    }

    @Test
    void deveCriarCopiaIndependenteDaListaDeImagens() {

        AnimalDTO dto = criarDTO();

        Animal animal = animalMapper.toEntity(dto);

        assertNotSame(dto.getImageUrls(), animal.getImageUrls());

        dto.getImageUrls().clear();

        assertEquals(2, animal.getImageUrls().size());
        assertEquals(
                "https://example.com/thor1.jpg",
                animal.getImageUrls().getFirst()
        );
    }

    @Test
    void deveConverterCamposOpcionaisNulos() {

        AnimalDTO dto = criarDTO();

        dto.setBreed(null);
        dto.setNeutered(null);
        dto.setVaccinated(null);
        dto.setSpecialNeeds(null);

        Animal animal = animalMapper.toEntity(dto);

        verificarCampos(dto, animal);
    }

    @Test
    void deveAtualizarEntidadePreservandoIdETimestamps() {

        Animal animal = animalMapper.toEntity(criarDTO());

        OffsetDateTime createdAt =
                OffsetDateTime.parse("2026-01-01T10:00:00Z");

        OffsetDateTime updatedAt =
                OffsetDateTime.parse("2026-01-02T10:00:00Z");

        animal.setId(1L);
        animal.setCreatedAt(createdAt);
        animal.setUpdatedAt(updatedAt);

        AnimalDTO dto = criarDTO();

        dto.setName("Luna");
        dto.setSpecies(Species.CAT);
        dto.setBreed("Siamese");
        dto.setAgeMonths(12);
        dto.setSex(Sex.FEMALE);
        dto.setSize(AnimalSize.SMALL);
        dto.setDescription("Animal carinhoso");

        dto.setImageUrls(List.of(
                "https://example.com/luna.jpg"
        ));

        dto.setNeutered(false);
        dto.setVaccinated(false);
        dto.setSpecialNeeds("Acompanhamento veterinario");
        dto.setStatus(AnimalStatus.PENDING);

        animalMapper.updateEntity(dto, animal);

        verificarCampos(dto, animal);

        // O mapper nao deve modificar dados gerenciados pelo banco.
        assertEquals(1L, animal.getId());
        assertEquals(createdAt, animal.getCreatedAt());
        assertEquals(updatedAt, animal.getUpdatedAt());
        assertNotSame(dto.getImageUrls(), animal.getImageUrls());
    }

    @Test
    void devePermitirLimparCamposOpcionaisNaAtualizacao() {

        Animal animal = animalMapper.toEntity(criarDTO());

        AnimalDTO dto = criarDTO();

        dto.setBreed(null);
        dto.setNeutered(null);
        dto.setVaccinated(null);
        dto.setSpecialNeeds(null);

        animalMapper.updateEntity(dto, animal);

        assertNull(animal.getBreed());
        assertNull(animal.getNeutered());
        assertNull(animal.getVaccinated());
        assertNull(animal.getSpecialNeeds());
    }

    @Test
    void deveConverterEntidadeParaDTODeResposta() {

        Animal animal = animalMapper.toEntity(criarDTO());

        OffsetDateTime date =
                OffsetDateTime.parse("2026-01-01T10:00:00Z");

        animal.setId(1L);
        animal.setCreatedAt(date);
        animal.setUpdatedAt(date);

        AnimalResponseDTO response = animalMapper.toResponse(animal);

        AnimalResponseDTO expected = new AnimalResponseDTO(
                animal.getId(),
                animal.getName(),
                animal.getSpecies(),
                animal.getBreed(),
                animal.getAgeMonths(),
                animal.getSex(),
                animal.getSize(),
                animal.getDescription(),
                animal.getImageUrls(),
                animal.getNeutered(),
                animal.getVaccinated(),
                animal.getSpecialNeeds(),
                animal.getStatus(),
                animal.getCreatedAt(),
                animal.getUpdatedAt()
        );

        assertEquals(expected, response);
    }

    @Test
    void devePreservarCamposOpcionaisNulosNaResposta() {

        Animal animal = animalMapper.toEntity(criarDTO());

        animal.setBreed(null);
        animal.setNeutered(null);
        animal.setVaccinated(null);
        animal.setSpecialNeeds(null);

        AnimalResponseDTO response = animalMapper.toResponse(animal);

        assertNull(response.breed());
        assertNull(response.neutered());
        assertNull(response.vaccinated());
        assertNull(response.specialNeeds());
    }

    @Test
    void devePreservarOrdemEIndependenciaDasImagensNaResposta() {

        Animal animal = animalMapper.toEntity(criarDTO());

        AnimalResponseDTO response = animalMapper.toResponse(animal);

        assertNotSame(animal.getImageUrls(), response.imageUrls());

        animal.getImageUrls().clear();

        // A primeira imagem continua sendo a imagem de capa.
        assertEquals(
                List.of(
                        "https://example.com/thor1.jpg",
                        "https://example.com/thor2.jpg"
                ),
                response.imageUrls()
        );
    }
}