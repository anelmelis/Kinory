// Q08 — Operation 4.
// How can viewing progress be increased by one minute while updating the viewing time?
db = db.getSiblingDB("kinory");

const history = db.watch_history.findOne({
  userId: ObjectId("000000000000000000000001"),
  titleName: "Silent Kingdom",
  completed: false,
  progress: NumberInt(4290)
});

if (!history) {
  throw new Error("Viewing session not found");
}

print("Before:", history.progress);

const result = db.watch_history.updateOne(
  { _id: history._id },
  {
    $inc: { progress: NumberInt(60) },
    $set: { watchedAt: new Date() }
  }
);

printjson(result);

printjson(
  db.watch_history.findOne(
    { _id: history._id },
    {
      _id: 0,
      titleName: 1,
      progress: 1,
      watchedAt: 1
    }
  )
);

