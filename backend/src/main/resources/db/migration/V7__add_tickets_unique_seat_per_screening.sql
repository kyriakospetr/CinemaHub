CREATE UNIQUE INDEX tickets_screening_seat_active_uq
    ON tickets (screening_id, seat_number)
    WHERE status <> 'CANCELLED';
