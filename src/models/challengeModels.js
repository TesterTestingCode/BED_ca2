const pool = require('../services/db');

module.exports.selectAll = (callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM WellnessChallenge
    ORDER BY RAND();
    `

    pool.query(SQLSTATMENT, callback);
}

module.exports.selectCreatedAll = (data, callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM WellnessChallenge
    Where creator_id = ?
    ORDER BY RAND();
    `

    VALUES = [data.creator_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.insertSingle = (data,callback) => {
    
    SQLSTATMENT = 
    `
    INSERT INTO WellnessChallenge (points, description, creator_id)
    VALUES(?, ?, ?)
    `
    const VALUES = [data.points, data.description, data.user_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectById = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM WellnessChallenge
    WHERE challenge_id = ?;
    `
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updateById = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE WellnessChallenge
    SET points = ?, description = ?, creator_id = ?
    WHERE challenge_id = ?;
    `
    const VALUES = [data.points, data.description, data.creator_id, data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.deleteById = (data,callback) => {
    
    const SQLSTATMENT = `
    DELETE FROM WellnessChallenge 
    WHERE challenge_id = ? AND creator_id = ?;
    `;
    const VALUES = [data.challenge_id, data.creator_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.deleteCompletionById = (data,callback) => {
    const SQLSTATMENT = `
    DELETE FROM UserCompletion
    WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.insertRecord = (data,callback) => {

    const SQLSTATMENT = `
    INSERT INTO UserCompletion (challenge_id, user_id, details)
    VALUES (?,?,?)
    `;
    const VALUES = [data.challenge_id, data.user_id, data.details];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectRecords = (data,callback) => {
    const SQLSTATMENT = `
    SELECT user_id, details FROM UserCompletion
    WHERE challenge_id = ?
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectRecordById = (data,callback) => {
    const SQLSTATMENT = `
    SELECT * FROM UserCompletion
    WHERE completion_id = ?
    `;
    const VALUES = [data.record_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectRecordByChallenge = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM UserCompletion
    WHERE challenge_id = ?;
    `
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}