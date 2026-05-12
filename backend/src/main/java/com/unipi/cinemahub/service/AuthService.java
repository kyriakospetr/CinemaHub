package com.unipi.cinemahub.service;

import com.unipi.cinemahub.config.JwtProperties;
import com.unipi.cinemahub.dto.auth.SignInRequest;
import com.unipi.cinemahub.dto.auth.SignUpRequest;
import com.unipi.cinemahub.dto.auth.TokenPair;
import com.unipi.cinemahub.entity.User;
import com.unipi.cinemahub.exception.NotFoundException;
import com.unipi.cinemahub.exception.ConflictException;
import com.unipi.cinemahub.exception.UnauthorizedException;
import com.unipi.cinemahub.mapper.UserMapper;
import com.unipi.cinemahub.repository.UserRepository;
import com.unipi.cinemahub.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final StringRedisTemplate redisTemplate;
    private final JwtProperties jwtProperties;


    public TokenPair signUp(SignUpRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new ConflictException("Username is already in use");
        }
        String encodedPassword = passwordEncoder.encode(request.password());
        User user = userRepository.save(userMapper.toEntity(request, encodedPassword));
        return issueTokens(user);
    }

    public TokenPair signIn(SignInRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );
        User user = userRepository.findByUsername(request.username())
                .orElseThrow(() -> new NotFoundException("User not found with username " + request.username()));
        return issueTokens(user);
    }

    public TokenPair refresh(String refreshToken) {
        String username;
        try {
            // Extract username from refresh token
            username = jwtService.extractUsername(refreshToken, true);
        } catch (JwtException e) {
            throw new UnauthorizedException("Invalid refresh token");
        }

        // Find User by username
        User user = userRepository.findByUsername(username).orElseThrow(
                () -> new NotFoundException("User not found with username " + username)
        );

        // Check if refresh token is stored in Redis DB
        String stored = redisTemplate.opsForValue().get(refreshKey(user.getId()));

        //If the token is not stored or the refresh token is invalid throw Exception
        if (!refreshToken.equals(stored) || !jwtService.isTokenValid(refreshToken, user, true)) {
            throw new UnauthorizedException("Invalid refresh token");
        }
        // Return new token pair (rotation)
        return issueTokens(user);
    }

    public void logout(String refreshToken) {
        // If the refresh token is valid we resolve the user and clear their entry
        if (refreshToken == null) return;
        try {
            String username = jwtService.extractUsername(refreshToken, true);
            userRepository.findByUsername(username)
                    .ifPresent(user -> redisTemplate.delete(refreshKey(user.getId())));
        } catch (JwtException ignored) {
            // Invalid or expired refresh token
        }
    }

    private TokenPair issueTokens(User user) {
        // Generate Both tokens for the User Object
        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        // Save User's id and refresh token on Redis DB
        redisTemplate.opsForValue().set(
                refreshKey(user.getId()),
                refreshToken,
                Duration.ofMillis(jwtProperties.getRefreshToken().getExpiration())
        );

        // Return Both Tokens
        return new TokenPair(accessToken, refreshToken);
    }

    // Helper
    private String refreshKey(UUID userId) {
        return "refresh:" + userId;
    }
}
