const fs = require("fs");
const path = require("path");

let seed = 2527;

function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

function randomInt(min, max) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomItem(array) {
  return array[randomInt(0, array.length - 1)];
}

function createId(number) {
  return {
    $oid: number.toString(16).padStart(24, "0")
  };
}

function createDate(date) {
  return {
    $date: date.toISOString()
  };
}

function randomDate(start, end) {
  return new Date(
    start.getTime() +
    Math.floor(random() * (end.getTime() - start.getTime()))
  );
}

function int32(value) {
  return {
    $numberInt: String(value)
  };
}

function double(value) {
  return {
    $numberDouble: String(value)
  };
}

const users = [];
const titles = [];
const watchHistory = [];
const ratings = [];

const endDate = new Date("2026-12-31T00:00:00Z");


// Generate users

const firstNames = [
  "Anel", "Albina", "Aziza", "Amina", "Dana",
  "Alina", "Arman", "Timur", "Dias", "Adil",
  "Alex", "Emma", "Daniel", "Sofia", "David",
  "Mira", "Nora", "Ethan", "Olivia", "Adam"
];

const lastNames = [
  "Morgan", "Smith", "Wilson", "Brown", "Anderson",
  "Taylor", "Walker", "Martin", "Lee", "Parker",
  "Johnson", "Davis", "Clark", "King", "Miller"
];

for (let i = 1; i <= 120; i++) {
  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);

  const registeredAt = randomDate(
    new Date("2026-01-01T00:00:00Z"),
    new Date("2026-06-01T00:00:00Z")
  );

  const user = {
    _id: createId(i),
    name: firstName + " " + lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
    role: i <= 3 ? "admin" : "user",
    createdAt: createDate(registeredAt)
  };

  if (random() < 0.7) {
    const start = randomDate(registeredAt, endDate);

    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 30);

    let status = end > endDate ? "active" : "expired";

    if (random() < 0.15) {
      status = "cancelled";
    }

    user.subscription = {
      subscriptionId: createId(1000 + i),
      plan: randomItem(["basic", "premium"]),
      status: status,
      startDate: createDate(start),
      endDate: createDate(end)
    };
  }

  users.push(user);
}


//Generate titles

const adjectives = [
  "Silent", "Hidden", "Lost", "Dark", "Golden",
  "Broken", "Last", "Secret", "Endless", "Fallen",
  "Distant", "Frozen", "Midnight", "Crimson", "Lonely",
  "Forgotten", "Black", "Eternal", "Burning", "Silver"
];

const nouns = [
  "Horizon", "City", "Dream", "Journey", "Ocean",
  "Memory", "Shadow", "Island", "Kingdom", "Forest"
];

const genres = [
  "Action", "Drama", "Comedy", "Horror", "Romance",
  "Adventure", "Thriller", "Fantasy", "Mystery",
  "Animation", "Science Fiction", "Crime"
];

const descriptions = [
  "A young traveler discovers a secret that changes everything.",
  "Two strangers meet during an unexpected journey.",
  "A detective investigates a mysterious disappearance.",
  "A family faces difficult choices during a crisis.",
  "A group of friends discovers a forgotten place.",
  "An ordinary person becomes part of an extraordinary adventure.",
  "A scientist makes a discovery with unexpected consequences.",
  "Two rivals must work together to survive."
];

for (let i = 0; i < 200; i++) {
  const movieGenres = [];
  const genreCount = randomInt(1, 3);

  while (movieGenres.length < genreCount) {
    const genre = randomItem(genres);

    if (!movieGenres.includes(genre)) {
      movieGenres.push(genre);
    }
  }

  const title = {
    _id: createId(2000 + i),
    title: adjectives[Math.floor(i / 10)] + " " + nouns[i % 10],
    genres: movieGenres,
    releaseYear: int32(randomInt(1990, 2025)),
    duration: int32(randomInt(75, 180)),
    description: randomItem(descriptions),

    ratingStats: {
      avg: double(0),
      count: int32(0)
    },

    recentRatings: []
  };

  titles.push(title);
}


//Generate watch history

function getPopularMovie() {
  const index = Math.floor(
    Math.pow(random(), 2) * titles.length
  );

  return titles[index];
}

for (let i = 1; i <= 1500; i++) {
  const user = randomItem(users);
  const movie = getPopularMovie();

  const durationSeconds =
    Number(movie.duration.$numberInt) * 60;

  const completed = random() < 0.6;

  const watchedAt = randomDate(
    new Date(user.createdAt.$date),
    endDate
  );

  const history = {
    _id: createId(3000 + i),
    userId: user._id,
    titleId: movie._id,
    titleName: movie.title,

    progress: int32(
      completed
        ? durationSeconds
        : randomInt(1, durationSeconds - 1)
    ),

    watchedAt: createDate(watchedAt),
    completed: completed
  };

  watchHistory.push(history);
}



//  Generate ratings

const ratedMovies = new Set();

const scores = [
  1, 2, 3, 4, 5, 5, 6, 6, 7, 7,
  7, 8, 8, 8, 9, 9, 10
];

while (ratings.length < 450) {
  const history = randomItem(watchHistory);

  const key = history.userId.$oid + "-" + history.titleId.$oid;

  if (ratedMovies.has(key)) {
    continue;
  }

  ratedMovies.add(key);

  const rating = {
    _id: createId(5000 + ratings.length),
    userId: history.userId,
    titleId: history.titleId,
    score: int32(randomItem(scores)),

    createdAt: createDate(
      randomDate(
        new Date(history.watchedAt.$date),
        endDate
      )
    )
  };

  ratings.push(rating);
}


//Calculate rating statistics and recent ratings

for (const movie of titles) {
  const movieRatings = ratings.filter(
    rating => rating.titleId.$oid === movie._id.$oid
  );

  const count = movieRatings.length;

  const total = movieRatings.reduce(
    (sum, rating) => sum + Number(rating.score.$numberInt),
    0
  );

  const average = count > 0
    ? Number((total / count).toFixed(2))
    : 0;

  movie.ratingStats = {
    avg: double(average),
    count: int32(count)
  };

  movie.recentRatings = movieRatings
    .sort((a, b) =>
      b.createdAt.$date.localeCompare(a.createdAt.$date) ||
      b._id.$oid.localeCompare(a._id.$oid)
    )
    .slice(0, 5)
    .map(rating => ({
      ratingId: rating._id,
      score: rating.score,
      createdAt: rating.createdAt
    }));
}


//Save generated data

function saveData(filename, data) {
  fs.writeFileSync(
    path.join(__dirname, filename),
    JSON.stringify(data, null, 2),
    "utf8"
  );
}

saveData("users.json", users);
saveData("titles.json", titles);
saveData("watch_history.json", watchHistory);
saveData("ratings.json", ratings);

console.log("Kinory data generated successfully");
console.log("Users:", users.length);
console.log("Titles:", titles.length);
console.log("Watch history:", watchHistory.length);
console.log("Ratings:", ratings.length);

console.log(
  "Total documents:",
  users.length +
  titles.length +
  watchHistory.length +
  ratings.length
);


