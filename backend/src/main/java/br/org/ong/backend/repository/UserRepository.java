package br.org.ong.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.org.ong.backend.model.AppUser;

// Gerencia as operações de persistência dos usuários administrativos.
public interface UserRepository extends JpaRepository<AppUser, Long> {

    // Consulta o usuário pelo e-mail informado durante a autenticação.
    Optional<AppUser> findByEmail(String email);
}