package com.unipi.cinemahub.dto.ticket;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record TicketRequest(
        @NotNull UUID screeningId,
        @NotNull Short seatNumber
) { }
