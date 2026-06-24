const mongoose = require("mongoose");

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: "Database is not connected. Start MongoDB or set MONGO_URI to a reachable MongoDB connection string."
    });
  }

  return next();
}

module.exports = requireDatabase;
