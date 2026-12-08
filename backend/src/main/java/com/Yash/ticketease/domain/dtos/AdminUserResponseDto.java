package com.Yash.ticketease.domain.dtos;

import java.util.Set;
import java.util.UUID;

public record AdminUserResponseDto(
        UUID id,
        String name,
        String email,
        Set<String> roles
) {
}
