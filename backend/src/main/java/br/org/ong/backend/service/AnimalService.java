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

// Centraliza as operações do CRUD e as regras de negócio dos animais.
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

        // Sincroniza a gravação com o banco para recuperar os valores gerados.
        Animal savedAnimal = animalRepository.saveAndFlush(animal);

        return animalMapper.toResponse(savedAnimal);
    }

    // Listar animais ordenados pelo ID.

    public List<AnimalResponseDTO> findAll() {

        return animalRepository.findAll(Sort.by("id"))
                .stream().map(animalMapper::toResponse).toList();
    }

    // Buscar animal por ID e lançar uma exceção caso não exista.

    public AnimalResponseDTO findById(Long id) {

        Animal animal = animalRepository.findById(id).orElseThrow(() -> new AnimalNotFoundException(id));

        return animalMapper.toResponse(animal);
    }

    // Atualizar animal

    @Transactional
    public AnimalResponseDTO update(Long id, AnimalDTO dto) {

        // Bloqueia o registro durante a transação para evitar alterações concorrentes.
        Animal animal = animalRepository.findByIdForUpdate(id).orElseThrow(() -> new AnimalNotFoundException(id));

        animalMapper.updateEntity(dto, animal);
        Animal updatedAnimal = animalRepository.saveAndFlush(animal);

        return animalMapper.toResponse(updatedAnimal);
    }

    // Excluir animal

    @Transactional
    public void delete(Long id) {

        Animal animal = animalRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new AnimalNotFoundException(id));

        // Impede a exclusão de animais adotados, preservando seus registros.
        if (animal.getStatus() == AnimalStatus.ADOPTED) {
            throw new AnimalAdoptedException(id);
        }

        animalRepository.delete(animal);
    }
}