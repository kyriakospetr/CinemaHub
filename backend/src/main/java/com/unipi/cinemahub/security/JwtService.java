package com.unipi.cinemahub.security;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import com.unipi.cinemahub.config.JwtProperties;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.stereotype.Service;

import javax.crypto.spec.SecretKeySpec;
import java.time.Instant;
import java.util.Base64;
import java.util.Objects;
import java.util.UUID;

@Service
public class JwtService {

    private final JwtProperties jwtProperties;
    private final JwtEncoder accessEncoder;
    private final JwtDecoder accessDecoder;
    private final JwtEncoder refreshEncoder;
    private final JwtDecoder refreshDecoder;

    public JwtService(JwtProperties jwtProperties) {
        this.jwtProperties = jwtProperties;
        this.accessEncoder = encoder(jwtProperties.getAccessToken().getSecret());
        this.accessDecoder = decoder(jwtProperties.getAccessToken().getSecret());
        this.refreshEncoder = encoder(jwtProperties.getRefreshToken().getSecret());
        this.refreshDecoder = decoder(jwtProperties.getRefreshToken().getSecret());
    }

    public String generateAccessToken(UserDetails user) {
        return generate(user, accessEncoder, jwtProperties.getAccessToken().getExpiration());
    }

    public String generateRefreshToken(UserDetails user) {
        return generate(user, refreshEncoder, jwtProperties.getRefreshToken().getExpiration());
    }

    public String extractUsername(String token, boolean isRefresh) {
        return (isRefresh ? refreshDecoder : accessDecoder).decode(token).getSubject();
    }

    public boolean isTokenValid(String token, UserDetails user, boolean isRefresh) {
        try {
            Jwt jwt = (isRefresh ? refreshDecoder : accessDecoder).decode(token);
            Instant expiry = jwt.getExpiresAt();
            return user.getUsername().equals(jwt.getSubject())
                    && expiry != null
                    && expiry.isAfter(Instant.now());
        } catch (JwtException e) {
            return false;
        }
    }

    private String generate(UserDetails user, JwtEncoder encoder, long expirationMillis) {
        Instant now = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .id(UUID.randomUUID().toString())
                .subject(user.getUsername())
                .claim("role", Objects.requireNonNull(user.getAuthorities().iterator().next().getAuthority()))
                .issuedAt(now)
                .expiresAt(now.plusMillis(expirationMillis))
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        return encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }

    private static SecretKeySpec keyFrom(String base64Secret) {
        return new SecretKeySpec(Base64.getDecoder().decode(base64Secret), "HmacSHA256");
    }

    private static NimbusJwtEncoder encoder(String base64Secret) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(keyFrom(base64Secret)));
    }

    private static NimbusJwtDecoder decoder(String base64Secret) {
        return NimbusJwtDecoder.withSecretKey(keyFrom(base64Secret))
                .macAlgorithm(MacAlgorithm.HS256)
                .build();
    }
}
