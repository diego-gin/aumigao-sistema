
package br.org.ong.backend.security;

import java.io.IOException;
import java.time.Duration;
import java.util.Locale;
import java.util.concurrent.TimeUnit;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.HttpMethod;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;
import org.springframework.web.filter.OncePerRequestFilter;

// Controla a quantidade de tentativas de login por conta e endereço IP.
public class LoginRateLimitFilter extends OncePerRequestFilter {

    // Limites de tentativas dentro de um minuto.
    private static final int ACCOUNT_LIMIT = 10;
    private static final int IP_LIMIT = 30;

    // Intervalo utilizado para contabilizar as tentativas.
    private static final long WINDOW = TimeUnit.MINUTES.toNanos(1);

    // Define o endpoint de login que será monitorado pelo filtro.
    private static final RequestMatcher LOGIN = PathPatternRequestMatcher.withDefaults()
                    .matcher(HttpMethod.POST, "/api/auth/login");

    // Armazena o início do intervalo e a quantidade de tentativas.
    private record AttemptWindow(long startedAt, int attempts) {
    }

    // Cache em memória com limite de registros e expiração automática.
    private final Cache<String, AttemptWindow> attempts =
            Caffeine.newBuilder()
                    .maximumSize(20_000)
                    .expireAfterAccess(Duration.ofMinutes(2))
                    .build();

    // Ignora requisições que não correspondem ao endpoint de login.
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !LOGIN.matches(request);
    }

    // Verifica se uma conta ou endereço IP ainda pode tentar autenticar.
    private boolean allow(String key, int limit) {
    	long now = System.nanoTime();

        // Atualiza o contador de forma atômica para requisições simultâneas.
        AttemptWindow window = attempts.asMap().compute(key,(k, previous) -> {

                    // Inicia uma nova contagem quando o intervalo expira.
                    if (previous == null || now - previous.startedAt() >= WINDOW) {

                        return new AttemptWindow(now, 1);
                    }

                    // Incrementa o contador sem ultrapassar o limite necessário.
                    return new AttemptWindow(previous.startedAt(),Math.min(previous.attempts() + 1, limit + 1)
                    );
                });

        return window.attempts() <= limit;
    }

    // Intercepta as requisições de login antes da autenticação.
    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String email = request.getParameter("email");

        // Padroniza o e-mail usado exclusivamente na contagem de tentativas.
        String account = email == null || email.length() > 254 ? "invalid" : email.trim().toLowerCase(Locale.ROOT);

        // A tentativa é permitida se respeitar os dois limites.
        boolean allowed = allow("ip:" + request.getRemoteAddr(), IP_LIMIT)
                && allow("account:" + account, ACCOUNT_LIMIT);

        // Retorna HTTP 429 quando o limite de tentativas é atingido.
        if (!allowed) {

            response.setStatus(429);
            response.setHeader("Retry-After", "60");
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");

            response.getWriter().write(
                "{\"message\":\"excesso tentativas de login. "
                + "Tente novamente em um minuto.\"}"
            );

            return;
        }

        // Encaminha a requisição permitida para os filtros seguintes.
        filterChain.doFilter(request, response);
    }
}