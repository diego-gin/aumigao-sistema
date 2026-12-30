
package br.org.ong.backend.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.org.ong.backend.dto.AnimalDTO;
import br.org.ong.backend.dto.AnimalResponseDTO;
import br.org.ong.backend.exception.AnimalAdoptedException;
import br.org.ong.backend.exception.AnimalNotFoundException;
import br.org.ong.backend.mapper.AnimalMapper;
import br.org.ong.backend.model.Animal;
import br.org.ong.backend.model.enums.AnimalStatus;
import br.org.ong.backend.repository.AnimalRepository;

@Service
@Transactional(readOnly = true)
public class AnimalService {

    private final AnimalRepository animalRepository;
    private final AnimalMapper animalMapper;

    public AnimalService(
            AnimalRepository animalRepository,
            AnimalMapper animalMapper) {

        this.animalRepository = animalRepository;
        this.animalMapper = animalMapper;
    }

    // Cadastrar animal

    @Transactional
    public AnimalResponseDTO create(AnimalDTO dto) {

        Animal animal = animalMapper.toEntity(dto);

        Animal savedAnimal = animalRepository.saveAndFlush(animal);

        return animalMapper.toResponse(savedAnimal);
    }

    // Listar animais

    public List<AnimalResponseDTO> findAll() {

        return animalRepository.findAll(Sort.by("id"))
                .stream()
                .map(animalMapper::toResponse)
                .toList();
    }

    // Buscar animal por ID

    public AnimalResponseDTO findById(Long id) {

        Animal animal = animalRepository.findById(id)
                .orElseThrow(() -> new AnimalNotFoundException(id));

        return animalMapper.toResponse(animal);
    }

    // Atualizar animal

    @Transactional
    public AnimalResponseDTO update(Long id, AnimalDTO dto) {

        Animal animal = animalRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new AnimalNotFoundException(id));

        animalMapper.updateEntity(dto, animal);

        Animal updatedAnimal = animalRepository.saveAndFlush(animal);

        return animalMapper.toResponse(updatedAnimal);
    }

    // Excluir animal

    @Transactional
    public void delete(Long id) {

        Animal animal = animalRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new AnimalNotFoundException(id));

        if (animal.getStatus() == AnimalStatus.ADOPTED) {
            throw new AnimalAdoptedException(id);
        }

        animalRepository.delete(animal);
    }
}