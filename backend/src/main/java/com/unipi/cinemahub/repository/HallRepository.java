package com.unipi.cinemahub.repository;

import com.unipi.cinemahub.entity.Hall;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface HallRepository extends JpaRepository<Hall, UUID> {
    boolean existsByName(String name);
}
