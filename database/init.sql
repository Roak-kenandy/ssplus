-- ============================================================
-- SS PLUS — Full Database Setup
-- Run this ONCE as root/admin in MySQL Workbench or terminal:
--
--   mysql -u root -p < database/init.sql
-- ============================================================

-- 1. Create database
CREATE DATABASE IF NOT EXISTS SS_PLUS
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 2. Create application user (MariaDB / MySQL)
CREATE USER IF NOT EXISTS 'SS_PLUS'@'localhost' IDENTIFIED BY 'Medianet@123';
CREATE USER IF NOT EXISTS 'SS_PLUS'@'127.0.0.1' IDENTIFIED BY 'Medianet@123';

-- 3. Grant permissions
GRANT ALL PRIVILEGES ON SS_PLUS.* TO 'SS_PLUS'@'localhost';
GRANT ALL PRIVILEGES ON SS_PLUS.* TO 'SS_PLUS'@'127.0.0.1';
FLUSH PRIVILEGES;

-- 4. Switch to app database
USE SS_PLUS;

-- ─────────────────────────────────────────────
-- Prizes (master data)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS prizes (
  id            VARCHAR(64)   NOT NULL,
  name          VARCHAR(200)  NOT NULL,
  short_name    VARCHAR(120)  NOT NULL,
  description   TEXT          NOT NULL,
  category      VARCHAR(50)   NOT NULL,
  value_label   VARCHAR(50)   NOT NULL,
  is_active     TINYINT(1)    NOT NULL DEFAULT 1,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────
-- Redemptions (one per device + prize)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS redemptions (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  prize_id      VARCHAR(64)     NOT NULL,
  device_id     VARCHAR(128)    NOT NULL,
  coupon_code   VARCHAR(32)     NOT NULL,
  is_claimed    TINYINT(1)      NOT NULL DEFAULT 0,
  redeemed_at   TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  claimed_at    TIMESTAMP       NULL DEFAULT NULL,
  created_at    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_prize_device (prize_id, device_id),
  UNIQUE KEY uq_coupon_code (coupon_code),
  KEY idx_device_id (device_id),
  KEY idx_redeemed_at (redeemed_at),
  CONSTRAINT fk_redemptions_prize
    FOREIGN KEY (prize_id) REFERENCES prizes (id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────
-- Seed prizes
-- ─────────────────────────────────────────────
INSERT INTO prizes (id, name, short_name, description, category, value_label) VALUES
  ('iphone-17-pro-max', 'iPhone 17 Pro Max', 'iPhone 17 Pro Max',
   'The ultimate iPhone experience with titanium design, A19 Pro chip, and revolutionary camera system.',
   'electronics', 'MVR 45,000'),
  ('playstation-5', 'PlayStation 5 Console', 'PlayStation 5',
   'Next-gen gaming with lightning-fast loading, haptic feedback, and stunning 4K graphics.',
   'gaming', 'MVR 18,500'),
  ('bali-trip', 'Bali Paradise Getaway', 'Bali Trip Package',
   '5 nights luxury stay in Bali with flights, resort accommodation, and island excursions included.',
   'travel', 'MVR 35,000'),
  ('samsung-tv-65', 'Samsung 65" Neo QLED 8K TV', 'Samsung 65" Neo QLED',
   'Crystal-clear 8K resolution with Quantum Matrix Technology for the ultimate home cinema.',
   'entertainment', 'MVR 28,000'),
  ('macbook-pro', 'MacBook Pro 16" M4 Max', 'MacBook Pro 16"',
   'Powerful M4 Max chip, stunning Liquid Retina XDR display, and all-day battery life.',
   'computing', 'MVR 52,000')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  short_name = VALUES(short_name),
  description = VALUES(description),
  category = VALUES(category),
  value_label = VALUES(value_label),
  is_active = 1;

-- Done
SELECT 'SS_PLUS database ready!' AS status;
