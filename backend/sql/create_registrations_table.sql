-- SQL script to create registrations table
CREATE TABLE IF NOT EXISTS registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  gender VARCHAR(10),
  birth_place VARCHAR(255),
  birth_date DATE,
  address TEXT,
  school_origin VARCHAR(255),
  nis VARCHAR(50),
  nisn VARCHAR(50),
  contact VARCHAR(100),
  submitted_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
