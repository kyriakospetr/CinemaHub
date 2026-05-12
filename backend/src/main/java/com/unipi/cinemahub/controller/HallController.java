package com.unipi.cinemahub.controller;

import com.unipi.cinemahub.dto.hall.HallRequest;
import com.unipi.cinemahub.dto.hall.HallResponse;
import com.unipi.cinemahub.entity.Hall;
import com.unipi.cinemahub.mapper.HallMapper;
import com.unipi.cinemahub.service.HallService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/halls")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor

public class HallController {
    private final HallService hallService;
    private final HallMapper hallMapper;

    @GetMapping
    public ResponseEntity<List<HallResponse>> getAll() {

        List<HallResponse> response = hallService.getAll().stream()
                .map(hallMapper::toResponse)
                .toList();
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<HallResponse> create(@Valid @RequestBody HallRequest request) {
        Hall saved = hallService.create(hallMapper.toEntity(request));
        return ResponseEntity.status(HttpStatus.CREATED).body(hallMapper.toResponse(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        Hall existing =  hallService.get(id);
        hallService.delete(existing);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
