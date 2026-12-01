const pool = require('../services/db');

module.exports.selectAll = (callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM Pets
    ORDER BY RAND()
    `

    pool.query(SQLSTATMENT, callback);

}

module.exports.selectPetsCreated = (data, callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM Pets
    WHERE creator_id = ?;
    `

    const VALUES = [data.id]

    pool.query(SQLSTATMENT, VALUES, callback);

}

module.exports.insertSingle = (data,callback) => {
    
    SQLSTATMENT = 
    `
    INSERT INTO Pets (name, price, modifier, creator_id)
    VALUES (?,?,?,?);
    `
    const VALUES = [data.name,data.price,data.modifier,data.creator_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.selectById = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT * FROM Pets
    WHERE id = ?;
    `
    const VALUES = [data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.ownershipChecker = (data,callback) => {

    SQLSTATMENT = 
    `
    SELECT PetsOwned.id, PetsOwned.name, Pets.name FROM PetsOwned
    INNER JOIN Pets on PetsOwned.pet_id = Pets.id 
    WHERE Pets.id = ? AND PetsOwned.user_id = ?;
    `
    const VALUES = [data.id, data.user_id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.updateById = (data,callback) => {

    SQLSTATMENT = 
    `
    UPDATE Pets
    SET name = ?, price = ?, modifier = ?
    WHERE id = ?;
    `
    const VALUES = [data.name, data.price, data.modifier, data.id]

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.deleteById = (data,callback) => {
    
    const SQLSTATMENT = 
    `
    DELETE FROM Pets 
    WHERE id = ? AND creator_id = ?;
    `;
    const VALUES = [data.id, data.creator_id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.insertOwnerRecord = (data,callback) => {

    const SQLSTATMENT = 
    `
    INSERT INTO PetsOwned (name, pet_id, user_id, modifier)
    VALUES (?,?,?,?);
    `

    const VALUES = [data.name,data.pet_id,data.user_id,data.modifier];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.userPays = (data,callback) => {

    const SQLSTATMENT = 
    `
    UPDATE User 
    SET currency = currency - ?
    WHERE user_id = ?;
    `

    const VALUES = [data.price,data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}

module.exports.userEarns = (data,callback) => {

    const SQLSTATMENT = 
    `
    UPDATE User 
    SET currency = currency + ?
    WHERE user_id = ?;
    `

    const VALUES = [data.price,data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}