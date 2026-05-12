package com.unipi.cinemahub.service;

import com.unipi.cinemahub.entity.Movie;
import com.unipi.cinemahub.exception.NotFoundException;
import com.unipi.cinemahub.repository.MovieRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MovieService {

    private final MovieRepository movieRepository;

    public List<Movie> getAll() {
        return movieRepository.findAll();
    }

    public Movie get(UUID id) {
        return movieRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Movie not found with id " + id));
    }

    public void existsByTitle(String title) {
        if (movieRepository.existsByTitle(title)) {
            throw new NotFoundException("Movie with title '" + title + "' already exists");
        }
    }

    public Movie create(Movie movie) {
        existsByTitle(movie.getTitle());
        return movieRepository.save(movie);
    }

    @Transactional
    public Movie update(UUID id, Movie movie) {
        Movie existing = get(id);

        // Skip title uniqueness check if title hasn't changed
        if (!existing.getTitle().equals(movie.getTitle())) {
            existsByTitle(movie.getTitle());
        }

        existing.setTitle(movie.getTitle());
        existing.setCategory(movie.getCategory());
        existing.setAgeRating(movie.getAgeRating());
        existing.setDurationMinutes(movie.getDurationMinutes());
        existing.setSlug(movie.getSlug());

        return existing;
    }

    public void delete(Movie movie) {
        movieRepository.delete(movie);
    }
}
