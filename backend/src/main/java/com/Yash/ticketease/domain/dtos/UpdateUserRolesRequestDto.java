package com.Yash.ticketease.domain.dtos;

import java.util.Set;

public record UpdateUserRolesRequestDto(
        Set<String> roles
) {
}
