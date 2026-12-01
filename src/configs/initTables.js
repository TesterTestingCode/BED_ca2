const pool = require("../services/db");

const bcrypt = require("bcrypt");
const saltRounds = 10;

const callback = (error, results, fields) => {
  if (error) {
    console.error("Error creating tables:", error);
  } else {
    console.log("Tables created successfully");
  }
  process.exit();
}

bcrypt.hash('1234', saltRounds, (error, hash) => {
  if (error) {
    console.error("Error hashing password:", error);
  } else {
    console.log("Hashed password:", hash);

const SQLSTATEMENT = `
DROP TABLE IF EXISTS User;

DROP TABLE IF EXISTS WellnessChallenge;

DROP TABLE IF EXISTS UserCompletion;

DROP TABLE IF EXISTS Pets;

DROP TABLE IF EXISTS PetsOwned;

CREATE TABLE User (
user_id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(255) NOT NULL,
email TEXT NOT NULL,
password TEXT NOT NULL,
points INT DEFAULT 0,
currency FLOAT DEFAULT 0,
pet_equiped INT DEFAULT 0,
created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
last_login_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE WellnessChallenge (
challenge_id INT AUTO_INCREMENT PRIMARY KEY,
creator_id INT NOT NULL,
description TEXT NOT NULL,
points INT NOT NULL,
created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE UserCompletion (
completion_id INT AUTO_INCREMENT PRIMARY KEY,
challenge_id INT NOT NULL,
user_id INT NOT NULL,
details TEXT,
created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Pets (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(32),
price FLOAT NOT NULL,
modifier FLOAT NOT NULL,
creator_id INT DEFAULT 1
);

CREATE TABLE PetsOwned (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(32),
pet_id INT NOT NULL,
user_id INT NOT NULL,
modifier FLOAT NOT NULL
);

INSERT INTO User (username, email, password, points, currency) VALUES 
('FitFlo', 'flo@example.com', 'hash_02', 300, 1200),
('admin', 'zen@example.com', '${hash}', 150, 500),
('HealthyHerb', 'herb@example.com', 'hash_03', 50, 100),
('YogaYogi', 'yogi@example.com', 'hash_04', 450, 2000),
('SleepySam', 'sam@example.com', 'hash_05', 20, 50),
('NutriNat', 'nat@example.com', 'hash_06', 600, 3500),
('ActiveAlice', 'alice@example.com', 'hash_07', 120, 400),
('BioBen', 'ben@example.com', 'hash_08', 90, 150),
('MindfulMila', 'mila@example.com', 'hash_09', 800, 5000),
('CalmChris', 'chris@example.com', 'hash_10', 10, 0);

INSERT INTO WellnessChallenge (creator_id, description, points) VALUES 
(1, 'Drink 2 liters of water', 10),
(1, '10 minutes of deep breathing', 20),
(2, 'Walk 10,000 steps', 50),
(4, 'Complete a 30-minute yoga flow', 40),
(6, 'Eat 3 servings of vegetables', 15),
(9, 'No screen time 1 hour before bed', 30),
(2, 'Run 5 kilometers', 60),
(4, 'Meditation for 15 minutes', 25),
(6, 'Track all meals for today', 20),
(1, 'Write 3 things you are grateful for', 15);

INSERT INTO Pets (name, price, modifier) VALUES 
('Golden Retriever', 500, 5),
('Tabby Cat', 350, 3),
('Zen Turtle', 1000, 10),
('Phoenix', 5000, 50),
('Cyber Hamster', 200, 2),
('Lunar Owl', 1500, 15),
('Magma Dragon', 8000, 75),
('Forest Fawn', 1200, 12),
('Cloud Bunny', 600, 6),
('Shadow Panther', 3000, 35);

INSERT INTO UserCompletion (challenge_id, user_id, details) VALUES 
(1, 1, 'Finished early morning'),
(3, 2, 'Hit 11,500 steps today'),
(2, 4, 'Used a timer for breathing'),
(6, 9, 'Read a book instead of phone'),
(5, 6, 'Carrots, Spinach, and Broccoli'),
(10, 1, 'Family, Health, and Coding'),
(4, 4, 'Morning vinyasa session'),
(8, 2, 'Felt very relaxed after'),
(1, 3, 'Drank throughout the workday'),
(7, 6, 'Personal best time on the 5k');

INSERT INTO PetsOwned (name, pet_id, user_id, modifier) VALUES 
('Buddy', 1, 1, 5),
('Whiskers', 2, 2, 3),
('SlowMo', 3, 4, 10),
('Flame', 4, 9, 50),
('Beep', 5, 3, 2),
('Hoot', 6, 6, 15),
('Ash', 7, 9, 75),
('Bambi', 8, 7, 12),
('Fluff', 9, 8, 6),
('Bagheera', 10, 4, 35);
`;
    pool.query(SQLSTATEMENT, callback);
  }
});