package com.unipi.cinemahub.service;

import com.unipi.cinemahub.entity.Screening;
import com.unipi.cinemahub.entity.Ticket;
import com.unipi.cinemahub.entity.TicketStatus;
import com.unipi.cinemahub.exception.*;
import com.unipi.cinemahub.repository.TicketRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final TicketRepository ticketRepository;

    public List<Ticket> getAll() {
        return ticketRepository.findAll();
    }

    public List<Ticket> listByUserId(UUID userId) {
        return ticketRepository.findByUserId(userId);
    }

    public List<Short> listBookedSeatsByScreening(Screening screening) {
        List<Ticket> tickets = ticketRepository.findByScreening(screening);
        List<Short> seatNumbers = new ArrayList<>();
        for (Ticket ticket : tickets) {
            if(ticket.getStatus() == TicketStatus.CANCELLED) {
                continue;
            }
            seatNumbers.add(ticket.getSeatNumber());
        }
        return seatNumbers;
    }

    public Short countTicketsByScreening(Screening screening) {
        List<Ticket> tickets = ticketRepository.findByScreening(screening);
        short counter = 0;
        for (Ticket ticket : tickets) {
            if(ticket.getStatus() == TicketStatus.CANCELLED) {
                continue;
            }
            counter++;
        }
        return counter;
    }

    public Ticket create(Ticket ticket) {
        isScreeningInThePast(ticket);
        isSeatInValid(ticket);
        isSeatTaken(ticket);

        String reservationNumber = "RES-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase();

        ticket.setReservationNumber(reservationNumber);
        ticket.setStatus(TicketStatus.RESERVED);

        // Race Condition
        try {
            return ticketRepository.save(ticket);
        } catch (DataIntegrityViolationException e) {
            throw new ConflictException(
                    "Seat is already reserved for movie " +
                            ticket.getScreening().getMovie().getTitle() +
                            " at hall " + ticket.getScreening().getHall().getName()
            );
        }
    }

    @Transactional
    public Ticket validate(String reservationNumber) {
        Ticket existing = ticketRepository.findByReservationNumber(reservationNumber)
                .orElseThrow(() -> new NotFoundException("Ticket not found with reservation number " + reservationNumber));

        isScreeningInThePast(existing);
        if(existing.getStatus() == TicketStatus.VALIDATED) {
            throw new BadRequestException("Ticket is already validated");
        }

        if(existing.getStatus() == TicketStatus.CANCELLED) {
            throw new BadRequestException("A cancelled ticket can not be validated");
        }
        existing.setStatus(TicketStatus.VALIDATED);
        return existing;
    }

    @Transactional
    public Ticket cancel(String reservationNumber) {
        Ticket existing = ticketRepository.findByReservationNumber(reservationNumber)
                .orElseThrow(() -> new NotFoundException("Ticket not found with reservation number " + reservationNumber));

        isScreeningInThePast(existing);
        if (existing.getStatus() == TicketStatus.CANCELLED) {
            throw new BadRequestException("Ticket is already cancelled");
        }

        if (existing.getStatus() == TicketStatus.VALIDATED) {
            throw new BadRequestException("A validated ticket can not be cancelled");
        }
        existing.setStatus(TicketStatus.CANCELLED);
        return existing;
    }

    private void isSeatInValid(Ticket ticket) {
        if (ticket.getSeatNumber() <= 0 || ticket.getSeatNumber() > ticket.getScreening().getHall().getRows() * ticket.getScreening().getHall().getCols()) {
            throw new BadRequestException("Invalid seat number " + ticket.getSeatNumber() + " for hall " + ticket.getScreening().getHall().getName());
        }
    }

    private void isScreeningInThePast(Ticket ticket) {
        LocalDate screeningDate = ticket.getScreening().getDate();
        LocalTime screeningStartTime = ticket.getScreening().getStartTime();
        LocalDateTime screeningStart = LocalDateTime.of(screeningDate, screeningStartTime);

        if(screeningStart.isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Screening is no longer available");
        }
    }

    private void isSeatTaken(Ticket ticket) {
        boolean taken = ticketRepository.existsByScreeningAndSeatNumberAndStatusNot(
                ticket.getScreening(), ticket.getSeatNumber(), TicketStatus.CANCELLED);
        if (taken) {
            throw new ConflictException(
                    "Seat is already reserved for movie " +
                            ticket.getScreening().getMovie().getTitle() +
                            " at hall " + ticket.getScreening().getHall().getName()
            );
        }
    }


}
