CREATE TYPE movie_category AS ENUM('ACTION','COMEDY','DRAMA','HORROR','THRILLER');

CREATE TABLE movies (
    id               UUID           PRIMARY KEY DEFAULT uuidv7(),
    title            VARCHAR(55)    NOT NULL UNIQUE,
    category         movie_category NOT NULL,
    age_rating       VARCHAR(10)    NOT NULL,
    duration_minutes SMALLINT       NOT NULL CHECK (duration_minutes > 0),
    slug             VARCHAR(55)    NOT NULL UNIQUE,
    image_url        VARCHAR(500)   NOT NULL
);

CREATE INDEX idx_movies_title ON movies (title);