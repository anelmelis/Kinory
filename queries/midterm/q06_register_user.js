db = db.getSiblingDB("kinory");

const result = db.users.insertOne({
  name: "Luna Foster",
  email: "luna.foster@example.com",
  role: "user",
  createdAt: new Date()
});

printjson(result);

printjson(
  db.users.findOne({
    _id: result.insertedId
  })
);

