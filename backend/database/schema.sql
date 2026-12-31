CREATE TABLE IF NOT EXISTS students (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name VARCHAR(80) NOT NULL,
  last_name VARCHAR(80) NOT NULL,
  student_id VARCHAR(40) NOT NULL UNIQUE,
  email VARCHAR(254) NOT NULL UNIQUE,
  date_of_birth DATE NOT NULL,
  contact_number VARCHAR(25) NOT NULL UNIQUE,
  enrollment_date DATE NOT NULL,
  profile_picture TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'Active'
    CHECK (status IN ('Active', 'Inactive', 'Graduated')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_students_name
ON students (LOWER(last_name), LOWER(first_name));
CREATE INDEX IF NOT EXISTS idx_students_enrollment_date
ON students (enrollment_date DESC);
