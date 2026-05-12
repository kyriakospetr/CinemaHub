package com.unipi.cinemahub.dto.ticket;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record CashierTicketRequest(
        @NotNull UUID userId,
        @NotNull UUID screeningId,
        @NotNull Short seatNumber
) {}
