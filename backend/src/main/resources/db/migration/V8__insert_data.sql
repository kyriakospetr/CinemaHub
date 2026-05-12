INSERT INTO users (
    id,
    first_name,
    last_name,
    date_of_birth,
    username,
    password,
    role
) VALUES (
             uuidv7(),
             'Basilis',
             'Psymarnos',
             '1990-01-01',
             'cashier',
             '$2a$10$eN51dTCtcS8BbZMZE98M6uMZuYF/8TpvMBq4fPqk.e2/G1SR/6IiS',
             'CASHIER'
         );

INSERT INTO users (
    id,
    first_name,
    last_name,
    date_of_birth,
    username,
    password,
    role
) VALUES (
             uuidv7(),
             'Kyriakos',
             'Petropoulos',
             '1990-01-01',
             'admin',
             '$2a$10$eN51dTCtcS8BbZMZE98M6uMZuYF/8TpvMBq4fPqk.e2/G1SR/6IiS',
             'ADMIN'
         );