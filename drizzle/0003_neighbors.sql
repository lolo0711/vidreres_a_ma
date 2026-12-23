ALTER TABLE posts ADD COLUMN category TEXT NOT NULL DEFAULT 'general';
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN solved INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN pictures INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
CREATE TABLE photos(post INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE, slot INTEGER NOT NULL, content TEXT NOT NULL, PRIMARY KEY(post,slot));
--> statement-breakpoint
CREATE INDEX expiry80 ON posts(created);
--> statement-breakpoint
CREATE INDEX author80 ON posts(owner,created);
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN topics TEXT NOT NULL DEFAULT 'neighbor,animal,reply,news,shop';
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN ticket TEXT;
--> statement-breakpoint
CREATE UNIQUE INDEX ticket80 ON posts(ticket);
--> statement-breakpoint
CREATE TABLE devices80(endpoint TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE);
