// Q05 — Operation 6.
// What are the user's three most recent viewing sessions with movie release years and durations?
db = db.getSiblingDB("kinory");

const history = db.watch_history.aggregate([
  {
    $match: {
      userId: ObjectId("000000000000000000000001")
    }
  },
  {
    $sort: { watchedAt: -1 }
  },
  {
    $limit: 3
  },
  {
    $lookup: {
      from: "titles",
      localField: "titleId",
      foreignField: "_id",
      as: "movie"
    }
  },
  {
    $unwind: "$movie"
  },
  {
    $project: {
      _id: 0,
      titleName: 1,
      watchedAt: 1,
      progress: 1,
      completed: 1,
      releaseYear: "$movie.releaseYear",
      duration: "$movie.duration"
    }
  }
]).toArray();

printjson(history);

