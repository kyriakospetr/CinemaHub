CREATE TABLE halls (
    id       UUID        PRIMARY KEY DEFAULT uuidv7(),
    name     VARCHAR(55) NOT NULL UNIQUE,
    rows     SMALLINT    NOT NULL           CHECK (rows >= 1),
    cols     SMALLINT    NOT NULL           CHECK (cols >= 1)
)