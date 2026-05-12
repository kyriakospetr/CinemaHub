package com.unipi.cinemahub.dto.ticket;

import jakarta.validation.constraints.NotBlank;

public record ReservationNumberRequest(
        @NotBlank String reservationNumber
) {
}
