DROP TABLE IF EXISTS refresh_tokens, likes, track_credits, follows, playlist_tracks, playlists, plays, tracks, genres, releases, users CASCADE;

-- REGULAR TABLES

CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(30) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    display_name VARCHAR(60) NOT NULL,
    city VARCHAR(60),
    bio TEXT,
    birth_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE releases (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    type VARCHAR(10) NOT NULL CHECK (type IN ('single', 'ep', 'album')), --Kan ændres til sit eget table måske
    release_date DATE,
    cover_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE genres (
    id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(40) UNIQUE NOT NULL
);

CREATE TABLE tracks (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    release_id BIGINT NOT NULL REFERENCES releases (id) ON DELETE CASCADE,
    genre_id SMALLINT NOT NULL REFERENCES genres (id),
    title VARCHAR(100) NOT NULL,
    track_number SMALLINT CHECK (track_number > 0),
    duration_sec INTEGER NOT NULL CHECK (duration_sec > 0),
    public BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (release_id, track_number)
);

CREATE TABLE plays (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    track_id BIGINT NOT NULL REFERENCES tracks (id) ON DELETE CASCADE,
    played_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ms_played INTEGER NOT NULL CHECK (ms_played >= 0)
);

CREATE TABLE playlists (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    public BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    family_id UUID NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ
);

-- JUNCTION TABLES

CREATE TABLE playlist_tracks (
    playlist_id BIGINT NOT NULL REFERENCES playlists (id) ON DELETE CASCADE,
    track_id BIGINT NOT NULL REFERENCES tracks (id) ON DELETE CASCADE,
    position INTEGER NOT NULL CHECK (position > 0),
    added_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (playlist_id, track_id),
    UNIQUE (playlist_id, position) DEFERRABLE INITIALLY DEFERRED
);

CREATE TABLE follows (
    follower_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    followed_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (follower_id, followed_id),
    CHECK (follower_id <> followed_id)
);

CREATE TABLE track_credits (
    track_id BIGINT NOT NULL REFERENCES tracks (id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    role VARCHAR(30) NOT NULL, -- Muligvis tilføje en check og predefinere rollerne
    PRIMARY KEY (track_id, user_id, role)
);

CREATE TABLE likes (
    user_id BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    track_id BIGINT NOT NULL REFERENCES tracks (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, track_id)
);

-- INDEXES (Postgres does not index foreign keys automatically)
-- Composite primary keys already cover lookups by their first column.

CREATE INDEX idx_releases_user_id ON releases (user_id);
CREATE INDEX idx_tracks_release_id ON tracks (release_id);
CREATE INDEX idx_tracks_genre_id ON tracks (genre_id);
CREATE INDEX idx_plays_track_id ON plays (track_id);
CREATE INDEX idx_plays_user_played_at ON plays (user_id, played_at DESC);
CREATE INDEX idx_playlists_user_id ON playlists (user_id);
CREATE INDEX idx_playlist_tracks_track_id ON playlist_tracks (track_id);
CREATE INDEX idx_follows_followed_id ON follows (followed_id);
CREATE INDEX idx_track_credits_user_id ON track_credits (user_id);
CREATE INDEX idx_likes_track_id ON likes (track_id);
