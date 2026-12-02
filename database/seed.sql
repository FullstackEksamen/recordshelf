-- SEED DATA (development only). Run after schema.sql.
-- Ids are GENERATED ALWAYS, so rows are looked up by natural keys (username, title, name).

BEGIN;

INSERT INTO users (username, password, display_name, city, bio, birth_date) VALUES
    ('luna_beats', '$2b$10$PLACEHOLDERHASHFORDEVSEEDONLY',  'Luna Beats',   'Copenhagen', 'Producer and beatmaker.',        '1995-03-14'),
    ('mads_guitar', '$2b$10$PLACEHOLDERHASHFORDEVSEEDONLY', 'Mads Jensen',  'Aarhus',     'Singer-songwriter with a guitar.', '1991-07-02'),
    ('nova_synth', '$2b$10$PLACEHOLDERHASHFORDEVSEEDONLY',  'Nova',         'Odense',     'Synthwave and ambient.',         '1998-11-23'),
    ('listener_one', '$2b$10$PLACEHOLDERHASHFORDEVSEEDONLY', 'Sofie Hansen', 'Aalborg',    NULL,                             '2000-01-30'),
    ('dj_frederik', '$2b$10$PLACEHOLDERHASHFORDEVSEEDONLY', 'DJ Frederik',  'Copenhagen', 'House music every weekend.',     '1989-09-09');

INSERT INTO genres (name) VALUES
    ('Hip-Hop'), ('Folk'), ('Synthwave'), ('House'), ('Ambient'), ('Pop');

INSERT INTO releases (user_id, title, type, release_date, cover_url) VALUES
    ((SELECT id FROM users WHERE username = 'luna_beats'),   'Midnight Loops',  'album',  '2025-02-14', 'https://example.com/covers/midnight-loops.jpg'),
    ((SELECT id FROM users WHERE username = 'mads_guitar'),  'Hjemvej',         'ep',     '2025-06-01', 'https://example.com/covers/hjemvej.jpg'),
    ((SELECT id FROM users WHERE username = 'nova_synth'),   'Neon Rain',       'single', '2025-09-20', 'https://example.com/covers/neon-rain.jpg'),
    ((SELECT id FROM users WHERE username = 'dj_frederik'),  'Friday Night',    'album',  '2024-11-08', NULL);

INSERT INTO tracks (release_id, genre_id, title, track_number, duration_sec, public) VALUES
    -- Midnight Loops
    ((SELECT id FROM releases WHERE title = 'Midnight Loops'), (SELECT id FROM genres WHERE name = 'Hip-Hop'),   'Intro',          1, 62,  TRUE),
    ((SELECT id FROM releases WHERE title = 'Midnight Loops'), (SELECT id FROM genres WHERE name = 'Hip-Hop'),   'Late Bus',       2, 187, TRUE),
    ((SELECT id FROM releases WHERE title = 'Midnight Loops'), (SELECT id FROM genres WHERE name = 'Ambient'),   'Streetlights',   3, 214, TRUE),
    ((SELECT id FROM releases WHERE title = 'Midnight Loops'), (SELECT id FROM genres WHERE name = 'Hip-Hop'),   'Unreleased Demo',4, 143, FALSE),
    -- Hjemvej
    ((SELECT id FROM releases WHERE title = 'Hjemvej'),        (SELECT id FROM genres WHERE name = 'Folk'),      'Hjemvej',        1, 205, TRUE),
    ((SELECT id FROM releases WHERE title = 'Hjemvej'),        (SELECT id FROM genres WHERE name = 'Folk'),      'Efterår',        2, 178, TRUE),
    ((SELECT id FROM releases WHERE title = 'Hjemvej'),        (SELECT id FROM genres WHERE name = 'Pop'),       'Sidste tog',     3, 192, TRUE),
    -- Neon Rain
    ((SELECT id FROM releases WHERE title = 'Neon Rain'),      (SELECT id FROM genres WHERE name = 'Synthwave'), 'Neon Rain',      1, 243, TRUE),
    -- Friday Night
    ((SELECT id FROM releases WHERE title = 'Friday Night'),   (SELECT id FROM genres WHERE name = 'House'),     'Warm Up',        1, 301, TRUE),
    ((SELECT id FROM releases WHERE title = 'Friday Night'),   (SELECT id FROM genres WHERE name = 'House'),     'Peak Hour',      2, 338, TRUE);

INSERT INTO track_credits (track_id, user_id, role) VALUES
    ((SELECT id FROM tracks WHERE title = 'Late Bus'),    (SELECT id FROM users WHERE username = 'luna_beats'),  'producer'),
    ((SELECT id FROM tracks WHERE title = 'Late Bus'),    (SELECT id FROM users WHERE username = 'mads_guitar'), 'guitar'),
    ((SELECT id FROM tracks WHERE title = 'Streetlights'),(SELECT id FROM users WHERE username = 'nova_synth'),  'synth'),
    ((SELECT id FROM tracks WHERE title = 'Sidste tog'),  (SELECT id FROM users WHERE username = 'luna_beats'),  'producer'),
    ((SELECT id FROM tracks WHERE title = 'Peak Hour'),   (SELECT id FROM users WHERE username = 'nova_synth'),  'co-writer');

INSERT INTO follows (follower_id, followed_id) VALUES
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM users WHERE username = 'luna_beats')),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM users WHERE username = 'mads_guitar')),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM users WHERE username = 'nova_synth')),
    ((SELECT id FROM users WHERE username = 'luna_beats'),   (SELECT id FROM users WHERE username = 'nova_synth')),
    ((SELECT id FROM users WHERE username = 'nova_synth'),   (SELECT id FROM users WHERE username = 'luna_beats')),
    ((SELECT id FROM users WHERE username = 'dj_frederik'),  (SELECT id FROM users WHERE username = 'nova_synth'));

INSERT INTO likes (user_id, track_id) VALUES
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Late Bus')),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Neon Rain')),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Efterår')),
    ((SELECT id FROM users WHERE username = 'luna_beats'),   (SELECT id FROM tracks WHERE title = 'Neon Rain')),
    ((SELECT id FROM users WHERE username = 'dj_frederik'),  (SELECT id FROM tracks WHERE title = 'Streetlights'));

INSERT INTO playlists (user_id, name, public) VALUES
    ((SELECT id FROM users WHERE username = 'listener_one'), 'Study Session', TRUE),
    ((SELECT id FROM users WHERE username = 'listener_one'), 'Private Favourites', FALSE),
    ((SELECT id FROM users WHERE username = 'dj_frederik'),  'Warm-up Set', TRUE);

INSERT INTO playlist_tracks (playlist_id, track_id, position) VALUES
    ((SELECT id FROM playlists WHERE name = 'Study Session'),      (SELECT id FROM tracks WHERE title = 'Streetlights'), 1),
    ((SELECT id FROM playlists WHERE name = 'Study Session'),      (SELECT id FROM tracks WHERE title = 'Neon Rain'),    2),
    ((SELECT id FROM playlists WHERE name = 'Study Session'),      (SELECT id FROM tracks WHERE title = 'Efterår'),      3),
    ((SELECT id FROM playlists WHERE name = 'Private Favourites'), (SELECT id FROM tracks WHERE title = 'Late Bus'),     1),
    ((SELECT id FROM playlists WHERE name = 'Warm-up Set'),        (SELECT id FROM tracks WHERE title = 'Warm Up'),      1),
    ((SELECT id FROM playlists WHERE name = 'Warm-up Set'),        (SELECT id FROM tracks WHERE title = 'Peak Hour'),    2);

-- Plays: a mix of full listens and skips, spread over the last two weeks.
INSERT INTO plays (user_id, track_id, played_at, ms_played) VALUES
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Late Bus'),      NOW() - INTERVAL '1 day',   187000),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Late Bus'),      NOW() - INTERVAL '3 days',  187000),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Neon Rain'),     NOW() - INTERVAL '2 days',  243000),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Efterår'),       NOW() - INTERVAL '5 days',  12000),
    ((SELECT id FROM users WHERE username = 'listener_one'), (SELECT id FROM tracks WHERE title = 'Streetlights'),  NOW() - INTERVAL '6 days',  214000),
    ((SELECT id FROM users WHERE username = 'luna_beats'),   (SELECT id FROM tracks WHERE title = 'Neon Rain'),     NOW() - INTERVAL '4 days',  243000),
    ((SELECT id FROM users WHERE username = 'luna_beats'),   (SELECT id FROM tracks WHERE title = 'Hjemvej'),       NOW() - INTERVAL '8 days',  90000),
    ((SELECT id FROM users WHERE username = 'dj_frederik'),  (SELECT id FROM tracks WHERE title = 'Streetlights'),  NOW() - INTERVAL '10 days', 214000),
    ((SELECT id FROM users WHERE username = 'dj_frederik'),  (SELECT id FROM tracks WHERE title = 'Intro'),         NOW() - INTERVAL '12 days', 62000),
    ((SELECT id FROM users WHERE username = 'nova_synth'),   (SELECT id FROM tracks WHERE title = 'Peak Hour'),     NOW() - INTERVAL '14 days', 338000);

COMMIT;
