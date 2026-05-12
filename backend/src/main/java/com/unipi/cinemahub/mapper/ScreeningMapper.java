package com.unipi.cinemahub.mapper;

import com.unipi.cinemahub.dto.screening.ScreeningRequest;
import com.unipi.cinemahub.dto.screening.ScreeningResponse;
import com.unipi.cinemahub.entity.Hall;
import com.unipi.cinemahub.entity.Movie;
import com.unipi.cinemahub.entity.Screening;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ScreeningMapper {
    private final MovieMapper movieMapper;
    private final HallMapper hallMapper;

    public ScreeningMapper(MovieMapper movieMapper, HallMapper hallMapper) {
        this.movieMapper = movieMapper;
        this.hallMapper = hallMapper;
    }

    public ScreeningResponse toResponse(Screening screening) {
        return new ScreeningResponse(
                screening.getId(),
                movieMapper.toResponse(screening.getMovie()),
                hallMapper.toResponse(screening.getHall()),
                screening.getDate(),
                screening.getStartTime(),
                screening.getEndTime(),
                null
        );
    }

    public ScreeningResponse toResponse(Screening screening, List<Short> bookedSeats) {
        return new ScreeningResponse(
                screening.getId(),
                movieMapper.toResponse(screening.getMovie()),
                hallMapper.toResponse(screening.getHall()),
                screening.getDate(),
                screening.getStartTime(),
                screening.getEndTime(),
                bookedSeats
        );
    }

    public Screening toEntity(ScreeningRequest request, Movie movie, Hall hall) {
        return Screening.builder()
                .movie(movie)
                .hall(hall)
                .date(request.date())
                .startTime(request.startTime())
                .endTime(request.endTime())
                .build();
    }
}
