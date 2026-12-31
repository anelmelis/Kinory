db = db.getSiblingDB("kinory");

const fs = require("fs");

const watchHistory = EJSON.parse(
  fs.readFileSync("data/watch_history.json", "utf8"),
  { relaxed: false }
);

const ratings = EJSON.parse(
  fs.readFileSync("data/ratings.json", "utf8"),
  { relaxed: false }
);


db.watch_history.insertMany(watchHistory);

print("Watch history imported:", watchHistory.length);


db.ratings.insertMany(ratings);

print("Ratings imported:", ratings.length);

print("Data import completed successfully");

