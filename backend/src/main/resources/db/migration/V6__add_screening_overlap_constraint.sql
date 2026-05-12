CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE screenings
    ADD CONSTRAINT screenings_no_overlap EXCLUDE USING gist (
        hall_id WITH =,
        tsrange(
            (date + start_time)::timestamp,
            (date + end_time +
                CASE WHEN end_time <= start_time THEN INTERVAL '1 day' ELSE INTERVAL '0' END
            )::timestamp,
            '[)'
        ) WITH &&
    );
