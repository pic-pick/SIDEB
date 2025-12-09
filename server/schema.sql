CREATE DATABASE IF NOT EXISTS vinyl_shop;
USE vinyl_shop;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  format ENUM('vinyl', 'cassette') NOT NULL,
  genre VARCHAR(120) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  release_year INT,
  condition_grade VARCHAR(50),
  cover_url VARCHAR(500),
  description TEXT,
  featured_tracks TEXT,
  label VARCHAR(255),
  catalog_number VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (title, artist, format, genre, price, release_year, condition_grade, cover_url, description, featured_tracks, label, catalog_number)
VALUES
('Deep Space Memories', 'Aurora Echo', 'vinyl', 'Ambient', 34.99, 2019, 'NM', 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80', 'Cinematic ambient suite with analog warmth and textured field recordings.', 'Side A: Midnight Signal; Side B: Lunar Drift', 'Drift Library', 'DL-2019-12'),
('Metro Bloom', 'Cityweave', 'cassette', 'House', 14.50, 2021, 'EX', 'https://images.unsplash.com/photo-1511499767150-9b0f7d0ae1b2?auto=format&fit=crop&w=800&q=80', 'Lo-fi house grooves recorded straight to tape for a saturated club feel.', 'A1: Platform Glow; A2: Window Seat; B1: Late Transfer', 'Night Bus', 'NB-CS-08'),
('Signal Static', 'Broken Circuit', 'vinyl', 'Electronic', 27.00, 2022, 'VG+', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80', 'Electro and breakbeat hybrids with metallic synthwork and rave breaks.', 'A1: Noise Floor; A2: Power Surge; B1: Dial Tone', 'Repeater', 'RPTR-014'),
('Seaside Copies', 'Palmwave', 'cassette', 'Balearic', 12.00, 2018, 'NM', 'https://images.unsplash.com/photo-1452723312111-3a7d0db0e024?auto=format&fit=crop&w=800&q=80', 'Sun-faded balearic sketches tracked to four-track cassette.', 'A1: Coral Bloom; A2: Dive; B1: Hidden Cove', 'Soft Sand', 'SS-CS-04');
