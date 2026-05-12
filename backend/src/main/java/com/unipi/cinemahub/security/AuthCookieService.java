package com.unipi.cinemahub.security;

import com.unipi.cinemahub.config.JwtProperties;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Arrays;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthCookieService {

    public static final String REFRESH_COOKIE = "refresh_token";
    private static final String REFRESH_SAME_SITE = "Strict";

    private final JwtProperties jwtProperties;

    @Value("${server.servlet.context-path:}")
    private String contextPath;

    @Value("${app.cookie.secure:true}")
    private boolean secure;

    public void writeRefreshCookie(HttpServletResponse response, String token) {
        Duration maxAge = Duration.ofMillis(jwtProperties.getRefreshToken().getExpiration());
        response.addHeader(HttpHeaders.SET_COOKIE, build(token, refreshPath(), maxAge));
    }

    public void clearRefreshCookie(HttpServletResponse response) {
        response.addHeader(HttpHeaders.SET_COOKIE, build("", refreshPath(), Duration.ZERO));
    }

    public Optional<String> readRefreshToken(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies();
        if (cookies == null) return Optional.empty();
        return Arrays.stream(cookies)
                .filter(c -> REFRESH_COOKIE.equals(c.getName()))
                .map(Cookie::getValue)
                .findFirst();
    }

    private String refreshPath() {
        return (contextPath.isEmpty() ? "" : contextPath) + "/auth";
    }

    private String build(String value, String path, Duration maxAge) {
        return ResponseCookie.from(AuthCookieService.REFRESH_COOKIE, value)
                .httpOnly(true)
                .secure(secure)
                .sameSite(REFRESH_SAME_SITE)
                .path(path)
                .maxAge(maxAge)
                .build()
                .toString();
    }
}
