package com.unipi.cinemahub.dto.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record SignUpRequest(
        @NotBlank @Size(min = 3, max = 100) String firstName,
        @NotBlank @Size(min = 3, max = 100) String lastName,
        @NotNull  @Past LocalDate dateOfBirth,
        @NotBlank @Size(min = 3, max = 100) String username,
        @NotBlank @Size(min = 8, max = 255) String password
) {}
