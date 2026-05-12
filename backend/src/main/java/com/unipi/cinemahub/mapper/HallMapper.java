package com.unipi.cinemahub.mapper;

import com.unipi.cinemahub.dto.hall.HallRequest;
import com.unipi.cinemahub.dto.hall.HallResponse;
import com.unipi.cinemahub.entity.Hall;
import org.springframework.stereotype.Component;

@Component
public class HallMapper {
    public HallResponse toResponse(Hall hall) {
        return new HallResponse(
                hall.getId(),
                hall.getName(),
                hall.getRows(),
                hall.getCols()
        );
    }

    public Hall toEntity(HallRequest request) {
        return Hall.builder()
                .name(request.name())
                .rows(request.rows())
                .cols(request.cols())
                .build();
    }
}
