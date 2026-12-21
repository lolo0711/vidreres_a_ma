CREATE TABLE profiles (
 id TEXT PRIMARY KEY, alias TEXT NOT NULL, zone TEXT NOT NULL,
 alerts INTEGER NOT NULL DEFAULT 1, blocked INTEGER NOT NULL DEFAULT 0,
 admin INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX one_owner ON profiles(admin) WHERE admin=1;
--> statement-breakpoint
CREATE TABLE posts (
 id INTEGER PRIMARY KEY AUTOINCREMENT, owner TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
 kind TEXT NOT NULL CHECK(kind IN ('neighbor','shop','news')), title TEXT NOT NULL, body TEXT NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('pending','live','hidden')), created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX visible_posts ON posts(state,created);
--> statement-breakpoint
CREATE TABLE notices (
 id INTEGER PRIMARY KEY AUTOINCREMENT, recipient TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
 message TEXT NOT NULL, created INTEGER NOT NULL, seen INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE INDEX inbox ON notices(recipient,id);
--> statement-breakpoint
CREATE TABLE reports (
 post INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
 reporter TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE, PRIMARY KEY(post,reporter)
);
