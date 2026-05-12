CREATE TABLE screenings (
    id              UUID        PRIMARY KEY DEFAULT uuidv7(),
    movie_id        UUID        NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
    hall_id         UUID        NOT NULL REFERENCES halls(id)  ON DELETE CASCADE,
    date            DATE        NOT NULL,
    start_time      TIME        NOT NULL,
    end_time        TIME        NOT NULL
);