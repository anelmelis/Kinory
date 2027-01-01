// Q03 — Operation 2.
// Which Comedy or Adventure movies released since 2000 exclude Horror and Crime and do not last 120 minutes?
db = db.getSiblingDB("kinory");

const movies = db.titles.find(
  {
    $or: [
      { genres: "Comedy" },
      { genres: "Adventure" }
    ],
    $nor: [
      { genres: "Horror" },
      { genres: "Crime" }
    ],
    releaseYear: {
      $not: { $lt: 2000 }
    },
    duration: {
      $ne: 120
    }
  },
  {
    _id: 0,
    title: 1,
    genres: 1,
    releaseYear: 1,
    duration: 1
  }
).sort({ title: 1 }).limit(5);

printjson(movies.toArray());

