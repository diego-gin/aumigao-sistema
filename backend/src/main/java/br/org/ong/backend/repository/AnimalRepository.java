package br.org.ong.backend.repository;

import java.util.Optional;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import br.org.ong.backend.model.Animal;

// Gerencia as operações de persistência dos animais no banco de dados.
public interface AnimalRepository extends JpaRepository<Animal, Long> {

    // Busca o animal com bloqueio de escrita até o término da transação.
    // Evita conflitos durante operações simultâneas de atualização e exclusão.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT a FROM Animal a WHERE a.id = :id")
    Optional<Animal> findByIdForUpdate(@Param("id") Long id);
}