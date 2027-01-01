// Q02 — Operation 2.
// Which Drama or Action movies released after 2010 have a duration of at most 150 minutes?
db = db.getSiblingDB("kinory");

const movies = db.titles.find(
  {
    $and: [
      { genres: { $in: ["Drama", "Action"] } },
      { releaseYear: { $gt: 2010 } },
      { duration: { $lte: 150 } }
    ]
  },
  {
    _id: 0,
    title: 1,
    genres: 1,
    releaseYear: 1,
    duration: 1
  }
).sort({ releaseYear: -1 }).limit(5);

printjson(movies.toArray());

