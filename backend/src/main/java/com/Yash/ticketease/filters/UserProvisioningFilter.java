package com.Yash.ticketease.filters;

import com.Yash.ticketease.config.JwtAuthenticationConverter;
import com.Yash.ticketease.domain.entities.User;
import com.Yash.ticketease.repositories.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
@RequiredArgsConstructor
public class UserProvisioningFilter extends OncePerRequestFilter {

    private final UserRepository userRepository;
    private final JwtAuthenticationConverter jwtAuthenticationConverter;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication != null
                && authentication.isAuthenticated()
                && authentication.getPrincipal() instanceof Jwt jwt) {

            String firebaseUid = jwt.getSubject();

            if (firebaseUid == null || firebaseUid.isBlank()) {
                response.sendError(401, "Invalid Firebase user ID");
                return;
            }

            userRepository.findByFirebaseUid(firebaseUid).orElseGet(() -> {
                String email = jwt.getClaimAsString("email");
                String name = jwt.getClaimAsString("name");

                if (email == null || email.isBlank()) {
                    throw new IllegalStateException("Firebase email missing");
                }

                if (name == null || name.isBlank()) {
                    name = email.split("@")[0];
                }

                User user = new User();
                user.setId(UUID.randomUUID());
                user.setFirebaseUid(firebaseUid);
                user.setName(name);
                user.setEmail(email);
                user.getRoles().add("ATTENDEE");

                return userRepository.save(user);
            });

            // Reload authorities after user provisioning
            Authentication updatedAuthentication =
                    jwtAuthenticationConverter.convert(jwt);

            SecurityContextHolder.getContext()
                    .setAuthentication(updatedAuthentication);
        }

        filterChain.doFilter(request, response);
    }
}
