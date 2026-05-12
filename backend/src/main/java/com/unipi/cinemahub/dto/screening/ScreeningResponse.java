package com.unipi.cinemahub.dto.screening;

import com.unipi.cinemahub.dto.hall.HallResponse;
import com.unipi.cinemahub.dto.movie.MovieResponse;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public record ScreeningResponse(
        UUID id,
        MovieResponse movie,
        HallResponse hall,
        LocalDate date,
        LocalTime startTime,
        LocalTime endTime,
        List<Short> bookedSeats
) {
}
