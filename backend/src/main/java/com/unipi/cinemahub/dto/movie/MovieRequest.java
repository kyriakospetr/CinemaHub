package com.unipi.cinemahub.dto.movie;

import com.unipi.cinemahub.entity.MovieCategory;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MovieRequest (
    @NotBlank @Size(max = 55) String title,
    @NotNull MovieCategory category,
    @NotBlank @Size(max = 10) String ageRating,
    @NotNull @Min(1) Short durationMinutes,
    @NotBlank @Size(max = 55) String slug
) {}
