package com.unipi.cinemahub.dto.ticket;

import com.unipi.cinemahub.dto.screening.ScreeningResponse;
import com.unipi.cinemahub.dto.user.UserResponse;
import com.unipi.cinemahub.entity.TicketStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record TicketResponse(
        UUID id,
        UserResponse user,
        ScreeningResponse screening,
        Short seatNumber,
        String reservationNumber,
        TicketStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
