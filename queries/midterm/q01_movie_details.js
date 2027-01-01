// Q01 — Operation 1.
// What are the movie details and recent ratings of Silent Horizon?
db = db.getSiblingDB("kinory");

const movie = db.titles.findOne(
  { title: "Silent Horizon" },
  {
    _id: 0,
    title: 1,
    genres: 1,
    releaseYear: 1,
    duration: 1,
    description: 1,
    ratingStats: 1,
    recentRatings: 1
  }
);

printjson(movie);

