package com.unipi.cinemahub.controller;

import com.unipi.cinemahub.dto.movie.MovieRequest;
import com.unipi.cinemahub.dto.movie.MovieResponse;
import com.unipi.cinemahub.entity.Movie;
import com.unipi.cinemahub.mapper.MovieMapper;
import com.unipi.cinemahub.service.MovieService;
import com.unipi.cinemahub.service.StorageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/movies")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;
    private final MovieMapper movieMapper;
    private final StorageService storageService;

    @GetMapping
    public ResponseEntity<List<MovieResponse>> getAll() {
        List<MovieResponse> response = movieService.getAll().stream()
                .map(movieMapper::toResponse)
                .toList();
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<MovieResponse> create(@RequestPart("data") @Valid MovieRequest request,
                                                @RequestPart("image") MultipartFile image ) {
        String imageUrl = storageService.upload(image);
        Movie saved = movieService.create(movieMapper.toEntity(request, imageUrl));
        return ResponseEntity.status(HttpStatus.CREATED).body(movieMapper.toResponse(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MovieResponse> update(
            @PathVariable UUID id,
            @RequestPart("data") @Valid MovieRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image)
    {
        Movie existing = movieService.get(id);
        String imageUrl = existing.getImageUrl();

        if (image != null && !image.isEmpty()) {
            if (imageUrl != null)  {
                storageService.delete(imageUrl);
            }
            imageUrl = storageService.upload(image);
        }

        Movie updated = movieService.update(id, movieMapper.toEntity(request, imageUrl));
        return ResponseEntity.ok(movieMapper.toResponse(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        Movie existing = movieService.get(id);

        // Delete from MINIO
        if (existing.getImageUrl() != null) {
            storageService.delete(existing.getImageUrl());
        }

        movieService.delete(existing);
        return ResponseEntity.noContent().build();
    }
}
