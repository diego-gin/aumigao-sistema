package br.org.ong.backend.service;

import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.org.ong.backend.dto.UserResponseDTO;
import br.org.ong.backend.repository.UserRepository;

// Gerencia as informações do usuário autenticado.
@Service
@Transactional(readOnly = true)
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Consulta um usuário ativo e retorna somente seus dados públicos.
    public Optional<UserResponseDTO> findCurrentUser(String email) {

        return userRepository.findByEmail(email)

                // Garante que somente contas ativas sejam retornadas.
                .filter(user -> user.isActive())

                // Converte a entidade para o DTO de resposta.
                .map(user -> new UserResponseDTO(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getRole(),
                        user.isActive()
                ));
    }
}