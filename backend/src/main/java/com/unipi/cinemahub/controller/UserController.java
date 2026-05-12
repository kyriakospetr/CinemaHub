package com.unipi.cinemahub.controller;

import com.unipi.cinemahub.dto.user.UserResponse;
import com.unipi.cinemahub.entity.User;
import com.unipi.cinemahub.mapper.UserMapper;
import com.unipi.cinemahub.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserMapper userMapper;
    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(userMapper.toResponse(user));
    }

    @GetMapping("/{username}")
    @PreAuthorize("hasRole('CASHIER')")
    public ResponseEntity<UserResponse> findByUsernameAndRole(@PathVariable String username) {
        User user = userService.findByUsernameAndRole(username);
        return ResponseEntity.ok(userMapper.toResponse(user));
    }

}