db = db.getSiblingDB("kinory");

function checkReferences(collection, field, target) {
  const result = db.getCollection(collection).aggregate([
    {
      $lookup: {
        from: target,
        localField: field,
        foreignField: "_id",
        as: "matched"
      }
    },
    {
      $match: {
        matched: { $size: 0 }
      }
    },
    {
      $count: "invalidReferences"
    }
  ]).toArray();

  const count = result.length > 0
    ? result[0].invalidReferences
    : 0;

  print(collection + "." + field + " -> " + target + ": " + count);

  return count;
}

let errors = 0;

errors += checkReferences("watch_history", "userId", "users");
errors += checkReferences("watch_history", "titleId", "titles");
errors += checkReferences("ratings", "userId", "users");
errors += checkReferences("ratings", "titleId", "titles");



const invalidRatings = db.titles.aggregate([
  {
    $unwind: "$recentRatings"
  },
  {
    $lookup: {
      from: "ratings",
      localField: "recentRatings.ratingId",
      foreignField: "_id",
      as: "matched"
    }
  },
  {
    $match: {
      matched: { $size: 0 }
    }
  },
  {
    $count: "invalidReferences"
  }
]).toArray();

const invalidCount = invalidRatings.length > 0
  ? invalidRatings[0].invalidReferences
  : 0;

errors += invalidCount;

print("titles.recentRatings -> ratings: " + invalidCount);
print("Total invalid references: " + errors);

if (errors === 0) {
  print("All references are valid");
} else {
  throw new Error("Invalid references found");
}

