
package br.org.ong.backend.config;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import br.org.ong.backend.security.LoginRateLimitFilter;

// Centraliza as configurações de segurança da aplicação.
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // Define a cadeia de filtros e as regras de acesso da API.
    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            AuthenticationProvider authenticationProvider,
            UrlBasedCorsConfigurationSource corsConfigurationSource)
            throws Exception {

        http

            // Utiliza o provedor de autenticação configurado com BCrypt.
            .authenticationProvider(authenticationProvider)

            // Configura a comunicação com origens autorizadas do frontend.
            .cors(cors -> cors.configurationSource(corsConfigurationSource)
            )

            // Mantém a proteção contra requisições forjadas.
            .csrf(Customizer.withDefaults())

            // Gerencia a sessão e troca seu identificador após o login.
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                .sessionFixation(fixation -> fixation.changeSessionId())
            )

            // Evita salvar requisições para redirecionamentos posteriores.
            .requestCache(cache -> cache.disable())

            // Define quais endpoints são públicos ou administrativos.
            .authorizeHttpRequests(auth -> auth

                // Permite o processamento interno das respostas de erro.
                .dispatcherTypeMatchers(DispatcherType.ERROR)
                    .permitAll()

                // Permite consultas públicas.
                .requestMatchers(HttpMethod.GET,
                    "/api/health",
                    "/api/animals",
                    "/api/animals/**",
                    "/api/auth/csrf")
                    .permitAll()

                // Permite o acesso ao endpoint de autenticação.
                .requestMatchers(HttpMethod.POST,"/api/auth/login")
                    .permitAll()

                // Permite o acesso à documentação da API.
                .requestMatchers(
                    "/swagger-ui.html",
                    "/swagger-ui/**",
                    "/v3/api-docs",
                    "/v3/api-docs/**")
                    .permitAll()

                // Exige a permissão ADMIN nos endpoints protegidos.
                .requestMatchers(
                    "/api/animals",
                    "/api/animals/**",
                    "/api/auth/me")
                    .hasRole("ADMIN")

                // Bloqueia endpoints sem uma regra de acesso definida.
                .anyRequest()
                    .denyAll()
            )

            // Padroniza os erros de autenticação e autorização.
            .exceptionHandling(exceptions -> exceptions

                // HTTP 401 para requisições sem autenticação.
                .authenticationEntryPoint((request, response, ex) ->
                    writeError(response, 401, "Autenticação necessária")
                )

                // HTTP 403 para acesso negado ou falha na proteção CSRF.
                .accessDeniedHandler((request, response, ex) ->
                    writeError(response, 403, "Acesso negado")
                )
            )

            // Define o processamento do login pelo Spring Security.
            .formLogin(form -> form

                .loginPage("/api/auth/login")
                .loginProcessingUrl("/api/auth/login")

                // Campos recebidos no formulário de autenticação.
                .usernameParameter("email")
                .passwordParameter("password")

                // Retorna HTTP 204 quando a autenticação é bem-sucedida.
                .successHandler((request, response, authentication) ->
                    response.setStatus(204)
                )

                // Retorna uma mensagem genérica para credenciais inválidas.
                .failureHandler((request, response, ex) ->
                    writeError(response, 401, "Credenciais inválidas")
                )

                .permitAll()
            )

            // Configura o encerramento da sessão administrativa.
            .logout(logout -> logout

                .logoutUrl("/api/auth/logout")

                // Invalida a sessão e remove a autenticação e o cookie.
                .invalidateHttpSession(true)
                .clearAuthentication(true)
                .deleteCookies("JSESSIONID")

                .logoutSuccessHandler((request, response, authentication) ->
                    response.setStatus(204)
                )

                .permitAll()
            )

            // Limita tentativas antes da verificação das credenciais.
            .addFilterBefore(
                new LoginRateLimitFilter(),
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // Padroniza as respostas JSON com mensagens de erro fixas da aplicação.
    private void writeError(
            HttpServletResponse response,
            int status,
            String message) throws IOException {

        response.setStatus(status);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        response.getWriter().write(
            "{\"message\":\"" + message + "\"}"
        );
    }

    // Define as origens externas autorizadas a acessar a API.
    @Bean
    public UrlBasedCorsConfigurationSource corsConfigurationSource(
            @Value("${app.cors.allowed-origins:}") String origins) {

        CorsConfiguration configuration = new CorsConfiguration();

        // Carrega as origens permitidas pelas configurações da aplicação.
        configuration.setAllowedOrigins(
            Arrays.stream(origins.split(","))
                    .map(String::trim)
                    .filter(origin -> !origin.isEmpty())
                    .toList()
        );

        // Métodos HTTP autorizados para comunicação entre origens.
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );

        // Cabeçalhos permitidos nas requisições do frontend.
        configuration.setAllowedHeaders(
            List.of("Content-Type", "Accept", "X-CSRF-TOKEN")
        );

        // Permite que o frontend leia o endereço de registros criados.
        configuration.setExposedHeaders(List.of("Location"));

        // Autoriza o envio de cookies de sessão por origens permitidas.
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

        // Aplica as regras de CORS aos endpoints da aplicação.
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}