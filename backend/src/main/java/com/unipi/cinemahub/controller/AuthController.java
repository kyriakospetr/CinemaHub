package com.unipi.cinemahub.controller;

import com.unipi.cinemahub.dto.auth.AccessTokenResponse;
import com.unipi.cinemahub.dto.auth.SignInRequest;
import com.unipi.cinemahub.dto.auth.SignUpRequest;
import com.unipi.cinemahub.dto.auth.TokenPair;
import com.unipi.cinemahub.exception.UnauthorizedException;
import com.unipi.cinemahub.security.AuthCookieService;
import com.unipi.cinemahub.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final AuthCookieService cookieService;

    @PostMapping("/sign-up")
    public ResponseEntity<AccessTokenResponse> signUp(
            @Valid @RequestBody SignUpRequest request,
            HttpServletResponse response
    ) {
        TokenPair tokens = authService.signUp(request);
        cookieService.writeRefreshCookie(response, tokens.refreshToken());
        return ResponseEntity.status(HttpStatus.CREATED).body(new AccessTokenResponse(tokens.accessToken()));
    }

    @PostMapping("/sign-in")
    public ResponseEntity<AccessTokenResponse> signIn(
            @Valid @RequestBody SignInRequest request,
            HttpServletResponse response
    ) {
        TokenPair tokens = authService.signIn(request);
        cookieService.writeRefreshCookie(response, tokens.refreshToken());
        return ResponseEntity.ok(new AccessTokenResponse(tokens.accessToken()));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AccessTokenResponse> refresh(HttpServletRequest request, HttpServletResponse response) {
        TokenPair tokens = authService.refresh(
                cookieService.readRefreshToken(request)
                        .orElseThrow(() -> new UnauthorizedException("Refresh token is missing"))
        );
        cookieService.writeRefreshCookie(response, tokens.refreshToken());
        return ResponseEntity.ok(new AccessTokenResponse(tokens.accessToken()));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request, HttpServletResponse response) {
        authService.logout(cookieService.readRefreshToken(request).orElse(null));
        cookieService.clearRefreshCookie(response);
        return ResponseEntity.noContent().build();
    }
}
