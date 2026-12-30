package br.org.ong.backend.mapper;

import java.util.ArrayList;

import org.springframework.stereotype.Component;

import br.org.ong.backend.dto.AnimalDTO;
import br.org.ong.backend.dto.AnimalResponseDTO;
import br.org.ong.backend.model.Animal;

@Component
public class AnimalMapper {

    // Converte o DTO em um novo animal.
    public Animal toEntity(AnimalDTO dto) {
        Animal animal = new Animal();

        updateEntity(dto, animal);

        return animal;
    }

    // Atualiza os dados de um animal existente.
    public void updateEntity(AnimalDTO dto, Animal animal) {
        animal.setName(dto.getName());
        animal.setSpecies(dto.getSpecies());
        animal.setBreed(dto.getBreed());
        animal.setAgeMonths(dto.getAgeMonths());
        animal.setSex(dto.getSex());
        animal.setSize(dto.getSize());
        animal.setDescription(dto.getDescription());
        animal.setImageUrls(new ArrayList<>(dto.getImageUrls()));
        animal.setNeutered(dto.getNeutered());
        animal.setVaccinated(dto.getVaccinated());
        animal.setSpecialNeeds(dto.getSpecialNeeds());
        animal.setStatus(dto.getStatus());
    }

    // Converte o animal em um DTO de resposta.
    public AnimalResponseDTO toResponse(Animal animal) {
        return new AnimalResponseDTO(
            animal.getId(),
            animal.getName(),
            animal.getSpecies(),
            animal.getBreed(),
            animal.getAgeMonths(),
            animal.getSex(),
            animal.getSize(),
            animal.getDescription(),
            new ArrayList<>(animal.getImageUrls()),
            animal.getNeutered(),
            animal.getVaccinated(),
            animal.getSpecialNeeds(),
            animal.getStatus(),
            animal.getCreatedAt(),
            animal.getUpdatedAt()
        );
    }
}