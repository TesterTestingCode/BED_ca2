const model = require("../models/shopModels");

module.exports.readAllPets = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllPets", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectAll(callback);
};

module.exports.readPetsCreated = (req, res, next) => {
  const data = {
    id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error showPetById:", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };
  model.selectPetsCreated(data, callback);
};

module.exports.createNewPet = (req, res, next) => {
  if (
    req.body?.name == undefined ||
    req.body?.modifier == undefined ||
    req.body?.price == undefined
  ) {
    res.status(400).json({
      message: `Missing required datan`,
    });
    return;
  }

  const data = {
    name: req.body?.name,
    price: req.body?.price,
    modifier: req.body?.modifier,
    creator_id: res.locals.userId
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewPet:", error);
      res.status(500).json(error);
    } else {
      res.locals.method = "post";
      res.locals.pet_id = results.insertId;
      next();
    }
  };
  model.insertSingle(data, callback);
};

module.exports.readPetById = (req, res, next) => {

  data = {
    id: parseInt(req.params.pet_id),
  };

  if (res.locals.pet_id != null) {
    data = {
      id: parseInt(res.locals.pet_id),
    };
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readPetById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({
          message: "Pet not found",
        });
        return
      } else {
        res.locals.creator_id = results[0].creator_id
        res.locals.name = results[0].name;
        res.locals.modifier = results[0].modifier;
        res.locals.price = results[0].price;
        next();
      }
    }
  };

  model.selectById(data, callback);
};

module.exports.checkOwnership = (req, res, next) => {

  const data = {
    user_id: res.locals.userId,
    id: parseInt(req.params.pet_id),
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readPetById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        next()
      } else {
        res.status(409).json({
          message: "Already Owned",
        });
        return
      }
    }
  };

  model.ownershipChecker(data, callback);
};

module.exports.showPetById = (req, res, next) => {

  data = {
    id: parseInt(req.params.pet_id),
  };

  if (res.locals.pet_id != null) {
    data = {
      id: parseInt(res.locals.pet_id),
    };
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readPetById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({
          message: "Pet not found",
        });
        return
      } if (res.locals.pet_id != null) {
        res.status(201).json(results[0])
      } else res.status(200).json(results[0])
    }
  };

  model.selectById(data, callback);
};

module.exports.updatePetById = (req, res, next) => {
  if (
    req.body?.name == undefined ||
    req.body?.modifier == undefined ||
    req.body?.price == undefined
  ) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }

  data = {
    id: req.params.pet_id,
    name: req.body?.name,
    price: req.body?.price,
    modifier: req.body?.modifier,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updatePetById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "Pet not found",
        });
      } else {
        next();
      }
    }
  };
  model.updateById(data, callback);
};

module.exports.deletePetById = (req, res, next) => {

  const data = {
    id: req.params.pet_id,
    creator_id: res.locals.userId
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error deletePetById:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "Pet not found or not created by user",
        });
      } else {
        res.status(204).json();
      }
    }
  };

  model.deleteById(data, callback);
};

module.exports.updateUserCurrency = (req, res, next) => {
  const data = {
    id: res.locals.userId,
    price: res.locals.price,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserCurrency:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else {
        next();
      }
    }
  };
  model.userPays(data, callback);
};

module.exports.updateCreator = (req, res, next) => {
  const data = {
    id: res.locals.creator_id,
    price: res.locals.price,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserCurrency:", error);
      res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "User not found",
        });
      } else {
        next();
      }
    }
  };
  model.userEarns(data, callback);
};

module.exports.createNewOwnerRecord = (req, res, next) => {
  const data = {
    name: res.locals.name,
    user_id: res.locals.userId,
    modifier: res.locals.modifier,
    pet_id: req.params.pet_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewPet:", error);
      res.status(500).json(error);
      return;
    } else {
      res.locals.method = "post";
      res.locals.pet_id = results.insertId;
      next();
    }
  };
  model.insertOwnerRecord(data, callback);
};
