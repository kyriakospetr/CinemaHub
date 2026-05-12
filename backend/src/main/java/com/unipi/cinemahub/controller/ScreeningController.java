package com.unipi.cinemahub.controller;

import com.unipi.cinemahub.dto.screening.ReportResponse;
import com.unipi.cinemahub.dto.screening.ScreeningRequest;
import com.unipi.cinemahub.dto.screening.ScreeningResponse;
import com.unipi.cinemahub.entity.Hall;
import com.unipi.cinemahub.entity.Movie;
import com.unipi.cinemahub.entity.Screening;
import com.unipi.cinemahub.mapper.ScreeningMapper;
import com.unipi.cinemahub.service.HallService;
import com.unipi.cinemahub.service.MovieService;
import com.unipi.cinemahub.service.ScreeningService;
import com.unipi.cinemahub.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/screenings")
@RequiredArgsConstructor
public class ScreeningController {
    private final ScreeningService screeningService;
    private final MovieService movieService;
    private final HallService hallService;
    private final ScreeningMapper screeningMapper;
    private final TicketService ticketService;

    @GetMapping
    public ResponseEntity<List<ScreeningResponse>> listUpcoming(
    ) {
        List<ScreeningResponse> response = screeningService.listUpcoming().stream()
                .map(screeningMapper::toResponse)
                .toList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/reports")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ReportResponse>> getReports() {
        List<ReportResponse> response = screeningService.getAll().stream()
                .map(screening -> new ReportResponse(
                        screeningMapper.toResponse(screening),
                        ticketService.countTicketsByScreening(screening)
                ))
                .toList();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{Id}")
    public ResponseEntity<ScreeningResponse> get(@PathVariable UUID Id) {
        Screening screening = screeningService.getById(Id);

        // Get All the bookedSeats for the screening
        List<Short> bookedSeats = ticketService.listBookedSeatsByScreening(screening);
        return ResponseEntity.ok(screeningMapper.toResponse(screening, bookedSeats));
    }

    @GetMapping("/today")
    @PreAuthorize("hasRole('CASHIER')")
    public ResponseEntity<List<ScreeningResponse>> listByDate() {
        List<ScreeningResponse> response = screeningService.listByDate().stream()
                .map(screeningMapper::toResponse)
                .toList();
        return ResponseEntity.ok(response);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ScreeningResponse> create(@Valid @RequestBody ScreeningRequest request) {
        Movie movie = movieService.get(request.movieId());
        Hall hall = hallService.get(request.hallId());
        Screening screening = screeningService.create(screeningMapper.toEntity(request, movie, hall));
        return ResponseEntity.status(HttpStatus.CREATED).body(screeningMapper.toResponse(screening));
    }
}
