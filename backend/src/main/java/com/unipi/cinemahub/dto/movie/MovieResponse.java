package com.unipi.cinemahub.dto.movie;


import java.util.UUID;

public record MovieResponse(
    UUID   id,
    String title,
    String category,
    String ageRating,
    Short  durationMinutes,
    String slug,
    String imageUrl
) {}