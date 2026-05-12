package com.unipi.cinemahub.dto.screening;

public record ReportResponse(
        ScreeningResponse screening,
        Short bookedSeatsCount
) {}
