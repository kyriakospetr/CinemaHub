package com.unipi.cinemahub.service;

import com.unipi.cinemahub.entity.User;
import com.unipi.cinemahub.entity.UserRole;
import com.unipi.cinemahub.exception.BadRequestException;
import com.unipi.cinemahub.exception.NotFoundException;
import com.unipi.cinemahub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public User findById(UUID id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User not found with id " + id));
    }

    public void checkIfViewer(User user) {
        if(user.getRole() != UserRole.VIEWER) {
            throw new BadRequestException("User is not a viewer");
        }
    }

    public User findByUsernameAndRole(String username) {
        return userRepository.findByUsernameAndRole(username, UserRole.VIEWER)
                .orElseThrow(() -> new NotFoundException("Viewer not found with username " + username));
    }
}
