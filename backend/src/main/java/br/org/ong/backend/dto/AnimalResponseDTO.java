package br.org.ong.backend.dto;

import java.time.OffsetDateTime;
import java.util.List;

import br.org.ong.backend.model.enums.Sex;
import br.org.ong.backend.model.enums.Species;
import br.org.ong.backend.model.enums.AnimalSize;
import br.org.ong.backend.model.enums.AnimalStatus;

// Representa os dados do animal retornados pela API, incluindo ID e timestamps.
public record AnimalResponseDTO(

    Long id,
    String name,
    Species species,
    String breed,
    Integer ageMonths,
    Sex sex,
    AnimalSize size,
    String description,
    List<String> imageUrls,
    Boolean neutered,
    Boolean vaccinated,
    String specialNeeds,
    AnimalStatus status,
    OffsetDateTime createdAt,
    OffsetDateTime updatedAt

) {
}