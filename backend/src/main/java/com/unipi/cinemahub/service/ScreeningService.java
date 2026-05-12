package com.unipi.cinemahub.service;

import com.unipi.cinemahub.entity.Screening;
import com.unipi.cinemahub.exception.ConflictException;
import com.unipi.cinemahub.exception.NotFoundException;
import com.unipi.cinemahub.repository.ScreeningRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ScreeningService {
    private final ScreeningRepository screeningRepository;

    public List<Screening> getAll() {
        return screeningRepository.findAll();
    }

    public List<Screening> listUpcoming() {
        return screeningRepository.findUpcoming(LocalDate.now(), LocalTime.now());
    }

    public List<Screening> listByDate() {
        return screeningRepository.findByDate(LocalDate.now());
    }

    public Screening getById(UUID id) {
        return screeningRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Screening not found with id " + id));
    }

    public Screening create(Screening screening) {
        boolean overlaps = screeningRepository.existsOverlapping(
                screening.getHall().getId(),
                screening.getDate(),
                screening.getStartTime(),
                screening.getEndTime()
        );
        if (overlaps) {
            throw new ConflictException("Screening is overlapping with an existing one");
        }
        return screeningRepository.save(screening);
    }
}
