package com.Yash.ticketease.filters;

import com.Yash.ticketease.config.JwtAuthenticationConverter;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseToken;
import java.io.IOException;
import java.time.Instant;
import java.util.Map;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
@RequiredArgsConstructor
public class FirebaseAuthenticationFilter extends OncePerRequestFilter {

    private final JwtAuthenticationConverter jwtAuthenticationConverter;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        String authorization = request.getHeader("Authorization");

        if (authorization == null || !authorization.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = authorization.substring(7);
        System.out.println("[AUTH DEBUG] Bearer token present");

        try {
            FirebaseToken firebaseToken =
                    FirebaseAuth.getInstance().verifyIdToken(token);
            System.out.println("[AUTH DEBUG] Firebase token verified successfully");

            Map<String, Object> claims = firebaseToken.getClaims();

            Instant issuedAt = Instant.ofEpochSecond(
                    ((Number) claims.get("iat")).longValue());

            Instant expiresAt = Instant.ofEpochSecond(
                    ((Number) claims.get("exp")).longValue());

            Jwt jwt = Jwt.withTokenValue(token)
                    .header("alg", "RS256")
                    .subject(firebaseToken.getUid())
                    .issuedAt(issuedAt)
                    .expiresAt(expiresAt)
                    .claims(existingClaims -> claims.forEach((key, value) -> { if (!"iat".equals(key) && !"exp".equals(key)) { existingClaims.put(key, value); } }))
                    .build();

            JwtAuthenticationToken authentication =
                    jwtAuthenticationConverter.convert(jwt);

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);

        } catch (Exception exception) {
            exception.printStackTrace();
            SecurityContextHolder.clearContext();
            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Invalid Firebase authentication token");
            return;
        }

        filterChain.doFilter(request, response);
    }
}

