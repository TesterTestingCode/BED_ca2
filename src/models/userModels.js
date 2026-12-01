const pool = require('../services/db');

module.exports.selectAll = (callback) => {

    SQLSTATMENT =
        `
    SELECT user_id, username, points FROM User;
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.getChallengeCompletion = (data, callback) => {

    SQLSTATMENT =
    `
    SELECT 
    UserCompletion.completion_id, UserCompletion.details, WellnessChallenge.description, UserCompletion.created_on 
    FROM UserCompletion
    INNER JOIN WellnessChallenge on UserCompletion.challenge_id = WellnessChallenge.challenge_id
    WHERE user_id = ?;
    ;
    `

    VALUES = [data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updateChallengeCompletion = (data, callback) => {

    SQLSTATMENT =
    `
    UPDATE UserCompletion
    SET details = ?
    WHERE completion_id = ?;
    ;
    `

    VALUES = [data.details, data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.insertSingle = (data, callback) => {

    SQLSTATMENT =
        `
    INSERT INTO User (username,password,email)
    VALUES (?,?,?);
    `
    const VALUES = [data.username, data.password, data.email]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectById = (data, callback) => {

    SQLSTATMENT =
        `
    SELECT * FROM User
    WHERE user_id = ?;
    `
    const VALUES = [data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.deleteById = (data, callback) => {
    
    const SQLSTATMENT = `
        DELETE FROM User 
        WHERE user_id = ?;
        `;
    const VALUES = [data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.deleteById = (data, callback) => {
    
    const SQLSTATMENT = `
        DELETE FROM User 
        WHERE user_id = ?;
        DELETE FROM Pets 
        WHERE creator_id = ?;
        DELETE FROM PetsOwned 
        WHERE user_id = ?;
        DELETE FROM UserCompletion
        WHERE user_id = ?;
        DELETE FROM WellnessChallenge
        WHERE creator_id = ?;
        `;
    const VALUES = [data.id,data.id,data.id,data.id,data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectByIdOgRows = (data, callback) => {

    SQLSTATMENT =
        `
    SELECT user_id, username, points FROM User
    WHERE user_id = ?;
    `
    const VALUES = [data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updateById = (data, callback) => {

    SQLSTATMENT =
        `
    UPDATE User 
    SET username = ?, points = ?
    WHERE user_id = ?;
    `
    const VALUES = [data.username, data.points, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.checkName = (data, callback) => {

    SQLSTATMENT =
        `
    SELECT * FROM User
    WHERE username = ?;
    `

    const VALUES = [data.username]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updatePoints = (data, callback) => {

    SQLSTATMENT =
        `
    UPDATE USER
    SET points = points + ?, currency = currency + ?
    WHERE user_id = ?;
    `

    const VALUES = [data.points, data.currency, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

// pet

module.exports.selectPetsByUser = (data, callback) => {

    SQLSTATMENT =
        `
    SELECT * FROM PetsOwned
    WHERE user_id = ?;
    `

    const VALUES = [data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);

}

module.exports.selectPetOfUser = (data, callback) => {

    SQLSTATMENT =
        `
    SELECT * FROM PetsOwned
    WHERE id = ?;
    `

    const VALUES = [data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.checkPetOwnedByUser = (data, callback) => {

    SQLSTATMENT =
        `
    SELECT * FROM PetsOwned
    WHERE user_id = ? AND id = ?;
    `

    const VALUES = [data.user_id, data.pet_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updatePetEquiped = (data, callback) => {

    SQLSTATMENT =
        `
    UPDATE User 
    SET pet_equiped = ?
    WHERE user_id = ?;
    `
    const VALUES = [data.id, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updatePetOwnedById = (data, callback) => {

    SQLSTATMENT =
        `
    UPDATE PetsOwned 
    SET name = ?, modifier = ?
    WHERE id = ?;
    `
    const VALUES = [data.name, data.modifier, data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

//////////////////////////////////////////////////////
// SELECT USER BY USERNAME
//////////////////////////////////////////////////////
module.exports.selectByName = (data, callback) => {
    const SQLSTATMENT = `
    SELECT * FROM User
    WHERE username = ?;
    `;
    const VALUES = [data.username];

    pool.query(SQLSTATMENT, VALUES, callback);
}

//////////////////////////////////////////////////////
// SELECT USER BY USERNAME OR EMAIL
//////////////////////////////////////////////////////x
module.exports.selectByNameOrEmail = (data, callback) => {
    const SQLSTATMENT = `
    SELECT * FROM User
    WHERE username = ? OR email = ?;
    `;
    const VALUES = [data.username, data.email];

    pool.query(SQLSTATMENT, VALUES, callback);
}