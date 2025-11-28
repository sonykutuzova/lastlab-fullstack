package com.example.lastlab.security;

import com.example.lastlab.model.User;
import com.example.lastlab.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Optional;

//Проверить, есть ли у запроса токен в заголовке Authorization.
//Если токен есть и валиден аутентифицировать пользователя и положить его в контекст безопасности.

@Component
@Slf4j
@AllArgsConstructor
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    //@Component
    //public class JwtFilter extends OncePerRequestFilter {
    //
    //    @Autowired
    //    private JwtUtil jwtUtil;
    //
    //    @Autowired
    //    private UserRepository userRepository;
    //}
    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String servletPath = request.getServletPath();
        String requestUri = request.getRequestURI();

        if (servletPath != null && servletPath.startsWith("/api/auth/") ||
                requestUri != null && requestUri.startsWith("/api/auth/")) {
            filterChain.doFilter(request, response);
            return;
        }

        final String authHeader = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (authHeader == null) {
            log.debug("JwtFilter: Authorization header null");
        } else {
            log.debug("JwtFilter: Authorization header yes");
        }

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            boolean valid = false;
            try {
                valid = jwtUtil.validate(token);
            } catch (Exception e) {
                log.warn("JwtFilter: exception while validating token", e);
            }

            if (valid) {
                String username = jwtUtil.extractUsername(token);
                Optional<User> optUser = userRepository.findByUsername(username); //обёртка вокруг объекта User, которая может содержать объект или быть пустой
                if (optUser.isPresent()) {
                    User user = optUser.get();
                    //реализация интерфейса Authentication из Spring Security
                    UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(user, null, null);
                    SecurityContextHolder.getContext().setAuthentication(auth);
                    //Сохраняем Authentication в контексте безопасности спринга
                    //теперь весь дальнейший код знает что пользователь аутентифицирован
                } else {
                    log.warn("JwtFilter: user '{}' not in bd", username);
                }
            } else {
                log.debug("JwtFilter: token no");
            }
        } else {
            log.debug("JwtFilter: no token found in header");
        }

        filterChain.doFilter(request, response);
    }
}

