CREATE TABLE IF NOT EXISTS keyboards (
    id              BIGSERIAL PRIMARY KEY,
    naver_id        VARCHAR(50) UNIQUE NOT NULL,
    name            VARCHAR(200) NOT NULL,
    price           INT NOT NULL,
    image_url       TEXT,
    product_url     TEXT,
    switch_type     VARCHAR(20),
    noise_level     VARCHAR(10),
    form_factor     VARCHAR(10),
    connection_type VARCHAR(10),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_keyboards_switch_type ON keyboards(switch_type);
CREATE INDEX IF NOT EXISTS idx_keyboards_form_factor ON keyboards(form_factor);
CREATE INDEX IF NOT EXISTS idx_keyboards_price ON keyboards(price);
CREATE INDEX IF NOT EXISTS idx_keyboards_connection_type ON keyboards(connection_type);

CREATE TABLE IF NOT EXISTS users (
    id         BIGSERIAL PRIMARY KEY,
    google_id  VARCHAR(100) UNIQUE NOT NULL,
    email      VARCHAR(200) NOT NULL,
    name       VARCHAR(100),
    picture    VARCHAR(500),
    role       VARCHAR(20) DEFAULT 'CUSTOMER',
    session_token VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_favorites (
    user_id     BIGINT REFERENCES users(id),
    keyboard_id BIGINT REFERENCES keyboards(id),
    created_at  TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (user_id, keyboard_id)
);

CREATE TABLE IF NOT EXISTS info_articles (
    id           BIGSERIAL PRIMARY KEY,
    title        VARCHAR(200) NOT NULL,
    subtitle     VARCHAR(200),
    banner_color VARCHAR(7) DEFAULT '#2b7eb3',
    switch_type  VARCHAR(20),
    content      TEXT,
    created_at   TIMESTAMP DEFAULT NOW()
);
