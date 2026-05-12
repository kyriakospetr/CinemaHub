CREATE TYPE status AS ENUM('RESERVED', 'VALIDATED', 'CANCELLED');

CREATE TABLE tickets (
    id                 UUID        PRIMARY KEY DEFAULT uuidv7(),
    user_id            UUID        NOT NULL REFERENCES users(id),
    screening_id       UUID        NOT NULL REFERENCES screenings(id),
    seat_number        SMALLINT    NOT NULL CHECK (seat_number >= 0),
    reservation_number VARCHAR(55) NOT NULL UNIQUE,
    status             status      NOT NULL,
    created_at         TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMP   NOT NULL DEFAULT NOW()
);