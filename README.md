# Kinory

Movie Streaming Service

## Project Information

- Course: Advanced Databases (NoSQL)
- Group: SE-2527
- Topic 6: Movie Streaming Service

### Team Members

- Melis Anel
- Albina Onglassyn
- Aziza Kenzhegali

## Project Description

Kinory is a movie streaming platform where users can browse movies,
search by genre, manage subscriptions, rate movies and continue
watching from their saved progress.

The project uses MongoDB to store user information, movie details,
watch history and ratings.

## Technologies and Requirements

| Tool | Version |
|------|---------|
| MongoDB Community Server | 9.0.9 |
| MongoDB Shell (mongosh) | 2.14.4 |
| MongoDB Database Tools (mongoimport) | 100.20.1 |
| Node.js | 26.15.1 |
| npm | 11.21.3 |
| MongoDB Node.js Driver | 8.0.0 |
| dotenv | 18.0.10 |

The project was developed on Windows.

MongoDB Server must be installed and running locally.
Node.js, npm, mongosh, mongoimport and Git must be available
in the terminal.

## Project Structure

```text
Kinory/
├── app/
│   └── index.js
├── data/
│   ├── samples/
│   ├── generator.js
│   ├── import_data.js
│   ├── check_references.js
│   ├── users.json
│   ├── titles.json
│   ├── ratings.json
│   └── watch_history.json
├── docs/
│   ├── a3/
│   └── midterm/
├── queries/
│   └── midterm/
│       ├── q01_movie_details.js
│       ├── q02_filter_movies.js
│       ├── q03_advanced_search.js
│       ├── q04_active_subscriptions.js
│       ├── q05_watch_history.js
│       ├── q06_register_user.js
│       ├── q07_add_movies.js
│       ├── q08_update_progress.js
│       ├── q09_rename_movie.js
│       └── q10_delete_rating.js
├── schema/
│   └── create_collections.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Database Design

Database name: `kinory`

| Collection | Purpose |
|------------|---------|
| users | User profiles and embedded subscriptions |
| titles | Movie details, genres and rating statistics |
| watch_history | Viewing sessions and saved progress |
| ratings | Individual movie ratings |

### Schema Design Patterns

- Computed Pattern: stores the average rating and rating count
  inside movie documents.
- Extended Reference Pattern: stores a copy of the movie title
  inside watch history documents.
- Subset Pattern: stores up to five recent ratings inside each
  movie document.

The original ERD and CRD are available in `docs/a3/`.

## Database Setup

Run all commands from the project root directory using PowerShell.

### Step 1. Clone the repository

```powershell
git clone https://github.com/anelmelis/Kinory.git
cd Kinory
```

### Step 2. Install dependencies

```powershell
npm ci
```

### Step 3. Configure environment variables

Create a local environment file.

```powershell
Copy-Item .env.example .env
```

Open `.env` and replace the placeholder with your MongoDB
connection string.

For a default local MongoDB installation, use:

```env
MONGODB_URI=mongodb://127.0.0.1:27017
```

The `.env` file is excluded from Git.

The setup and import commands below use the default local
MongoDB server on port 27017.

### Step 4. Create collections and validators

Start with an empty `kinory` database.

```powershell
mongosh --file schema/create_collections.js
```

This script creates four collections with schema validation.

Each validator checks required fields, BSON types, allowed
values, embedded documents and array limits.

Validation settings:

- validationLevel: strict
- validationAction: error

Unique indexes prevent duplicate emails, subscription
identifiers and duplicate ratings by the same user
for the same movie.

### Step 5. Generate data

```powershell
node data/generator.js
```

The generator creates synthetic data using a fixed seed of 2527.

It generates related documents, realistic viewing dates,
different movie popularity levels and calculated rating statistics.

The dataset uses December 31, 2026 as its reference date.

| Collection | Documents |
|------------|-----------|
| users | 120 |
| titles | 200 |
| watch_history | 1500 |
| ratings | 450 |
| Total | 2270 |

The generated files use MongoDB Extended JSON to preserve
ObjectId, Date, Int32 and Double values.

### Step 6. Import data using mongoimport

Import users:

```powershell
mongoimport --db kinory --collection users --file data/users.json --jsonArray
```

Import movies:

```powershell
mongoimport --db kinory --collection titles --file data/titles.json --jsonArray
```

### Step 7. Import data using insertMany

```powershell
mongosh --file data/import_data.js
```

This script uses EJSON.parse() and insertMany() to load
watch history and ratings.

Do not repeat the import on a populated database because
the generated documents have fixed identifiers.

### Step 8. Verify document counts

```powershell
mongosh kinory --quiet --eval 'printjson({users: db.users.countDocuments(), titles: db.titles.countDocuments(), watch_history: db.watch_history.countDocuments(), ratings: db.ratings.countDocuments()})'
```

Expected result:

```text
{
  users: 120,
  titles: 200,
  watch_history: 1500,
  ratings: 450
}
```

### Step 9. Verify references

```powershell
mongosh --file data/check_references.js
```

The script uses $lookup to check references between
users, titles, watch history and ratings.

Expected result:

```text
watch_history.userId -> users: 0
watch_history.titleId -> titles: 0
ratings.userId -> users: 0
ratings.titleId -> titles: 0
titles.recentRatings -> ratings: 0
Total invalid references: 0
All references are valid
```

## Schema Validation Test

Open MongoDB Shell:

```powershell
mongosh
```

Select the database:

```javascript
use kinory
```

Try to insert an invalid rating:

```javascript
db.ratings.insertOne({
  userId: ObjectId(),
  titleId: ObjectId(),
  score: NumberInt(15),
  createdAt: new Date()
})
```

Expected error:

```text
MongoServerError: Document failed validation
```

The document is rejected because the allowed rating
range is from 1 to 10.

Exit MongoDB Shell:

```javascript
exit
```

## CRUD Operations

Each query is stored in a separate JavaScript file.
The comments describe its business question and
corresponding workload operation from Assignment 3.

| Query | Operation | Description |
|-------|-----------|-------------|
| Q01 | 1 | View movie details |
| Q02 | 2 | Filter movies by genre, year and duration |
| Q03 | 2 | Advanced movie search |
| Q04 | 7 | Find active subscriptions |
| Q05 | 6 | View watch history with movie details |
| Q06 | 10 | Register a new user |
| Q07 | 11 | Add multiple movies |
| Q08 | 4 | Update viewing progress |
| Q09 | 11 | Rename a movie and update copied titles |
| Q10 | 12 | Delete a rating and recalculate statistics |

Run the queries in the following order:

```powershell
mongosh --file queries/midterm/q01_movie_details.js
mongosh --file queries/midterm/q02_filter_movies.js
mongosh --file queries/midterm/q03_advanced_search.js
mongosh --file queries/midterm/q04_active_subscriptions.js
mongosh --file queries/midterm/q05_watch_history.js
mongosh --file queries/midterm/q06_register_user.js
mongosh --file queries/midterm/q07_add_movies.js
mongosh --file queries/midterm/q08_update_progress.js
mongosh --file queries/midterm/q09_rename_movie.js
mongosh --file queries/midterm/q10_delete_rating.js
```

Queries Q01–Q05 are read operations.

Queries Q06–Q10 modify the database and should be executed
once after a fresh import to reproduce the demonstration.

### Data Consistency

Q09 updates the original movie title and its copies
in the watch_history collection.

Q10 removes a rating and updates the average rating,
rating count and recent ratings.

These updates use separate database operations.
If a later operation fails, the copied data may become
inconsistent. A retry or a repair operation is required.
A supported MongoDB deployment can also use
multi-document transactions.

## Node.js Application

The application connects to MongoDB using the official
MongoDB Node.js Driver.

Run the application:

```powershell
node app/index.js
```

The application performs two operations:

- READ: retrieves movie details for Silent Horizon.
- WRITE: registers a new user named Alice Bennett.

If the user already exists, the application skips
the duplicate registration.

The connection is closed after execution.

## Expected Final Document Counts

After running all ten queries once and the application
once on a fresh database:

| Collection | Documents |
|------------|-----------|
| users | 122 |
| titles | 202 |
| watch_history | 1500 |
| ratings | 449 |
| Total | 2273 |

## Rebuilding the Database

Warning: the following command permanently deletes the
local kinory database and all its documents.
Use it only when intentionally resetting the project database.

```powershell
mongosh kinory --eval "db.dropDatabase()"
```

After resetting the database, repeat Steps 4–9 of
the database setup.

The generator recreates the same initial dataset
using its fixed seed.

The demonstration queries and application can then
be executed again in the documented order.