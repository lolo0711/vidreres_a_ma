CREATE TABLE usage84 (
 day TEXT NOT NULL, section TEXT NOT NULL, views INTEGER NOT NULL, seconds INTEGER NOT NULL,
 PRIMARY KEY(day,section)
);
--> statement-breakpoint
CREATE TABLE presence84 (
 owner TEXT PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE, seen INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX recent84 ON presence84(seen);
--> statement-breakpoint
CREATE TABLE poll84 (
 ballot TEXT PRIMARY KEY, day TEXT NOT NULL, menus INTEGER NOT NULL, features INTEGER NOT NULL, quality INTEGER NOT NULL, usefulness INTEGER NOT NULL
);
