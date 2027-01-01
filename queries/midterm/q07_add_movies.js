// Q07 — Operation 11.
// How can an administrator add multiple movies at once?
db = db.getSiblingDB("kinory");

const result = db.titles.insertMany([
  {
    title: "Northern Lights",
    genres: ["Drama", "Romance"],
    releaseYear: NumberInt(2025),
    duration: NumberInt(115),
    description: "Two strangers meet during a winter journey.",
    ratingStats: {
      avg: Double(0),
      count: NumberInt(0)
    },
    recentRatings: []
  },
  {
    title: "Beyond Tomorrow",
    genres: ["Science Fiction", "Adventure"],
    releaseYear: NumberInt(2026),
    duration: NumberInt(130),
    description: "A scientist discovers a way to travel through time.",
    ratingStats: {
      avg: Double(0),
      count: NumberInt(0)
    },
    recentRatings: []
  }
]);

printjson(result);

