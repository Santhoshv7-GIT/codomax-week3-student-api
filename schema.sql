CREATE DATABASE IF NOT EXISTS codomax_student_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE codomax_student_db;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  roll_number VARCHAR(30) NOT NULL UNIQUE,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  department VARCHAR(100) NOT NULL,
  academic_year VARCHAR(30) NOT NULL,
  cgpa DECIMAL(4, 2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO students (name, roll_number, email, phone, department, academic_year, cgpa)
VALUES
  ('Santhosh V', '211425104077', 'santhoshv2179@gmail.com', '6380096951', 'Computer Science', '3rd Year', 7.40),
  ('Ananya Krishnan', '211425104012', 'ananya.k@college.edu', '9876543210', 'AI & Data Science', '3rd Year', 8.95)
ON DUPLICATE KEY UPDATE name = VALUES(name);
