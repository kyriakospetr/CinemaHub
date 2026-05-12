package com.unipi.cinemahub.mapper;

import com.unipi.cinemahub.dto.auth.SignUpRequest;
import com.unipi.cinemahub.dto.user.UserResponse;
import com.unipi.cinemahub.entity.User;
import com.unipi.cinemahub.entity.UserRole;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getFirstName(), user.getLastName(), user.getDateOfBirth(),user.getUsername(), user.getRole());
    }

    public User toEntity(SignUpRequest request, String encodedPassword) {
        return User.builder()
                .username(request.username())
                .firstName(request.firstName())
                .lastName(request.lastName())
                .dateOfBirth(request.dateOfBirth())
                .password(encodedPassword)
                .role(UserRole.VIEWER)
                .build();
    }
}
