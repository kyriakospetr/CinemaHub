package com.unipi.cinemahub.mapper;

import com.unipi.cinemahub.dto.movie.MovieRequest;
import com.unipi.cinemahub.dto.movie.MovieResponse;
import com.unipi.cinemahub.entity.Movie;
import org.springframework.stereotype.Component;

@Component
public class MovieMapper {

    public MovieResponse toResponse(Movie movie) {
        return new MovieResponse(
                movie.getId(),
                movie.getTitle(),
                movie.getCategory().name(),
                movie.getAgeRating(),
                movie.getDurationMinutes(),
                movie.getSlug(),
                movie.getImageUrl()
        );
    }

    public Movie toEntity(MovieRequest request) {
        return Movie.builder()
                .title(request.title())
                .category(request.category())
                .ageRating(request.ageRating())
                .durationMinutes(request.durationMinutes())
                .slug(request.slug())
                .build();
    }

    public Movie toEntity(MovieRequest request, String imageUrl) {
        return Movie.builder()
                .title(request.title())
                .category(request.category())
                .ageRating(request.ageRating())
                .durationMinutes(request.durationMinutes())
                .slug(request.slug())
                .imageUrl(imageUrl)
                .build();
    }
}
