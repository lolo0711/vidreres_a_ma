CREATE TABLE IF NOT EXISTS preferences91(
 owner TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
 name TEXT NOT NULL, value TEXT NOT NULL CHECK(json_valid(value)),
 PRIMARY KEY(owner,name)
);
