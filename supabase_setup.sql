-- ========================================
-- Futbol İstatistik - Supabase Tablo Yapısı
-- ========================================

-- Oyuncular tablosu
CREATE TABLE IF NOT EXISTS players (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(50) DEFAULT 'Belirtilmemiş',
    number INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Maçlar tablosu
CREATE TABLE IF NOT EXISTS matches (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    opponent VARCHAR(100),
    score VARCHAR(20),
    starting_eleven TEXT[], -- Oyuncu isimleri dizisi
    substitutions JSONB DEFAULT '[]',
    player_minutes JSONB DEFAULT '{}',
    final_minute INTEGER DEFAULT 90,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Maç oyuncuları (hangi oyuncular maçta yer aldı)
CREATE TABLE IF NOT EXISTS match_players (
    id SERIAL PRIMARY KEY,
    match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,
    player_id INTEGER REFERENCES players(id) ON DELETE CASCADE,
    player_name VARCHAR(100) NOT NULL, -- Hızlı erişim için
    UNIQUE(match_id, player_id)
);

-- İstatistikler tablosu
CREATE TABLE IF NOT EXISTS match_stats (
    id SERIAL PRIMARY KEY,
    match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,
    player_name VARCHAR(100) NOT NULL,
    stat_type VARCHAR(50) NOT NULL,
    value INTEGER DEFAULT 0,
    UNIQUE(match_id, player_name, stat_type)
);

-- Log tablosu (işlem geçmişi)
CREATE TABLE IF NOT EXISTS match_logs (
    id SERIAL PRIMARY KEY,
    match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,
    minute INTEGER,
    player_name VARCHAR(100),
    stat_type VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Aktif maç tablosu (devam eden maç)
CREATE TABLE IF NOT EXISTS current_match (
    id SERIAL PRIMARY KEY,
    match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,
    current_minute INTEGER DEFAULT 0,
    active_player VARCHAR(100),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- Row Level Security (RLS) - Herkese açık
-- ========================================

ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE current_match ENABLE ROW LEVEL SECURITY;

-- Herkese okuma/yazma izni (public app için)
CREATE POLICY "Public access" ON players FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access" ON matches FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access" ON match_players FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access" ON match_stats FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access" ON match_logs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public access" ON current_match FOR ALL USING (true) WITH CHECK (true);

-- ========================================
-- Varsayılan Kadroyu Ekle
-- ========================================

INSERT INTO players (name, position, number) VALUES
    ('Kaan', 'Kaleci', 1),
    ('Alkan', 'Savunma', 2),
    ('Ozzy', 'Savunma', 4),
    ('Ulaş', 'Ortasaha', 5),
    ('Emre Akgül', 'Ortasaha', 6),
    ('Mustafa', 'Ortasaha', 7),
    ('Necdet', 'Ortasaha', 8),
    ('Emir', 'Ortasaha', 10),
    ('Mert Fırat', 'Savunma', 13),
    ('Tuğkan', 'Ortasaha', 15),
    ('Batuhan', 'Ortasaha', 17),
    ('Erol', 'Forvet', 18),
    ('Yalçın', 'Ortasaha', 19),
    ('Onur', 'Ortasaha', 20),
    ('Enver', 'Forvet', 24),
    ('Uysal', 'Ortasaha', 25),
    ('Ali', 'Savunma', 30),
    ('Bahadır', 'Ortasaha', 34),
    ('Yağız', 'Ortasaha', 35),
    ('Türker', 'Ortasaha', 36),
    ('Barış Çakır', 'Forvet', 37),
    ('Emre', 'Savunma', 42),
    ('Kemal', 'Ortasaha', 45),
    ('Yusuf', 'Savunma', 61),
    ('Özcan', 'Savunma', 68),
    ('Mert Güvenç', 'Ortasaha', 79),
    ('Aykut', 'Kaleci', 80),
    ('Çağlar', 'Savunma', 85),
    ('Barış Şensoy', 'Forvet', 88),
    ('Haluk', 'Ortasaha', 90)
ON CONFLICT DO NOTHING;
