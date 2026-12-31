package br.org.ong.backend.security;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import br.org.ong.backend.model.AppUser;
import br.org.ong.backend.model.enums.UserRole;
import br.org.ong.backend.repository.UserRepository;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AdminUserDetailsServiceTest {

    private static final String EMAIL = "admin@example.com";

    private static final String PASSWORD_HASH = "hash-simulado";

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private AdminUserDetailsService adminUserDetailsService;

    // Simula um administrador cadastrado no banco.
    private AppUser criarUsuario(boolean active) {

        AppUser user = mock(AppUser.class);

        when(user.getEmail()).thenReturn(EMAIL);
        when(user.getPasswordHash()).thenReturn(PASSWORD_HASH);
        when(user.getRole()).thenReturn(UserRole.ADMIN);
        when(user.isActive()).thenReturn(active);

        return user;
    }

    @Test
    void deveCarregarAdministradorAtivo() {

        AppUser user = criarUsuario(true);

        when(userRepository.findByEmail(EMAIL))
                .thenReturn(Optional.of(user));

        UserDetails result =
                adminUserDetailsService.loadUserByUsername(EMAIL);

        assertEquals(EMAIL, result.getUsername());
        assertEquals(PASSWORD_HASH, result.getPassword());
        assertTrue(result.isEnabled());

        // Confirma a permissao utilizada pelo Spring Security.
        assertEquals(
                List.of("ROLE_ADMIN"),
                result.getAuthorities()
                        .stream()
                        .map(GrantedAuthority::getAuthority)
                        .toList()
        );

        verify(userRepository).findByEmail(EMAIL);
    }

    @Test
    void deveDesabilitarAdministradorInativo() {

        AppUser user = criarUsuario(false);

        when(userRepository.findByEmail(EMAIL))
                .thenReturn(Optional.of(user));

        UserDetails result =
                adminUserDetailsService.loadUserByUsername(EMAIL);

        // O Spring Security deve identificar a conta como desabilitada.
        assertFalse(result.isEnabled());

        verify(userRepository).findByEmail(EMAIL);
    }

    @Test
    void deveLancarExcecaoQuandoUsuarioNaoExistir() {

        String email = "inexistente@example.com";

        when(userRepository.findByEmail(email))
                .thenReturn(Optional.empty());

        UsernameNotFoundException exception = assertThrows(
                UsernameNotFoundException.class,
                () -> adminUserDetailsService.loadUserByUsername(email)
        );

        // A mensagem nao deve expor o e-mail informado.
        assertFalse(exception.getMessage().contains(email));

        verify(userRepository).findByEmail(email);
    }
}