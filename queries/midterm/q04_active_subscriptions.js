// Q04 — Operation 7.
// Which three active subscriptions have the earliest end dates?
db = db.getSiblingDB("kinory");

const users = db.users.find(
  {
    "subscription.status": "active"
  },
  {
    _id: 0,
    name: 1,
    "subscription.plan": 1,
    "subscription.status": 1,
    "subscription.endDate": 1
  }
).sort({ "subscription.endDate": 1 }).limit(3);

printjson(users.toArray());
