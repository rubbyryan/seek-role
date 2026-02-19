CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    role VARCHAR(20) NOT NULL, -- jobseeker, employer, admin
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE profiles (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    skills TEXT,
    experience INT,
    education TEXT,
    location TEXT
);

CREATE TABLE jobs (
    id SERIAL PRIMARY KEY,
    employer_id INT REFERENCES users(id),
    title VARCHAR(100),
    description TEXT,
    skills_required TEXT,
    experience_required INT,
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    job_id INT REFERENCES jobs(id),
    user_id INT REFERENCES users(id),
    status VARCHAR(30) DEFAULT 'NEW',
    match_score FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
