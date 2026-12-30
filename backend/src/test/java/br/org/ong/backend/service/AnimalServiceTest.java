package br.org.ong.backend.service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.InOrder;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.data.domain.Sort;

import br.org.ong.backend.dto.AnimalDTO;
import br.org.ong.backend.dto.AnimalResponseDTO;
import br.org.ong.backend.exception.AnimalAdoptedException;
import br.org.ong.backend.exception.AnimalNotFoundException;
import br.org.ong.backend.mapper.AnimalMapper;
import br.org.ong.backend.model.Animal;
import br.org.ong.backend.model.enums.AnimalSize;
import br.org.ong.backend.model.enums.AnimalStatus;
import br.org.ong.backend.model.enums.Sex;
import br.org.ong.backend.model.enums.Species;
import br.org.ong.backend.repository.AnimalRepository;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AnimalServiceTest {

    @Mock
    private AnimalRepository animalRepository;

    @Mock
    private AnimalMapper animalMapper;

    @InjectMocks
    private AnimalService animalService;

    // Cria um DTO com dados validos para os testes.
    private AnimalDTO criarDTO() {

        AnimalDTO dto = new AnimalDTO();

        dto.setName("Thor");
        dto.setSpecies(Species.DOG);
        dto.setBreed("SRD");
        dto.setAgeMonths(36);
        dto.setSex(Sex.MALE);
        dto.setSize(AnimalSize.MEDIUM);
        dto.setDescription("Animal docil");
        dto.setImageUrls(
                List.of("https://example.com/thor.jpg")
        );
        dto.setNeutered(true);
        dto.setVaccinated(true);
        dto.setStatus(AnimalStatus.AVAILABLE);

        return dto;
    }

    // Cria uma entidade utilizada para simular registros do banco.
    private Animal criarAnimal(Long id, AnimalStatus status) {

        Animal animal = new Animal();

        animal.setId(id);
        animal.setStatus(status);

        return animal;
    }

    // Simula o retorno produzido pelo mapper.
    private AnimalResponseDTO criarResposta(Long id, String name, AnimalStatus status) {

        OffsetDateTime date =OffsetDateTime.parse("2026-01-01T10:00:00Z");

        return new AnimalResponseDTO(
                id,
                name,
                Species.DOG,
                "SRD",
                36,
                Sex.MALE,
                AnimalSize.MEDIUM,
                "Animal docil",
                List.of("https://example.com/thor.jpg"),
                true,
                true,
                null,
                status,
                date,
                date
        );
    }

    // Testes de cadastro

    @Test
    void deveCadastrarAnimal() {

        AnimalDTO dto = criarDTO();

        Animal animal = criarAnimal(null, AnimalStatus.AVAILABLE
        );

        Animal savedAnimal = criarAnimal(1L, AnimalStatus.AVAILABLE
        );

        AnimalResponseDTO response = criarResposta(1L, "Thor", AnimalStatus.AVAILABLE
        );

        when(animalMapper.toEntity(dto)).thenReturn(animal);

        when(animalRepository.saveAndFlush(animal)).thenReturn(savedAnimal);

        when(animalMapper.toResponse(savedAnimal)).thenReturn(response);

        AnimalResponseDTO result = animalService.create(dto);

        assertSame(response, result);

        // Confirma que a persistencia ocorre antes da resposta.
        InOrder order = inOrder(animalMapper, animalRepository);

        order.verify(animalMapper).toEntity(dto);
        order.verify(animalRepository).saveAndFlush(animal);
        order.verify(animalMapper).toResponse(savedAnimal);
    }

    // Testes de listagem

    @Test
    void deveListarAnimaisOrdenadosPorId() {

        Animal animal1 = criarAnimal(1L, AnimalStatus.AVAILABLE
        );

        Animal animal2 = criarAnimal(2L, AnimalStatus.PENDING
        );

        AnimalResponseDTO response1 = criarResposta(1L, "Thor", AnimalStatus.AVAILABLE
        );

        AnimalResponseDTO response2 = criarResposta(2L, "Rex", AnimalStatus.PENDING
        );

        when(animalRepository.findAll(Sort.by("id"))).thenReturn(List.of(animal1, animal2));

        when(animalMapper.toResponse(animal1)).thenReturn(response1);

        when(animalMapper.toResponse(animal2)).thenReturn(response2);

        List<AnimalResponseDTO> result = animalService.findAll();

        assertEquals(List.of(response1, response2), result);

        verify(animalRepository).findAll(Sort.by("id"));
    }

    @Test
    void deveRetornarListaVaziaQuandoNaoExistiremAnimais() {

        when(animalRepository.findAll(Sort.by("id"))).thenReturn(List.of());

        assertTrue(animalService.findAll().isEmpty());

        verifyNoInteractions(animalMapper);
    }

    // Testes de consulta por ID

    @Test
    void deveBuscarAnimalPorId() {

        Animal animal = criarAnimal(1L, AnimalStatus.AVAILABLE
        );

        AnimalResponseDTO response = criarResposta(1L, "Thor", AnimalStatus.AVAILABLE
        );

        when(animalRepository.findById(1L)).thenReturn(Optional.of(animal));

        when(animalMapper.toResponse(animal)).thenReturn(response);

        assertSame(response, animalService.findById(1L));

        verify(animalRepository).findById(1L);
        verify(animalMapper).toResponse(animal);
    }

    @Test
    void deveLancarExcecaoAoBuscarAnimalInexistente() {

        when(animalRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(AnimalNotFoundException.class,() -> animalService.findById(99L)
        );

        verifyNoInteractions(animalMapper);
    }

    // Testes de atualizacao

    @Test
    void deveAtualizarAnimal() {

        AnimalDTO dto = criarDTO();
        dto.setName("Rex");

        Animal animal = criarAnimal(1L, AnimalStatus.AVAILABLE
        );

        Animal updatedAnimal = criarAnimal(1L, AnimalStatus.AVAILABLE
        );

        AnimalResponseDTO response = criarResposta(1L, "Rex", AnimalStatus.AVAILABLE
        );

        when(animalRepository.findByIdForUpdate(1L)).thenReturn(Optional.of(animal));

        when(animalRepository.saveAndFlush(animal)).thenReturn(updatedAnimal);

        when(animalMapper.toResponse(updatedAnimal)).thenReturn(response);

        AnimalResponseDTO result = animalService.update(1L, dto);

        assertSame(response, result);

        // Verifica a busca com bloqueio antes da atualizacao.
        InOrder order = inOrder(animalRepository, animalMapper);

        order.verify(animalRepository).findByIdForUpdate(1L);
        order.verify(animalMapper).updateEntity(dto, animal);
        order.verify(animalRepository).saveAndFlush(animal);
        order.verify(animalMapper).toResponse(updatedAnimal);
    }

    @Test
    void deveLancarExcecaoAoAtualizarAnimalInexistente() {

        AnimalDTO dto = criarDTO();

        when(animalRepository.findByIdForUpdate(99L)).thenReturn(Optional.empty());

        assertThrows(
                AnimalNotFoundException.class,() -> animalService.update(99L, dto)
        );

        verify(animalRepository, never()).saveAndFlush(any(Animal.class));

        verifyNoInteractions(animalMapper);
    }

    // Testes de exclusao

    @Test
    void deveExcluirAnimalDisponivel() {

        Animal animal = criarAnimal(1L, AnimalStatus.AVAILABLE
        );

        when(animalRepository.findByIdForUpdate(1L)).thenReturn(Optional.of(animal));

        animalService.delete(1L);

        verify(animalRepository).delete(animal);

        verifyNoInteractions(animalMapper);
    }

    @Test
    void deveExcluirAnimalPendente() {

        Animal animal = criarAnimal(1L, AnimalStatus.PENDING
        );

        when(animalRepository.findByIdForUpdate(1L)).thenReturn(Optional.of(animal));

        animalService.delete(1L);

        verify(animalRepository).delete(animal);
    }

    @Test
    void deveImpedirExclusaoDeAnimalAdotado() {

        Animal animal = criarAnimal(1L, AnimalStatus.ADOPTED
        );

        when(animalRepository.findByIdForUpdate(1L)).thenReturn(Optional.of(animal));

        assertThrows(AnimalAdoptedException.class,() -> animalService.delete(1L)
        );

        // Garante que o registro adotado nao seja excluido.
        verify(animalRepository, never()).delete(any(Animal.class));
    }

    @Test
    void deveLancarExcecaoAoExcluirAnimalInexistente() {

        when(animalRepository.findByIdForUpdate(99L)).thenReturn(Optional.empty());

        assertThrows(
                AnimalNotFoundException.class,() -> animalService.delete(99L)
        );

        verify(animalRepository, never()).delete(any(Animal.class));
    }
}