package com.unipi.cinemahub.service;

import com.unipi.cinemahub.entity.Hall;
import com.unipi.cinemahub.exception.ConflictException;
import com.unipi.cinemahub.exception.NotFoundException;
import com.unipi.cinemahub.repository.HallRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class HallService {
    private final HallRepository hallRepository;

    public List<Hall> getAll() {
        return hallRepository.findAll();
    }

    public void existsByName(String name) {
        if (hallRepository.existsByName(name)) {
            throw new ConflictException("Hall with name '" + name + "' already exists");
        }
    }

    public Hall get(UUID id) {
        return hallRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Hall not found with id " + id));
    }

    public Hall create(Hall hall) {
        existsByName(hall.getName());
        return hallRepository.save(hall);
    }

    public void delete(Hall hall) {
        hallRepository.delete(hall);
    }
}
