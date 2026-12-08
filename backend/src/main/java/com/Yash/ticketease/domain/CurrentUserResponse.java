package com.Yash.ticketease.domain;

import java.util.Set;
import java.util.UUID;

public record CurrentUserResponse(
        UUID id,
        String name,
        String email,
        Set<String> roles
) {}
