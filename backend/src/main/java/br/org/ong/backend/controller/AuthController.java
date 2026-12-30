
package br.org.ong.backend.controller;

import java.util.Optional;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import br.org.ong.backend.dto.UserResponseDTO;
import br.org.ong.backend.service.AuthService;

// Disponibiliza informações da sessão administrativa.
@RestController
@RequestMapping("/api/auth")
@Tag(name = "Autenticação", description = "Gerenciamento da sessão administrativa")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Retorna o token CSRF necessário para requisições protegidas.
    @GetMapping("/csrf")
    @Operation(summary = "Obter token CSRF")
    public ResponseEntity<CsrfToken> csrf(CsrfToken csrfToken) {

        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(csrfToken);
    }

    // Retorna as informações do administrador autenticado.
    @GetMapping("/me")
    @Operation(summary = "Consultar usuário autenticado")
    public ResponseEntity<UserResponseDTO> me(
            Authentication authentication,
            HttpServletRequest request,
            HttpServletResponse response) {

        Optional<UserResponseDTO> user = authService.findCurrentUser(authentication.getName());

        // Invalida a sessão caso a conta não exista ou esteja desativada.
        if (user.isEmpty()) {
            new SecurityContextLogoutHandler().logout(request, response, authentication);

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Retorna os dados do administrador sem expor a senha.
        return ResponseEntity.ok(user.get());
    }
}