package com.unipi.cinemahub.repository;

import com.unipi.cinemahub.entity.Screening;
import com.unipi.cinemahub.entity.Ticket;
import com.unipi.cinemahub.entity.TicketStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TicketRepository extends JpaRepository<Ticket, UUID> {
    List<Ticket> findByUserId(UUID userId);

    List<Ticket> findByScreening(Screening screening);

    Optional<Ticket> findByReservationNumber(String reservationNumber);

    boolean existsByScreeningAndSeatNumberAndStatusNot(Screening screening, Short seatNumber, TicketStatus status);
}
