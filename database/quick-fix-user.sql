-- QUICK FIX: Paste this into MySQL Workbench and Execute (as root)
-- Fixes: Access denied for user 'SS_PLUS'@'localhost'

CREATE DATABASE IF NOT EXISTS SS_PLUS
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Drop and recreate user if password was wrong before
DROP USER IF EXISTS 'SS_PLUS'@'localhost';
DROP USER IF EXISTS 'SS_PLUS'@'127.0.0.1';

CREATE USER 'SS_PLUS'@'localhost' IDENTIFIED BY 'Medianet@123';
CREATE USER 'SS_PLUS'@'127.0.0.1' IDENTIFIED BY 'Medianet@123';

GRANT ALL PRIVILEGES ON SS_PLUS.* TO 'SS_PLUS'@'localhost';
GRANT ALL PRIVILEGES ON SS_PLUS.* TO 'SS_PLUS'@'127.0.0.1';
FLUSH PRIVILEGES;

SELECT 'User SS_PLUS created successfully!' AS result;
