package com.unipi.cinemahub.dto.hall;

import java.util.UUID;

public record HallResponse(
        UUID id,
        String name,
        Short rows,
        Short cols
) {}
