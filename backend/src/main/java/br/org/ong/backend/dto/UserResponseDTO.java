package br.org.ong.backend.dto;

import br.org.ong.backend.model.enums.UserRole;

// Representa os dados do usuário retornados pela API.
public record UserResponseDTO(

    Long id,
    String name,
    String email,
    UserRole role,
    boolean active

) {
}