// Q09 — Operation 11.
// How can a movie be renamed while keeping all copies in watch history consistent?
db = db.getSiblingDB("kinory");

const movie = db.titles.findOne({
  title: "Silent Kingdom"
});

if (!movie) {
  throw new Error("Movie not found");
}

const newTitle = "Kingdom of Silence";

const movieUpdate = db.titles.updateOne(
  { _id: movie._id },
  { $set: { title: newTitle } }
);

const historyUpdate = db.watch_history.updateMany(
  { titleId: movie._id },
  { $set: { titleName: newTitle } }
);

print("Updated movies:", movieUpdate.modifiedCount);
print("Updated history records:", historyUpdate.modifiedCount);

print("Inconsistent copies:");

print(
  db.watch_history.countDocuments({
    titleId: movie._id,
    titleName: { $ne: newTitle }
  })
);

