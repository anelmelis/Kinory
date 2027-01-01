// Q10 — Operation 12.
// How can a rating be deleted while updating rating statistics and the five most recent ratings?
db = db.getSiblingDB("kinory");

const movie = db.titles.findOne({
  title: "Silent Horizon"
});

if (!movie) {
  throw new Error("Movie not found");
}

print("Before:");
printjson(movie.ratingStats);

const result = db.ratings.deleteOne({
  _id: ObjectId("000000000000000000001459"),
  titleId: movie._id
});

if (result.deletedCount !== 1) {
  throw new Error("Rating not found");
}

const ratings = db.ratings.find({
  titleId: movie._id
}).sort({
  createdAt: -1,
  _id: -1
}).toArray();

const count = ratings.length;

const total = ratings.reduce(
  (sum, rating) => sum + Number(rating.score),
  0
);

const average = count > 0
  ? Number((total / count).toFixed(2))
  : 0;

const recentRatings = ratings.slice(0, 5).map(rating => ({
  ratingId: rating._id,
  score: NumberInt(rating.score),
  createdAt: rating.createdAt
}));

db.titles.updateOne(
  { _id: movie._id },
  {
    $set: {
      "ratingStats.avg": Double(average),
      "ratingStats.count": NumberInt(count),
      recentRatings: recentRatings
    }
  }
);

print("Deleted ratings:", result.deletedCount);

print("After:");

printjson(
  db.titles.findOne(
    { _id: movie._id },
    { _id: 0, ratingStats: 1 }
  )
);


