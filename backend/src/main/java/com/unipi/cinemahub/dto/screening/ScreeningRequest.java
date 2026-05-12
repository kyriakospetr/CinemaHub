package com.unipi.cinemahub.dto.screening;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public record ScreeningRequest(
        @NotNull UUID movieId,
        @NotNull UUID hallId,
        @NotNull LocalDate date,
        @NotNull LocalTime startTime,
        @NotNull LocalTime endTime
) {}
