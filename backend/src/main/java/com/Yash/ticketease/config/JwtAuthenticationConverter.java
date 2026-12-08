package com.Yash.ticketease.config;

import com.Yash.ticketease.domain.entities.User;
import com.Yash.ticketease.repositories.UserRepository;
import java.util.Collection;
import java.util.Collections;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationConverter
        implements Converter<Jwt, JwtAuthenticationToken> {

    private final UserRepository userRepository;

    @Override
    public JwtAuthenticationToken convert(Jwt jwt) {

        String firebaseUid = jwt.getSubject();

        Collection<GrantedAuthority> authorities =
                userRepository.findByFirebaseUid(firebaseUid)
                        .map(User::getRoles)
                        .orElse(Collections.emptySet())
                        .stream()
                        .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                        .collect(Collectors.toSet());

        return new JwtAuthenticationToken(jwt, authorities);
    }
}
