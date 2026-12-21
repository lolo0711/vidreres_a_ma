ALTER TABLE posts ADD COLUMN parent INTEGER REFERENCES posts(id) ON DELETE CASCADE;
--> statement-breakpoint
CREATE INDEX replies ON posts(parent,state);
--> statement-breakpoint
CREATE TABLE players (
 owner TEXT PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
 ranked INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE rounds (
 owner TEXT NOT NULL REFERENCES players(owner) ON DELETE CASCADE,
 game INTEGER NOT NULL, day INTEGER NOT NULL, score INTEGER, saved TEXT NOT NULL, updated INTEGER NOT NULL,
 PRIMARY KEY(owner,game,day)
);
--> statement-breakpoint
CREATE INDEX period ON rounds(day,game);
--> statement-breakpoint
CREATE TABLE throttle (
 owner TEXT PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE, minute INTEGER NOT NULL, calls INTEGER NOT NULL
);
