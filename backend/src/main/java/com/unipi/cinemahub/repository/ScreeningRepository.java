package com.unipi.cinemahub.repository;

import com.unipi.cinemahub.entity.Screening;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public interface ScreeningRepository extends JpaRepository<Screening, UUID> {

    @Query("""
            SELECT COUNT(s) > 0 FROM Screening s
            WHERE s.hall.id = :hallId
              AND s.date = :date
              AND s.startTime < :endTime
              AND s.endTime > :startTime
            """)
    boolean existsOverlapping(
            UUID hallId,
            LocalDate date,
            LocalTime startTime,
            LocalTime endTime
    );

    @Query("""
            SELECT s FROM Screening s
            WHERE s.date > :today
               OR (s.date = :today AND s.startTime > :now)
            ORDER BY s.date ASC, s.startTime ASC
            """)
    List<Screening> findUpcoming(LocalDate today, LocalTime now);

    List<Screening> findByDate(LocalDate date);
}
