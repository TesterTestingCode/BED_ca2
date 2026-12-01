const model = require("../models/userModels");

module.exports.readAllUser = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllUser", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectAll(callback);
};

module.exports.deleteUserById = (req, res, next) => {
  if (res.locals?.userId == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }

  const data = {
    id: res.locals.userId
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error deleteUserById:", error);
      res.status(500).json(error);
      return
    } else {
      if (results.affectedRows == 0) {
        res.status(404).json({
          message: "User not found"
        });
      }
      else res.status(204).send();
    }
  }

  model.deleteById(data, callback);
}

module.exports.usernameConflict = (req, res, next) => {
  if (req.body?.username == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }

  const data = {
    username: req.body?.username,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error usernameConflict:", error);
      res.status(500).json(error);
    } else {
      if (results.length > 0 && results[0]?.user_id != res.locals.userId) {
        res.status(409).json({ message: "Username already in use by another user" });
      } else {
        next();
      }
    }
  };

  model.checkName(data, callback);
};

module.exports.createNewUser = (req, res, next) => {
  if (req.body?.username == undefined) {
    res.status(400).json({
      message: `Missing required data`,
    });
    return;
  }

  const data = {
    username: req.body?.username,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewUser:", error);
      res.status(500).json(error);
    } else {
      res.locals.user_id = results.insertId;
      next();
    }
  };
  model.insertSingle(data, callback);
};

module.exports.readUserByIdOgRows = (req, res, next) => {
  if (res.locals?.userId == undefined) {
    res.status(400).json({
      message: `Missing required data`,
    });
    return;
  }

  const data = {
    user_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readUserById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({
          message: "User not found",
        });
      } else if (res.locals.user_id == null) {
        return res.status(200).json(results[0]);
      } else {
        return res.status(201).json(results[0]);
      }
    }
  };
  model.selectByIdOgRows(data, callback);
};

module.exports.showUserById = (req, res, next) => {
  const data = {
    user_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readUserById:", error);
      return res.status(500).json(error);
    } else if (results.length == 0) {
      return res.status(404).json({
        message: "User not found",
      });
    } else return res.status(200).json(results[0]);
  }
  model.selectById(data, callback);
};

module.exports.checkEnoughMoney = (req, res, next) => {
  const data = {
    user_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readUserById:", error);
      return res.status(500).json(error);
    } else if (res.locals.price > results[0].currency) {
      return res.status(406).json({
        message: "Not enough money",
      });
    } else {
      next();
    }
  };
  model.selectById(data, callback);
};

module.exports.updateUserById = (req, res, next) => {
  if (req.body?.username == undefined || req.body?.points == undefined || res.locals?.userId == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  const data = {
    user_id: res.locals.userId,
    username: req.body?.username,
    points: req.body?.points,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserById:", error);
      return res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        return res.status(404).json({
          message: "User not found",
        });
      } else next();
    }
  };
  model.updateById(data, callback);
};

module.exports.addPointsToUser = (req, res, next) => {
  const data = {
    points: res.locals.points,
    currency: res.locals.points / 5,
    user_id: res.locals?.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error addPointsToUser:", error);
      return res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        return res.status(404).json({
          message: "User not found",
        });
      } else {
        next();
      }
    }
  };

  model.updatePoints(data, callback);
};

module.exports.checkPetById = (req, res, next) => {
  if (res.locals?.userId == undefined || req.params?.pet_id == null) {
    return res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  const data = {
    user_id: res.locals.userId,
    pet_id: req.params.pet_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error checkPetById:", error);
      return res.status(500).json(error);
    } else if (results.length == 0) {
      return res.status(400).json({
        message: "Pet not owned by user or user not found",
      });
    } else {
      res.locals.pet_id = results[0].id;
      next();
    }
  };
  model.checkPetOwnedByUser(data, callback);
};

module.exports.readAllPetsOwned = (req, res, next) => {
  if (res.locals?.userId == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  const data = {
    user_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllPetsOwned", error);
      return res.status(500).json(error);
    } else return res.status(200).json(results);
  };

  model.selectPetsByUser(data, callback);
};

module.exports.readPetEquipedByUser = (req, res, next) => {
  if (res.locals?.userId == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return;
  }
  const data = {
    user_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getPetEquipedUser:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({
          message: "User not found",
        });
      } else {
        res.locals.pet_id = results[0].pet_equiped;
        next();
      }
    }
  };
  model.selectById(data, callback);
};


module.exports.readPetById = (req, res, next) => {
  const data = {
    id: res.locals.pet_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readPetById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        next();
      } else {
        mod = results[0].modifier
        pts = res.locals.points
        res.locals.points *= mod
        res.locals.modifier = Math.ceil(mod * (1 + pts / 1000) * 100) / 100;
        res.locals.name = results[0].name
        res.locals.routes = 'challenge'
        next();
      }
    }
  };
  model.selectPetOfUser(data, callback);
};

module.exports.showPetById = (req, res, next) => {
  const data = {
    id: res.locals.pet_id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error showPetById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({
          message: "Pet not found",
        });
      } else if (res.locals.points == undefined) {
        res.status(201).json(results[0])
      } else res.status(200).json(results[0])
    }
  };
  model.selectPetOfUser(data, callback);
};

module.exports.updateUserPet = (req, res, next) => {
  const data = {
    id: res.locals.pet_id || req.params.pet_id,
    user_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateUserPet:", error);
      return res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        return res.status(404).json({
          message: "User not found",
        });
      } else next();
    }
  };

  model.updatePetEquiped(data, callback);
};

module.exports.updatePet = (req, res, next) => {
  const data = {
    id: res.locals.pet_id || req.params.pet_id,
    name: res.locals.name || req.body.name,
    modifier: res.locals.modifier || req.body.modifier,
  };

  if (data.id == undefined || data.name == undefined || data.modifier == undefined) {
    if (req.body.details != null) {
      next()
    } else
      return res.status(400).json({
        message: "Pet not found",
      });
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updatePet:", error);
      return res.status(500).json(error);
    } else next();
  };

  model.updatePetOwnedById(data, callback);
};

module.exports.showRecord = (req, res, next) => {
  const data = {
    id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readPetById:", error);
      return res.status(500).json(error);
    } else {
      return res.status(200).json(results)
    }
  };
  model.getChallengeCompletion(data, callback);
};

module.exports.editRecord = (req, res, next) => {
  const data = {
    id: req.params.id,
    details: req.body.details
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readPetById:", error);
      return res.status(500).json(error)
    } else {
      return res.status(204).json()
    }
  };
  model.updateChallengeCompletion(data, callback);
};

//////////////////////////////////////////////////////
// CONTROLLER FOR LOGIN
//////////////////////////////////////////////////////
module.exports.login = (req, res, next) => {
  if (req.body.username == undefined || req.body.password == undefined) {
    return res.status(400).send("Error: username is undefined");
  }

  const data = {
    username: req.body.username
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readUserById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({
          message: "User not found"
        });
      }
      else {
        res.locals.userId = results[0].user_id
        res.locals.hash = results[0].password
        next()
      };
    }
  }

  model.selectByName(data, callback);
}

//////////////////////////////////////////////////////
// CONTROLLER FOR REGISTER
//////////////////////////////////////////////////////
module.exports.register = (req, res, next) => {
  if (req.body.username == undefined || req.body.email == undefined || req.body.password == undefined) {
    return res.status(400).send("Error: username is undefined");
  }

  const data = {
    username: req.body.username,
    email: req.body.email,
    password: res.locals.hash
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewUser:", error);
      return res.status(500).json(error);
    } else {
      res.locals.userId = results.insertId;
      res.locals.message = `User ${data.username} created successfully.`
      next();
    }
  }

  model.insertSingle(data, callback);
}

//////////////////////////////////////////////////////
// MIDDLEWARE FOR CHECK IF USERNAME OR EMAIL EXISTS
//////////////////////////////////////////////////////
module.exports.checkUsernameOrEmailExist = (req, res, next) => {
  if (req.body.username == undefined || req.body.email == undefined) {
    return res.status(400).send("Error:  missing data");
  }

  const data = {
    username: req.body.username,
    email: req.body.email
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error checkUsernameOrEmailExist:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        next()
      } else return res.status(409).json({ message: 'Username or email already exists' });
    }
  };

  model.selectByNameOrEmail(data, callback);
};