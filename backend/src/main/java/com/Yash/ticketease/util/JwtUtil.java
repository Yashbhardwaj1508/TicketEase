package com.Yash.ticketease.util;

import com.Yash.ticketease.domain.entities.User;
import com.Yash.ticketease.repositories.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class JwtUtil {

    private final UserRepository userRepository;

    public UUID parseUserId(Jwt jwt) {
        return userRepository.findByFirebaseUid(jwt.getSubject())
                .map(User::getId)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Firebase user not found"));
    }
}
