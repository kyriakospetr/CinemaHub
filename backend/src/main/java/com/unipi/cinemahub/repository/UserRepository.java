package com.unipi.cinemahub.repository;

import com.unipi.cinemahub.entity.User;
import com.unipi.cinemahub.entity.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    // Optional means the User Object may be empty (e.g. User not found by this username)
    Optional<User> findByUsername(String username);
    boolean existsByUsername(String username);

    Optional<User> findByUsernameAndRole(String username, UserRole role);
}
