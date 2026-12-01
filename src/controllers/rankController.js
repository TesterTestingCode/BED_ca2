const model = require("../models/rankModels.js");

module.exports.rankUsersByPoints = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error rankUsersByPoints", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectUsersByPoints(callback);
};

module.exports.rankUsersByWealth = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error rankUsersByWealth", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectUsersByWealth(callback);
};

module.exports.rankUsersByNumOfPets = (req, res, next) => {
  const callback = (error, results, fields) => {
    if (error) {
      console.error("Error rankUsersByNumOfPets", error);
      res.status(500).json(error);
    } else res.status(200).json(results);
  };

  model.selectUsersByNumOfPets(callback);
};