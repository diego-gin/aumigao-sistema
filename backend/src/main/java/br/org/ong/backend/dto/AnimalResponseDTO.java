package br.org.ong.backend.dto;

import java.time.LocalDateTime;

import br.org.ong.backend.model.Sex;

public record AnimalResponseDTO(

        Long id,
        String name,
        String species,
        String breed,
        Integer age,
        Sex sex,
        String description,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt

) {
}