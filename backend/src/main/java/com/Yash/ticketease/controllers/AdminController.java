package com.Yash.ticketease.controllers;

import com.Yash.ticketease.domain.dtos.AdminUserResponseDto;
import com.Yash.ticketease.domain.dtos.UpdateUserRolesRequestDto;
import com.Yash.ticketease.domain.entities.User;
import com.Yash.ticketease.repositories.UserRepository;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/admin/users")
@RequiredArgsConstructor
public class AdminController {

    private static final Set<String> ALLOWED_ROLES =
            Set.of("ATTENDEE", "ORGANIZER", "STAFF", "ADMIN");

    private final UserRepository userRepository;

    @GetMapping
    public List<AdminUserResponseDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @PutMapping("/{userId}/roles")
    @Transactional
    public AdminUserResponseDto updateUserRoles(
            @PathVariable UUID userId,
            @RequestBody UpdateUserRolesRequestDto request,
            Authentication authentication) {

        if (request == null || request.roles() == null || request.roles().isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "At least one role is required");
        }

        if (!ALLOWED_ROLES.containsAll(request.roles())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid role provided");
        }

        if (authentication == null
                || !(authentication.getPrincipal() instanceof Jwt jwt)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }

        User admin = userRepository.findByFirebaseUid(jwt.getSubject())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Admin user not found"));

        if (admin.getId().equals(userId)
                && !request.roles().contains("ADMIN")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "You cannot remove your own ADMIN role");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        user.setRoles(new java.util.HashSet<>(request.roles()));

        return toResponse(userRepository.save(user));
    }

    private AdminUserResponseDto toResponse(User user) {
        return new AdminUserResponseDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                Set.copyOf(user.getRoles())
        );
    }
}
