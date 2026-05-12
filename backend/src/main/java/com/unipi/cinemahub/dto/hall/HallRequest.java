package com.unipi.cinemahub.dto.hall;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record HallRequest(
        @NotBlank @Size(max = 55) String name,
        @NotNull @Min(1) Short rows,
        @NotNull @Min(1) Short cols
) {}
