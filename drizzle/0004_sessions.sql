CREATE TABLE sessions81 (
 token TEXT PRIMARY KEY, identity TEXT NOT NULL, expires INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX expiry81 ON sessions81(expires);
--> statement-breakpoint
CREATE INDEX identity81 ON sessions81(identity);
