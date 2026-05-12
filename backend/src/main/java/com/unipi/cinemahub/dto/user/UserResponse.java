package com.unipi.cinemahub.dto.user;

import com.unipi.cinemahub.entity.UserRole;

import java.time.LocalDate;
import java.util.UUID;

public record UserResponse(
        UUID id,
        String firstName,
        String lastName,
        LocalDate dateOfBirth,
        String username,
        UserRole role
) {}
