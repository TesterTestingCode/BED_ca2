const pool = require('../services/db');

module.exports.selectUsersByWealth =(callback) => {
    SQLSTATMENT = 
    `
    SELECT username, currency AS value FROM User
    ORDER BY value DESC
    LIMIT 10; 
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.selectUsersByNumOfPets =(callback) => {
    SQLSTATMENT = 
    `
    SELECT username, User.user_id, COUNT(pet_id) AS value FROM PetsOwned
    INNER JOIN User on PetsOwned.user_id = User.user_id
    GROUP BY User.user_id
    ORDER BY value DESC
    LIMIT 10;
    ;
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.selectUsersByPoints =(callback) => {
    SQLSTATMENT = 
    `
    SELECT username, points AS value From User   
    ORDER BY value DESC
    LIMIT 10; 
    `

    pool.query(SQLSTATMENT, callback);
}