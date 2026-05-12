CREATE TYPE user_role AS ENUM ('VIEWER', 'CASHIER', 'ADMIN');

CREATE TABLE users (
    id             UUID         PRIMARY KEY DEFAULT uuidv7(),
    first_name     VARCHAR(100) NOT NULL,
    last_name      VARCHAR(100) NOT NULL,
    date_of_birth  DATE         NOT NULL,
    username       VARCHAR(100) NOT NULL,
    password       VARCHAR(255) NOT NULL,
    role           user_role    NOT NULL DEFAULT 'VIEWER'
);

CREATE INDEX idx_users_username ON users (username);
