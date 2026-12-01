const model = require("../models/challengeModels");

module.exports.readAllChallenges = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllChallenges:", error);
      res.status(500).json(error);
      return
    } else res.status(200).json(results);
  };
  model.selectAll(callback);
};

module.exports.readAllCreatedChallenges = (req, res, next) => {
  const data = {
    creator_id: res.locals.userId
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readAllChallenges:", error);
      return res.status(500).json(error);
    } else res.status(200).json(results);
  };
  model.selectCreatedAll(data, callback);
};

module.exports.createNewChallenge = (req, res, next) => {
  if (
    res.locals?.userId == null ||
    req.body?.description == null ||
    req.body?.points == null
  ) {
    return res.status(400).json({
      message: `Missing required data`,
    });
  }

  const data = {
    description: req.body?.description,
    points: req.body?.points,
    user_id: res.locals?.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewChallenge:", error);
      return res.status(500).json(error);
    } else {
      res.locals.insertId = results.insertId;
      return next();
    }
  };
  model.insertSingle(data, callback);
};

module.exports.readChallengeById = (req, res, next) => {
  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getChallengeById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({ message: "challenge not found" });
      } else {
        res.locals.points = results[0].points;
        return next();
      }
    }
  };

  model.selectById(data, callback);
};

module.exports.showChallengeById = (req, res, next) => {
  let data = { // Added 'let'
    challenge_id: req.params.id,
  };

  if (res.locals.insertId != null) {
    data = {
      challenge_id: res.locals.insertId,
    };
  }

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getChallengeById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({ message: "challenge not found" });
      } else {
        if (res.locals.insertId != null) {
          return res.status(201).json(results[0]);
        }
        return res.status(200).json(results[0]);
      }
    }
  };
  model.selectById(data, callback);
};

module.exports.checkChallengeById = (req, res, next) => {
  if (
    req.body?.description == null ||
    req.body?.points == null
  ) {
    return res.status(400).json({
      message: `Missing required data`,
    });
  }

  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error checkChallengeById:", error);
      return res.status(500).json(error);
    } else {
      if (results.length == 0) {
        return res.status(404).json({ message: "challenge not found" });
      } else if (res.locals?.userId == results[0].creator_id) {
        return next();
      } else {
        return res.status(403).json({ message: "User not creator of challenge" });
      }
    }
  };
  model.selectById(data, callback);
};

module.exports.updateChallengeById = (req, res, next) => {
  if (req.body.points > 100) {
    req.body.points = 100
  }

  const data = {
    description: req.body?.description,
    points: req.body?.points,
    creator_id: res.locals?.userId,
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error updateChallengeById:", error);
      return res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        return res.status(404).json({
          message: "Challenge not found",
        });
      } else {
        return next();
      }
    }
  };
  model.updateById(data, callback);
};

module.exports.deleteChallengeById = (req, res, next) => {
  if (req.params?.id == null) {
    return res.status(400).json({
      message: `Missing required data`,
    });
  }

  const data = {
    challenge_id: req.params.id,
    creator_id: res.locals.userId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error deleteChallengeById:", error);
      return res.status(500).json(error);
    } else {
      if (results.affectedRows == 0) {
        return res.status(404).json({
          message: "Challenge not found or User is not creator",
        });
      } else {
        next();
      }
    }
  };

  model.deleteById(data, callback);
};

module.exports.removeCompletionById = (req, res, next) => {
  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error removeCompletionById:", error);
      return res.status(500).json(error);
    } else {
      res.status(204).json();
    }
  };

  model.deleteCompletionById(data, callback);
};

module.exports.createNewRecord = (req, res, next) => {
  if (
    req.body?.details == undefined ||
    req.params?.id == undefined
  ) {
    res.status(400).json({
      message: "Missing required data",
    });
    return
  }
  const data = {
    user_id: res.locals?.userId,
    details: req.body.details,
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error createNewRecord:", error);
      res.status(500).json(error);
      return
    } else {
      res.locals.insertId = results.insertId;
      next();
    }
  };

  model.insertRecord(data, callback);
};

module.exports.readRecordById = (req, res, next) => {
  const data = {
    record_id: res.locals.insertId,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error getRecordById:", error);
      res.status(500).json(error);
    } else {
      if (results.length == 0) {
        res.status(404).json({ message: "challenge not found" });
      } else {
        res.status(201).json(results[0]);
      }
    }
  };
  model.selectRecordById(data, callback);
};

module.exports.readRecordByChallenge = (req, res, next) => {
  if (req.params?.id == undefined) {
    res.status(400).json({
      message: "Missing required data",
    });
    return
  }

  const data = {
    challenge_id: req.params.id,
  };

  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error readRecordByChallenge:", error);
      res.status(500).json(error);
      return
    } else {
      if (results.length == 0) {
        res.status(404).json({ message: "challenge not found" });
        return
      } else {
        return res.status(200).json(results);
      }
    }
  };

  model.selectRecordByChallenge(data, callback);
};