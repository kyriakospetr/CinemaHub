package com.unipi.cinemahub.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.Generated;
import org.hibernate.annotations.JdbcType;
import org.hibernate.dialect.type.PostgreSQLEnumJdbcType;
import org.hibernate.generator.EventType;

import java.util.UUID;

@Entity
@Table(name = "movies")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
public class Movie {

    @Id
    @Column(updatable = false, nullable = false, insertable = false)
    @Generated(event = EventType.INSERT)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String title;

    @Enumerated(EnumType.STRING)
    @JdbcType(PostgreSQLEnumJdbcType.class)
    private MovieCategory category;

    @Column(name = "age_rating", nullable = false)
    private String ageRating;

    @Column(name = "duration_minutes", nullable = false)
    private Short durationMinutes;

    @Column(unique = true ,nullable = false)
    private String slug;

    @Column(nullable = false)
    private String imageUrl;
}
