package com.unipi.cinemahub.controller;

import com.unipi.cinemahub.dto.ticket.CashierTicketRequest;
import com.unipi.cinemahub.dto.ticket.TicketRequest;
import com.unipi.cinemahub.dto.ticket.TicketResponse;
import com.unipi.cinemahub.dto.ticket.ReservationNumberRequest;
import com.unipi.cinemahub.entity.Screening;
import com.unipi.cinemahub.entity.Ticket;
import com.unipi.cinemahub.entity.User;
import com.unipi.cinemahub.mapper.TicketMapper;
import com.unipi.cinemahub.service.ScreeningService;
import com.unipi.cinemahub.service.TicketService;
import com.unipi.cinemahub.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tickets")
@RequiredArgsConstructor
public class TicketController {
    private final TicketService ticketService;
    private final TicketMapper ticketMapper;
    private final ScreeningService screeningService;
    private final UserService userService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<TicketResponse>> getAll() {
        List<TicketResponse> response = ticketService.getAll().stream()
                .map(ticketMapper::toResponse)
                .toList();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('VIEWER')")
    public ResponseEntity<List<TicketResponse>> listByUserId(@AuthenticationPrincipal User user) {
        List<TicketResponse> response = ticketService.listByUserId(user.getId()).stream()
                .map(ticketMapper::toResponse)
                .toList();

        return ResponseEntity.ok(response);
    }

    @PostMapping("/me")
    @PreAuthorize("hasRole('VIEWER')")
    public ResponseEntity<TicketResponse> createForSelf(@AuthenticationPrincipal User user,@Valid @RequestBody TicketRequest request) {
        Screening screening = screeningService.getById(request.screeningId());
        Ticket ticket = ticketService.create(ticketMapper.toEntity(request, user, screening));
        return ResponseEntity.ok(ticketMapper.toResponse(ticket));
    }

    @PostMapping
    @PreAuthorize("hasRole('CASHIER')")
    public ResponseEntity<TicketResponse> createForUser(@Valid @RequestBody CashierTicketRequest request) {
        User user = userService.findById(request.userId());
        userService.checkIfViewer(user);

        Screening screening = screeningService.getById(request.screeningId());

        Ticket ticket = ticketService.create(ticketMapper.toEntity(request, user, screening));

        return ResponseEntity.ok(ticketMapper.toResponse(ticket));
    }

    @PatchMapping("/validate")
    @PreAuthorize("hasRole('CASHIER')")
    public ResponseEntity<TicketResponse> validate(@Valid @RequestBody ReservationNumberRequest request) {
        Ticket ticket = ticketService.validate(request.reservationNumber());
        return ResponseEntity.ok(ticketMapper.toResponse(ticket));
    }

    @PatchMapping("/cancel")
    @PreAuthorize("hasRole('CASHIER')")
    public ResponseEntity<TicketResponse> cancel(@Valid @RequestBody ReservationNumberRequest request) {
        Ticket ticket = ticketService.cancel(request.reservationNumber());
        return ResponseEntity.ok(ticketMapper.toResponse(ticket));
    }
}
