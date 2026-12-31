db = db.getSiblingDB("kinory");


//Users

db.createCollection("users", {
  validator: {
    $and: [
      {
        $jsonSchema: {
          bsonType: "object",
          required: ["name", "email", "role", "createdAt"],
          properties: {
            _id: {
              bsonType: "objectId"
            },
            name: {
              bsonType: "string",
              minLength: 2,
              maxLength: 100
            },
            email: {
              bsonType: "string",
              pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
            },
            role: {
              bsonType: "string",
              enum: ["user", "admin"]
            },
            createdAt: {
              bsonType: "date"
            },
            subscription: {
              bsonType: "object",
              required: [
                "subscriptionId",
                "plan",
                "status",
                "startDate",
                "endDate"
              ],
              properties: {
                subscriptionId: {
                  bsonType: "objectId"
                },
                plan: {
                  bsonType: "string",
                  enum: ["basic", "premium"]
                },
                status: {
                  bsonType: "string",
                  enum: ["active", "expired", "cancelled"]
                },
                startDate: {
                  bsonType: "date"
                },
                endDate: {
                  bsonType: "date"
                }
              }
            }
          }
        }
      },
      {
        $or: [
          { subscription: { $exists: false } },
          {
            $expr: {
              $gt: [
                "$subscription.endDate",
                "$subscription.startDate"
              ]
            }
          }
        ]
      }
    ]
  },
  validationLevel: "strict",
  validationAction: "error"
});

print("Users collection created");








//Titles

db.createCollection("titles", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "title",
        "genres",
        "releaseYear",
        "duration",
        "description",
        "ratingStats",
        "recentRatings"
      ],
      properties: {
        _id: {
          bsonType: "objectId"
        },
        title: {
          bsonType: "string",
          minLength: 1,
          maxLength: 200
        },
        genres: {
          bsonType: "array",
          minItems: 1,
          maxItems: 5,
          uniqueItems: true,
          items: {
            bsonType: "string",
            minLength: 1
          }
        },
        releaseYear: {
          bsonType: "int",
          minimum: 1888,
          maximum: 2100
        },
        duration: {
          bsonType: "int",
          minimum: 1,
          maximum: 600
        },
        description: {
          bsonType: "string",
          maxLength: 2000
        },
        ratingStats: {
          bsonType: "object",
          required: ["avg", "count"],
          properties: {
            avg: {
              bsonType: "double",
              minimum: 0,
              maximum: 10
            },
            count: {
              bsonType: "int",
              minimum: 0
            }
          }
        },
        recentRatings: {
          bsonType: "array",
          maxItems: 5,
          items: {
            bsonType: "object",
            required: ["ratingId", "score", "createdAt"],
            properties: {
              ratingId: {
                bsonType: "objectId"
              },
              score: {
                bsonType: "int",
                minimum: 1,
                maximum: 10
              },
              createdAt: {
                bsonType: "date"
              }
            }
          }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

print("Titles collection created");










//Watch history 

db.createCollection("watch_history", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "userId",
        "titleId",
        "titleName",
        "progress",
        "watchedAt",
        "completed"
      ],
      properties: {
        _id: {
          bsonType: "objectId"
        },
        userId: {
          bsonType: "objectId"
        },
        titleId: {
          bsonType: "objectId"
        },
        titleName: {
          bsonType: "string",
          minLength: 1,
          maxLength: 200
        },
        progress: {
          bsonType: "int",
          minimum: 0
        },
        watchedAt: {
          bsonType: "date"
        },
        completed: {
          bsonType: "bool"
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

print("Watch history collection created");









//Ratings 

db.createCollection("ratings", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "userId",
        "titleId",
        "score",
        "createdAt"
      ],
      properties: {
        _id: {
          bsonType: "objectId"
        },
        userId: {
          bsonType: "objectId"
        },
        titleId: {
          bsonType: "objectId"
        },
        score: {
          bsonType: "int",
          minimum: 1,
          maximum: 10
        },
        createdAt: {
          bsonType: "date"
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

print("Ratings collection created");













//Unique indexes for data integrity

db.users.createIndex(
  { email: 1 },
  { unique: true }
);

db.users.createIndex(
  { "subscription.subscriptionId": 1 },
  { unique: true, sparse: true }
);

db.ratings.createIndex(
  { userId: 1, titleId: 1 },
  { unique: true }
);

print("Unique indexes created");
print("Kinory database setup completed");


