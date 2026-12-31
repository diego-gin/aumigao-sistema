package br.org.ong.backend.security;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import br.org.ong.backend.model.AppUser;
import br.org.ong.backend.repository.UserRepository;

// Integra os usuários armazenados no banco de dados à autenticação do Spring Security.
@Service
public class AdminUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public AdminUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Localiza o administrador pelo e-mail informado durante o login.
    @Override
    public UserDetails loadUserByUsername(String email) {

        AppUser user = userRepository.findByEmail(email).orElseThrow(() ->
                    new UsernameNotFoundException("Credenciais inválidas")
                );

        // Converte a entidade para o formato de usuário utilizado pelo Spring Security,
        // incluindo o hash da senha, a permissão e a situação da conta.
        return User.withUsername(user.getEmail())
                .password(user.getPasswordHash())
                .roles(user.getRole().name())
                .disabled(!user.isActive())
                .build();
    }
}