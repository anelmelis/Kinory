require("dotenv").config();

const { MongoClient } = require("mongodb");

async function main() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing");
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();

    console.log("Connected to MongoDB");

    const db = client.db("kinory");









    const movie = await db.collection("titles").findOne(
      { title: "Silent Horizon" },
      {
        projection: {
          _id: 0,
          title: 1,
          genres: 1,
          releaseYear: 1,
          duration: 1,
          description: 1,
          ratingStats: 1,
          recentRatings: 1
        }
      }
    );

    console.log("\nREAD - Movie details");
    console.dir(movie, { depth: null });

    









    const users = db.collection("users");

    const newUser = {
      name: "Alice Bennett",
      email: "alice.bennett@example.com",
      role: "user",
      createdAt: new Date()
    };

    const existingUser = await users.findOne({
      email: newUser.email
    });

    console.log("\nWRITE - User registration");

    if (existingUser) {
      console.log("User already exists");
    } else {
      const result = await users.insertOne(newUser);

      console.log("User registered successfully");
      console.log("Inserted ID:", result.insertedId);
    }

  } finally {
    await client.close();

    console.log("\nConnection closed");
  }
}

main().catch(error => {
  console.error("Error:", error.message);
  process.exitCode = 1;
});

